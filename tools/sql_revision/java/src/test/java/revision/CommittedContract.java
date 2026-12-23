package revision;

import static org.junit.jupiter.api.Assertions.*;

import com.zaxxer.hikari.HikariDataSource;
import jakarta.persistence.*;
import java.sql.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.stream.Collectors;
import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.FlywayException;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.transaction.AfterTransaction;
import org.springframework.transaction.UnexpectedRollbackException;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest(classes = Fixture.class)
abstract class CommittedContract {
    @Autowired HikariDataSource pool;
    @Autowired JdbcTemplate jdbc;
    @Autowired Fixture.Writer writer;
    @Autowired Fixture.Batch batch;
    @Autowired EntityManagerFactory factory;

    @BeforeAll
    static void schema(@Autowired JdbcTemplate jdbc) {
        jdbc.execute("create table order_header(id bigint primary key, in_tx boolean not null)");
        jdbc.execute("""
            create table order_line(order_id bigint references order_header, line_no int,
                qty int not null check(qty>0), primary key(order_id,line_no))
            """);
        jdbc.execute("create table card(id bigint primary key, version bigint not null, note text not null)");
        jdbc.execute("create table item(id bigint primary key, card_id bigint not null references card)");
        jdbc.execute("create table movement(id bigint primary key, card_id bigint not null references card)");
        jdbc.update("insert into card select n,6,'pending' from generate_series(1,40) n");
        jdbc.update("insert into item select 1000+id*10+n,id from card cross join generate_series(1,5) n");
        jdbc.update("insert into movement select id*10+n,id from card cross join generate_series(1,3) n");
        jdbc.update("insert into card values (701,7,'draft'),(751,6,'draft'),(761,6,'pending')");
        jdbc.update("insert into item values (91,701),(92,701),(95,751),(96,751)");
    }

    String committed(long id) throws SQLException {
        try (Connection c = pool.getConnection(); var ps = c.prepareStatement("""
                select count(distinct h.id),count(l.line_no)
                from order_header h left join order_line l on l.order_id=h.id where h.id=?
                """)) {
            assertTrue(c.getAutoCommit());
            ps.setLong(1, id);
            try (var rs = ps.executeQuery()) {
                assertTrue(rs.next());
                return rs.getInt(1) + "/" + rs.getInt(2);
            }
        }
    }

    @Test @Transactional
    void enclosingTestTransactionMasksSelfInvocation() {
        assertThrows(DataIntegrityViolationException.class, () -> writer.viaSelf(40,0));
    }

    @AfterTransaction
    void verifyTestRollback() throws SQLException {
        assertEquals("0/0", committed(40));
    }

    @Test
    void comparePaths() throws SQLException {
        assertThrows(DataIntegrityViolationException.class, () -> writer.viaSelf(41,0));
        assertEquals("1/1", committed(41));
        assertFalse(jdbc.queryForObject("select in_tx from order_header where id=41", Boolean.class));
        assertThrows(DataIntegrityViolationException.class, () -> batch.one(42,0));
        assertEquals("0/0", committed(42));
        batch.one(43,2);
        assertEquals("1/2", committed(43));
        assertTrue(jdbc.queryForObject("select in_tx from order_header where id=43", Boolean.class));
    }

    @Test
    void checkedFailuresAndParticipatingRollback() throws SQLException {
        assertThrows(Fixture.InvalidQuantity.class, () -> writer.checked(802));
        assertEquals("1/1", committed(802));
        assertThrows(Fixture.InvalidQuantity.class, () -> writer.guarded(803));
        assertEquals("0/0", committed(803));
        assertThrows(UnexpectedRollbackException.class, () -> batch.catchInner(804));
        assertEquals("0/0", committed(804));
    }

    @Test
    void concurrentEditLosesAtFlushAndDetachedEditLosesAtMerge() {
        Card old;
        try (var phone = factory.createEntityManager(); var laptop = factory.createEntityManager()) {
            phone.getTransaction().begin();
            laptop.getTransaction().begin();
            old = phone.find(Card.class,751L);
            old.items.size(); // Fully initialize the later detached graph.
            var current = laptop.find(Card.class,751L);
            assertEquals(6, old.version);
            assertEquals(6, current.version);
            current.note = "laptop";
            laptop.getTransaction().commit();
            old.note = "phone";
            assertThrows(OptimisticLockException.class, phone::flush);
            phone.getTransaction().rollback();
        }
        try (var retry = factory.createEntityManager()) {
            retry.getTransaction().begin();
            assertThrows(OptimisticLockException.class, () -> retry.merge(old));
            retry.getTransaction().rollback();
        }
        assertEquals("laptop/7", jdbc.queryForObject(
                "select note||'/'||version from card where id=751", String.class));
        try (var em = factory.createEntityManager()) {
            var refreshed = em.find(Card.class,751L);
            refreshed.items.size();
            em.clear();
            refreshed.items.removeIf(i -> i.id == 96);
            em.getTransaction().begin();
            assertNotSame(refreshed, em.merge(refreshed));
            em.getTransaction().commit();
        }
        assertEquals(List.of(95L), jdbc.queryForList("select id from item where card_id=751", Long.class));
        assertEquals(7L, jdbc.queryForObject("select version from card where id=751", Long.class));
    }

