package library;

import jakarta.persistence.*;
import java.util.*;
import java.util.function.Consumer;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;
import org.hibernate.resource.jdbc.spi.StatementInspector;
import org.junit.jupiter.api.*;
import org.springframework.data.jpa.repository.support.SimpleJpaRepository;
import org.springframework.data.jpa.repository.support.JpaRepositoryFactory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import static org.junit.jupiter.api.Assertions.*;

class OrdersTest {
    @Embeddable
    public static class LineKey implements java.io.Serializable {
        Long purchaseId;
        int lineNo;
        public LineKey() {}
        LineKey(Long id, int number) { purchaseId = id; lineNo = number; }
        @Override public boolean equals(Object other) {
            return other instanceof LineKey k && lineNo == k.lineNo
                && Objects.equals(purchaseId, k.purchaseId);
        }
        @Override public int hashCode() { return Objects.hash(purchaseId, lineNo); }
    }
    
    @Entity
    public static class OrderLine {
        @EmbeddedId LineKey id;
        @MapsId("purchaseId")
        @ManyToOne(fetch = FetchType.LAZY, optional = false)
        @JoinColumn(name = "purchase_id")
        Purchase purchase;
        protected OrderLine() {}
    }
    @Embeddable public static class Address {
        String city;
        String postal;
        public Address() {}
        Address(String city, String postal) { this.city = city; this.postal = postal; }
    }
    @Entity(name="AuditRow") public static class AuditRow {
        @Id Long id;
        String title;
        String updatedBy;
        java.time.Instant createdAt;
        static final ThreadLocal<String> actor = new ThreadLocal<>();
        @PrePersist void created() { createdAt = java.time.Instant.now(); updatedBy = actor.get(); }
        @PreUpdate void edited() { updatedBy = actor.get(); }
    }
    @Entity(name="Student") public static class Student { @Id Long id; }
    @Entity(name="Course") public static class Course { @Id Long id; }
    @Entity(name="Enrollment")
    @Table(uniqueConstraints=@UniqueConstraint(columnNames={"student_id","course_id"}))
    public static class Enrollment {
        @Id Long id;
        @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="student_id") Student student;
        @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="course_id") Course course;
        java.time.LocalDate enrolledOn;
    }
    @Entity(name="Customer") @Table(name="customers")
    public static class Customer {
        @Embedded
        @AttributeOverride(name="city", column=@Column(name="home_city"))
        @AttributeOverride(name="postal", column=@Column(name="home_postal"))
        Address home;
        @Embedded
        @AttributeOverride(name="city", column=@Column(name="work_city"))
        @AttributeOverride(name="postal", column=@Column(name="work_postal"))
        Address work;
        @Id Long id;
        String name;
        public Customer() {}
    }
    interface Purchases extends JpaRepository<Purchase, Long> {
        org.springframework.data.domain.Slice<Purchase> findByStatusOrderByIdAsc(String status, org.springframework.data.domain.Pageable page);
        org.springframework.data.domain.Page<Purchase> findAllByStatusOrderByIdAsc(String status, org.springframework.data.domain.Pageable page);
        List<Purchase> findByStatusOrderByIdAsc(String status);
        @Query("select p from Purchase p where p.status = :s order by p.id")
        List<Purchase> byState(@Param("s") String state);
        @Query(value = "select * from purchases where status = :s order by id", nativeQuery = true)
        List<Purchase> bySql(@Param("s") String state);
    }
    @Entity(name="Purchase") @Table(name="purchases")
    public static class Purchase {
        @Id Long id;
        @Version Long version;
        String status;
        java.time.LocalDate created;
        @ElementCollection List<String> payments = new ArrayList<>();
        BigDecimal total;
        @ManyToOne(fetch=FetchType.LAZY) Customer customer;
        @OneToMany(mappedBy="purchase", cascade=CascadeType.ALL, orphanRemoval=true)
        List<Line> lines = new ArrayList<>();
        public Purchase() {}
        Purchase(long id) { this.id = id; status = "new"; }
        void addLine(Line line) {
            lines.add(line);
            line.purchase = this;
        }
    }
    @Entity(name="Line") @Table(name="purchase_lines")
    public static class Line {
        @Id Long id;
        @ManyToOne(fetch=FetchType.LAZY)
        @JoinColumn(name="purchase_id")
        Purchase purchase;
        public Line() {}
        Line(long id) { this.id = id; }
    }
    final List<String> sql = new ArrayList<>();
    SessionFactory factory;
    void tx(Consumer<EntityManager> work) {
        try (var em = factory.createEntityManager()) {
            var t = em.getTransaction();
            t.begin();
            try { work.accept(em); t.commit(); }
            finally { if (t.isActive()) t.rollback(); }
        }
    }
    @BeforeEach void setup() {
        factory = new Configuration().addAnnotatedClass(Purchase.class).addAnnotatedClass(Line.class)
            .addAnnotatedClass(Customer.class)
            .addAnnotatedClass(OrderLine.class).addAnnotatedClass(AuditRow.class)
            .addAnnotatedClass(Student.class).addAnnotatedClass(Course.class).addAnnotatedClass(Enrollment.class)
            .setProperty("hibernate.connection.url", "jdbc:h2:mem:" + UUID.randomUUID())
            .setProperty("hibernate.hbm2ddl.auto", "create-drop")
            .setProperty("hibernate.query.fail_on_pagination_over_collection_fetch", "true")
            .setStatementInspector((StatementInspector) statement -> { sql.add(statement); return statement; })
            .buildSessionFactory();
        tx(em -> {
            for (long i = 1; i <= 3; i++) {
                Purchase p = new Purchase(i);
                for (int j = 0; j < i - 1; j++) p.addLine(new Line(i * 10 + j));
                em.persist(p);
            }
        });
        sql.clear();
    }
    @AfterEach void close() { if (factory != null) factory.close(); }
    List<Integer> sizes(String from) {
        sql.clear();
        List<Integer> counts = new ArrayList<>();
        tx(em -> em.createQuery("select p from Purchase p " + from + " order by p.id", Purchase.class)
            .getResultList().forEach(p -> counts.add(p.lines.size())));
        return counts;
    }
    @Test void owningSide() {
        tx(em -> {
            var order = new Purchase(4);
            order.lines.add(new Line(40));
            order.addLine(new Line(41));
            em.persist(order);
        });
        tx(em -> {
            assertNull(em.createNativeQuery("select purchase_id from purchase_lines where id=40").getSingleResult());
            assertEquals(4L, ((Number) em.createNativeQuery("select purchase_id from purchase_lines where id=41").getSingleResult()).longValue());
            var p = em.find(Purchase.class, 4L);
            assertFalse(factory.getPersistenceUnitUtil().isLoaded(p, "lines"));
            assertEquals(List.of(41L), p.lines.stream().map(l -> l.id).toList());
        });
    }
    record Detail(Long id, List<Long> lines) {}
    @Test void lazyAndGraph() {
        Purchase detached;
        try (var em = factory.createEntityManager()) {
            detached = em.find(Purchase.class, 2L);
        }
        assertThrows(org.hibernate.LazyInitializationException.class, detached.lines::size);
        for (String hint : List.of("jakarta.persistence.fetchgraph", "jakarta.persistence.loadgraph")) {
            sql.clear();
            Detail dto;
            try (var em = factory.createEntityManager()) {
                var graph = em.createEntityGraph(Purchase.class);
                graph.addAttributeNodes("lines");
                var p = em.find(Purchase.class, 2L, Map.of(hint, graph));
                assertTrue(factory.getPersistenceUnitUtil().isLoaded(p, "lines"));
                dto = new Detail(p.id, p.lines.stream().map(l -> l.id).toList());
            }
            assertEquals(new Detail(2L, List.of(20L)), dto);
            assertEquals(1, sql.size());
        }
    }
    @Test void newnessAndFlush() {
        var p = new Purchase(4);
        tx(em -> {
            var repo = new SimpleJpaRepository<>(Purchase.class, em);
            var edited = em.find(Purchase.class, 1L);
            edited.status = "paid";
            sql.clear();
            assertNull(p.version);
            assertSame(p, repo.save(p));
            assertTrue(sql.isEmpty(), sql::toString);
            repo.saveAndFlush(new Purchase(5));
            assertEquals(2, sql.stream().filter(s -> s.startsWith("insert into purchases")).count());
            assertEquals(1, sql.stream().filter(s -> s.startsWith("update purchases")).count());
        });
        tx(em -> {
            var repo = new SimpleJpaRepository<>(Purchase.class, em);
            assertNotNull(p.version);
            assertNotSame(p, repo.save(p));
            var assigned = new Line(999);
            assertNotSame(assigned, new SimpleJpaRepository<>(Line.class, em).save(assigned));
        });
    }
    @Test void orphanAndParentRemoval() {
        tx(em -> {
            var p = em.find(Purchase.class, 3L);
            var line = em.find(Line.class, 30L);
            assertTrue(p.lines.remove(line));
            line.purchase = null;
        });
        tx(em -> {
            assertNull(em.find(Line.class, 30L));
            assertNotNull(em.find(Line.class, 31L));
            em.remove(em.find(Purchase.class, 3L));
        });
        tx(em -> assertNull(em.find(Line.class, 31L)));
    }
    @Test void jpqlAndClear() {
        tx(em -> {
            var first = em.find(Purchase.class, 1L);
            assertSame(first, em.find(Purchase.class, 1L));
            assertEquals(1, sql.size());
            assertSame(first, em.createQuery("select p from Purchase p where p.id = :id", Purchase.class)
                .setParameter("id", 1L).getSingleResult());
            assertEquals(2, sql.size());
            em.clear();
            assertNotSame(first, em.find(Purchase.class, 1L));
            assertEquals(3, sql.size());
        });
    }
    @Test void staleBulkUpdate() {
        tx(em -> {
            var p = em.find(Purchase.class, 1L);
            em.flush();
            int count = em.createQuery("update Purchase p set p.status = 'paid', p.version = p.version + 1 where p.id = :id and p.status = 'new'")
                .setParameter("id", 1L).executeUpdate();
            assertEquals(1, count);
            assertEquals("new", em.find(Purchase.class, 1L).status);
            em.clear();
            assertEquals("paid", em.find(Purchase.class, 1L).status);
        });
    }
    @Test void guardedStock() {
        tx(em -> {
            em.createNativeQuery("create table stock (sku varchar primary key, available int)").executeUpdate();
            em.createNativeQuery("insert into stock values ('A', 1)").executeUpdate();
        });
        for (int remaining : List.of(1, 0)) {
            tx(em -> assertEquals(remaining, em.createNativeQuery(
                "update stock set available = available - 1 where sku = ? and available > 0")
                .setParameter(1, "A").executeUpdate()));
        }
    }
    @Test void repositoryMethods() {
        tx(em -> {
            var repo = new JpaRepositoryFactory(em).getRepository(Purchases.class);
            for (var rows : List.of(repo.findByStatusOrderByIdAsc("new"), repo.byState("new"), repo.bySql("new"))) {
                assertEquals(List.of(1L,2L,3L), rows.stream().map(p -> p.id).toList());
            }
        });
    }
    @Test void projection() {
        tx(em -> {
            Customer customer = new Customer();
            customer.id = 42L;
            customer.name = "Ada";
            em.persist(customer);
            var order = new Purchase(7);
            order.total = new BigDecimal("42.00");
            order.customer = customer;
            em.persist(order);
            em.persist(new Purchase(8));
        });
        sql.clear();
        tx(em -> {
            var results = em.createQuery("select new library.Summary(p.id, c.name, p.total) from Purchase p left join p.customer c order by p.id", Summary.class).getResultList();
            assertEquals(new Summary(7L, "Ada", new BigDecimal("42.00")), results.get(3));
            assertEquals(new Summary(8L, null, null), results.get(4));
            assertEquals(1, sql.size());
            assertFalse(sql.getFirst().contains("status"));
            assertFalse(sql.getFirst().contains("purchase_lines"));
        });
    }
    @Test void sliceVersusPage() {
        tx(em -> {
            var repo = new JpaRepositoryFactory(em).getRepository(Purchases.class);
            var page = org.springframework.data.domain.PageRequest.of(0, 2);
            sql.clear();
            var slice = repo.findByStatusOrderByIdAsc("new", page);
            assertTrue(slice.hasNext());
            assertEquals(2, slice.getNumberOfElements());
            assertEquals(1, sql.size());
            sql.clear();
            assertEquals(3, repo.findAllByStatusOrderByIdAsc("new", page).getTotalElements());
            assertEquals(2, sql.size());
            assertTrue(sql.getLast().contains("count("));
        });
    }
    @Test void referenceOnly() {
        tx(em -> {
            var c = new Customer();
            c.id = 7L;
            c.name = "Ada";
            em.persist(c);
        });
        tx(em -> {
            var repo = new SimpleJpaRepository<>(Customer.class, em);
            sql.clear();
            var p = new Purchase(4);
            p.customer = repo.getReferenceById(7L);
            assertTrue(sql.isEmpty());
            em.persist(p);
            em.flush();
            assertEquals(1, sql.size());
            assertTrue(repo.findById(999L).isEmpty());
        });
        tx(em -> {
            var missing = em.getReference(Customer.class, 999L);
            assertThrows(org.hibernate.ObjectNotFoundException.class, () -> org.hibernate.Hibernate.initialize(missing));
        });
    }
    @Test void querySpaceFlush() {
        for (var mode : FlushModeType.values()) {
            tx(em -> {
                em.setFlushMode(mode);
                var p = em.find(Purchase.class, 1L);
                p.status = mode.name();
                sql.clear();
                em.createQuery("select count(c) from Customer c", Long.class).getSingleResult();
                assertEquals(1, sql.size());
                var count = em.createQuery("select count(p) from Purchase p where p.status = :s", Long.class)
                    .setParameter("s", mode.name()).getSingleResult();
                assertEquals(mode == FlushModeType.AUTO ? 1L : 0L, count);
                if (mode == FlushModeType.AUTO) assertTrue(sql.get(1).startsWith("update"));
            });
        }
    }
    @Test void twoBags() {
        tx(em -> {
            var p = em.find(Purchase.class, 3L);
            p.payments.addAll(List.of("card", "bank", "voucher"));
        });
        try (var em = factory.createEntityManager()) {
            var ex = assertThrows(IllegalArgumentException.class, () -> em.createQuery(
                "select p from Purchase p left join fetch p.lines left join fetch p.payments", Purchase.class).getResultList());
            assertInstanceOf(org.hibernate.loader.MultipleBagFetchException.class, ex.getCause());
        }
        tx(em -> {
            sql.clear();
            var p = em.createQuery("select p from Purchase p left join fetch p.lines where p.id=3", Purchase.class).getSingleResult();
            var again = em.createQuery("select p from Purchase p left join fetch p.payments where p.id=3", Purchase.class).getSingleResult();
            assertSame(p, again);
            assertEquals(2, p.lines.size());
            assertEquals(3, p.payments.size());
            assertEquals(2, sql.size());
        });
    }
    static List<Long> search(EntityManager em, Long customer, java.time.LocalDate since, String status) {
        var cb = em.getCriteriaBuilder();
        var query = cb.createQuery(Long.class);
        var p = query.from(Purchase.class);
        var terms = new ArrayList<jakarta.persistence.criteria.Predicate>();
        if (customer != null) terms.add(cb.equal(p.get("customer").get("id"), customer));
        if (since != null) terms.add(cb.greaterThanOrEqualTo(p.get("created"), since));
        if (status != null) terms.add(cb.equal(p.get("status"), status));
        query.select(p.get("id")).where(terms.toArray(jakarta.persistence.criteria.Predicate[]::new))
            .orderBy(cb.asc(p.get("id")));
        return em.createQuery(query).getResultList();
    }
    @Test void optionalFilters() {
        var date = java.time.LocalDate.of(2026, 1, 2);
        tx(em -> {
            var c = new Customer();
            c.id = 7L;
            em.persist(c);
            var p = em.find(Purchase.class, 2L);
            p.customer = c;
            p.created = date;
            p.status = "paid";
            assertEquals(List.of(1L,2L,3L), search(em,null,null,null));
            assertEquals(List.of(2L), search(em,7L,date,"paid"));
            assertTrue(search(em,7L,date.plusDays(1),null).isEmpty());
            assertEquals(List.of(1L,3L), search(em,null,null,"new"));
        });
    }
    @Test void enrollment() {
        tx(em -> {
            var student = new Student();
            student.id = 1L;
            var course = new Course();
            course.id = 2L;
            em.persist(student);
            em.persist(course);
        });
        Consumer<EntityManager> add = em -> {
            for (long id : List.of(10L,11L)) {
                var row = new Enrollment();
                row.id = id;
                row.student = em.getReference(Student.class, 1L);
                row.course = em.getReference(Course.class, 2L);
                row.enrolledOn = java.time.LocalDate.of(2026,1,1);
                em.persist(row);
                em.flush();
            }
        };
        assertThrows(org.hibernate.exception.ConstraintViolationException.class, () -> tx(add));
        tx(em -> assertEquals(0L, em.createQuery("select count(e) from Enrollment e", Long.class).getSingleResult()));
    }
    @Test void cacheControl() {
        var stats = factory.getStatistics();
        stats.setStatisticsEnabled(true);
        stats.clear();
        tx(em -> {
            assertSame(em.find(Purchase.class, 1L), em.find(Purchase.class, 1L));
            assertEquals(1, sql.size());
        });
        tx(em -> assertNotNull(em.find(Purchase.class, 1L)));
        assertEquals(2, sql.size());
        assertEquals(0, stats.getSecondLevelCacheHitCount());
        assertEquals(0, stats.getQueryCacheHitCount());
    }
    @Test void restartChunk() {
        tx(em -> em.createNativeQuery("create table checkpoint (last_id bigint)").executeUpdate());
        for (long end : List.of(103L,203L)) {
            tx(em -> {
                for (long i = end - 99; i <= end; i++) {
                    var p = new Purchase(i);
                    em.persist(p);
                    if ((end - i) % 25 == 0) {
                        em.flush();
                        em.clear();
                        assertFalse(em.contains(p));
                    }
                }
                em.createNativeQuery("insert into checkpoint values (?)").setParameter(1,end).executeUpdate();
            });
        }
        assertThrows(IllegalStateException.class, () -> tx(em -> {
            em.persist(new Purchase(204));
            em.flush();
            em.clear();
            throw new IllegalStateException("interrupted");
        }));
        tx(em -> {
            assertEquals(203L, ((Number)em.createNativeQuery("select max(last_id) from checkpoint").getSingleResult()).longValue());
            assertNull(em.find(Purchase.class,204L));
            em.persist(new Purchase(204));
        });
        tx(em -> assertEquals(204L,em.createQuery("select count(p) from Purchase p", Long.class).getSingleResult()));
    }
    @Test void cursorTies() {
        var date = java.time.LocalDate.of(2026,1,2);
        tx(em -> {
            for (long i : List.of(1L,2L,3L)) em.find(Purchase.class,i).created = date;
            var first = em.createQuery("select p.id from Purchase p order by p.created desc, p.id desc", Long.class)
                .setMaxResults(2).getResultList();
            assertEquals(List.of(3L,2L), first);
        });
        tx(em -> {
            var newest = new Purchase(4);
            newest.created = date.plusDays(1);
            em.persist(newest);
            String order = " order by p.created desc, p.id desc";
            assertEquals(List.of(2L,1L), em.createQuery("select p.id from Purchase p" + order, Long.class)
                .setFirstResult(2).setMaxResults(2).getResultList());
            assertEquals(List.of(1L), em.createQuery("select p.id from Purchase p where p.created < :day or (p.created = :day and p.id < :id)" + order, Long.class)
                .setParameter("day",date).setParameter("id",2L).setMaxResults(2).getResultList());
        });
    }
    @Test void committedButStale() {
        tx(a -> {
            var p = a.find(Purchase.class, 1L);
            tx(b -> b.find(Purchase.class,1L).status = "paid");
            assertEquals("new", a.find(Purchase.class,1L).status);
            assertEquals("paid", a.createQuery("select p.status from Purchase p where p.id=1",String.class).getSingleResult());
            a.refresh(p);
            assertEquals("paid", p.status);
        });
    }
    @Test void collectionStrategies() {
        for (boolean subselect : List.of(false,true)) {
            sql.clear();
            tx(em -> {
                var session = em.unwrap(org.hibernate.Session.class);
                session.setFetchBatchSize(subselect ? 0 : 2);
                session.setSubselectFetchingEnabled(subselect);
                var rows = em.createQuery("select p from Purchase p order by p.id", Purchase.class).getResultList();
                assertEquals(List.of(0,1,2),rows.stream().map(p -> p.lines.size()).toList());
                assertEquals(subselect ? 2 : 3,sql.size(),sql::toString);
            });
        }
    }
    @Test void optionalJoin() {
        tx(em -> {
            String select = "select p.id from Purchase p ";
            String order = " order by p.id";
            assertEquals(List.of(2L,3L,3L), em.createQuery(select + "join p.lines l" + order,Long.class).getResultList());
            assertEquals(List.of(1L,2L,3L), em.createQuery(select + "left join p.lines l on l.id=30" + order,Long.class).getResultList());
            assertEquals(List.of(3L), em.createQuery(select + "left join p.lines l where l.id=30" + order,Long.class).getResultList());
            assertEquals(List.of(1L,2L,3L), em.createQuery("select distinct p.id from Purchase p left join p.lines l" + order,Long.class).getResultList());
        });
    }
    @Test void partialMerge() {
        tx(em -> em.find(Purchase.class,1L).total = new BigDecimal("42.00"));
        tx(em -> {
            var p = em.find(Purchase.class,1L);
            var partial = new Purchase(1);
            partial.version = p.version;
            partial.status = "paid";
            assertNull(em.merge(partial).total);
            em.refresh(p);
            assertEquals(new BigDecimal("42.00"),p.total);
            p.status = "paid";
        });
        tx(em -> {
            var p = em.find(Purchase.class,1L);
            assertEquals("paid",p.status);
            assertEquals(new BigDecimal("42.00"),p.total);
        });
    }
    @Test void embeddedKeys() {
        tx(em -> {
            Customer c = new Customer();
            c.id = 1L;
            c.home = new Address("Pune","411001");
            c.work = new Address("Mumbai","400001");
            em.persist(c);
            for (long id : List.of(1L,2L)) {
                OrderLine line = new OrderLine();
                line.id = new LineKey(null, 2);
                line.purchase = em.find(Purchase.class,id);
                em.persist(line);
                em.flush();
                assertEquals(new LineKey(id,2),line.id);
            }
        });
        tx(em -> {
            var c = em.find(Customer.class,1L);
            assertEquals("Pune",c.home.city);
            assertEquals("400001",c.work.postal);
            assertNotNull(em.find(OrderLine.class,new LineKey(2L,2)));
            assertNotNull(em.find(OrderLine.class,new LineKey(1L,2)));
        });
    }
    @Test void readOnlyAndDml() {
        tx(em -> {
            em.unwrap(org.hibernate.Session.class).setDefaultReadOnly(true);
            var p = em.find(Purchase.class,1L);
            p.status = "ignored";
            em.flush();
            assertEquals(1,sql.size());
            assertEquals(1,em.createQuery("update Purchase p set p.status='direct' where p.id=1").executeUpdate());
        });
        tx(em -> assertEquals("direct",em.find(Purchase.class,1L).status));
    }
    @Test void reloadOrDetach() {
        tx(em -> {
            var a = em.find(Purchase.class,1L);
            var b = em.find(Purchase.class,2L);
            a.status = "draft";
            b.status = "review";
            em.detach(a);
            em.refresh(b);
            assertFalse(em.contains(a));
            assertTrue(em.contains(b));
            assertEquals("new",b.status);
            b.status = "ready";
            em.clear();
            assertFalse(em.contains(b));
        });
        tx(em -> assertEquals(3L,em.createQuery("select count(p) from Purchase p where p.status='new'", Long.class).getSingleResult()));
    }
    @Test void callbackBypass() {
        try {
            AuditRow.actor.set("Ada");
            tx(em -> {
                var doc = new AuditRow();
                doc.id = 1L;
                doc.title = "original";
                em.persist(doc);
            });
            var times = new ArrayList<java.time.Instant>();
            AuditRow.actor.set("Ben");
            tx(em -> {
                var doc = em.find(AuditRow.class,1L);
                assertEquals("Ada",doc.updatedBy);
                times.add(doc.createdAt);
                doc.title = "changed";
            });
            AuditRow.actor.set("job");
            tx(em -> em.createQuery("update AuditRow d set d.title='bulk'").executeUpdate());
            tx(em -> {
                var doc = em.find(AuditRow.class,1L);
                assertEquals("bulk",doc.title);
                assertEquals("Ben",doc.updatedBy);
                assertEquals(times.getFirst(),doc.createdAt);
            });
        } finally { AuditRow.actor.remove(); }
    }
    @Test void externalUpdate() {
        tx(em -> {
            var p = em.find(Purchase.class,1L);
            tx(other -> other.createNativeQuery("update purchases set status='paid' where id=1").executeUpdate());
            factory.getCache().evict(Purchase.class,1L);
            assertEquals("new",em.find(Purchase.class,1L).status);
            tx(fresh -> assertEquals("paid",fresh.find(Purchase.class,1L,
                Map.of("jakarta.persistence.cache.retrieveMode",CacheRetrieveMode.BYPASS)).status));
            em.refresh(p);
            assertEquals("paid",p.status);
        });
    }
    @Test void exportAndSort() {
        tx(em -> {
            em.createQuery("update Purchase p set p.total=42").executeUpdate();
            var ids = em.createQuery("select p.id from Purchase p where p.status=:status order by p.total desc, p.id asc",Long.class)
                .setParameter("status","new").getResultList();
            assertEquals(List.of(1L,2L,3L),ids);
            var page = em.createQuery("select p.id, p.status from Purchase p where p.id > :last and p.id <= :upper order by p.id",Object[].class)
                .setParameter("last",1L).setParameter("upper",3L).setMaxResults(500).getResultList();
            assertEquals(List.of(2L,3L),page.stream().map(x -> x[0]).toList());
        });
    }
    @Test void lockOrder() {
        for (long source : List.of(1L,3L)) {
            long target = source == 1L ? 3L : 1L;
            tx(em -> {
                sql.clear();
                for (long id : List.of(Math.min(source,target),Math.max(source,target))) {
                    em.find(Purchase.class,id,LockModeType.PESSIMISTIC_WRITE);
                }
                assertEquals(2,sql.size());
                assertTrue(sql.stream().allMatch(s -> s.contains("for update")),sql::toString);
            });
        }
    }
    @Test void fetchPlan() {
        assertEquals(List.of(0,1,2), sizes(""));
        assertEquals(4, sql.size(), sql::toString);
        assertEquals(List.of(0,1,2), sizes("left join fetch p.lines"));
        assertEquals(1, sql.size());
        assertEquals(List.of(1,2), sizes("join fetch p.lines"));
        assertEquals(1, sql.size());
    }
    @Test void identityAndDirtyChecking() {
        tx(em -> {
            var repo = new SimpleJpaRepository<>(Purchase.class, em);
            var p = repo.findById(2L).orElseThrow();
            assertSame(p, em.find(Purchase.class, 2L));
            assertEquals(1, sql.size());
            p.status = "paid";
            em.flush();
            assertTrue(sql.getLast().startsWith("update purchases"));
            em.detach(p);
            p.status = "ignored";
        });
        tx(em -> assertEquals("paid", em.find(Purchase.class, 2L).status));
    }
    @Test void statesAndMerge() {
        var p = new Purchase(4);
        tx(em -> {
            assertFalse(em.contains(p));
            em.persist(p);
            assertTrue(em.contains(p));
        });
        p.status = "approved";
        tx(em -> {
            var copy = em.merge(p);
            assertNotSame(p, copy);
            assertFalse(em.contains(p));
            assertTrue(em.contains(copy));
            p.status = "ignored";
            assertEquals("approved", copy.status);
        });
        tx(em -> {
            var managed = em.find(Purchase.class, 4L);
            assertEquals("approved", managed.status);
            em.remove(managed);
            assertFalse(em.contains(managed));
        });
        tx(em -> assertNull(em.find(Purchase.class, 4L)));
    }
    @Test void flushedThenRolledBack() {
        try (var em = factory.createEntityManager()) {
            em.getTransaction().begin();
            em.persist(new Purchase(4));
            em.flush();
            assertTrue(sql.getLast().startsWith("insert into purchases"));
            em.getTransaction().rollback();
        }
        tx(em -> assertNull(em.find(Purchase.class, 4L)));
    }
    @Test void competingEditors() {
        try (var a = factory.createEntityManager(); var b = factory.createEntityManager()) {
            a.getTransaction().begin();
            b.getTransaction().begin();
            var first = a.find(Purchase.class, 1L);
            var second = b.find(Purchase.class, 1L);
            assertEquals(first.version, second.version);
            first.status = "paid";
            second.status = "cancelled";
            a.getTransaction().commit();
            assertThrows(OptimisticLockException.class, b::flush);
            assertTrue(sql.getLast().contains("where id=? and version=?"), sql::toString);
            b.getTransaction().rollback();
        }
        tx(em -> {
            var row = em.find(Purchase.class, 1L);
            assertEquals("paid", row.status);
            assertEquals(1L, row.version);
        });
    }
    @Test void page() {
        tx(em -> {
            var ids = em.createQuery("select p.id from Purchase p order by p.id desc", Long.class)
                .setMaxResults(2).getResultList();
            var rows = em.createQuery("select p from Purchase p left join fetch p.lines where p.id in :ids", Purchase.class)
                .setParameter("ids", ids).getResultList();
            var byId = new HashMap<Long,Purchase>();
            rows.forEach(p -> byId.put(p.id, p));
            assertEquals(List.of(3L,2L), ids);
            assertEquals(List.of(2,1), ids.stream().map(id -> byId.get(id).lines.size()).toList());
            assertEquals(2, sql.size());
        });
    }
}
