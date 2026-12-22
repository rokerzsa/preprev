package library;

import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.*;
import org.springframework.transaction.annotation.*;
import static org.junit.jupiter.api.Assertions.*;

class CheckoutTest {
    @Configuration(proxyBeanMethods = false)
    @EnableTransactionManagement
    @Import({Orders.class, Checkout.class, Audit.class})
    static class Config {
        @Bean DriverManagerDataSource source() {
            return new DriverManagerDataSource("jdbc:h2:mem:orders;DB_CLOSE_DELAY=-1", "sa", "");
        }
        @Bean JdbcTemplate jdbc(DriverManagerDataSource source) { return new JdbcTemplate(source); }
        @Bean DataSourceTransactionManager manager(DriverManagerDataSource source) {
            return new DataSourceTransactionManager(source);
        }
    }
    static class Audit {
        final JdbcTemplate jdbc;
        Audit(JdbcTemplate jdbc) { this.jdbc = jdbc; }
        @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void recordAttempt(long attemptId) {
        jdbc.update("insert into audit values (?)", attemptId);
    }
        @Transactional public void joined() { recordAttempt(1); }
        @Transactional(propagation = Propagation.NESTED)
        public void nested() { recordAttempt(1); }
    }
    @Test void propagation() {
        try (var ctx = new AnnotationConfigApplicationContext(Config.class)) {
            var jdbc = ctx.getBean(JdbcTemplate.class);
            var audit = ctx.getBean(Audit.class);
            var tx = new org.springframework.transaction.support.TransactionTemplate(ctx.getBean(DataSourceTransactionManager.class));
            jdbc.execute("create table audit (id bigint primary key)");
            try {
                int index = 0;
                for (Runnable action : new Runnable[]{audit::joined, audit::nested, () -> audit.recordAttempt(1)}) {
                    tx.executeWithoutResult(status -> { action.run(); status.setRollbackOnly(); });
                    assertEquals(++index == 3 ? 1 : 0, jdbc.queryForObject("select count(*) from audit", Integer.class));
                }
                assertEquals(1, jdbc.queryForObject("select count(*) from audit", Integer.class));
            } finally { jdbc.execute("drop table audit"); }
        }
    }
    static class Orders {
        private final JdbcTemplate jdbc;
        Orders(JdbcTemplate jdbc) { this.jdbc = jdbc; }
        @Transactional public void save() { jdbc.update("insert into orders values (1)"); }
        @Transactional public void failAfterSave() {
            save();
            throw new IllegalStateException("no stock");
        }
    }
    static class Checkout {
        private final Orders orders;
        Checkout(Orders orders) { this.orders = orders; }
        @Transactional public void saveOrder() { orders.save(); }
        public void checkout() {
            this.saveOrder();
            throw new IllegalStateException("no stock");
        }
        @Transactional public void atomicCheckout() { checkout(); }
        @Transactional public String attempt() {
            try { orders.failAfterSave(); }
            catch (IllegalStateException ex) { return "declined"; }
            return "accepted";
        }
        @Transactional public void checked() throws java.io.IOException {
            orders.save();
            throw new java.io.IOException();
        }
        @Transactional public void caught() {
            try { checkout(); } catch (IllegalStateException expected) { return; }
        }
    }
    @Test void committedRowsAfterFailure() {
        try (var ctx = new AnnotationConfigApplicationContext(Config.class)) {
            var jdbc = ctx.getBean(JdbcTemplate.class);
            var service = ctx.getBean(Checkout.class);
            jdbc.execute("create table orders (id int primary key)");
            try {
                assertThrows(IllegalStateException.class, service::checkout);
                assertEquals(1, jdbc.queryForObject("select count(*) from orders", Integer.class));
                jdbc.update("delete from orders");
                assertThrows(IllegalStateException.class, service::atomicCheckout);
                assertEquals(0, jdbc.queryForObject("select count(*) from orders", Integer.class));
                assertThrows(java.io.IOException.class, service::checked);
                assertEquals(1, jdbc.update("delete from orders"));
                service.caught();
                assertEquals(1, jdbc.update("delete from orders"));
                assertThrows(org.springframework.transaction.UnexpectedRollbackException.class, service::attempt);
                assertEquals(0, jdbc.queryForObject("select count(*) from orders", Integer.class));
            } finally { jdbc.execute("drop table orders"); }
        }
    }
}
