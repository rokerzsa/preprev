const track = 'Data Structures and Algorithm/01 Data Structures/';
const foundationsDirectory = '00 Foundations/';
const arraysDirectory = '01 Arrays and Strings/';

export const dataStructuresIndex = track + '00.00 - Data Structures Reading Index';
// Criterion keys stay stable when article paths or wording change.
function topic(directory, filename, key, evidence, optional = false) {
  return {
    docId: track + directory + filename,
    title: filename.slice(8),
    optional,
    criteria: evidence.map(([criterion, label]) => ({id: `topic:${key}:${criterion}`, label})),
  };
}

export const foundationTopics = [
  topic(foundationsDirectory, '00.01 - Memory and References', 'shared-array', [
    ['predict', 'I predicted what both variables see after the shared array changes.'],
    ['explain', 'I explained why pointing one variable at a new array leaves the other variable alone.'],
  ]),
  topic(foundationsDirectory, '00.02 - Copying References and Shared Objects', 'copying-references', [
    ['draw', 'I drew two variables pointing to one object and predicted what changes after a write.'],
    ['slots', 'I explained why replacing a slot in an array of references differs from changing the object in that slot.'],
  ]),
  topic(foundationsDirectory, '00.03 - Mutation versus Reassignment', 'mutation-reassignment', [
    ['trace', 'I traced both variables before a write, after the write, and after one variable was reassigned.'],
    ['null', 'I explained what happens to the other variable when one reference is set to null.'],
  ]),
  topic(foundationsDirectory, '00.04 - Passing Reference Values to Methods', 'method-reference-values', [
    ['predict', 'I predicted what the caller sees after a method writes an array element and after it reassigns its parameter.'],
    ['explain', 'I drew the copied parameter reference and used it to explain both results.'],
  ]),
  topic(foundationsDirectory, '00.05 - Time and Space Complexity', 'complexity-overview', [
    ['compare', 'I compared the work done by a scan and a search that halves its remaining range.'],
    ['separate', 'I reported time and auxiliary space separately and stated which input case I was measuring.'],
  ]),
  topic(foundationsDirectory, '00.06 - Estimating Time Complexity', 'estimating-time', [
    ['loops', 'I counted total iterations for two consecutive loops and for a loop nested inside another.'],
    ['recurrence', 'I wrote the recurrence for a halving search and explained why it grows logarithmically.'],
  ]),
  topic(foundationsDirectory, '00.07 - Estimating Auxiliary Space', 'estimating-auxiliary-space', [
    ['peak', 'I drew what is still live at the peak and separated input, extra working storage and output.'],
    ['stack', 'I compared the peak stack space of a recursive chain and a balanced recursive split.'],
  ]),
];

export const arrayTopics = [
  topic(arraysDirectory, '01.00 - Arrays', 'arrays-overview', [
    ['access', 'I predicted an array read and write at a known index and compared their cost with searching for a value.'],
    ['choose', 'I chose an array or an ArrayList for a fixed-size or growing sequence and explained why.'],
  ]),
  topic(arraysDirectory, '01.01 - Array Indexing and Traversal', 'array-traversal', [
    ['bounds', 'I traced a loop across a short array and checked its behaviour when the array is empty.'],
    ['search', 'I traced a search for a present and an absent value and stated the return value in each case.'],
  ]),
  topic(arraysDirectory, '01.02 - Array Mutation and Copying', 'array-mutation-copying', [
    ['shift', 'I traced insertion and deletion and updated the logical size without changing the array capacity.'],
    ['copy', 'I explained why assigning an array shares its elements while copying a primitive array creates independent storage.'],
  ]),
  topic(arraysDirectory, '01.03 - Strings', 'java-strings', [
    ['compare', 'I compared two strings by contents and explained why comparing references can give a different result.'],
    ['immutable', 'I predicted both variable values when a string operation returns new text and one variable is reassigned.'],
  ]),
  topic(arraysDirectory, '01.04 - String Indexing and Unicode', 'unicode-string-indexing', [
    ['count', 'I counted UTF-16 units and Unicode code points in a string containing an emoji.'],
    ['walk', 'I traced a loop that advances by code point and explained why one displayed character can still contain several code points.'],
  ]),
  topic(arraysDirectory, '01.05 - Building Strings with StringBuilder', 'string-builder', [
    ['build', 'I built a string from several fragments with append and converted it to a String once.'],
    ['compare', 'I explained the repeated copying that can happen when a loop concatenates an ever-growing string.'],
  ], true),
  topic(arraysDirectory, '01.06 - Two-Dimensional Arrays in Java', 'two-dimensional-arrays', [
    ['traverse', 'I traced a row-by-row loop using each row’s own length.'],
    ['copy', 'I predicted what changes through a shared row after copying only the outer array, then explained how to copy the rows.'],
  ]),
];

