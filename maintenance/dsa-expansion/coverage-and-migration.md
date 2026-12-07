# DSA coverage and migration manifest

Baseline commit: 83384f59e0662bf3dbc2fe6b5ca703f1346a2936.
Migration commit: c498929d4b935d1ce4be57bb782ab09fcabb1d01.

The detailed migration inventory records the original expansion. For the current totals and verification, see [Follow-up integration](#follow-up-integration).

The migration verifier compares the original bodies with their relocated versions at the migration commit. Later reviewed edits can legitimately change those bodies; the verifier separately checks that current destinations, navigation, and original published routes still exist. Current Java behavior is checked by the Java fixtures.

## Library conventions

- Keep contracts and examples visible for cold attempts. Fold hints, code, reasoning, and answers.
- Distinguish same-contract improvements, changed contracts, and independent comparisons.
- Keep practice evidence separate. Repair incoming paths and anchors and verify public routes and sidebar order.

## Existing notes

### 00.00 - Problem Solving

- Title: Problem Solving
- Type: index. Destination: 00.00 - Problem Solving.md.
- Action: retain and review.
- Aliases: "Problem Solving"
- Inbound wiki heading targets: Cold attempt directory
- Preserve: Numbered reading sequence / 01 · Pair sums and triplets / 02 · Anagram recognition and grouping / 03 · Independent comparison prompts / 04 · Ranges, transformations, and windows

### 00.01 - Topic Practice Map

- Title: Topic Practice Map
- Type: index. Destination: 00.01 - Topic Practice Map.md.
- Action: retain and review.
- Aliases: "Topic Practice Map"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Connected interview paths (17) / Independent comparison set / Standalone transfer prompts / Guided topic-to-practice routes / Enabling theory and practice still to map

### 01.00 - Pair Sum Interview Path

- Title: Pair Sum Interview Path
- Type: path. Destination: 05.00 - Pair Sum Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Pair Sum Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: What changes between the prompts / Guided route

### 01.01 - Two Sum

- Title: Two Sum
- Type: problem. Destination: 05.01 - Two Sum.md.
- Action: rename and repair incoming links.
- Aliases: "Two Sum"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` and an `int target`, return two distinct original indices `[i, j]` with `i < j` whose values sum to the target. Return an empty array if no pair exists. Any matching pair is valid. Do not change the input array.

### 01.02 - Two Sum II

- Title: Two Sum II
- Type: problem. Destination: 05.02 - Two Sum II.md.
- Action: rename and repair incoming links.
- Aliases: "Two Sum II"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null, nondecreasing int array and an int target, return any two distinct positions whose values sum to the target. Return their 1-based indices in increasing order. If no pair exists, return an empty array. Assume the input is already sorted; do not sort or modify it. Use a wider type for the sum so extreme int values are handled correctly. | Values | Target | One valid result | |---|---:|---| | [2, 7, 11, 15] | 9 | [1, 2] | | [2, 2] | 4 | [1, 2] | | [1, 3, 4] | 8 | empty result |

### 01.03 - Closest Pair Sum

- Title: Closest Pair Sum
- Type: problem. Destination: 05.03 - Closest Pair Sum.md.
- Action: rename and repair incoming links.
- Aliases: "Closest Pair Sum"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` with at least two elements and an `int target`, return two distinct original indices whose pair sum minimizes `abs(sum - target)`. Any pair with the minimum difference is valid. The input array must remain unchanged. Use `long` for the pair sum and its distance from the target. A tie may have multiple valid answers; do not rely on one fixed pair.

### 01.04 - Three Sum

- Title: Three Sum
- Type: problem. Destination: 05.04 - Three Sum.md.
- Action: rename and repair incoming links.
- Aliases: "Three Sum"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values`, return every **unique value-triplet** that sums to zero. Each triplet must use three distinct original positions and be listed in nondecreasing order. The outer result may be in any order. Do not change the input.

### 02.00 - Anagram Recognition and Grouping Interview Path

- Title: Anagram Recognition and Grouping Interview Path
- Type: path. Destination: 06.00 - Anagram Recognition and Grouping Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Anagram Recognition and Grouping Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Cold start / Check yourself

### 02.01 - Valid Anagram

- Title: Valid Anagram
- Type: problem. Destination: 06.01 - Valid Anagram.md.
- Action: rename and repair incoming links.
- Aliases: "Valid Anagram"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given two non-null Java strings, return whether they contain the same Unicode code points with the same multiplicities. Assume each input is well-formed UTF-16. Matching is case-sensitive and does not normalize text. The empty string is valid. Do not modify either input. | First | Second | Result | |---|---|---| | anagram | nagaram | true | | rat | car | false | | empty string | empty string | true | | composed é | decomposed e + combining acute | false |

### 02.02 - Group Anagrams

- Title: Group Anagrams
- Type: problem. Destination: 06.02 - Group Anagrams.md.
- Action: rename and repair incoming links.
- Aliases: "Group Anagrams"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null array of non-null Java strings, group strings that contain the same Unicode code points with the same multiplicities. Assume every string is well-formed UTF-16. Matching is case-sensitive and does not normalize text. Empty strings are allowed. Preserve duplicate entries. The order of groups and the order within each group may be arbitrary. Do not change the input array. | Input | One valid result | |---|---| | [eat, tea, tan, ate, nat, bat] | Group 1: eat, tea, ate; group 2: tan, nat; group 3: bat | | [empty string, a, empty string] | One group contains both empty entries; another contains a | | [] | No groups |

### 03.00 - Text Pair and Container Interview Path

- Title: Text Pair and Container Interview Path
- Type: comparison. Destination: 19.01 - Text Pair and Container Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Text Pair and Container Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Cold prompts / After-attempt review

### 03.01 - Valid Palindrome

- Title: Valid Palindrome
- Type: problem. Destination: 19.02 - Valid Palindrome.md.
- Action: rename and repair incoming links.
- Aliases: "Valid Palindrome"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null Java string, decide whether the sequence of its included characters is a palindrome. An included character is a Unicode code point for which Java's Character.isLetterOrDigit returns true. Compare included code points using Character.toLowerCase(int). Assume the string is well-formed UTF-16. Ignore every other code point. Do not normalize text or use full Unicode case folding. Leave the string unchanged. | Input | Result | |---|---| | A man, a plan, a canal: Panama | true | | race a car | false | | punctuation only | true | | U+10400 followed by U+10428 | true under Java simple lowercase mapping | | ßS | false under simple one-code-point lowercase mapping |

### 03.02 - Container With Most Water

- Title: Container With Most Water
- Type: problem. Destination: 11.05 - Container With Most Water.md.
- Action: rename and repair incoming links.
- Aliases: "Container With Most Water"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null array of nonnegative int heights, choose two distinct indices i < j. The container area is (j - i) × min(heights[i], heights[j]). Return the maximum possible area as a long. If fewer than two heights are supplied, return 0. Do not change the array. | Heights | Maximum area | |---|---:| | [1, 2, 4, 3] | 4 | | [Integer.MAX_VALUE, 0, Integer.MAX_VALUE] | 4294967294 | | [] | 0 |

### 04.00 - Contiguous Range Sum Interview Path

- Title: Contiguous Range Sum Interview Path
- Type: path. Destination: 07.00 - Contiguous Range Sum Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Contiguous Range Sum Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 04.01 - Longest Exact-Sum Range with Nonnegative Values

- Title: Longest Exact-Sum Range with Nonnegative Values
- Type: problem. Destination: 07.03 - Longest Exact-Sum Range with Nonnegative Values.md.
- Action: rename and repair incoming links.
- Aliases: "Longest Exact-Sum Range with Nonnegative Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` whose elements are all nonnegative and a nonnegative `int target`, return the length of the longest **nonempty contiguous range** whose sum is exactly `target`. Return `0` if no such range exists. Do not change the input array.

### 04.02 - Longest Exact-Sum Range with Signed Values

- Title: Longest Exact-Sum Range with Signed Values
- Type: problem. Destination: 07.04 - Longest Exact-Sum Range with Signed Values.md.
- Action: rename and repair incoming links.
- Aliases: "Longest Exact-Sum Range with Signed Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` whose elements may be positive, zero, or negative and a nonnegative `int target`, return the length of the longest **nonempty contiguous range** whose sum is exactly `target`. Return `0` if no such range exists. Do not change the input array.

### 04.03 - Product of Array Except Self

- Title: Product of Array Except Self
- Type: problem. Destination: 07.05 - Product of Array Except Self.md.
- Action: rename and repair incoming links.
- Aliases: "Product of Array Except Self"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values`, return a new `long[] result` where `result[i]` is the mathematical product of every input value except `values[i]`. Do not use division and do not change the input.

### 04.04 - Longest Substring with at Most K Distinct Units

- Title: Longest Substring with at Most K Distinct Units
- Type: problem. Destination: 08.03 - Longest Substring with at Most K Distinct Units.md.
- Action: rename and repair incoming links.
- Aliases: "Longest Substring with at Most K Distinct Units"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null Java `String s` and an integer `k >= 0`, return the length, measured in UTF-16 code units, of the longest contiguous substring containing at most `k` distinct code units. Return `0` when no non-empty substring is valid. The input string is unchanged.

### 04.05 - Next Strictly Greater Position

- Title: Next Strictly Greater Position
- Type: problem. Destination: 11.03 - Next Strictly Greater Position.md.
- Action: rename and repair incoming links.
- Aliases: "Next Strictly Greater Position"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values`, return an `int[] answer` where `answer[i]` is the smallest index `j > i` such that `values[j] > values[i]`. If there is no such index, use `-1`. Positions are zero-based. The input is unchanged.

### 04.06 - Maximum of Each Fixed-Width Window

- Title: Maximum of Each Fixed-Width Window
- Type: problem. Destination: 11.04 - Maximum of Each Fixed-Width Window.md.
- Action: rename and repair incoming links.
- Aliases: "Maximum of Each Fixed-Width Window"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` and an integer `k` with `1 <= k <= values.length`, return a new array containing the maximum value in each contiguous window of exactly `k` elements, from left to right. Do not change the input. An empty array or a width outside `1..values.length` is invalid and causes `IllegalArgumentException`.

### 05.00 - Linked List Reversal Interview Path

- Title: Linked List Reversal Interview Path
- Type: path. Destination: 10.04 - Linked List Reversal Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Linked List Reversal Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 05.01 - Reverse a Linked List

- Title: Reverse a Linked List
- Type: problem. Destination: 10.05 - Reverse a Linked List.md.
- Action: rename and repair incoming links.
- Aliases: "Reverse a Linked List"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the head of a finite, acyclic, singly linked list, reverse its links in place and return the new head. The head may be `null`. Reuse the same nodes and keep every stored value unchanged; do not copy the list into new data nodes.

### 05.02 - Reverse a Linked List Range

- Title: Reverse a Linked List Range
- Type: problem. Destination: 10.06 - Reverse a Linked List Range.md.
- Action: rename and repair incoming links.
- Aliases: "Reverse a Linked List Range"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the head of a finite, acyclic, singly linked list and valid bounds `0 <= from <= to <= length`, reverse the links at indices in the half-open range `[from, to)` and return the resulting head. Indices are zero-based. The head may be `null` when the range is empty. Reuse the same nodes and keep their values unchanged; do not copy the list into new data nodes. An empty range (`from == to`) is a no-op.

### 05.03 - Linked List Cycle Interview Path

- Title: Linked List Cycle Interview Path
- Type: path. Destination: 10.07 - Linked List Cycle Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Linked List Cycle Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Problem changes / Recall

### 05.04 - Find a Linked List Cycle

- Title: Find a Linked List Cycle
- Type: problem. Destination: 10.08 - Find a Linked List Cycle.md.
- Action: rename and repair incoming links.
- Aliases: "Find a Linked List Cycle"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given `head` of a finite singly linked structure, return `true` if following `next` from `head` eventually revisits the same node object; otherwise return `false`. `head` may be `null`. Do not change node values or links. Stored values are not unique identifiers. Two different nodes with the same value do not form a cycle. | Reachable shape | Result | |---|---:| | `head = null` | `false` | | `A(5) → B(5) → null` | `false` | | `A → B → C → B` | `true` | | `A → A` | `true` | Assume each node exposes `int value` and `Node next`. The reachable structure is either a finite chain ending at null or has one reachable cycle.

### 05.05 - Find the Entry of a Linked List Cycle

- Title: Find the Entry of a Linked List Cycle
- Type: problem. Destination: 10.09 - Find the Entry of a Linked List Cycle.md.
- Action: rename and repair incoming links.
- Aliases: "Find the Entry of a Linked List Cycle"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given `head` of a finite singly linked structure, return the exact node object where a reachable cycle begins, or `null` when the structure is acyclic. `head` may be `null`. Do not change node values or links. The result is a node identity, not a value. Different nodes can store the same value. Assume each node exposes `int value` and `Node next`; following `next` from `head` reaches null or eventually repeats a node. | Reachable shape | Result | |---|---| | `head = null` | `null` | | `A(5) → B(5) → null` | `null` | | `A → B → C → D → E → C` | the same object labeled `C` | | `A → A` | the same object labeled `A` | | `A → B → B` | the same object labeled `B` |

### 06.00 - Tree Rank Interview Path

- Title: Tree Rank Interview Path
- Type: path. Destination: 12.07 - Tree Rank Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Tree Rank Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 06.01 - Kth Smallest in a Binary Search Tree

- Title: Kth Smallest in a Binary Search Tree
- Type: problem. Destination: 12.08 - Kth Smallest in a Binary Search Tree.md.
- Action: rename and repair incoming links.
- Aliases: "Kth Smallest in a Binary Search Tree"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the root of a finite, proper BST with distinct `int` keys and a valid rank `1 <= k <= n`, return the `k`-th smallest key. Do not modify the tree. A proper tree has no cycles or shared child nodes. Example: ~~~text 5 / \ 3 7 / \ / 2 4 6 ~~~ The keys in sorted order are `[2, 3, 4, 5, 6, 7]`; for `k = 3`, return `4`.

### 06.02 - Kth Smallest in a Binary Tree

- Title: Kth Smallest in a Binary Tree
- Type: problem. Destination: 12.09 - Kth Smallest in a Binary Tree.md.
- Action: rename and repair incoming links.
- Aliases: "Kth Smallest in a Binary Tree"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the root of a finite, proper binary tree with `n` distinct `int` values and a valid rank `1 <= k <= n`, return the `k`-th smallest value. The tree has no BST-ordering guarantee. Do not modify the tree. A proper tree has no cycles or shared child nodes. Example: ~~~text 8 / \ 2 9 / \ \ 7 3 1 ~~~ The values in sorted order are `[1, 2, 3, 7, 8, 9]`; for `k = 4`, return `7`.

### 06.03 - Lowest Common Ancestor Interview Path

- Title: Lowest Common Ancestor Interview Path
- Type: path. Destination: 12.10 - Lowest Common Ancestor Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Lowest Common Ancestor Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: What stays the same and what changes / Recall

### 06.04 - Lowest Common Ancestor in a Binary Tree

- Title: Lowest Common Ancestor in a Binary Tree
- Type: problem. Destination: 12.11 - Lowest Common Ancestor in a Binary Tree.md.
- Action: rename and repair incoming links.
- Aliases: "Lowest Common Ancestor in a Binary Tree"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the root of a finite binary tree and two non-null target node references `p` and `q`, return their lowest common ancestor (LCA), counting a node as its own ancestor. The tree may be empty; nodes may have duplicate values; `p` and `q` may be the same reference. Return `null` if either target reference is not in the tree. The tree has no cycles or shared child subtrees. Do not modify its links. The tree below contains distinct target references `p` and `q` that both hold value `7`; `other` also holds `7` but is not a target. The answer is the node labelled `a`, not a node chosen by value. ~~~text r(8) / \ a(5) b(5) / \ \ p(7) q(7) other(7) ~~~

### 06.05 - Lowest Common Ancestor in a Binary Search Tree

- Title: Lowest Common Ancestor in a Binary Search Tree
- Type: problem. Destination: 12.12 - Lowest Common Ancestor in a Binary Search Tree.md.
- Action: rename and repair incoming links.
- Aliases: "Lowest Common Ancestor in a Binary Search Tree"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the root of a finite strict BST with distinct `int` keys and two non-null target node references `p` and `q`, return their lowest common ancestor, counting a node as its own ancestor. The root may be `null`; `p` and `q` may be the same reference. Return `null` if either target reference is not in this tree. A detached node with a key equal to an in-tree node is not present. Do not modify the tree. ~~~text 8 / \ 4 12 / \ / \ 2 6 10 14 ~~~

### 06.06 - Construct a Binary Tree from Traversals

- Title: Construct a Binary Tree from Traversals
- Type: problem. Destination: 12.13 - Construct a Binary Tree from Traversals.md.
- Action: rename and repair incoming links.
- Aliases: "Construct a Binary Tree from Traversals"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given non-null `int[] preorder` and `int[] inorder` of equal length, construct the unique binary tree with those traversals. Every key must be distinct; inconsistent traversal pairs are invalid and cause `IllegalArgumentException`. Empty arrays represent an empty tree and return `null`. Do not modify either input array. For preorder `[8, 4, 2, 6, 12]` and inorder `[2, 4, 6, 8, 12]`, the root is `8`; the result is: ~~~text 8 / \ 4 12 / \ 2 6 ~~~ Null arrays, unequal lengths, duplicate keys, or a pair that cannot describe the same tree are invalid.

### 06.07 - Serialize and Deserialize a Binary Tree

- Title: Serialize and Deserialize a Binary Tree
- Type: problem. Destination: 12.14 - Serialize and Deserialize a Binary Tree.md.
- Action: rename and repair incoming links.
- Aliases: "Serialize and Deserialize a Binary Tree"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Implement `serialize(root)` and `deserialize(data)` for finite binary trees with signed `int` values, including duplicates, missing children, and a null root. A tree has no cycles or shared child subtrees. Serialization returns one canonical comma-separated string in preorder. Deserialization returns the same values and shape. Invalid strings cause `IllegalArgumentException`. Neither operation changes its input tree or input string. The token grammar is exact: each token is `#` for null or a canonical signed integer matching `0|-?[1-9][0-9]*` and fitting Java `int`. Tokens have no whitespace or extra signs/leading zeroes; tokens are separated by one comma. The null tree is exactly `#`.

### 07.01 - Top K Frequent Values

- Title: Top K Frequent Values
- Type: problem. Destination: 14.01 - Top K Frequent Values.md.
- Action: rename and repair incoming links.
- Aliases: "Top K Frequent Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` and an integer `k`, let `u` be the number of distinct values. Return a new `int[]` containing exactly `k` distinct values in descending frequency order; break equal-frequency ties by ascending numeric value. Require `0 <= k <= u`. For `k == 0`, return an empty array. Do not change the input.

### 07.02 - Merge K Sorted Sequences

- Title: Merge K Sorted Sequences
- Type: problem. Destination: 14.02 - Merge K Sorted Sequences.md.
- Action: rename and repair incoming links.
- Aliases: "Merge K Sorted Sequences"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[][] sequences`, merge every row into a new nondecreasing `int[]`. The outer array may be empty; rows may be ragged or empty, but each row must be non-null and already sorted in nondecreasing order. Keep duplicates and do not change any input row. Reject a null outer array, a null row, an unsorted row, or a total length greater than `Integer.MAX_VALUE` with `IllegalArgumentException`.

### 08.00 - Graph Connections Interview Path

- Title: Graph Connections Interview Path
- Type: path. Destination: 15.01 - Graph Connections Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Graph Connections Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 08.01 - Can One Vertex Reach Another

- Title: Can One Vertex Reach Another
- Type: problem. Destination: 15.02 - Can One Vertex Reach Another.md.
- Action: rename and repair incoming links.
- Aliases: "Can One Vertex Reach Another"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a directed graph with `V >= 1`, represented by an adjacency list with one row per vertex, and valid vertex IDs `source` and `target` in `[0, V)`, return whether a directed route exists from `source` to `target`. A zero-edge route is allowed, so `source == target` returns `true`. Self-loops and parallel edges are allowed. Do not modify the graph. The outer adjacency list supports O(1) indexed row access, such as an `ArrayList`; each row is iterated in time linear in its number of outgoing edges. Each neighbor ID is valid and represents a directed edge.

### 08.02 - Fewest Edges to a Vertex

- Title: Fewest Edges to a Vertex
- Type: problem. Destination: 15.03 - Fewest Edges to a Vertex.md.
- Action: rename and repair incoming links.
- Aliases: "Fewest Edges to a Vertex"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a directed, unweighted graph with `V >= 1`, an adjacency-list row for every vertex, and valid `source` and `target` IDs in `[0, V)`, return the fewest edges on any directed route from `source` to `target`. Return `-1` if no route exists. `source == target` has a zero-edge route and returns `0`. Self-loops and parallel edges are allowed. Do not modify the graph. The outer adjacency list supports O(1) indexed row access, such as an `ArrayList`; each row is iterated in time linear in its outgoing edges. Each neighbor ID is valid and represents a directed edge.

### 08.03 - Minimum-Cost Route

- Title: Minimum-Cost Route
- Type: problem. Destination: 15.04 - Minimum-Cost Route.md.
- Action: rename and repair incoming links.
- Aliases: "Minimum-Cost Route"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a directed graph with `V >= 1`, a weighted adjacency list, valid `source` and `target` IDs in `[0, V)`, and nonnegative `int` edge weights, return the minimum total edge cost on a route from `source` to `target`. Return `-1L` if no route exists. `source == target` has cost `0L`. Self-loops and parallel edges are allowed. Do not modify the graph. The outer adjacency list supports O(1) indexed row access, such as an `ArrayList`; each row is iterated in time linear in its number of outgoing edges. Each edge destination is a valid vertex ID. A row stores outgoing edges only.

### 08.04 - Connected Components Interview Path

- Title: Connected Components Interview Path
- Type: path. Destination: 15.05 - Connected Components Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Connected Components Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: What changes / Recall

### 08.05 - Count Connected Components

- Title: Count Connected Components
- Type: problem. Destination: 15.06 - Count Connected Components.md.
- Action: rename and repair incoming links.
- Aliases: "Count Connected Components"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given `vertexCount >= 0` and a non-null `int[][] edges` for an undirected graph with vertex IDs `0 .. vertexCount - 1`, return the number of connected components. Each edge row must contain exactly two valid IDs. Vertices without incident edges each count as a component. Self-loops and parallel edges are allowed. Do not change `edges`.

### 08.06 - Count Land Regions

- Title: Count Land Regions
- Type: problem. Destination: 15.07 - Count Land Regions.md.
- Action: rename and repair incoming links.
- Aliases: "Count Land Regions"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null rectangular `int[][] grid` containing only `0` (water) and `1` (land), return the number of land regions using **four-directional** adjacency: up, down, left, and right. Diagonal contact alone does not connect land cells. Do not change the grid.

### 08.07 - Detect a Directed Graph Cycle

- Title: Detect a Directed Graph Cycle
- Type: problem. Destination: 16.01 - Detect a Directed Graph Cycle.md.
- Action: rename and repair incoming links.
- Aliases: "Detect a Directed Graph Cycle"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a well-formed directed adjacency list with one outgoing-neighbor row per vertex, return whether the graph contains a directed cycle. Row u stores each arc u → v. The graph may be disconnected; self-loops count as cycles. Repeated arcs alone do not make a cycle. Do not change the graph.

### 08.08 - Detect an Undirected Graph Cycle

- Title: Detect an Undirected Graph Cycle
- Type: problem. Destination: 15.08 - Detect an Undirected Graph Cycle.md.
- Action: rename and repair incoming links.
- Aliases: "Detect an Undirected Graph Cycle"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given vertexCount ≥ 0 and an edge list int[][] edges, return whether the undirected graph contains a cycle. Each two-element row [u, v] represents one logical edge, and endpoint IDs are valid by precondition. Parallel edges and self-loops are allowed. Do not change the edge list.

### 09.01 - Store and Look Up Words

- Title: Store and Look Up Words
- Type: problem. Destination: 13.01 - Store and Look Up Words.md.
- Action: rename and repair incoming links.
- Aliases: "Store and Look Up Words"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Start with an empty dictionary. Process a sequence of operations:

### 09.02 - Check Whether Any Stored Word Starts With a Prefix

- Title: Check Whether Any Stored Word Starts With a Prefix
- Type: problem. Destination: 13.02 - Check Whether Any Stored Word Starts With a Prefix.md.
- Action: rename and repair incoming links.
- Aliases: "Check Whether Any Stored Word Starts With a Prefix"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Start with an empty dictionary. Process operations that insert non-null Java strings and query whether any stored word starts with a prefix. For a query, return true exactly when **at least one stored word begins with the exact prefix**. Matching compares Java String contents case-sensitively, with no Unicode normalization. The dictionary is insertion-only; null inputs are outside the contract. The empty prefix follows the same existential rule:

### 10.00 - Subset Choices Interview Path

- Title: Subset Choices Interview Path
- Type: path. Destination: 18.00 - Subset Choices Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Subset Choices Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 10.01 - Enumerate Subsets of Distinct Values

- Title: Enumerate Subsets of Distinct Values
- Type: problem. Destination: 18.01 - Enumerate Subsets of Distinct Values.md.
- Action: rename and repair incoming links.
- Aliases: "Enumerate Subsets of Distinct Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` whose values are all distinct, return every subset exactly once. Include the empty subset. Sort the values within each returned subset in ascending order; the outer list may be in any order. Do not change the input array.

### 10.02 - Enumerate Unique Subsets with Repeated Values

- Title: Enumerate Unique Subsets with Repeated Values
- Type: problem. Destination: 18.02 - Enumerate Unique Subsets with Repeated Values.md.
- Action: rename and repair incoming links.
- Aliases: "Enumerate Unique Subsets with Repeated Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` that may contain repeated values, return each distinct value-subset exactly once. Include the empty subset. Sort the values within each returned subset in nondecreasing order; the outer list may be in any order. Do not change the input array.

### 10.03 - Fixed-Size Choices Interview Path

- Title: Fixed-Size Choices Interview Path
- Type: path. Destination: 18.03 - Fixed-Size Choices Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Fixed-Size Choices Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 10.04 - Choose K Distinct Values

- Title: Choose K Distinct Values
- Type: problem. Destination: 18.04 - Choose K Distinct Values.md.
- Action: rename and repair incoming links.
- Aliases: "Choose K Distinct Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` whose values are pairwise distinct, and an integer `k` with `0 <= k <= values.length`, return every choice of exactly `k` values once. Within each returned list, keep values in their original input-index order. The outer list may be in any order. Do not change the input. Pairwise distinctness is a precondition; the implementation relies on it and does not scan to reject duplicates. A null array or `k` outside `0..values.length` is invalid and causes `IllegalArgumentException`.

### 10.05 - Arrange K Distinct Values

- Title: Arrange K Distinct Values
- Type: problem. Destination: 18.05 - Arrange K Distinct Values.md.
- Action: rename and repair incoming links.
- Aliases: "Arrange K Distinct Values"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` whose values are pairwise distinct, and an integer `k` with `0 <= k <= values.length`, return every ordered arrangement of exactly `k` distinct input values once. Order within each list matters; the outer list may be in any order. Do not change the input. Pairwise distinctness is a precondition; the implementation relies on it and does not scan to reject duplicates. A null array or `k` outside `0..values.length` is invalid and causes `IllegalArgumentException`.

### 10.06 - Place Nonattacking Queens

- Title: Place Nonattacking Queens
- Type: problem. Destination: 18.06 - Place Nonattacking Queens.md.
- Action: rename and repair incoming links.
- Aliases: "Place Nonattacking Queens"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given an integer `n >= 0`, return every distinct way to place `n` queens on an `n × n` board so that each row contains one queen and no two queens share a column or diagonal. Represent each board as an `int[] columns`, with `columns[row]` equal to that row's queen column. Return the arrays in any order. Mirrored boards are distinct when their column arrays differ.

### 11.00 - Interval Optimization Interview Path

- Title: Interval Optimization Interview Path
- Type: path. Destination: 17.04 - Interval Optimization Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Interval Optimization Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Practice order / Recall

### 11.01 - Select the Most Compatible Intervals

- Title: Select the Most Compatible Intervals
- Type: problem. Destination: 17.05 - Select the Most Compatible Intervals.md.
- Action: rename and repair incoming links.
- Aliases: "Select the Most Compatible Intervals"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null Java `List<Interval>` with no null entries, where each immutable interval has integer endpoints and `start < end`, return a maximum-size subset of pairwise compatible intervals. Intervals are half-open `[start, end)`, so one can follow another when the earlier `end <=` later `start`. The list may be empty. Do not change the input list or its intervals. Any maximum-size selection is valid.

### 11.02 - Select the Most Valuable Compatible Intervals

- Title: Select the Most Valuable Compatible Intervals
- Type: problem. Destination: 17.06 - Select the Most Valuable Compatible Intervals.md.
- Action: rename and repair incoming links.
- Aliases: "Select the Most Valuable Compatible Intervals"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null Java `List<WeightedInterval>` with no null entries, where each immutable interval has integer endpoints `start < end` and a signed `int` weight, return a compatible selection with maximum total weight and its total as a `long`. Intervals are half-open `[start, end)`; touching endpoints are compatible. The empty selection is allowed and has total weight zero, so return it when every nonempty selection has negative total weight. Do not change the input list or its intervals. Any maximum-weight selection is valid.

### 12.01 - Maximum Cargo Value Under a Weight Limit

- Title: Maximum Cargo Value Under a Weight Limit
- Type: problem. Destination: 22.01 - Maximum Cargo Value Under a Weight Limit.md.
- Action: rename and repair incoming links.
- Aliases: "Maximum Cargo Value Under a Weight Limit"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given non-null `int[] weights`, `int[] values` of equal length, and integer capacity `0 <= capacity < Integer.MAX_VALUE`, return the maximum total value obtainable by choosing item indices whose total weight is at most the capacity. Each item index may be chosen **at most once**; the empty selection is allowed. Weights may be zero but not negative. Values may be negative. Do not change either array. The result is a `long`. Null arrays, unequal lengths, or negative weights are invalid.

### 12.02 - Maximum Cargo Value with Reusable Items Under a Weight Limit

- Title: Maximum Cargo Value with Reusable Items Under a Weight Limit
- Type: problem. Destination: 22.02 - Maximum Cargo Value with Reusable Items Under a Weight Limit.md.
- Action: rename and repair incoming links.
- Aliases: "Maximum Cargo Value with Reusable Items Under a Weight Limit"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given non-null `int[] weights`, `int[] values` of equal length, and integer capacity `0 <= capacity < Integer.MAX_VALUE`, return the maximum total value obtainable with total weight at most the capacity. Each item type may be selected any number of times. Every weight must be **strictly positive**, values may be negative, and the empty selection is allowed. Do not change either array. Return a `long`. Strictly positive weights keep the optimum finite: every take reduces the remaining capacity. In particular, a reusable zero-weight item with positive value is not allowed because it could be selected without limit. Null arrays, unequal lengths, or nonpositive weights are invalid.

### 13.01 - Find the Value Without a Pair

- Title: Find the Value Without a Pair
- Type: problem. Destination: 27.01 - Find the Value Without a Pair.md.
- Action: rename and repair incoming links.
- Aliases: "Find the Value Without a Pair"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null, non-empty `int[] values` in which exactly one value occurs once and every other distinct value occurs exactly twice, return the value that occurs once. This frequency pattern is a precondition. Do not change the input. A null or empty array is invalid and causes `IllegalArgumentException`. The optimized implementation below relies on the frequency precondition; it does not validate how often each value occurs.

### 13.02 - Count Set Bits

- Title: Count Set Bits
- Type: problem. Destination: 27.02 - Count Set Bits.md.
- Action: rename and repair incoming links.
- Aliases: "Count Set Bits"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given any Java `int value`, return the number of `1` bits in its fixed-width 32-bit two's-complement representation. The result is between `0` and `32` inclusive.

### 14.00 - Binary Search Interview Path

- Title: Binary Search Interview Path
- Type: path. Destination: 09.00 - Binary Search Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: "Binary Search Interview Path"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Route / Relationship / After both attempts

### 14.01 - Lower Bound Position

- Title: Lower Bound Position
- Type: problem. Destination: 09.02 - Lower Bound Position.md.
- Action: rename and repair incoming links.
- Aliases: "Lower Bound Position"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null `int[] values` sorted in ascending order and an `int target`, return the index of the first value greater than or equal to the target. If every value is smaller, return `values.length`. Do not change the input. The result is a position in `[0, n]`, not always an array index.

### 14.02 - Minimum Processing Rate

- Title: Minimum Processing Rate
- Type: problem. Destination: 09.08 - Minimum Processing Rate.md.
- Action: rename and repair incoming links.
- Aliases: "Minimum Processing Rate"
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a non-null, non-empty `int[] sizes` of positive job sizes and a positive `long hours`, return the minimum positive integer processing rate that finishes all jobs within the budget. Jobs run serially. Each job independently uses `ceil(size / rate)` whole hours; fractional time cannot carry between jobs. Return `-1` if `hours < sizes.length`, since every positive job needs at least one hour. Do not change the array.

### 15.00 - Dynamic Programming State Design

- Title: Dynamic Programming State Design
- Type: path. Destination: 24.01 - Dynamic Programming State Design.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: One-prefix and two-prefix DP state comparison, with nonadjacent sum, subsequence length, and edit distance.

### 15.01 - Largest Nonadjacent Sum

- Title: Largest Nonadjacent Sum
- Type: problem. Destination: 21.03 - Largest Nonadjacent Sum.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a nonempty array of signed Java `int` values, choose at least one index. No chosen indices may be adjacent. Return the largest possible sum as a `long`. Leave the array unchanged. A null or empty array is invalid and causes an `IllegalArgumentException`.

### 15.02 - Longest Common Subsequence Length

- Title: Longest Common Subsequence Length
- Type: problem. Destination: 24.02 - Longest Common Subsequence Length.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given two non-null Java strings, return the largest number of UTF-16 code units that can be matched in both strings in their original order. A match may skip units anywhere, including at the start. Matching is case sensitive. Return only the length as an `int`. A null string causes an `IllegalArgumentException`.

### 15.03 - Minimum Text Edits

- Title: Minimum Text Edits
- Type: problem. Destination: 24.03 - Minimum Text Edits.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given two non-null Java strings, return the minimum number of unit-cost edits needed to change the first into the second. The allowed edits are inserting one UTF-16 code unit, deleting one code unit, or replacing one code unit. Return the count as an int. The comparison is raw and case sensitive: do not normalize or case-fold the strings. A null string causes IllegalArgumentException. The input units are those visited by Java charAt. A supplementary Unicode code point is encoded as two UTF-16 units, so removing it costs two edits here. A grapheme cluster, which may contain multiple code points, is not treated as one unit. Paired and unpaired surrogate units are ordinary units for this contract; a lone surrogate is not rejected.

### 16.00 - Graph Ordering Interview Path

- Title: Graph Ordering Interview Path
- Type: path. Destination: 16.00 - Graph Ordering Interview Path.md.
- Action: retain and review.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Directed cycle and prerequisite ordering contracts, including the after-attempt diagram.

### 16.01 - Schedule Tasks with Prerequisites

- Title: Schedule Tasks with Prerequisites
- Type: problem. Destination: 16.02 - Schedule Tasks with Prerequisites.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given an `int taskCount >= 0` and an `int[][] prerequisites`, order the tasks numbered from `0` through `taskCount - 1`. Each row `[p, d]` requires task `p` to appear before task `d`. Every task must appear exactly once. Any order that meets all requirements is valid. Return an `Optional<int[]>` containing a complete order when possible. With zero tasks and no prerequisites, return a present empty array. If no complete order exists, return `Optional.empty()`. Duplicate pairs are allowed. A task may list itself as a prerequisite, which makes a complete order impossible. Throw `IllegalArgumentException` for a negative task count, a null prerequisite array, a null row, a row whose length differs from two, or a task ID outside the valid range. Leave the input and its rows unchanged.

### 17.00 - Delimiter and Interval Interview Path

- Title: Delimiter and Interval Interview Path
- Type: path. Destination: 17.08 - Delimiter and Interval Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Independent comparison of pending state in nested delimiter validation, closed-interval union, and resource demand.

### 17.01 - Validate Nested Delimiters

- Title: Validate Nested Delimiters
- Type: problem. Destination: 11.01 - Validate Nested Delimiters.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a Java string containing only the six delimiter symbols `()[]{}`, return whether every opening symbol has a matching closing symbol of the same type and the pairs are correctly nested. The empty string is valid. Throw `IllegalArgumentException` for null or any character outside the six allowed symbols, even if the string also contains a nesting error. The input is unchanged.

### 17.02 - Merge Closed Intervals

- Title: Merge Closed Intervals
- Type: problem. Destination: 17.01 - Merge Closed Intervals.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given an `int[][]` whose rows are `[start, end]` with `start <= end`, return pairwise disjoint closed intervals with the same union on the real line, sorted by start. Endpoints are included, so intervals that share an endpoint must merge. A row `[x, x]` represents one point. Return a new outer array with fresh rows and leave the input array and its rows unchanged. An empty array yields an empty result. Throw `IllegalArgumentException` for a null input, a null row, a row with a length other than two, or a start greater than its end.

### 17.03 - Minimum Resources for Scheduled Jobs

- Title: Minimum Resources for Scheduled Jobs
- Type: problem. Destination: 17.07 - Minimum Resources for Scheduled Jobs.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given an `int[][] jobs`, where each row is a positive-duration half-open interval `[start, end)`, return the minimum number of resources needed to run every job without assigning the same resource to overlapping jobs. A job ending at time `t` does not overlap a job starting at `t`. Timestamps may be negative or any other `int` value. Return the count only; leave the input array and its rows unchanged. An empty array returns `0`. Throw `IllegalArgumentException` for a null array, a null row, a row that does not contain exactly two values, or a row with `start >= end`. Validate every row before returning a result.

### 18.00 - Tree and Grid Traversal Interview Path

- Title: Tree and Grid Traversal Interview Path
- Type: path. Destination: 15.14 - Tree and Grid Traversal Interview Path.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Independent comparison of tree diameter and unweighted grid traversal, including the one-blocked-cell variant.

### 18.01 - Binary Tree Diameter

- Title: Binary Tree Diameter
- Type: problem. Destination: 12.06 - Binary Tree Diameter.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given the root of a finite binary tree, return the largest number of edges on any path between two nodes as a `long`. A path may start and end at the same node. The root may be null, and an empty tree or single node has diameter zero. Node values may repeat, and paths depend on node identity. Assume there are no cycles or shared children. Leave all nodes unchanged.

### 18.02 - Fewest Moves Across a Grid

- Title: Fewest Moves Across a Grid
- Type: problem. Destination: 15.12 - Fewest Moves Across a Grid.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a rectangular `int[][] grid` with at least one row and column, a cell value of 1 is open and 0 is blocked. The `int[] start` and `int[] goal` each contain exactly two entries `[row, column]`, using zero-based indices. One move goes from an open cell to an orthogonally adjacent open cell. Return the minimum number of moves as a `long`, or −1 if either endpoint is blocked or no path exists. An open start equal to the goal uses zero moves. Leave all inputs unchanged. Throw `IllegalArgumentException` for a null, empty, or ragged grid, any null row or value other than 0 or 1, or a null, malformed, or out-of-bounds coordinate. Validate the entire input before returning any result.

### 18.03 - Fewest Moves with One Blocked Cell Allowed

- Title: Fewest Moves with One Blocked Cell Allowed
- Type: problem. Destination: 15.13 - Fewest Moves with One Blocked Cell Allowed.md.
- Action: rename and repair incoming links.
- Aliases: none
- Inbound wiki heading targets: none in baseline scan
- Preserve: Given a nonempty rectangular `int[][] grid`, a cell value of `1` is open and `0` is blocked. The `int[] start` and `int[] goal` each contain exactly two entries `[row, column]`, using zero-based coordinates. From an open cell, one move enters an orthogonally adjacent cell and costs one move. You may enter at most one blocked cell during the route; the pass is optional and is consumed exactly when you enter a blocked cell. After entering that blocked cell, you may leave it on the next move for an adjacent open cell, but no second blocked cell may be entered. The start and goal must both be open. Return the minimum number of moves as a `long`, or `-1` if either valid endpoint is blocked or no route exists. An open start equal to the goal takes zero moves. Leave all input arrays unchanged. Validate the entire grid and both coordinates before returning any result. Throw `IllegalArgumentException` for a null, empty, or ragged grid, a null row, any cell value other than `0` or `1`, or a null, malformed, or out-of-bounds coordinate. A blocked endpoint returns `-1` even when start and goal are equal, but validation still takes precedence.

### 90.01 - Core Operations Transfer

- Title: Core Operations Transfer
- Type: transfer note. Destination: 90.01 - Core Operations Transfer.md.
- Action: retain and review.
- Aliases: "Core Operations Transfer"
- Inbound wiki heading targets: Deque operation contracts, Lower and upper boundaries, Non-adjacent sum with a non-empty choice
- Preserve: Duplicate values / Deque operation contracts / Directed Boolean adjacency matrix / Lower and upper boundaries / Non-adjacent sum with a non-empty choice

### 90.02 - Text and Search Transfer

- Title: Text and Search Transfer
- Type: transfer note. Destination: 90.02 - Text and Search Transfer.md.
- Action: retain and review.
- Aliases: "Text and Search Transfer"
- Inbound wiki heading targets: Common prefix versus common subsequence, Independently rounded jobs and minimum rate
- Preserve: Prefix existence / Prompt: does any stored word begin with this prefix? / Transfer: use a naturally ordered `TreeSet<String>` / Common prefix versus common subsequence / Prompt: longest common prefix

### 90.03 - Graph Ordering and Connectivity Transfer

- Title: Graph Ordering and Connectivity Transfer
- Type: transfer note. Destination: 90.03 - Graph Ordering and Connectivity Transfer.md.
- Action: retain and review.
- Aliases: "Graph Ordering and Connectivity Transfer"
- Inbound wiki heading targets: Connectivity with additions only, Prerequisites and a valid order
- Preserve: Prerequisites and a valid order / Connectivity with additions only / Offline minimum spanning tree

### 99.01 - Google SWE Interview Readiness

- Title: Google SWE Interview Readiness
- Type: support. Destination: 99.01 - Google SWE Interview Readiness.md.
- Action: retain and review.
- Aliases: "Google SWE Interview Readiness"
- Inbound wiki heading targets: Attempt to debrief, Worked interview walkthrough
- Preserve: Attempt to debrief / Worked interview walkthrough / Configurable mock practice / Questions for the recruiter / Official references

### 99.02 - Practice Quick Capture

- Title: Practice Quick Capture
- Type: support. Destination: 99.02 - Practice Quick Capture.md.
- Action: retain and review.
- Aliases: "Practice Quick Capture"
- Inbound wiki heading targets: Review and next action, Session
- Preserve: Session / Attempt evidence / Review and next action / Privacy

## Requested additions

Record the canonical destination, prerequisites, contract differences, approach progression, and verification evidence as each group is completed.

### GROUP 01 — ARRAY SCANNING AND RANK SELECTION

- [x] Largest and smallest element.
- [x] Second-largest distinct element.
- [x] Kth-largest and kth-smallest array value.
- [x] Return the largest k values.
- Owners: 01.01 through 01.04. Prerequisites: array traversal, sorting, and Java priority queues.
- Progression: extrema, distinct runner-up, occurrence rank, ordered selection. Compare scans, sorted copies, bounded heaps and three-way partition.
- Java 21: four notes compiled and passed; batch rank implementations agreed on repeated-value inputs for both directions, and preserved the arrays.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 02 — FREQUENCY COUNTING AND MAJORITY VOTING

- [x] Majority greater than n/2, guaranteed to exist.
- [x] Majority greater than n/2 without an existence guarantee.
- [x] All values occurring more than n/3 times.
- Owners 02.01–02.03. Use frequency maps as the baseline, then cancel unequal pairs or distinct triples and verify candidates where required. Java 21 checks passed for three notes, including a frequency oracle for the one-third variant.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 03 — HASHING, DUPLICATES, AND MISSING VALUES

- [x] Missing Number from 0..n.
- [x] All missing values under an explicit bounded-range contract.
- [x] Duplicate Number under an explicit range and repetition contract.
- [x] Missing and repeated number.
- [x] Longest Consecutive Sequence in an unsorted array.
- Owners 03.01–03.05. Short duplicate detection remains in Core Operations Transfer. Build on hash-set membership, index ranges, XOR cancellation, and cycle entry. Java 21 checks passed for five notes.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 04 — IN-PLACE ARRAY CHANGES

- [x] Remove duplicates from a sorted array.
- [x] Allow at most two occurrences as a meaningful follow-up.
- [x] Remove a specified value.
- [x] Move zeroes while preserving nonzero order.
- [x] Rotate an array by k positions.
- [x] Sort an array containing only 0, 1, and 2.
- Owners 04.01–04.05. The two-copy contract is a verified follow-up in 04.01. Build on array prefixes and mutation, then compare reversal and partition as distinct approaches. Java 21 checks passed for every reference method.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 05 — PAIRS AND TRIPLETS

- [x] Three Sum Closest.
- Three Sum Closest is owned by 05.05 and linked from the retained Pair Sum Interview Path. The contract returns one widened sum with deterministic ties. Java 21 checks passed on ties, overflow-sensitive input, invalid input, and mutation.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 06 — ANAGRAM RECOGNITION AND GROUPING

- Preserved both original notes. Added folded questions on code points, duplicate entries, hash equality, and full-string versus window contracts.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 07 — PREFIX, SUFFIX, AND EXACT-SUM RANGES

- [x] Repeated immutable range-sum queries as focused practice if currently present only in theory.
- [x] Count contiguous subarrays with sum equal to a target.
- Owners 07.01–07.02. Reuse boundary sums for range queries, or count earlier prefix frequencies. Added a comparison and a fictional follow-up to the existing path. Both Java references passed, including a quadratic count oracle and wide arithmetic.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 08 — SLIDING WINDOWS

- [x] Maximum sum of a fixed-length window as the simple state-update entry.
- [x] Longest substring without repeating characters.
- [x] Permutation in a string.
- [x] Find all anagram starting positions.
- [x] Longest Repeating Character Replacement.
- [x] Minimum Window Substring.
- Owners 08.01–08.06 including the retained at-most-k-distinct note and the shared anagram start/existence implementation. Five new notes passed Java 21. Window contracts state code-unit or ASCII scope specifically.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 09 — BINARY SEARCH AND BOUNDARIES

- [x] Exact lookup as an introductory exercise where needed.
- [x] Upper bound.
- [x] First and last position of a target.
- [x] Count occurrences as a boundary-derived follow-up.
- [x] Search in a rotated sorted array with distinct values.
- [x] Find the minimum in a rotated sorted array.
- [x] Duplicate-valued rotated input as a later contract variation.
- Owners 09.01–09.08 including retained lower bound and minimum rate. First+last teaches counting as a follow-up; rotated search covers duplicates. Five new notes passed Java 21 with randomized rotated-input checks and exhaustive distinct minimum rotations up to size 29.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 10 — LINKED-LIST POINTERS AND MUTATION

- [x] Find the middle.
- [x] Remove the nth node from the end.
- [x] Merge two sorted linked lists.
- [x] Palindrome linked list.
- [x] Intersection of two linked lists.
- Owners 10.01–10.03 and 10.10–10.11. Five new Java notes passed checks for node identity, invalid removal without mutation, merge ties, and palindrome restoration.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 11 — STACKS, MONOTONIC STRUCTURES, AND WATER PROBLEMS

- [x] Daily Temperatures.
- [x] Trapping Rain Water.
- Owners 11.02 and 11.06. Both Java notes passed, including a per-position oracle for water height and widened sum.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 12 — BINARY TREES AND BSTS

- [x] Maximum depth.
- [x] Level-order traversal.
- [x] Invert a binary tree.
- [x] Check whether two trees are identical.
- [x] Validate a BST.
- [x] Right-side view as a level-traversal extension.
- Owners 12.01–12.05. Right-side view is a verified level-order follow-up. Five Java notes passed, including shape, node identity, global ancestor bounds, and extreme keys.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 13 — TRIES AND DICTIONARY QUERIES

- Both original trie exercises are canonical. Added a guided path and walkthrough comparing exact membership, prefix existence, and empty dictionaries.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 14 — HEAPS, SELECTION, AND STREAMS

- [x] Kth-largest value in a stream.
- [x] Median from a stream.
- [x] Merge k sorted linked lists as a representation-specific follow-up where its node and mutation contract warrants separate treatment.
- Owners 14.03–14.05. Three Java notes passed, including empty streams, duplicate ranks, widened medians, and reused merge nodes.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 15 — GRAPH AND GRID TRAVERSAL

- [x] Maximum land-region area.
- [x] Flood Fill.
- [x] Rotting Oranges or an explicitly equivalent multi-source BFS problem.
- Owners 15.09–15.11. Java 21 passed component-size, diagonal, in-place fill, same-color, unreachable and parallel-source cases.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 16 — DIRECTED CYCLES AND PREREQUISITES

- [x] Whether all tasks can be completed.
- [x] Whether the valid ordering is unique.
- Owner 16.03 teaches feasibility and order classification, including a partial-choice case that still has a cycle. Java 21 passed.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 17 — INTERVAL OPERATIONS AND SCHEDULING

- [x] Insert an interval.
- [x] Intersections between two interval lists.
- [x] Minimum removals to eliminate overlap.
- Owners 17.02, 17.03 and 17.09. Java 21 passed insertion, closed-point overlap, half-open adjacency, and negative endpoints. Existing scheduling and comparison paths remain.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 18 — BACKTRACKING AND CHOICE SPACES

- [x] Combination Sum with reusable candidates.
- [x] Combination Sum with each input used at most once.
- [x] Unique permutations with repeated values.
- [x] Word Search in a grid.
- Owners 18.07–18.09. Reuse, single-use with repeated values, unique arrangements, and path-specific visitation passed Java checks.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 19 — PALINDROME VARIATIONS

- [x] Valid palindrome after at most one deletion.
- [x] Longest palindromic substring.
- [x] Count palindromic substrings.
- [x] Palindrome partitioning.
- Owners 19.03–19.05. Longest and count share center expansion. Exact text-unit contract is explicit. All three new Java notes passed.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 20 — CONTIGUOUS OPTIMIZATION

- [x] Maximum subarray sum.
- [x] Return the optimal subarray boundaries as a substantive follow-up.
- [x] Maximum product subarray.
- [x] Maximum circular subarray.
- Owners 20.01–20.03. Sum and recovered boundaries, exact product, and wraparound passed Java checks, including independent small-array oracles.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 21 — ONE-DIMENSIONAL DP FOUNDATIONS

- [x] Climbing Stairs.
- [x] Minimum Cost Climbing Stairs.
- [x] Decode Ways as a later state-definition exercise.
- Owners 21.01, 21.02, and 21.04. Counts use exact arithmetic. Minimum cost and digit token validation passed boundary checks.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 22 — COIN CHOICES AND KNAPSACK

- [x] Minimum number of coins.
- [x] Number of coin combinations.
- Owners 22.03–22.04. Distinct denominations, unreachable amounts and order-independent counting passed checks. Both original knapsack notes are retained.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 23 — GRID DYNAMIC PROGRAMMING

- [x] Unique Paths.
- [x] Unique Paths with Obstacles.
- [x] Minimum Path Sum.
- Owners 23.01–23.02. Obstacles are a verified variation in 23.01. Both notes passed Java checks including empty and blocked grids, exact wide counts, and signed costs.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 24 — SEQUENCES AND TEXT DP

- [x] Longest increasing contiguous range.
- [x] Longest Increasing Subsequence.
- [x] Longest palindromic subsequence as a related DP extension.
- Owners 24.04–24.06. Compared both LIS algorithms on repeated and signed generated inputs. All three Java notes passed.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 25 — STOCK TRANSACTION STATES

- [x] One transaction.
- [x] Unlimited transactions.
- [x] At most two transactions.
- [x] At most k transactions.
- [x] Transactions with a fee.
- [x] Transactions with a cooldown.
- Owners 25.01–25.04. Two trades is a checked wrapper for the capped problem. Fee and cooldown have separate checked methods. Six contracts are represented.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 26 — DESIGNING SMALL DATA STRUCTURES

- [x] Min Stack.
- [x] Queue using stacks.
- [x] LRU Cache.
- Owners 26.01–26.03. Java traces passed for duplicate minima, lazy FIFO transfer, recency promotion, replacement, and zero capacity.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

### GROUP 27 — BIT MANIPULATION PATTERNS

- [x] Two values without pairs.
- Owner 27.03. Tested XOR separation including the sign bit. Original singleton and population-count Java checks passed.
- [x] Group navigation, preservation review, references, diagram rendering, and final regression checks.

## Verification log

- Baseline file inventory and destination number collision check complete.

- Baseline Docusaurus production build passed. Output reported only the known historical archive references. Captured all 83 original slugs in baseline-slugs.json.


## Initial expansion verification

- **Inventory:** 184 Markdown notes in Problem Solving. These comprise 137 standalone problems, 36 guides, three independent comparisons, three transfer notes, two practice support notes, and three indexes including references. The expansion added 79 problems, 21 guides, and one reference index. Multi-contract notes count once in the cold directory.
- **Preservation and migration:** All 83 originals resolved to their planned destinations. The 81 non-index bodies were checked against the baseline Git objects after normalizing renamed links. The two index notes retain their original entry functions and were reindexed. All 75 renamed notes retain their old public slug and an old-name alias. All 83 baseline slugs were found in final Docusaurus metadata. A vault-wide scan found zero explicit links pointing at original filenames that moved.
- **Java 21:** All 79 new notes compiled and ran their reference methods. Fifty-six retained standalone notes with inline Java passed the regression cases. The two retained trie problem contracts use one shared Java reference, which passed exact membership, prefix, and empty-dictionary checks. The existing fictional Two Sum excerpt and the retained grid snapshot diagnostic also ran in wrappers. Augmented checks include sorted-rank agreement, maximum-subarray boundary enumeration on small inputs, signed exact sums, substring ties, link restoration, circular sums, and LIS agreement.
- **Diagrams:** Chrome parsed and rendered 41 out of 41 practice and roadmap Mermaid diagrams with nonempty SVG text and bounds. Long new paths were adjusted for narrower reading panes, then rendered again.
- **Website:** The final production build passed with strict internal link, Markdown link, anchor, and route checks in Node 24. Browser previews checked the cold directory and sidebar, the array-selection comparison table and initially collapsed walkthrough, the opened guide SVG, the new rank note's Java block, and the two Java blocks on the preserved Two Sum public route.
- **Sources:** The four new public practice pages and four Java SE 21 API references in the references note were opened and checked against the local contracts. The previously unavailable historical audit archive still produces the website's existing notices. No new archive exception was added.
- **Git:** The expansion was committed as `c498929`, followed by the numbered navigation restoration in `630a78b`. Git whitespace checks passed. Local Obsidian workspace and theory edits were kept outside those commits.

Reproduction commands from the workspace root:

    python -X utf8 maintenance/dsa-expansion/verify_java.py
    npm --prefix website run build
    python -X utf8 maintenance/dsa-expansion/verify_migration.py
    python -X utf8 maintenance/dsa-expansion/verify_mermaid.py <path-to-Chrome>
    python -X utf8 maintenance/dsa-expansion/verify_preview.py <path-to-Chrome>
    git diff --check

The browser checks use the installed Mermaid dependency and the local production build. On this Windows runner headless Chrome used the approved local execution route because the restricted process could not launch Chromium's renderer. The previews only opened a local verification server.

## Post-expansion review against the plan

The review checked all 27 scoped groups, their canonical notes and follow-ups, the exercise style, and the paths back to the original material. Every problem and follow-up from the scoped addition checklist was represented. Where the exercise combines contracts in one note, the relevant implementation or wrapper has its own checks. At that checkpoint, the cold directory listed 137 unique exercises, including 79 from the expansion.

| Finding | Fix |
|---|---|
| The cold directory described 58 prompts even though it listed 137. The roadmap still described one independent comparison, and the topic map described array mutation as lacking focused practice. | Corrected the stale summaries and added a count check that compares the visible text to the actual directory. Updated topic-map descriptions to reflect the extended search, pair-sum, and prerequisite paths. |
| Four main paths lacked side-by-side contract tables. Several other parent guides routed to retained material only indirectly or omitted it from the progression table. The Pair Sum table and diagram stopped at the original triplet problem. | Completed nine guide tables, including retained exercises and their contract changes. Extended the Pair Sum table and added a compact separate diagram for the closest-triplet follow-up. |
| Seventy-two new checkpoints lacked their own question, and four used the same broad question. A single hint was too abrupt for some harder exercises. | Added or tailored the missing checkpoint questions. Added a second folded hint for nine exercises where another reasoning step helps. |
| The new exercises linked back to a path but did not point directly to an explained follow-up or comparison. | Added folded related practice links to all 79 additions. Each link says what changes, and related exercises still have one canonical owner. |
| Several state-heavy exercises had only a short prose trace. The data-structure designs lacked concrete snapshots for the sequence of operations. | Added 14 worked examples, tables or state traces. They include comparison of rank approaches, one-versus-many prefix matches, coverage and queue state, the stock cooldown transition, and cache eviction. |
| The replacement-window bound mixed a tight bound with upper-bound wording, and the Min Stack note stated a stronger worst-case deque operation guarantee than needed. | Clarified alphabet-dependent work in the replacement-window note and distinguished structural work, peeking, and amortized deque operations in Min Stack. |
| Four intentionally deferred families were not visible in the scope summary. | Listed generalized voting, advanced monotonic structures, group reversal, and LFU as deferred beyond this expansion. |
| The Java runner's general-purpose fixture imports could conceal a missing import in the published snippet. Some contract-heavy additions had only representative fixture cases. | Added a standalone compile using each new note's published imports. Added independent oracle comparisons for minimum cover, one-deletion palindrome, capped trading, fee and cooldown trading, and LRU operation sequences. All matched the existing Java implementations. |

The full Java 21 run passed for all 79 new snippets and the retained regression set. All 43 Mermaid diagrams parsed and rendered. The production build and six browser previews passed, including the opened Pair Sum and LRU callouts. Migration verification confirmed direct links from all 27 main guides to each of their exercises, one cold entry per standalone problem, preservation of all 83 originals, and all 83 original public slugs. Git whitespace checks passed. The build still reports the existing unavailable historical archive.

## Follow-up integration

The five practice commits from `29a93ec` through `7fc1d3d` added ten standalone prompts and two guided paths. Problem Solving now has **147 standalone prompts across 29 numbered groups**. Those prompts sit within **196 Markdown notes**, which also include 38 guided paths, three independent comparisons, three transfer notes, two practice support notes, and three indexes. The 38 guided paths include the main path for each group and additional guides within groups.

All 184 filenames from the preceding release (`630a78b`) remain present. The new files use available numbers, so existing notes keep their published routes.

| Placement | Additions and reasoning |
|---|---|
| 10 and 15 | Copy List With a Random Pointer and Clone Graph cross-link by the original-to-copy identity mapping. The list has a fixed traversal chain, while the graph discovers nodes through the same edges it copies. |
| 18 | Generate Parentheses adds prefix validity to a backtracking path and links to delimiter validation as a changed objective. |
| 21 and 22 | Word Break uses Boolean prefix reachability with reusable words. Partition Equal Subset Sum uses Boolean amount reachability with one use per array position. |
| 28 | Jump Game and Jump Game II change the requested result from reachable or unreachable to the minimum jump count. |
| 29 | Spiral Matrix, Rotate Image, and Set Matrix Zeroes compare traversal, coordinate permutation, and separate marking and mutation. |

The references index distinguishes public practice contracts from local variations such as the explicit unreachable result for Jump Game II. The Java fixtures include reference comparisons for greedy reachability, text segmentation, equal subset partition, and matrix zero propagation. Those checks use explicit reachable positions, recursive cut enumeration, exhaustive subsets, and an unchanged matrix snapshot, respectively.

### Follow-up verification

- **Inventory and routes:** The migration verifier confirmed 147 unique cold prompts, 29 numbered groups, and 196 Docusaurus titles matching their filenames. It accounted for all 83 original notes, checked the 81 retained non-index bodies, and confirmed all 83 original public slugs. All 75 explicit slug overrides match `630a78b`.
- **Java 21:** All ten follow-up examples compiled with their published imports and passed. Across the committed release at `7fc1d3d`, 89 added-example fixtures and 58 retained fixtures passed. The worktree run stopped at the locally edited Trie example because the verifier wraps its new demo class. The committed Trie fixture and the final retained fixture both passed from a clean export of `7fc1d3d`.
- **Diagrams:** All 45 practice and roadmap Mermaid diagrams rendered with nonempty SVG bounds and text, including both new guides.
- **Website:** The production build passed on Node 24. The generated pages contain one cold-directory link per prompt, list all 29 numbered sidebar groups in order, and show the correct exercise order in groups 28 and 29. The build still reports the known unavailable historical audit notes.
