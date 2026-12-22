package library;

import jakarta.persistence.*;
import java.util.*;
import org.hibernate.cfg.Configuration;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ShapesTest {
    @Entity(name="Payment0") @Inheritance(strategy=InheritanceType.SINGLE_TABLE)
    public static abstract class Payment0 { @Id Long id; int amount; }
    @Entity(name="Card0") public static class Card0 extends Payment0 { String authCode; }
    @Entity(name="Bank0") public static class Bank0 extends Payment0 { String mandate; }
    @Entity(name="Payment1") @Inheritance(strategy=InheritanceType.JOINED)
    public static abstract class Payment1 { @Id Long id; int amount; }
    @Entity(name="Card1") public static class Card1 extends Payment1 { String authCode; }
    @Entity(name="Bank1") public static class Bank1 extends Payment1 { String mandate; }
    @Entity(name="Payment2") @Inheritance(strategy=InheritanceType.TABLE_PER_CLASS)
    public static abstract class Payment2 { @Id Long id; int amount; }
    @Entity(name="Card2") public static class Card2 extends Payment2 { String authCode; }
    @Entity(name="Bank2") public static class Bank2 extends Payment2 { String mandate; }
    @Test void polymorphicQueries() {
        var sql = new ArrayList<String>();
        var cfg = new Configuration()
            .setProperty("hibernate.connection.url", "jdbc:h2:mem:shapes")
            .setProperty("hibernate.hbm2ddl.auto", "create-drop")
            .setStatementInspector(statement -> { sql.add(statement.toLowerCase(Locale.ROOT)); return statement; });
        for (var type : ShapesTest.class.getDeclaredClasses()) cfg.addAnnotatedClass(type);
        try (var factory = cfg.buildSessionFactory(); var em = factory.createEntityManager()) {
            for (int i = 0; i < 3; i++) {
                sql.clear();
                em.createQuery("from Payment" + i, Object.class).getResultList();
                assertEquals(1, sql.size());
                var statement = sql.getFirst();
                assertEquals(i == 1, statement.contains(" join "), statement);
                assertEquals(i == 2, statement.contains(" union all "), statement);
            }
        }
    }
}
