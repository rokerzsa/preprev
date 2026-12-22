package library;

import java.net.URI;
import java.time.Duration;
import java.util.concurrent.*;
import jakarta.validation.constraints.*;
import org.junit.jupiter.api.Test;
import org.springframework.boot.context.properties.*;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;
import static org.junit.jupiter.api.Assertions.*;
import static org.assertj.core.api.Assertions.assertThat;

class SettingsTest {
    class Lookup {
        private String current;
        String unsafe(String id, Runnable pause) {
            current = id;
            pause.run();
            return current;
        }
        String isolated(String id, Runnable pause) {
            pause.run();
            return id;
        }
    }
    @Test void requestIsolation() throws Exception {
        var service = new Lookup();
        for (boolean isolated : new boolean[]{false, true}) {
            var paused = new CountDownLatch(1);
            var resume = new CountDownLatch(1);
            Runnable pause = () -> {
                paused.countDown();
                try { assertTrue(resume.await(5, TimeUnit.SECONDS)); }
                catch (InterruptedException e) { throw new AssertionError(e); }
            };
            try (var pool = Executors.newSingleThreadExecutor()) {
                var a = pool.submit(() -> isolated ? service.isolated("Alice", pause) : service.unsafe("Alice", pause));
                assertTrue(paused.await(5, TimeUnit.SECONDS));
                assertEquals("Bob", isolated ? service.isolated("Bob", () -> {}) : service.unsafe("Bob", () -> {}));
                resume.countDown();
                assertEquals(isolated ? "Alice" : "Bob", a.get(5, TimeUnit.SECONDS));
            }
        }
    }
    @Validated
    @ConfigurationProperties("tax")
    record TaxSettings(@NotNull URI url, @NotNull Duration timeout,
                       @NotNull @Min(0) @Max(3) Integer retries) {
        @AssertTrue
        public boolean isUsable() {
            return url != null && "https".equalsIgnoreCase(url.getScheme())
                && url.getHost() != null && timeout != null
                && !timeout.isNegative() && !timeout.isZero();
        }
    }
    @Configuration(proxyBeanMethods=false)
    @EnableConfigurationProperties(TaxSettings.class)
    static class Config {}
    @Test void binding() {
        var ctx = new ApplicationContextRunner().withUserConfiguration(Config.class)
            .withPropertyValues("tax.url=https://tax.example", "tax.timeout=250ms", "tax.retries=2");
        ctx.run(c -> assertEquals(new TaxSettings(URI.create("https://tax.example"), Duration.ofMillis(250), 2),
            c.getBean(TaxSettings.class)));
        for (String invalid : new String[]{"tax.url=/local", "tax.timeout=0ms", "tax.retries=4"}) {
            ctx.withPropertyValues(invalid).run(c -> assertThat(c.getStartupFailure())
                .hasRootCauseInstanceOf(org.springframework.boot.context.properties.bind.validation.BindValidationException.class));
        }
    }
}
