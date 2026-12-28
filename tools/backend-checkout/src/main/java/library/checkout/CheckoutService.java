package library.checkout;

import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import jakarta.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.server.ResponseStatusException;

@Service
class CheckoutService {
    private static final Logger log = LoggerFactory.getLogger(CheckoutService.class);
    private static final String ORDER_QUERY = """
            SELECT o.id, o.sku, o.status, o.lose_receipt, o.accepted_ms, o.first_claim_ms,
                   o.completed_ms, p.receipt
            FROM checkout_order o
            LEFT JOIN simulated_payment p ON p.intent_id = o.id
            """;

    private final JdbcTemplate jdbc;
    private final TransactionTemplate transactions;
    private final int workerCount;
    private final long providerDelayMs;
    private final long receiptDelayMs;
    private final AtomicInteger occupied = new AtomicInteger();
    private ScheduledExecutorService workers;
    private volatile boolean started;

    CheckoutService(JdbcTemplate jdbc, TransactionTemplate transactions,
                    @Value("${checkout.workers:2}") int workerCount,
                    @Value("${checkout.provider-delay-ms:1500}") long providerDelayMs,
                    @Value("${checkout.receipt-delay-ms:0}") long receiptDelayMs) {
        if (workerCount < 1 || workerCount > 16 || providerDelayMs < 0 || receiptDelayMs < 0) {
            throw new IllegalArgumentException("Use 1–16 workers and nonnegative delays");
        }
        this.jdbc = jdbc;
        this.transactions = transactions;
        this.workerCount = workerCount;
        this.providerDelayMs = providerDelayMs;
        this.receiptDelayMs = receiptDelayMs;
    }

    void start() {
        // The embedded database belongs to one process. Its previous workers are gone.
        jdbc.update("UPDATE checkout_order SET status = 'QUEUED' WHERE status = 'PROCESSING'");
        workers = Executors.newScheduledThreadPool(workerCount);
        for (int i = 0; i < workerCount; i++) {
            workers.scheduleWithFixedDelay(this::poll, 0, 100, TimeUnit.MILLISECONDS);
        }
        started = true;
    }

    @PreDestroy
    void stop() {
        started = false;
        if (workers == null) return;
        workers.shutdownNow();
        try {
            workers.awaitTermination(5, TimeUnit.SECONDS);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    Acceptance accept(String key, String sku, boolean loseReceipt) {
        if (!ready()) throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Checkout is starting");
        if (key.isBlank() || key.length() > 80 || !("LAST".equals(sku) || "BATCH".equals(sku))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Use an idempotency key and SKU LAST or BATCH");
        }
        String id = UUID.randomUUID().toString();
        try {
            transactions.executeWithoutResult(transaction -> {
                jdbc.update("""
                        INSERT INTO checkout_order (id, request_key, sku, status, lose_receipt, accepted_ms)
                        VALUES (?, ?, ?, 'QUEUED', ?, ?)
                        """, id, key, sku, loseReceipt, System.currentTimeMillis());
                int reserved = jdbc.update("""
                        UPDATE inventory SET available = available - 1
                        WHERE sku = ? AND available > 0
                        """, sku);
                if (reserved == 0) throw new ResponseStatusException(HttpStatus.CONFLICT, "Stock exhausted");
            });
            return new Acceptance(status(id), false);
        } catch (DuplicateKeyException e) {
            var prior = find("o.request_key = ?", key);
            if (prior == null) throw e;
            if (!prior.sku().equals(sku) || prior.loseReceipt() != loseReceipt) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "Key already used for a different request");
            }
            return new Acceptance(prior, true);
        }
    }

