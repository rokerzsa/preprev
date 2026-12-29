# JPA and Hibernate · Relationships and mappings

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 8 · JPA-009](#jpa-009) · [Rank 13 · JPA-010](#jpa-010) · [Rank 22 · JPA-011](#jpa-011) · [Rank 25 · JPA-012](#jpa-012) · [Rank 30 · JPA-013](#jpa-013) · [Rank 35 · JPA-014](#jpa-014) · [Rank 41 · JPA-015](#jpa-015) · [Rank 45 · JPA-016](#jpa-016)

## JPA-009

An order lists a new line in memory but its foreign key is null. Which side owns the relationship and how should addLine maintain it?

*Rank 8 · Relationships and mappings · Code · Medium*

> [!success]- Interview answer
>
> In a bidirectional one-to-many mapping with the foreign key in the line table, Line.purchase owns that key. Purchase.lines uses mappedBy to name the owning Java attribute. I’d update both sides in one method so the database mapping and the in-memory graph agree.

> [!example]- Reasoning and worked example
>
> ~~~java
> // Purchase
> @OneToMany(mappedBy = "purchase", cascade = CascadeType.ALL, orphanRemoval = true)
> List<Line> lines = new ArrayList<>();
>
> void addLine(Line line) {
>     if (line.purchase != null) throw new IllegalArgumentException("Line already has an owner");
>     lines.add(line);
>     line.purchase = this;
> }
>
> // Line
> @ManyToOne(fetch = FetchType.LAZY)
> @JoinColumn(name = "purchase_id")
> Purchase purchase;
> ~~~
>
> Add line 20 to purchase 2 using only lines.add. With cascade persist and a nullable purchase_id the child can be inserted with a null key. A fresh reload then finds no associated line. Call addLine with an unowned line and the inserted key is 2. The helper rejects a second owner because these lines use orphan removal. In a schema requiring an owner, make the foreign key non-null so an incomplete write fails.

> [!question]- Interviewer follow-ups
>
> **Why does cascade not set the foreign key?** Cascade propagates operations to related objects. The owning attribute supplies the association value.
>
> **Is mappedBy the database column name?** No. It names the Java association on the other side.
>
> **Why maintain the inverse side at all?** Business logic can read the collection before a reload. Both views of the relationship should agree.

> [!hint]- Quick revision
>
> Locate the foreign key, identify its owning attribute and maintain both object references.
>
> **Search terms** · mappedBy, JoinColumn, owning side, bidirectional
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-018](<03 - JPA and Hibernate Fetching and query performance.md#jpa-018>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-010

How do cascade PERSIST, cascade REMOVE and orphanRemoval differ when a line leaves an order or the whole order is deleted?

*Rank 13 · Relationships and mappings · Compare · Medium*

> [!success]- Interview answer
>
> Cascade PERSIST propagates persisting the parent to eligible children. Cascade REMOVE propagates removing the parent. Orphan removal targets a privately owned child that is no longer associated with its parent, even when the parent stays. I’d choose it when the child has no independent lifecycle.

> [!example]- Reasoning and worked example
>
> ~~~java
> // Purchase.lines uses cascade ALL and orphanRemoval = true.
> var p = em.find(Purchase.class, 3L);
> var line = p.lines.stream()
>     .filter(candidate -> Objects.equals(candidate.id, 30L))
>     .findFirst().orElseThrow();
> p.lines.remove(line);
> line.purchase = null;
> ~~~
>
> Purchase 3 starts with lines 30 and 31. Resolve line 30 from that purchase so a line belonging to another order cannot be changed here. Commit and reload in a fresh context. Line 30 has been deleted, while purchase 3 and line 31 remain. Delete purchase 3 in the next transaction and line 31 disappears too. With only cascade REMOVE, unlinking a child while keeping the parent does not itself ask JPA to delete the child.

> [!question]- Interviewer follow-ups
>
> **Is explicit REMOVE also required with orphanRemoval on this relationship?** No. Removing the managed parent also removes its privately owned children under orphan-removal semantics.
>
> **Why avoid this for shared products?** Removing an order should not delete a product that other orders reference.
>
> **Does a database ON DELETE CASCADE cover unlinking?** It acts when the referenced row is deleted. Removing a child from a collection is a different event.

> [!hint]- Quick revision
>
> Ask whether the parent is being persisted, the parent is being deleted or only the link is disappearing.
>
> **Search terms** · cascade PERSIST, REMOVE, orphanRemoval, child lifecycle
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-009](<02 - JPA and Hibernate Relationships and mappings.md#jpa-009>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-011

How do IDENTITY, SEQUENCE and application-assigned UUIDs affect insert timing, batching and index locality?

*Rank 22 · Relationships and mappings · Compare · Medium*

> [!success]- Interview answer
>
> IDENTITY obtains the identifier from an insert. A sequence can supply identifiers before the insert and can allocate ranges. An application can assign a UUID without consulting the database. Knowing the ID early gives Hibernate room to defer and group writes, but no ID proves the transaction committed.

> [!example]- Reasoning and worked example
>
> ~~~java
> // Ticket
> @Id @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ids")
> @SequenceGenerator(name = "ids", sequenceName = "ticket_seq", allocationSize = 50)
> Long id;
>
> // Receipt
> @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
> Long id;
> ~~~
>
> Inside active transactions the fixture assigns Ticket IDs before any batched insert submission. Persisting one Receipt executes an individual insert immediately and populates its ID. Rolling that transaction back leaves the Java ID assigned. For an application-generated random UUID, compare index size and write locality against an increasing key on the target engine. Random inserts into a B-tree can touch a wider range of pages.

> [!question]- Interviewer follow-ups
>
> **Are sequence allocation and JDBC batch size coupled?** No. One controls ID allocation and the other controls compatible statement grouping.
>
> **Can I promise gap-free invoice numbers with a sequence?** No. Rollbacks and unused allocations can leave gaps. Treat regulated numbering as a separate requirement.
>
> **What about Spring Data and a preassigned UUID?** Without suitable version or newness metadata, save can choose merge. Verify the actual path.

> [!hint]- Quick revision
>
> Ask when the ID becomes available, when SQL executes and what the index must store.
>
> **Search terms** · IDENTITY, SEQUENCE, UUID, allocationSize
>
> [Reference](https://docs.hibernate.org/orm/7.2/introduction/html_single/Hibernate_Introduction.html)
>
> [Related question JPA-023](<04 - JPA and Hibernate Spring Data and query design.md#jpa-023>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-012

An entity disappears from a HashSet after persistence. How should equals and hashCode handle generated IDs and Hibernate proxies?

*Rank 25 · Relationships and mappings · Debug · Hard*

> [!success]- Interview answer
>
> HashSet selects a bucket using hashCode. If a generated ID replaces null and changes the hash, the object can remain in the old bucket and become hard to find. I prefer an immutable unique business key when available. Otherwise I compare non-null persistent IDs and use a stable hash across persistence and proxy representations.

> [!example]- Reasoning and worked example
>
> ~~~java
> // Ticket has no mapped subclasses.
> @Override public boolean equals(Object other) {
>     return this == other || (other instanceof Ticket t
>         && getId() != null && getId().equals(t.getId()));
> }
> @Override public int hashCode() {
>     return Ticket.class.hashCode();
> }
> ~~~
>
> Two new tickets with null IDs must compare unequal. Put the first into a set, persist it and confirm contains still works after ID allocation. In another context get a reference to that row. The fixture checks equality in both directions and looks up the proxy in the same set. Using accessors avoids directly reading a proxy’s uninitialized backing field. Proxy comparisons can still initialize state.

> [!question]- Interviewer follow-ups
>
> **What is the cost of this constant hash?** Tickets collide in the same bucket. For large sets, prefer an immutable well-distributed key or index by known IDs.
>
> **Why avoid exact getClass comparisons here?** A subclass proxy may represent the same ticket but have a different runtime class.
>
> **What if the entity has subclasses?** Define equality for the hierarchy explicitly and test symmetry, transitivity and proxies across concrete types.

> [!hint]- Quick revision
>
> Keep the bucket stable. Test two new instances, the saved object and a proxy for the same row.
>
> **Search terms** · equals, hashCode, HashSet, generated ID, proxy
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-011](<02 - JPA and Hibernate Relationships and mappings.md#jpa-011>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-013

When should a many-to-many relationship become a join entity? Model enrollment date and prevent duplicate enrollments.

*Rank 30 · Relationships and mappings · Design · Medium*

> [!success]- Interview answer
>
> A direct many-to-many association works for a simple link. Once the link has its own facts, such as enrollment date or completion status, I’d give it an entity and two many-to-one associations. The database must enforce the business key because two requests can pass an application-level existence check concurrently.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Entity
> @Table(uniqueConstraints = @UniqueConstraint(columnNames = {"student_id", "course_id"}))
> class Enrollment {
>     @Id Long id;
>     @ManyToOne(fetch = FetchType.LAZY, optional = false)
>     @JoinColumn(name = "student_id") Student student;
>     @ManyToOne(fetch = FetchType.LAZY, optional = false)
>     @JoinColumn(name = "course_id") Course course;
>     LocalDate enrolledOn;
>     protected Enrollment() {}
> }
> ~~~
>
> Enroll student 1 in course 2 using link ID 10. In the same transaction try a second link with ID 11 for the same pair. The H2 fixture rejects the second flush on the unique constraint. Rolling back leaves zero enrollment rows because both writes shared one transaction. With an earlier committed first enrollment, rolling back the duplicate attempt would retain the original.

> [!question]- Interviewer follow-ups
>
> **Does the surrogate primary key already enforce the pair?** No. Distinct link IDs can still repeat the same student and course.
>
> **What if students can retake a course?** Include the offering or term in the business key and migration.
>
> **Should deleting an enrollment cascade to the student?** Normally no. Both endpoints have independent lifecycles. Remove the link only.

> [!hint]- Quick revision
>
> Facts about the relationship belong on the link. Enforce its real uniqueness in the database.
>
> **Search terms** · join entity, ManyToMany, enrollment, unique constraint
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-009](<02 - JPA and Hibernate Relationships and mappings.md#jpa-009>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-014

Choose SINGLE_TABLE, JOINED or TABLE_PER_CLASS for payment subtypes. How does each shape a polymorphic query?

*Rank 35 · Relationships and mappings · Compare · Medium*

> [!success]- Interview answer
>
> I’d choose by the dominant read path and how much state the subtypes share. SINGLE_TABLE stores the hierarchy together and identifies the subtype using a discriminator. JOINED separates common and subtype fields by primary key. TABLE_PER_CLASS puts inherited fields into each concrete table, so a polymorphic read generally needs a union.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Entity
> @Inheritance(strategy = InheritanceType.SINGLE_TABLE)
> @DiscriminatorColumn(name = "payment_kind")
> abstract class Payment {
>     @Id Long id;
>     BigDecimal amount;
> }
>
> @Entity
> @DiscriminatorValue("CARD")
> class CardPayment extends Payment {
>     String authorizationCode;
> }
> ~~~
>
> Imagine a second subtype BankPayment with a mandate reference. A payment history that displays both subtypes can read one table with SINGLE_TABLE, but many subtype columns can be null. JOINED can materialize both types by joining the base to subtype tables. TABLE_PER_CLASS typically combines aligned columns from both tables with UNION ALL. Inspect the generated SQL for a full entity query and a common-field projection before choosing.

> [!question]- Interviewer follow-ups
>
> **How do you require a card authorization code in a single table?** Use a conditional database check keyed by the discriminator when the business rule requires it.
>
> **Is a mapped superclass another polymorphic entity root?** No. It contributes mappings to subclasses without becoming a queryable entity itself.
>
> **When would composition be simpler?** If only processing behavior varies and all payments share one storage shape, a type field and strategy may suffice.

> [!hint]- Quick revision
>
> Sketch the tables and read all subtypes together. Compare nullability, joins and unions.
>
> **Search terms** · inheritance, discriminator, SINGLE_TABLE, JOINED, TABLE_PER_CLASS
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-032](<05 - JPA and Hibernate Pagination and read models.md#jpa-032>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-015

When would you map a value object with Embedded instead of a separate entity? How do you store two addresses on one customer?

*Rank 41 · Relationships and mappings · Code · Easy*

> [!success]- Interview answer
>
> I’d embed an address when its identity and lifecycle belong to the customer. Its fields map into the owner’s row and I can replace the value as a unit. If addresses have independent identity, sharing or history requirements, I’d consider a separate entity. Two embeddings need distinct column names.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Embeddable
> class Address {
>     String city;
>     String postal;
>     protected Address() {}
> }
>
> // Inside Customer
> @Embedded
> @AttributeOverride(name="city", column=@Column(name="home_city"))
> @AttributeOverride(name="postal", column=@Column(name="home_postal"))
> Address home;
>
> @Embedded
> @AttributeOverride(name="city", column=@Column(name="work_city"))
> @AttributeOverride(name="postal", column=@Column(name="work_postal"))
> Address work;
> ~~~
>
> Store home as Pune 411001 and work as Mumbai 400001. Load the customer in another context and inspect all four columns. Changing home.city updates the customer row. There is no address ID or address table to join. Use separate value instances so editing the home object cannot accidentally mutate the work object in memory.

> [!question]- Interviewer follow-ups
>
> **What if neither address overrides its columns?** Repeated default column names can collide and cause mapping errors.
>
> **Can a collection of past addresses still be value-based?** Yes. An element collection uses a collection table when values remain owner-dependent.
>
> **Would you embed a shared delivery location?** If updates must propagate to every customer referencing that location, independent entity identity is useful.

> [!hint]- Quick revision
>
> Ask whether the value can exist independently and map each embedded occurrence explicitly.
>
> **Search terms** · Embeddable, Embedded, AttributeOverride, value object
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-013](<02 - JPA and Hibernate Relationships and mappings.md#jpa-013>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-016

How would you map an order line identified by order ID and line number using EmbeddedId and MapsId?

*Rank 45 · Relationships and mappings · Design · Medium*

> [!success]- Interview answer
>
> I’d represent the key as an embeddable containing purchaseId and lineNo. The entity embeds it as its identifier. MapsId names the component supplied by the parent association, so the same purchase_id column participates in the foreign key and the primary key.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Embeddable
> public class LineKey implements java.io.Serializable {
>     Long purchaseId;
>     int lineNo;
>     public LineKey() {}
>     LineKey(Long id, int number) { purchaseId = id; lineNo = number; }
>     @Override public boolean equals(Object other) {
>         return other instanceof LineKey k && lineNo == k.lineNo
>             && Objects.equals(purchaseId, k.purchaseId);
>     }
>     @Override public int hashCode() { return Objects.hash(purchaseId, lineNo); }
> }
>
> @Entity
> public class OrderLine {
>     @EmbeddedId LineKey id;
>     @MapsId("purchaseId")
>     @ManyToOne(fetch = FetchType.LAZY, optional = false)
>     @JoinColumn(name = "purchase_id")
>     Purchase purchase;
>     protected OrderLine() {}
> }
> ~~~
>
> For a mutable embedded key, set lineNo to 2 and associate purchase 7 before persist. The intended database key is (7, 2). A second order can also have line 2. Find the first line by constructing the full key. Verify your provider’s derived-key support before using an immutable key because it may populate the parent component during persistence.

> [!question]- Interviewer follow-ups
>
> **Why must key equality include both values?** Line 2 alone collides across orders. The Java key must follow database identity.
>
> **What if the parent ID is generated?** Persist the parent or arrange the required cascade before the child needs that identifier.
>
> **Can I move a line to another order by changing purchase?** That changes persistent identity. Model it as removing and recreating the line under the new key.

> [!hint]- Quick revision
>
> One physical column can serve as both parent reference and part of the child key.
>
> **Search terms** · EmbeddedId, MapsId, composite key, derived identity
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-009](<02 - JPA and Hibernate Relationships and mappings.md#jpa-009>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
