package library;

import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.*;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.*;
import org.springframework.transaction.event.TransactionalEventListener;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import static org.junit.jupiter.api.Assertions.*;

class InvoiceTest {
    record ViewKey(String tenant, long invoice, String locale) {}
    record Changed(String tenant, long invoice) {}
    static class Views {
        int loads;
        @Cacheable("invoiceViews")
        public int lookup(ViewKey key) { return ++loads; }
    }
    static class Invalidator {
        private final CacheManager manager;
        Invalidator(CacheManager manager) { this.manager = manager; }
        @TransactionalEventListener
        public void changed(Changed event) {
            for (var locale : List.of("en", "fr"))
                manager.getCache("invoiceViews").evict(new ViewKey(event.tenant(), event.invoice(), locale));
        }
    }
    @Configuration(proxyBeanMethods=false)
    @EnableCaching
    @Import({CheckoutTest.Config.class, Views.class, Invalidator.class})
    static class Config {
        @Bean CacheManager caches() { return new ConcurrentMapCacheManager("invoiceViews"); }
    }
    @Test void isolateAndEvict() {
        try (var ctx = new AnnotationConfigApplicationContext(Config.class)) {
            var views = ctx.getBean(Views.class);
            var tx = new TransactionTemplate(ctx.getBean(DataSourceTransactionManager.class));
            var en = new ViewKey("A", 7, "en");
            var fr = new ViewKey("A", 7, "fr");
            var other = new ViewKey("B", 7, "en");
            assertEquals(1, views.lookup(en));
            assertEquals(1, views.lookup(en));
            assertEquals(2, views.lookup(other));
            assertEquals(3, views.lookup(fr));
            tx.executeWithoutResult(s -> {
                ctx.publishEvent(new Changed("A", 7));
                s.setRollbackOnly();
            });
            assertEquals(1, views.lookup(en));
            assertEquals(3, views.lookup(fr));
            tx.executeWithoutResult(s -> {
                ctx.publishEvent(new Changed("A", 7));
                assertEquals(1, views.lookup(en));
            });
            assertEquals(4, views.lookup(en));
            assertEquals(5, views.lookup(fr));
            assertEquals(2, views.lookup(other));
        }
    }
}