    @Test
    void orphanRemovalFlushAndCommitGiveDifferentEvidence() {
        for (boolean commit : List.of(false,true)) {
            try (var em = factory.createEntityManager()) {
                em.getTransaction().begin();
                var draft = em.find(Card.class,701L);
                var line = draft.items.stream().filter(i -> i.id == 92).findFirst().orElseThrow();
                draft.items.remove(line);
                line.card = null;
                em.flush();
                assertEquals(1L, em.createQuery(
                        "select count(i) from Item i where i.card.id=701",Long.class).getSingleResult());
                if (commit) em.getTransaction().commit();
                else em.getTransaction().rollback();
            }
            assertEquals(commit ? 1 : 2, jdbc.queryForObject("select count(*) from item where card_id=701",Integer.class));
            assertEquals(7L, jdbc.queryForObject("select version from card where id=701",Long.class));
        }
    }

    @Test
    void bulkUpdateLeavesManagedStateStale() {
        try (var em = factory.createEntityManager()) {
            em.getTransaction().begin();
            var original = em.find(Card.class,761L);
            assertEquals(1, em.createQuery("""
                    update Card c set c.note='cancelled', c.version=c.version+1
                    where c.id=761 and c.version=6 and c.note='pending'
                    """).executeUpdate());
            assertSame(original, em.find(Card.class,761L));
            assertEquals("pending",original.note);
            em.clear();
            assertEquals("cancelled",em.find(Card.class,761L).note);
            em.getTransaction().commit();
        }
        assertEquals("cancelled/7", jdbc.queryForObject(
                "select note||'/'||version from card where id=761",String.class));
    }

    record Rendered(long id, List<Long> itemIds, long movements) {}

    @ParameterizedTest @ValueSource(ints = {20,40})
    void boundedAndLazyRenderTheSameCards(int size) {
        var stats = factory.unwrap(SessionFactory.class).getStatistics();
        stats.clear();
        List<Rendered> lazy;
        String page = "from Card c where c.id<=40 order by c.id";
        try (var em = factory.createEntityManager()) {
            var cards = em.createQuery(page,Card.class).setMaxResults(size).getResultList();
            lazy = cards.stream().map(c -> new Rendered(c.id,
                    c.items.stream().map(i -> i.id).sorted().toList(), c.movements.size())).toList();
        }
        assertEquals(1+2L*size, stats.getPrepareStatementCount());
        stats.clear();
        List<Rendered> bounded;
        try (var em = factory.createEntityManager()) {
            var cards = em.createQuery(page,Card.class).setMaxResults(size).getResultList();
            var ids = cards.stream().map(c -> c.id).toList();
            var lines = em.createQuery("""
                    select i.card.id,i.id from Item i where i.card.id in :ids order by i.card.id,i.id
                    """,Object[].class).setParameter("ids", ids).getResultList().stream()
                    .collect(Collectors.groupingBy(row -> (Long) row[0],
                            Collectors.mapping(row -> (Long) row[1],Collectors.toList())));
            var counts = em.createQuery("""
                    select m.card.id,count(m) from Movement m where m.card.id in :ids group by m.card.id
                    """,Object[].class).setParameter("ids", ids).getResultList().stream()
                    .collect(Collectors.toMap(row -> (Long) row[0],row -> (Long) row[1]));
            bounded = ids.stream().map(id -> new Rendered(id,
                    lines.getOrDefault(id,List.of()),counts.getOrDefault(id,0L))).toList();
        }
        assertEquals(lazy,bounded);
        assertEquals(size,bounded.size());
        assertEquals(size*5,bounded.stream().mapToInt(c -> c.itemIds().size()).sum());
        assertEquals(size*3,bounded.stream().mapToLong(Rendered::movements).sum());
        assertEquals(3, stats.getPrepareStatementCount());
    }

