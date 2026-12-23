package revision;

import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

@Testcontainers
@EnabledIfSystemProperty(named = "sql.test.docker", matches = "(?i)true")
class ContainerTest extends CommittedContract {
    @Container static final PostgreSQLContainer<?> db = new PostgreSQLContainer<>("postgres:17.4");

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry p) {
        p.add("fixture.url", db::getJdbcUrl);
        p.add("fixture.user", db::getUsername);
        p.add("fixture.password", db::getPassword);
    }
}
