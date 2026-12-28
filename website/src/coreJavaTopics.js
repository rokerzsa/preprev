const track = 'Core Java - Syntax and Basic Coding/';
export const coreJavaIndex = track + '00.00 - Core Java - Reading Index';

function lesson(path, key, criteria) {
  return {
    docId: track + path,
    title: path.split('/').at(-1).slice(20),
    criteria: criteria.map(([criterion, label]) => ({id: `topic:core-java:${key}:${criterion}`, label})),
  };
}

export const coreJavaChapters = [
  {title: 'Execution and language semantics', topics: [
    lesson('01 Execution and Language Semantics/01.00 - Core Java - Execution and Language Semantics', 'execution', [
      ['apply', 'I followed source through compilation, class loading and execution.'],
      ['explain', 'I identified whether a sample failure happens during compilation or launch and chose the next command.'],
    ]),
    lesson('01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality', 'values-and-equality', [
      ['apply', 'I predicted what happens when a primitive or an object reference is copied.'],
      ['explain', 'I chose an equality check and predicted its result when a reference is null.'],
    ]),
    lesson('01 Execution and Language Semantics/01.02 - Core Java - Numbers, Conversions, and Wrappers', 'numbers-and-wrappers', [
      ['apply', 'I predicted integer division and placed a widening conversion before an overflowing operation.'],
      ['explain', 'I traced boxing, unboxing and equality, including the result of unboxing null.'],
    ]),
    lesson('01 Execution and Language Semantics/01.03 - Core Java - Strings and Arrays', 'strings-and-arrays', [
      ['apply', 'I distinguished String content equality from object identity and counted Java string indexing units.'],
      ['explain', 'I explained when storing through a widened array reference fails at runtime.'],
    ]),
  ]},
  {title: 'Objects, types, and contracts', topics: [
    lesson('02 Objects Types and Contracts/02.00 - Core Java - Objects, Types, and Contracts', 'object-contracts', [
      ['apply', 'I stated an object invariant and showed how validation keeps an invalid object from being created.'],
      ['explain', 'I separated shared class state from instance state in the example.'],
    ]),
    lesson('02 Objects Types and Contracts/02.01 - Core Java - Interfaces and Method Dispatch', 'method-dispatch', [
      ['apply', 'I selected an overload from the declared types and then selected the overriding method from the runtime receiver.'],
      ['explain', 'I chose an interface or a class relationship based on the behaviour the caller needs.'],
    ]),
    lesson('02 Objects Types and Contracts/02.02 - Core Java - Equality, Hashing, and Ordering', 'equality-and-ordering', [
      ['apply', 'I predicted lookup after a key change and explained which fields must stay stable while a key is stored.'],
      ['explain', 'I distinguished comparator equality from equals and predicted the effect on an ordered set.'],
    ]),
    lesson('02 Objects Types and Contracts/02.03 - Core Java - Generics and Erasure', 'generics-and-erasure', [
      ['apply', 'I chose an extends or super wildcard from the operations the caller needs.'],
      ['explain', 'I traced an unsafe raw-list write to the later cast that fails.'],
    ]),
    lesson('02 Objects Types and Contracts/02.04 - Core Java - Records, Enums, and Sealed Types', 'records-enums-and-sealed', [
      ['apply', 'I chose a record, enum or sealed type for a concrete language model and explained why.'],
      ['explain', 'I checked the target Java version before using a pattern switch and explained how the cases cover the known types.'],
    ]),
  ]},
  {title: 'Exceptions, resources, and core API contracts', topics: [
    lesson('03 Exceptions Resources and Core API Contracts/03.00 - Core Java - Exceptions, Resources, and Core API Contracts', 'exception-contracts', [
      ['apply', 'I distinguished checked and unchecked exceptions and identified where the checked failure must be handled.'],
      ['explain', 'I preserved the original cause when translating a failure at an API boundary.'],
    ]),
    lesson('03 Exceptions Resources and Core API Contracts/03.01 - Core Java - Resource Ownership and Try with Resources', 'resource-ownership', [
      ['apply', 'I predicted close order and identified primary and suppressed failures when both the body and close can fail.'],
      ['explain', 'I traced a failed second initializer and stated which successfully opened resource must close.'],
    ]),
    lesson('03 Exceptions Resources and Core API Contracts/03.02 - Core Java - Collections, Views, and Iteration', 'collection-views', [
      ['apply', 'I chose a collection based on lookup, order and duplicate rules.'],
      ['explain', 'I traced how a view, an unmodifiable wrapper and a copy respond to changes in the original collection.'],
    ]),
    lesson('03 Exceptions Resources and Core API Contracts/03.03 - Core Java - HashMap Internals (OpenJDK 21)', 'hashmap-openjdk', [
      ['apply', 'I traced keys through collision, equality and an OpenJDK 21 resize.'],
      ['explain', 'I separated the Java HashMap contract from implementation details that depend on OpenJDK 21.'],
    ]),
    lesson('03 Exceptions Resources and Core API Contracts/03.04 - Core Java - Time, Number, and File APIs', 'time-number-file-apis', [
      ['apply', 'I chose the type for a date, an instant and a decimal amount with an explicit rounding rule.'],
      ['explain', 'I traced the file example and explained which operation owns and closes any opened resource.'],
    ]),
  ]},
  {title: 'Functional Java and streams', topics: [
    lesson('04 Functional Java and Streams/04.00 - Core Java - Functional Java and Streams', 'lambda-capture', [
      ['apply', 'I identified the single method a lambda implements and used its target type to predict the argument and return types.'],
      ['explain', 'I distinguished reassigning a captured local from mutating an object the local refers to.'],
    ]),
    lesson('04 Functional Java and Streams/04.01 - Core Java - Stream Pipelines and Evaluation', 'stream-evaluation', [
      ['apply', 'I predicted which elements reach each stage before a short-circuiting terminal operation finishes.'],
      ['explain', 'I explained why a stream cannot be traversed again after terminal use and created a fresh pipeline when needed.'],
    ]),
    lesson('04 Functional Java and Streams/04.02 - Core Java - Reductions, Collectors, and Parallel Streams', 'stream-reductions', [
      ['apply', 'I chose between reducing a value and collecting a mutable result.'],
      ['explain', 'I repaired shared mutation in a parallel pipeline and chose how to resolve duplicate map keys.'],
    ]),
    lesson('04 Functional Java and Streams/04.03 - Core Java - Optional and Missing Results', 'optional-results', [
      ['apply', 'I used Optional to pass a missing return value through a transformation without dereferencing null.'],
      ['explain', 'I predicted when a fallback runs under orElse and under orElseGet.'],
    ]),
  ]},
  {title: 'Threads and shared state', topics: [
    lesson('05 Threads and Shared State/05.00 - Core Java - Threads and Shared State', 'thread-and-task', [
      ['apply', 'I predicted which thread runs a direct run call and which runs work started on a new thread.'],
      ['explain', 'I explained how a task should respond when interrupted during a blocking operation.'],
    ]),
    lesson('05 Threads and Shared State/05.01 - Core Java - Memory Visibility, Locks, and Atomics', 'visibility-and-atomicity', [
      ['apply', 'I demonstrated how a volatile increment can lose an update despite visibility.'],
      ['explain', 'I identified a shared invariant across two fields and placed its read and write under one protection boundary.'],
    ]),
    lesson('05 Threads and Shared State/05.02 - Core Java - Executors, Futures, and Cancellation', 'executor-cancellation', [
      ['apply', 'I chose bounds for both executor workers and queued work and explained what happens when the queue fills.'],
      ['explain', 'I kept one deadline for two required reads and explained why cancelling a future may not stop work immediately.'],
    ]),
    lesson('05 Threads and Shared State/05.03 - Core Java - Concurrent Collections and Liveness', 'concurrent-collections', [
      ['apply', 'I chose a concurrent map, snapshot list or blocking queue from the ownership and ordering requirements.'],
      ['explain', 'I identified the liveness problem in a thread trace and explained what each worker is waiting for.'],
    ]),
    lesson('05 Threads and Shared State/05.04 - Core Java - Explicit Locks and Atomic State', 'locks-and-cas', [
      ['apply', 'I waited on a predicate using a loop and a remaining deadline.'],
      ['explain', 'I replaced one immutable state pair with compare-and-set so readers see a consistent pair.'],
    ]),
    lesson('05 Threads and Shared State/05.05 - Core Java - ConcurrentHashMap in Practice', 'concurrent-hashmap', [
      ['apply', 'I reproduced a lost update using separate map operations and repaired it with an atomic per-key operation.'],
      ['explain', 'I explained why protecting one key does not make a multi-key invariant atomic.'],
    ]),
  ]},
  {title: 'Virtual threads', topics: [
    lesson('06 Virtual Threads/06.00 - Core Java - Virtual Threads', 'virtual-thread-choice', [
      ['apply', 'I distinguished many waiting tasks from CPU-bound work and chose when virtual threads are useful.'],
      ['explain', 'I described the monitored blocking example under JDK 21 and how the monitor pinning behaviour changes in JDK 24.'],
    ]),
    lesson('06 Virtual Threads/06.01 - Core Java - Virtual Thread Tasks and Resource Limits', 'virtual-thread-admission', [
      ['apply', 'I drew separate limits for admitted requests and for work using the constrained downstream resource.'],
      ['explain', 'I traced a timed-out request and kept its admission slot until the task actually exited.'],
    ]),
  ]},
  {title: 'JVM and diagnostics', topics: [
    lesson('07 JVM and Diagnostics/07.00 - Core Java - JVM and Diagnostics', 'jvm-diagnostics', [
      ['apply', 'I chose class-file inspection or a live-process command based on the evidence I needed.'],
      ['explain', 'I explained why a warmed JVM can run a method differently from its first invocation.'],
    ]),
    lesson('07 JVM and Diagnostics/07.01 - Core Java - Class Files, Loading, and Initialization', 'class-loading', [
      ['apply', 'I used a class file to identify a signature or instruction and explained what information it cannot show about a running process.'],
      ['explain', 'I traced loading, linking and initialization in the example and identified a use that triggers initialization.'],
    ]),
    lesson('07 JVM and Diagnostics/07.02 - Core Java - Runtime Memory, Reachability, and GC', 'runtime-memory', [
      ['apply', 'I drew a path from a live root to an object that is retained even though the application no longer needs it.'],
      ['explain', 'I distinguished deeper stack use from heap pressure and separated the example collector from the JVM contract.'],
    ]),
  ]},
  {title: 'Interview synthesis', topics: [
    lesson('08 Interview Synthesis/08.00 - Core Java - Interview Synthesis', 'interview-synthesis', [
      ['case-a', 'I completed case A by predicting and correcting the text-scoring helper.'],
      ['case-b', 'I completed case B by choosing a collection and fixing the ranked-results contract.'],
      ['case-c', 'I completed case C by explaining laziness and fixing ownership of the file stream.'],
      ['case-d', 'I completed case D by explaining the timeout, protecting the shared statistics and bounding admitted work.'],
      ['case-e', 'I completed case E by choosing evidence to explain the deployment incident.'],
    ]),
  ]},
];