const hashTableTopics = [
  topic('02 Hash Tables/', '02.00 - Hash Tables', 'hash-tables', [
    ['apply', 'I chose a map for key-to-value lookup and a set for membership.'],
    ['explain', 'I explained why a shared hash code or bucket does not prove that two keys are equal.'],
  ]),
  topic('02 Hash Tables/', '02.01 - How Hash Tables Work', 'hash-buckets', [
    ['apply', 'I put Ava, Mia, and Noah in their buckets and traced a present and a missing lookup.'],
    ['explain', 'I predicted which entries move when capacity changes and why replacing a value keeps the same size.'],
  ]),
  topic('02 Hash Tables/', '02.02 - HashMap in Java', 'java-hashmap', [
    ['apply', 'I used containsKey to distinguish a missing key from a key mapped to null.'],
    ['explain', 'I counted repeated values using merge and explained when an update replaces a mapping.'],
  ]),
  topic('02 Hash Tables/', '02.03 - HashSet in Java', 'java-hashset', [
    ['apply', 'I traced add on a new and repeated value and used its result to detect a duplicate.'],
    ['explain', 'I chose a frequency map when the question changed from membership to counting.'],
  ]),
  topic('02 Hash Tables/', '02.04 - HashMap Implementation in Java', 'hashmap-implementation', [
    ['apply', 'I traced colliding keys, a replacement, and the load factor threshold.'],
    ['explain', 'I calculated the new buckets after a resize and traced removal from a chain with a remaining entry.'],
  ]),
];

const listsTopics = [
  topic('03 Lists/', '03.00 - Lists', 'list-choices', [
    ['apply', 'I chose an array-backed or linked list for a specific access pattern and compared their costs.'],
    ['explain', 'I explained the difference between finding an index and changing links once a node is known.'],
  ]),
  topic('03 Lists/', '03.01 - ArrayList in Java', 'java-arraylist', [
    ['apply', 'I traced an insertion, counted the shifted values, and explained why growth sometimes copies the backing array.'],
    ['explain', 'I predicted which item remove(1) and remove(Integer.valueOf(1)) remove from a concrete list.'],
  ]),
  topic('03 Lists/', '03.02 - Linked Lists and Java LinkedList', 'java-linkedlist', [
    ['apply', 'I traced where ListIterator inserts between A and C and explained why its position matters.'],
    ['explain', 'I compared an iterator walk with repeated indexed access on a LinkedList.'],
  ]),
  topic('03 Lists/', '03.03 - Singly Linked List Implementation in Java', 'singly-linked-list', [
    ['apply', 'I drew the head and tail after removing the last node, then after appending to the empty list.'],
    ['explain', 'I explained why removing the tail needs its predecessor and why appending can avoid traversal.'],
  ]),
];

