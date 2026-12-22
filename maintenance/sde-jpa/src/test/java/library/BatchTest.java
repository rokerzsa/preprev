package library;

import jakarta.persistence.*;
import java.lang.reflect.*;
import java.sql.*;
import java.util.*;
import java.util.stream.IntStream;
import org.hibernate.cfg.Configuration;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.repository.support.SimpleJpaRepository;
import org.springframework.jdbc.datasource.*;
import static org.junit.jupiter.api.Assertions.*;

class BatchTest {
    @Entity(name="Ticket") @Table(name="tickets")
    public static class Ticket {
        @Id @GeneratedValue(strategy=GenerationType.SEQUENCE, generator="ids")
        @SequenceGenerator(name="ids", sequenceName="ticket_seq", allocationSize=50)
        Long id;
        public Long getId() { return id; }
        @Override public boolean equals(Object other) {
            return this == other || (other instanceof Ticket t && getId() != null && getId().equals(t.getId()));
        }
        @Override public int hashCode() { return Ticket.class.hashCode(); }
    }
    @Entity(name="Receipt") @Table(name="receipts")
    public static class Receipt {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
    }
    static class Meter extends DelegatingDataSource {
        int added, batches, direct;
        Meter() {
            super(new DriverManagerDataSource("jdbc:h2:mem:" + UUID.randomUUID() + ";DB_CLOSE_DELAY=-1", "sa", ""));
        }
        @Override public Connection getConnection() throws SQLException {
            return wrap(Connection.class, super.getConnection());
        }
        <T> T wrap(Class<T> type, T target) {
            return type.cast(Proxy.newProxyInstance(type.getClassLoader(), new Class<?>[]{type}, (proxy,m,args) -> {
                try {
                    Object result = m.invoke(target,args);
                    if (m.getName().equals("prepareStatement") && ((String)args[0]).startsWith("insert into "))
                        return wrap(PreparedStatement.class, (PreparedStatement)result);
                    if (type == PreparedStatement.class) {
                        switch (m.getName()) {
                            case "addBatch" -> added++;
                            case "executeBatch", "executeLargeBatch" -> batches++;
                            case "execute", "executeUpdate", "executeLargeUpdate" -> direct++;
                        }
                    }
                    return result;
                } catch (InvocationTargetException ex) { throw ex.getCause(); }
            }));
        }
    }
    @Test void insertsAndProxyEquality() {
        Meter meter = new Meter();
        var cfg = new Configuration().addAnnotatedClass(Ticket.class).addAnnotatedClass(Receipt.class)
            .setProperty("hibernate.hbm2ddl.auto", "create-drop")
            .setProperty("hibernate.jdbc.batch_size", "50");
        cfg.getProperties().put("hibernate.connection.datasource", meter);
        try (var factory = cfg.buildSessionFactory()) {
            var tickets = IntStream.range(0, 10000).mapToObj(i -> new Ticket()).toList();
            Ticket first = tickets.getFirst();
            var set = new HashSet<Ticket>();
            set.add(first);
            assertNotEquals(first, tickets.get(1));
            try (var em = factory.createEntityManager()) {
                em.getTransaction().begin();
                new SimpleJpaRepository<>(Ticket.class, em).saveAll(tickets);
                assertNotNull(first.id);
                assertEquals(0, meter.added);
                assertTrue(set.contains(first));
                em.flush();
                assertEquals(10000, meter.added);
                assertEquals(200, meter.batches);
                assertEquals(0, meter.direct);
                em.getTransaction().commit();
            }
            try (var em = factory.createEntityManager()) {
                em.getTransaction().begin();
                assertEquals(10000L, em.createQuery("select count(t) from Ticket t", Long.class).getSingleResult());
                Ticket ref = em.getReference(Ticket.class, first.id);
                assertTrue(set.contains(ref));
                assertEquals(first, ref);
                assertEquals(ref, first);
                var receipt = new Receipt();
                em.persist(receipt);
                assertNotNull(receipt.id);
                assertEquals(1, meter.direct);
                em.getTransaction().rollback();
            }
        }
    }
}