    @Test
    void poolWaitIsNotADatabaseDeadlock() throws Exception {
        try (var worker = Executors.newSingleThreadExecutor(); var a = pool.getConnection();
             var b = pool.getConnection()) {
            for (var c : List.of(a,b)) {
                c.setAutoCommit(false);
                try (var st = c.createStatement()) { st.execute("select 1"); }
            }
            var result = worker.submit(() -> assertThrows(SQLTransientConnectionException.class, () -> {
                try (var ignored = pool.getConnection()) { fail("Third checkout unexpectedly succeeded"); }
            }));
            var bean = pool.getHikariPoolMXBean();
            long deadline = System.nanoTime()+TimeUnit.SECONDS.toNanos(1);
            while (bean.getThreadsAwaitingConnection()==0 && System.nanoTime()<deadline) Thread.sleep(5);
            assertEquals(2, bean.getActiveConnections());
            assertEquals(1, bean.getThreadsAwaitingConnection());
            result.get(5,TimeUnit.SECONDS);
            a.rollback();
            b.rollback();
        }
        try (var c = pool.getConnection()) { assertTrue(c.isValid(1)); }
    }

    @Test
    void delayedSenderCannotRecordAnOldClaim() {
        jdbc.execute("create table outbox(id int primary key, operation_id text unique, state text, claim_token text)");
        jdbc.update("insert into outbox values (1,'payout-71','ready',null)");
        String claim = """
                with picked as (
                    select id from outbox where state='ready'
                    order by id limit 1 for update skip locked
                )
                update outbox o set state='sending',claim_token=?
                from picked p where o.id=p.id returning o.operation_id
                """;
        assertEquals("payout-71", jdbc.queryForObject(claim,String.class,"A"));
        // Simulated authorization to replay after independent provider reconciliation.
        assertEquals(1,jdbc.update("update outbox set state='ready',claim_token=null where id=1 and claim_token='A'"));
        assertEquals("payout-71", jdbc.queryForObject(claim,String.class,"B"));
        String finish = "update outbox set state='done' where id=1 and state='sending' and claim_token=?";
        assertEquals(0,jdbc.update(finish,"A"));
        assertEquals(1,jdbc.update(finish,"B"));
    }

    @Test
    void batchCountsAreNotACommit() throws SQLException {
        jdbc.execute("create table load_rows(id int primary key, qty int check(qty>0))");
        try (var c=pool.getConnection(); var ps=c.prepareStatement("insert into load_rows values (?,?)")) {
            c.setAutoCommit(false);
            for (int n=1;n<=51;n++) {
                ps.setInt(1,n);
                ps.setInt(2,n==51 ? 0 : 1);
                ps.addBatch();
                if (n==50) assertEquals(50,ps.executeBatch().length);
            }
            var failure=assertThrows(BatchUpdateException.class,ps::executeBatch);
            assertEquals("23514",failure.getSQLState());
            c.rollback();
        }
        assertEquals(0,jdbc.queryForObject("select count(*) from load_rows",Integer.class));
    }

    Flyway through(String version) {
        return Flyway.configure().dataSource(pool).schemas("spring_release").locations("classpath:release")
                .target(version).cleanDisabled(true).load();
    }

    @Test
    void failedMigrationPreservesEarlierVersions() {
        through("41").migrate();
        jdbc.update("insert into spring_release.order_header(id,note) values (702,'legacy writer')");
        jdbc.update("insert into spring_release.order_header values (703,'compatible writer','ship')");
        through("42").migrate();
        var rejected = assertThrows(DataIntegrityViolationException.class, () -> jdbc.update(
                "insert into spring_release.order_header(id,note) values (704,'late old client')"));
        assertEquals("23514", ((SQLException) rejected.getMostSpecificCause()).getSQLState());
        assertThrows(FlywayException.class, () -> through("43").migrate());
        assertEquals("42",through("43").info().current().getVersion().getVersion());
        assertEquals(2,jdbc.queryForObject("""
                select count(*) from pg_constraint where conrelid='spring_release.order_header'::regclass
                and contype='c' and not convalidated
                """,Integer.class));
        jdbc.update("update spring_release.order_header set fulfilment_mode='ship' where id=702");
        through("44").migrate();
        assertEquals("44", through("44").info().current().getVersion().getVersion());
        jdbc.update("insert into spring_release.order_header values (705,'first pickup','pickup')");
        assertEquals(List.of("pickup:1","ship:3"),jdbc.queryForList("""
                select fulfilment_mode||':'||count(*) from spring_release.order_header
                group by fulfilment_mode order by fulfilment_mode
                """,String.class));
    }
}

@Entity
class Card {
    @Id long id;
    @Version long version;
    String note;
    @OneToMany(mappedBy="card", cascade=CascadeType.ALL, orphanRemoval=true)
    List<Item> items = new ArrayList<>();
    @OneToMany(mappedBy="card")
    List<Movement> movements = new ArrayList<>();
}

@Entity
class Item {
    @Id long id;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) Card card;
}

@Entity
class Movement {
    @Id long id;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) Card card;
}