const stackAndQueueTopics = [
  topic('04 Stacks and Queues/', '04.00 - Stacks and Queues', 'worklist-order', [
    ['apply', 'I chose FIFO or LIFO based on which pending item should be handled next.'],
    ['explain', 'I predicted the removal order for the same three insertions under each rule.'],
  ]),
  topic('04 Stacks and Queues/', '04.01 - Stack and Queue Operations', 'stack-queue-operations', [
    ['apply', 'I traced push and pop for a stack and offer, peek and poll for a queue.'],
    ['explain', 'I predicted what empty poll and empty pop do and explained the difference.'],
  ]),
  topic('04 Stacks and Queues/', '04.02 - ArrayDeque in Java', 'java-arraydeque', [
    ['apply', 'I traced front and back operations and chose the appropriate pair to maintain FIFO order.'],
    ['explain', 'I explained why ArrayDeque rejects null and identified an operation that still requires a scan.'],
  ]),
  topic('04 Stacks and Queues/', '04.03 - Stack and Queue Implementations in Java', 'stack-ring-implementation', [
    ['apply', 'I traced a wrapped queue through growth and identified which element becomes index zero.'],
    ['explain', 'I explained why the stack uses the last slot and why removing the head of a ring avoids shifting.'],
  ]),
];

const treesTopics = [
  topic('05 Trees/', '05.00 - Trees and Binary Search Trees', 'bst-overview', [
    ['apply', 'I drew a binary tree and labelled the root, leaves and edge height.'],
    ['explain', 'I drew a valid skewed BST and explained how its shape affects lookup.'],
  ]),
  topic('05 Trees/', '05.01 - Binary Trees and BSTs', 'bst-validation', [
    ['apply', 'I found a descendant that satisfies its parent but violates an ancestor’s bound.'],
    ['explain', 'I traced a strict BST check using inherited bounds and explained what happens to duplicates.'],
  ]),
  topic('05 Trees/', '05.02 - TreeMap and TreeSet in Java', 'java-ordered-collections', [
    ['apply', 'I predicted floor, lower and higher for keys in an ordered set.'],
    ['explain', 'I explained what a comparator result of zero means when two objects are added to a TreeSet.'],
  ], true),
  topic('05 Trees/', '05.03 - Binary Tree Shapes', 'binary-tree-shapes', [
    ['apply', 'I classified the example shapes as full, complete, perfect, balanced or skewed where applicable.'],
    ['explain', 'I drew a complete tree that is not perfect and showed which level distinguishes them.'],
  ]),
  topic('05 Trees/', '05.04 - Binary Search Tree Implementation in Java', 'bst-implementation', [
    ['apply', 'I traced deletion for a leaf, a node with one child, and a node with two children.'],
    ['explain', 'I identified which subtrees a range query can skip and explained why.'],
  ]),
  topic('05 Trees/', '05.05 - Tree Balancing Strategies and AVL in Java', 'avl-balancing', [
    ['apply', 'I traced an AVL rotation and checked both the height balance and the sorted traversal afterward.'],
    ['explain', 'I identified when a single rotation is insufficient and traced a double rotation.'],
  ]),
  topic('05 Trees/', '05.06 - Core Tree Families and When to Use Them', 'tree-families', [
    ['apply', 'I chose a tree structure to represent a folder hierarchy and explained its branching needs.'],
    ['explain', 'I explained why a search tree that groups keys on a page can reduce the number of page reads.'],
  ]),
  topic('05 Trees/', '05.07 - Segment and Fenwick Trees in Java', 'range-sum-trees', [
    ['apply', 'I traced point updates and a range sum in both implementations.'],
    ['explain', 'I used two prefix sums to compute a range and explained the storage and operation trade-offs.'],
  ]),
];

