
Module Breakdown

1. System Characterization & Mutual Exclusion — Covers real-world examples, OS-level issues, web resource-sharing hurdles, and architectural plus fundamental models. Theoretical topics tackle missing global clocks and shared memory alongside Lamport and vector clocks, causal message ordering, global snapshots, and termination detection. Mutual exclusion covers algorithm classes, core theorem requirements, token versus non-token approaches, and evaluation metrics.
2. Deadlocks & Agreement — Contrasts resource deadlocks with communication deadlocks across prevention, avoidance, detection, and resolution strategies. Compares centralized detectors with distributed path-pushing (sharing wait-for dependency paths) and edge-chasing (forwarding probe messages along wait edges), followed by system models, interactive consistency, and practical uses of agreement protocols.
3. Objects & Remote Invocation — Explores object-to-object calls, RPC, event notifications, a Java RMI walkthrough, message passing, and group communication.
4. Transactions, Shared Memory & CORBA — Examines flat and nested transactions, atomic commit protocols, concurrency control, transaction-level deadlocks, and crash recovery. Also includes distributed shared memory design and consistency models, plus a CORBA case study covering RMI and core object services like Naming, Event/Notification, Security, Trading, and Transaction/Concurrency Control.
5. File & Name Services — Looks at file service building blocks, interfaces, design trade-offs, and implementation methods. Studies Sun NFS architecture alongside AFS (large-scale whole-file caching) and CODA (replication plus disconnected operation), plus the SNS naming model.
6. Scheduling & Load Balancing — Covers task placement and load distribution policies. Standard frameworks divide decisions across four rules: transfer, selection, location, and information policies.


The four prescribed textbooks for ASTU Distributed Systems (CSE1817OE31) map directly to specific modules of the syllabus:
Distributed Systems: Concepts and Design
2011·George Coulouris, Jean Dollimore, Tim Kindberg, Gordon Blair
Distributed Systems: Concepts and Design by George Coulouris, Jean Dollimore, and Tim Kindberg (Addison-Wesley / Pearson Education; 5th edition adds Gordon Blair, ISBN 978-9332575226). Covers Modules 1, 3, 4, and 5—system characterization, architectural and fundamental models, RPC, Java RMI, distributed transactions, CORBA, Sun NFS, AFS, and name services.
Advanced Concepts in Operating Systems
1994·Mukesh Singhal, Niranjan G. Shivaratri Open Library 3.3 out of 5 3.3/5
Advanced Concepts in Operating Systems by Mukesh Singhal and Niranjan G. Shivaratri. Primary reference for the theoretical algorithms in Modules 1, 2, and 6—logical clocks, causal ordering, global snapshots, termination detection, mutual exclusion, deadlock detection (path-pushing and edge-chasing), agreement protocols, and load-scheduling policies.
Distributed Operating Systems
1994·Andrew S. Tanenbaum
Distributed Operating Systems by Andrew S. Tanenbaum. Helpful companion for OS-level design issues, interprocess communication, distributed shared memory consistency models, and distributed file systems across Modules 1, 4, and 5.
Distributed System by P. K. Sinha (PHI, 2004). Concise, exam-oriented reference covering RPC, distributed shared memory, synchronization, resource/load management, and file/naming fundamentals across Modules 1–6.

Free Study Resources

• ASTU Syllabus Document. Read the official course entry and book list in the JEC Assam 7th-Semester Syllabus PDF.
• Tanenbaum & van Steen Companion Text. Maarten van Steen and Andrew S. Tanenbaum's Distributed Systems (3rd Edition, Version 3.02 PDF) provides free, updated coverage of architectures, naming, synchronization, consistency, replication, and fault tolerance.
