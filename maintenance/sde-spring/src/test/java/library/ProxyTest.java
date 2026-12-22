package library;

import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
import org.aopalliance.intercept.MethodInterceptor;
import org.junit.jupiter.api.Test;
import org.springframework.aop.framework.ProxyFactory;
import org.springframework.context.annotation.*;
import org.springframework.scheduling.annotation.*;
import static org.junit.jupiter.api.Assertions.*;

class ProxyTest {
    interface Prices { int quote(); }
    static class Catalog implements Prices {
        public final int quote() { return base(); }
        private int base() { return 100; }
    }
    @Test void finalMethod() {
        for (boolean subclass : new boolean[]{false, true}) {
            var calls = new AtomicInteger();
            var factory = new ProxyFactory(new Catalog());
            factory.setProxyTargetClass(subclass);
            factory.addAdvice((MethodInterceptor) call -> {
                calls.incrementAndGet();
                return call.proceed();
            });
            var proxy = (Prices) factory.getProxy();
            assertEquals(100, proxy.quote());
            assertEquals(subclass ? 0 : 1, calls.get());
        }
    }
    static class Gate {
        final CountDownLatch started = new CountDownLatch(1);
        final CountDownLatch release = new CountDownLatch(1);
    }
    @Configuration(proxyBeanMethods=false)
    @EnableAsync
    static class Config {
        @Bean Gate gate() { return new Gate(); }
        @Bean Worker worker(Gate gate) { return new Worker(gate); }
        @Bean(destroyMethod="shutdownNow")
        ExecutorService reports() { return Executors.newSingleThreadExecutor(); }
    }
    static class Worker {
        private final Gate gate;
        Worker(Gate gate) { this.gate = gate; }
        @Async("reports")
        public CompletableFuture<String> build(String id) {
            return CompletableFuture.completedFuture(render(id));
        }
        String render(String id) {
            gate.started.countDown();
            try { assertTrue(gate.release.await(5, TimeUnit.SECONDS)); }
            catch (InterruptedException e) { throw new AssertionError(e); }
            return id;
        }
    }
    @Test void asyncDispatch() throws Exception {
        try (var ctx = new AnnotationConfigApplicationContext(Config.class)) {
            var gate = ctx.getBean(Gate.class);
            var future = ctx.getBean(Worker.class).build("report");
            try {
                assertTrue(gate.started.await(5, TimeUnit.SECONDS));
                assertFalse(future.isDone());
            } finally { gate.release.countDown(); }
            assertEquals("report", future.get(5, TimeUnit.SECONDS));
        }
    }
}
