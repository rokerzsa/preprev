package revision;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import java.sql.DriverManager;
import java.sql.SQLException;
import org.springframework.boot.SpringBootConfiguration;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronizationManager;

@SpringBootConfiguration
@EnableAutoConfiguration
class Fixture {
    static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Missing " + name + " for a disposable PostgreSQL database");
        }
        return value;
    }

    @Bean(destroyMethod = "close")
    HikariDataSource dataSource(org.springframework.core.env.Environment env) throws SQLException {
        boolean docker = Boolean.getBoolean("sql.test.docker");
        String url = docker ? env.getRequiredProperty("fixture.url") : required("SQL_TEST_URL");
        String user = docker ? env.getRequiredProperty("fixture.user") : required("SQL_TEST_USER");
        String password = docker ? env.getRequiredProperty("fixture.password") : required("SQL_TEST_PASSWORD");
        if (!docker && !url.matches("jdbc:postgresql://(127\\.0\\.0\\.1|localhost):[1-9][0-9]{0,4}/[a-zA-Z0-9_]+")) {
            throw new IllegalArgumentException("Use a loopback JDBC URL with explicit port and database");
        }

        // No create-drop, clean or reuse of an existing application schema.
        try (var c = DriverManager.getConnection(url, user, password); var st = c.createStatement()) {
            if (c.getMetaData().getDatabaseMajorVersion() != 17) {
                throw new IllegalStateException("This contract requires PostgreSQL 17");
            }
            try (var rs = st.executeQuery("""
                    SELECT 1 FROM pg_namespace
                    WHERE nspname NOT IN ('public','information_schema') AND nspname !~ '^pg_'
                    UNION ALL
                    SELECT 1 FROM pg_class WHERE relnamespace='public'::regnamespace
                    """)) {
                if (rs.next()) throw new IllegalStateException("Refusing nonempty test database");
            }
            st.execute("CREATE SCHEMA regression");
        }
        var config = new HikariConfig();
        config.setJdbcUrl(url);
        config.setUsername(user);
        config.setPassword(password);
        config.setSchema("regression");
        config.setMaximumPoolSize(2);
        config.setConnectionTimeout(1500);
        return new HikariDataSource(config);
    }

    @Bean Writer writer(JdbcTemplate jdbc) { return new Writer(jdbc); }
    @Bean Batch batch(Writer writer) { return new Batch(writer); }

    static class InvalidQuantity extends Exception {}

    static class Writer {
        private final JdbcTemplate jdbc;
        Writer(JdbcTemplate jdbc) { this.jdbc = jdbc; }

        public void viaSelf(long id, int qty) { this.write(id, qty); }

        private void headerAndFirstLine(long id) {
            jdbc.update("insert into order_header values (?,?)", id,
                    TransactionSynchronizationManager.isActualTransactionActive());
            jdbc.update("insert into order_line values (?,1,1)", id);
        }

        @Transactional
        public void write(long id, int qty) {
            headerAndFirstLine(id);
            jdbc.update("insert into order_line values (?,2,?)", id, qty);
        }

        @Transactional
        public void checked(long id) throws InvalidQuantity {
            headerAndFirstLine(id);
            throw new InvalidQuantity();
        }

        @Transactional(rollbackFor = InvalidQuantity.class)
        public void guarded(long id) throws InvalidQuantity {
            checked(id);
        }
    }

    static class Batch {
        private final Writer writer;
        Batch(Writer writer) { this.writer = writer; }
        public void one(long id, int qty) { writer.write(id, qty); }

        @Transactional
        public void catchInner(long id) {
            try { writer.guarded(id); }
            catch (InvalidQuantity expected) { /* The participating transaction is rollback-only. */ }
        }
    }
}
