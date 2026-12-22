package library;

import org.junit.jupiter.api.Test;
import org.springframework.boot.autoconfigure.*;
import org.springframework.boot.autoconfigure.condition.*;
import org.springframework.boot.test.context.FilteredClassLoader;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.context.annotation.Bean;
import static org.assertj.core.api.Assertions.assertThat;

class DefaultsTest {
    static class VendorSdk {}
    static class VendorClient {}
    @AutoConfiguration
    @ConditionalOnClass(VendorSdk.class)
    @ConditionalOnProperty(prefix="vendor", name="enabled", havingValue="true")
    static class VendorAutoConfiguration {
        @Bean @ConditionalOnMissingBean(VendorClient.class)
        VendorClient vendorClient() { return new VendorClient(); }
    }
    @Test void conditions() {
        var runner = new ApplicationContextRunner()
            .withConfiguration(AutoConfigurations.of(VendorAutoConfiguration.class));
        runner.run(c -> assertThat(c).doesNotHaveBean(VendorClient.class));
        runner.withPropertyValues("vendor.enabled=false")
            .run(c -> assertThat(c).doesNotHaveBean(VendorClient.class));
        var enabled = runner.withPropertyValues("vendor.enabled=true");
        enabled.run(c -> assertThat(c).hasSingleBean(VendorClient.class));
        enabled.withClassLoader(new FilteredClassLoader(VendorSdk.class))
            .run(c -> assertThat(c).doesNotHaveBean(VendorClient.class));
        var custom = new VendorClient();
        enabled.withBean("custom", VendorClient.class, () -> custom).run(c -> {
            assertThat(c).hasSingleBean(VendorClient.class);
            assertThat(c.getBean(VendorClient.class)).isSameAs(custom);
        });
    }
}
