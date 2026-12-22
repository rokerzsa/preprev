package library;

import java.util.concurrent.*;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.*;
import org.springframework.transaction.support.TransactionTemplate;
import static org.junit.jupiter.api.Assertions.*;

class BoundaryTest {
    static class Client {}
    record Billing(Client client) {}
    @Configuration(proxyBeanMethods=false)
    static class Clients {
        @Bean Client client() { return new Client(); }
        @Bean Billing billing(Client client) { return new Billing(client); }
        @Bean Billing direct() { return new Billing(client()); }
    }
    @Test void factoryCalls() {
        try (var ctx = new AnnotationConfigApplicationContext(Clients.class)) {
            var managed = ctx.getBean(Client.class);
            assertSame(managed, ctx.getBean("billing", Billing.class).client());
            assertNotSame(managed, ctx.getBean("direct", Billing.class).client());
            assertEquals(1, ctx.getBeansOfType(Client.class).size());
        }
    }
    @Test void lastItem() throws Exception {
        var source = new DriverManagerDataSource("jdbc:h2:mem:stock;LOCK_TIMEOUT=3000", "sa", "");
        var jdbc = new JdbcTemplate(source);
        var tx = new TransactionTemplate(new DataSourceTransactionManager(source));
        var start = new CyclicBarrier(2);
        try (var keepAlive = source.getConnection(); var pool = Executors.newFixedThreadPool(2)) {
            jdbc.execute("create table stock (sku varchar primary key, available int check(available >= 0))");
            jdbc.update("insert into stock values ('book', 1)");
            Callable<Integer> attempt = () -> tx.execute(status -> {
                assertEquals(1, jdbc.queryForObject("select available from stock", Integer.class));
                try { start.await(5, TimeUnit.SECONDS); }
                catch (Exception ex) { throw new AssertionError(ex); }
                return jdbc.update("update stock set available = available - 1 where sku = ? and available > 0", "book");
            });
            var a = pool.submit(attempt);
            var b = pool.submit(attempt);
            assertEquals(1, a.get(10, TimeUnit.SECONDS) + b.get(10, TimeUnit.SECONDS));
            assertEquals(0, jdbc.queryForObject("select available from stock", Integer.class));
        }
    }
}