    Order status(String id) {
        var found = find("o.id = ?", id);
        if (found == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Unknown order");
        return found;
    }

    private Order find(String condition, String value) {
        return jdbc.query(ORDER_QUERY + " WHERE " + condition, (rs, row) -> new Order(
                rs.getString("id"), rs.getString("sku"), rs.getString("status"), rs.getBoolean("lose_receipt"),
                rs.getLong("accepted_ms"), rs.getObject("first_claim_ms", Long.class),
                rs.getObject("completed_ms", Long.class), rs.getString("receipt")), value)
                .stream().findFirst().orElse(null);
    }

    private void poll() {
        String orderId = null;
        try {
            var queued = jdbc.queryForList("""
                    SELECT id FROM checkout_order WHERE status = 'QUEUED'
                    ORDER BY accepted_ms, id FETCH FIRST 1 ROW ONLY
                    """, String.class);
            if (queued.isEmpty()) return;
            String candidate = queued.getFirst();
            int claimed = jdbc.update("""
                    UPDATE checkout_order
                    SET status = 'PROCESSING', first_claim_ms = COALESCE(first_claim_ms, ?)
                    WHERE id = ? AND status = 'QUEUED'
                    """, System.currentTimeMillis(), candidate);
            if (claimed == 0) return;
            orderId = candidate;
            occupied.incrementAndGet();
            complete(status(orderId));
        } catch (InterruptedException e) {
            // Startup recovers any claim left behind during shutdown.
            Thread.currentThread().interrupt();
        } catch (DataAccessException e) {
            log.warn("Checkout worker could not advance order {}", orderId, e);
            if (orderId != null) {
                try {
                    requeue(orderId);
                } catch (DataAccessException retryError) {
                    log.warn("Checkout order {} needs recovery on restart", orderId, retryError);
                }
            }
        } finally {
            if (orderId != null) occupied.decrementAndGet();
        }
    }

    private void complete(Order order) throws InterruptedException {
        if (order.providerReceipt() == null) {
            Thread.sleep(providerDelayMs);
            // This simulated provider has its own durable result per stable intent.
            jdbc.update("INSERT INTO simulated_payment VALUES (?, ?)", order.id(), "receipt-" + order.id());
            Thread.sleep(receiptDelayMs);
            if (order.loseReceipt()) {
                requeue(order.id());
                return;
            }
        }
        // After an uncertain call, status already supplied the prior durable receipt.
        jdbc.update("""
                UPDATE checkout_order SET status = 'COMPLETED', completed_ms = ?
                WHERE id = ? AND status = 'PROCESSING'
                """, System.currentTimeMillis(), order.id());
    }

    private void requeue(String orderId) {
        jdbc.update("""
                UPDATE checkout_order SET status = 'QUEUED' WHERE id = ? AND status = 'PROCESSING'
                """, orderId);
    }

    boolean ready() {
        if (!started) return false;
        try {
            return Integer.valueOf(1).equals(jdbc.queryForObject("SELECT 1 FROM inventory FETCH FIRST 1 ROW ONLY",
                    Integer.class));
        } catch (DataAccessException e) {
            return false;
        }
    }

    Metrics metrics() {
        long now = System.currentTimeMillis();
        return jdbc.queryForObject("""
                SELECT COUNT(*) AS accepted,
                    COUNT(CASE WHEN status = 'QUEUED' THEN 1 END) AS queued,
                    COUNT(CASE WHEN status = 'PROCESSING' THEN 1 END) AS processing,
                    COUNT(CASE WHEN status = 'COMPLETED' THEN 1 END) AS completed,
                    MIN(CASE WHEN status = 'QUEUED' THEN accepted_ms END) AS oldest,
                    AVG(CAST(first_claim_ms - accepted_ms AS DOUBLE)) AS avg_wait
                FROM checkout_order
                """, (rs, row) -> {
                    Long oldest = rs.getObject("oldest", Long.class);
                    return new Metrics(now, workerCount, occupied.get(), rs.getLong("accepted"),
                            rs.getLong("queued"), rs.getLong("processing"), rs.getLong("completed"),
                            oldest == null ? 0 : Math.max(0, now - oldest), rs.getObject("avg_wait", Double.class));
                });
    }

    record Acceptance(Order order, boolean replay) {}
    record Order(String id, String sku, String status, boolean loseReceipt, long acceptedMs,
                 Long firstClaimMs, Long completedMs, String providerReceipt) {}
    record Metrics(long observedMs, int workerLimit, int occupiedSlots, long accepted, long queued,
                   long processing, long completed, long oldestQueuedMs, Double meanFirstClaimDelayMs) {}
}
