# 07 · Graph theory

**Before the edits** · Evidence, line numbers and recommendations describe the original files. The links open today’s notes. See [changes and manual checks](manual-checks.md).

[Overview](README.md#file-review) · [Findings](findings.md) · [Previous course](06-cloud.md) · [Next course](08-math.md)

30 files reviewed · 30 site articles · 0 vault only · 0 used directly in the two directories

**Decision.** Keep the distinction between theorem, model assumptions and implementation. All seven modules have a route into the subject and all 28 numbered module pages have folded content. The public syllabus is the only page here without an outgoing note link.

Add a return from the syllabus and a link beside each module description. In the connectivity and matching sections, make the learner state how loops, isolated vertices or parallel edges change an answer before following the implementation link. A five-minute bridge from a graph traversal to RAG-018 could show why approximate neighbor search can miss a closer point. Preserve the proof track for learners who need it.

## Ordered file review

The first column gives review order. File numbers in the links remain unchanged. Each row shows a source line or question to inspect and the result of the applicable checks. A partial route can need another reference even when this file works well. See the [review method](verification.md) for scope.

### Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 001 | [00.00 - Reading Index](<../../Revision Library/Graph Theory/00.00 - Graph Theory - Reading Index.md>)<br>Index or route | L20 · Course entry | 31 linked notes | Keep the boundary between proof practice and the uncued coding directory. |

### 01 Basics

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 002 | [01.00 - Basics](<../../Revision Library/Graph Theory/01 Basics/01.00 - Graph Theory - Basics.md>)<br>Module | L46 · If the input is a list of undirected edges, can the number of vertices always be recovered from the endpoint IDs? | 1 folded | Retain |
| 003 | [01.01 - Graph Models and Degree Sequences](<../../Revision Library/Graph Theory/01 Basics/01.01 - Graph Theory - Graph Models and Degree Sequences.md>)<br>Lesson | L39 · When is a sequence graphical? | 1 folded | Retain |
| 004 | [01.02 - Walks, Paths, and Distance](<../../Revision Library/Graph Theory/01 Basics/01.02 - Graph Theory - Walks, Paths, and Distance.md>)<br>Lesson | L65 · Can a walk repeat a vertex? Can a trail repeat an edge? | 1 folded · diagram | Retain |
| 005 | [01.03 - Complete, Regular, and Bipartite Graphs](<../../Revision Library/Graph Theory/01 Basics/01.03 - Graph Theory - Complete, Regular, and Bipartite Graphs.md>)<br>Lesson | L72 · How many edges does Kₙ have? | 2 folded · diagram | Retain |

### 02 Structure and Symmetry

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 006 | [02.00 - Structure and Symmetry](<../../Revision Library/Graph Theory/02 Structure and Symmetry/02.00 - Graph Theory - Structure and Symmetry.md>)<br>Module | L17 · Relabel: Which vertex permutations preserve adjacency, and which vertices are interchangeable under those symmetries? | 2 folded · 1 table | Retain |
| 007 | [02.01 - Cut Vertices, Bridges, and Blocks](<../../Revision Library/Graph Theory/02 Structure and Symmetry/02.01 - Graph Theory - Cut Vertices, Bridges, and Blocks.md>)<br>Lesson | L91 · Which inequality separates the non-root articulation criterion from the bridge criterion? | 1 folded · 1 table · diagram | Retain |
| 008 | [02.02 - Automorphisms and Orbits](<../../Revision Library/Graph Theory/02 Structure and Symmetry/02.02 - Graph Theory - Automorphisms and Orbits.md>)<br>Lesson | L45 · In P₅, why are vertices 2 and 3 not in the same orbit even though they have equal degree? | 1 folded | Retain |
| 009 | [02.03 - Graph Reconstruction](<../../Revision Library/Graph Theory/02 Structure and Symmetry/02.03 - Graph Theory - Graph Reconstruction.md>)<br>Lesson | L44 · Why does each original edge contribute to exactly n−2 card-edge counts? | 1 folded · 1 table | Retain |

### 03 Trees and Connectivity

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 010 | [03.00 - Trees and Connectivity](<../../Revision Library/Graph Theory/03 Trees and Connectivity/03.00 - Graph Theory - Trees and Connectivity.md>)<br>Module | L16 · Spanning structure: Is the graph connected and acyclic? What changes when an edge is added or removed? | 2 folded · 1 table | Retain |
| 011 | [03.01 - Trees, Forests, and Spanning Trees](<../../Revision Library/Graph Theory/03 Trees and Connectivity/03.01 - Graph Theory - Trees, Forests, and Spanning Trees.md>)<br>Lesson | L60 · Why is &#124;E&#124;=n−1 alone insufficient to establish a tree? | 1 folded | Retain |
| 012 | [03.02 - Vertex and Edge Connectivity](<../../Revision Library/Graph Theory/03 Trees and Connectivity/03.02 - Graph Theory - Vertex and Edge Connectivity.md>)<br>Lesson | L84 · Why must an s–t vertex separator exclude both terminals? | 1 folded · diagram | Retain |
| 013 | [03.03 - Arboricity](<../../Revision Library/Graph Theory/03 Trees and Connectivity/03.03 - Graph Theory - Arboricity.md>)<br>Lesson | L56 · Why can &#124;E(G)&#124;/(&#124;V(G)&#124;−1) miss the arboricity lower bound? | 1 folded · diagram | Retain |

### 04 Eulerian and Hamiltonian Graphs

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 014 | [04.00 - Eulerian and Hamiltonian Graphs](<../../Revision Library/Graph Theory/04 Eulerian and Hamiltonian Graphs/04.00 - Graph Theory - Eulerian and Hamiltonian Graphs.md>)<br>Module | L44 · Which route objective may repeat vertices while still requiring every logical edge exactly once? | 2 folded · 1 table | Retain |
| 015 | [04.01 - Euler Trails and Circuits](<../../Revision Library/Graph Theory/04 Eulerian and Hamiltonian Graphs/04.01 - Graph Theory - Euler Trails and Circuits.md>)<br>Lesson | L67 · When does an Euler trail have to be closed? | 1 folded · 1 table · diagram | Retain |
| 016 | [04.02 - Hamilton Paths and Cycles](<../../Revision Library/Graph Theory/04 Eulerian and Hamiltonian Graphs/04.02 - Graph Theory - Hamilton Paths and Cycles.md>)<br>Lesson | L72 · If C5 fails both Dirac's and Ore's sufficient conditions, what can you conclude? | 1 folded · diagram | Retain |

### 05 Coloring and Planar Graphs

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 017 | [05.00 - Coloring and Planar Graphs](<../../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.00 - Graph Theory - Coloring and Planar Graphs.md>)<br>Module | L39 · In a scheduling conflict graph, what does a vertex represent and when is an edge added? | 1 folded · 1 table | Retain |
| 018 | [05.01 - Vertex Coloring, Edge Coloring, and Perfect Graphs](<../../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.01 - Graph Theory - Vertex Coloring, Edge Coloring, and Perfect Graphs.md>)<br>Lesson | L49 · What must be checked before calling a graph perfect? | 1 folded · 1 table | Retain |
| 019 | [05.02 - Planarity, Euler Formula, and Kuratowski](<../../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.02 - Graph Theory - Planarity, Euler Formula, and Kuratowski.md>)<br>Lesson | L48 · Does satisfying E ≤ 3V−6 prove planarity? | 1 folded | Retain |
| 020 | [05.03 - Coloring Planar Graphs](<../../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.03 - Graph Theory - Coloring Planar Graphs.md>)<br>Lesson | L39 · When is a missing color enough to finish the induction step? | 1 folded | Retain |
| 021 | [05.04 - Crossing Number and Thickness](<../../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.04 - Graph Theory - Crossing Number and Thickness.md>)<br>Lesson | L36 · How does the K5 example prove both cr(K5)=1 and θ(K5)=2? | 1 folded | Retain |

### 06 Matching and Domination

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 022 | [06.00 - Matching and Domination](<../../Revision Library/Graph Theory/06 Matching and Domination/06.00 - Graph Theory - Matching and Domination.md>)<br>Module | L47 · What changes when a selected matching must cover every vertex? | 1 folded · 1 table | Retain |
| 023 | [06.01 - Matchings and Augmenting Paths](<../../Revision Library/Graph Theory/06 Matching and Domination/06.01 - Graph Theory - Matchings and Augmenting Paths.md>)<br>Lesson | L145 · What side does Hall's condition saturate, and when does that imply a perfect matching? | 1 folded · diagram · java | Retain |
| 024 | [06.02 - Dominating Sets and Vertex Covers](<../../Revision Library/Graph Theory/06 Matching and Domination/06.02 - Graph Theory - Dominating Sets and Vertex Covers.md>)<br>Lesson | L52 · Under what condition is every vertex cover also a dominating set? | 1 folded · diagram | Retain |
| 025 | [06.03 - Factors and Factorization](<../../Revision Library/Graph Theory/06 Matching and Domination/06.03 - Graph Theory - Factors and Factorization.md>)<br>Lesson | L66 · Why is a 2-factor not necessarily a Hamilton cycle? | 1 folded · diagram | Retain |

### 07 Extremal Graph Theory

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 026 | [07.00 - Extremal Graph Theory](<../../Revision Library/Graph Theory/07 Extremal Graph Theory/07.00 - Graph Theory - Extremal Graph Theory.md>)<br>Module | L30 · Which result asks for a maximum edge count under a forbidden-subgraph condition? | 1 folded · 1 table | Retain |
| 027 | [07.01 - Turan and Mantel](<../../Revision Library/Graph Theory/07 Extremal Graph Theory/07.01 - Graph Theory - Turan and Mantel.md>)<br>Lesson | L59 · What does the 7-vertex Mantel threshold guarantee, and what does it not guarantee? | 1 folded · diagram | Retain |
| 028 | [07.02 - Ramsey Numbers](<../../Revision Library/Graph Theory/07 Extremal Graph Theory/07.02 - Graph Theory - Ramsey Numbers.md>)<br>Lesson | L59 · What five-vertex coloring shows R(3,3)&gt;5? | 1 folded · diagram | Retain |
| 029 | [07.03 - Szemeredi Regularity and Triangle Removal](<../../Revision Library/Graph Theory/07 Extremal Graph Theory/07.03 - Graph Theory - Szemeredi Regularity and Triangle Removal.md>)<br>Lesson | L71 · Which parameters are fixed before the regularity partition bounds K,n₀ are chosen? | 1 folded · diagram | Retain |

### Course pages continued

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 030 | [syllabus](<../../Revision Library/Graph Theory/syllabus.md>)<br>Index or route | L3 · Module 1: Basics | No link out | Add a return to the reading index and one link into each of the seven modules. |