const heapAndPriorityQueueTopics = [
  topic('06 Heaps and Priority Queues/', '06.00 - Heaps and Priority Queues', 'heap-priority-overview', [
    ['apply', 'I predicted which job is served first under a stated priority rule and distinguished looking from removing.'],
    ['explain', 'I drew a valid heap whose values are not fully sorted and checked its parent-child order.'],
  ]),
  topic('06 Heaps and Priority Queues/', '06.01 - Binary Heap Structure', 'binary-heap-structure', [
    ['apply', 'I located a parent and its children by array index and checked the complete shape.'],
    ['explain', 'I traced a sift up and a sift down, choosing the correct child on removal.'],
  ]),
  topic('06 Heaps and Priority Queues/', '06.02 - PriorityQueue in Java', 'java-priorityqueue', [
    ['apply', 'I predicted peek and poll results and chose a comparator for largest-first service.'],
    ['explain', 'I explained what can break if a field used to order a queued entry changes.'],
  ]),
  topic('06 Heaps and Priority Queues/', '06.03 - Binary Heap Implementation in Java', 'min-heap-implementation', [
    ['apply', 'I traced root removal from a multi-item heap and from a heap with one item.'],
    ['explain', 'I explained why sift-down chooses the smaller child and why bottom-up construction is linear.'],
  ]),
  topic('06 Heaps and Priority Queues/', '06.04 - Max Heap Implementation in Java', 'max-heap-implementation', [
    ['apply', 'I traced insertion of a new largest value up to the root.'],
    ['explain', 'I traced root removal and explained what happens when the two children tie.'],
  ]),
  topic('06 Heaps and Priority Queues/', '06.05 - Priority Queue Implementation in Java', 'comparator-heap-implementation', [
    ['apply', 'I predicted the order of tied jobs using priority and arrival comparisons.'],
    ['explain', 'I repaired a root replacement and explained the cost of offer and poll.'],
  ]),
];

const graphsTopics = [
  topic('07 Graphs/', '07.00 - Graphs', 'graphs-overview', [
    ['apply', 'I drew a graph with a directed edge, a self-loop and an isolated vertex.'],
    ['explain', 'I compared listing neighbors with checking a single edge in an adjacency list and matrix.'],
  ]),
  topic('07 Graphs/', '07.01 - Adjacency Lists in Java', 'adjacency-lists', [
    ['apply', 'I recorded the rows for a directed edge, a self-loop and two parallel edges.'],
    ['explain', 'I explained why each vertex needs its own list, including vertices with no outgoing edges.'],
  ]),
  topic('07 Graphs/', '07.02 - Adjacency Matrices in Java', 'adjacency-matrices', [
    ['apply', 'I filled the matrix cells for a directed edge, an undirected edge and a self-loop.'],
    ['explain', 'I explained how to represent a zero-weight edge without confusing it with a missing edge.'],
  ], true),
];

const trieAndDisjointSetTopics = [
  topic('08 Tries and Disjoint Sets/', '08.00 - Tries', 'tries-overview', [
    ['apply', 'I drew the paths for words with a shared prefix and marked which nodes end complete words.'],
    ['explain', 'I predicted the empty-prefix result in an empty trie and after inserting an empty string.'],
  ]),
  topic('08 Tries and Disjoint Sets/', '08.01 - Trie Operations in Java', 'java-trie-operations', [
    ['apply', 'I traced insert, exact lookup and prefix lookup for car and ca.'],
    ['explain', 'I explained which text unit the Java implementation uses for an edge and whether it normalizes text.'],
  ]),
  topic('08 Tries and Disjoint Sets/', '08.02 - Disjoint Sets', 'disjoint-sets', [
    ['apply', 'I traced find and union across two separate groups and then combined them.'],
    ['explain', 'I drew path compression and explained why it changes parent links while preserving connectivity.'],
  ]),
];

export const dataStructureChapters = [
  {title: 'Foundations', topics: foundationTopics},
  {title: 'Arrays and strings', topics: arrayTopics},
  {title: 'Hash tables', topics: hashTableTopics},
  {title: 'Lists', topics: listsTopics},
  {title: 'Stacks and queues', topics: stackAndQueueTopics},
  {title: 'Trees', topics: treesTopics},
  {title: 'Heaps and priority queues', topics: heapAndPriorityQueueTopics},
  {title: 'Graphs', topics: graphsTopics},
  {title: 'Tries and disjoint sets', topics: trieAndDisjointSetTopics},
];
export const referenceChecks = foundationTopics[0].criteria;
