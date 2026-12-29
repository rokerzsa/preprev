# Production Engineering and Troubleshooting · JVM and Linux

[Production Engineering and Troubleshooting interview index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

[Rank 5 · PROD-011](#prod-011) · [Rank 7 · PROD-012](#prod-012) · [Rank 9 · PROD-013](#prod-013) · [Rank 14 · PROD-014](#prod-014) · [Rank 15 · PROD-015](#prod-015) · [Rank 21 · PROD-016](#prod-016) · [Rank 28 · PROD-017](#prod-017) · [Rank 29 · PROD-018](#prod-018) · [Rank 35 · PROD-019](#prod-019) · [Rank 40 · PROD-020](#prod-020)

## PROD-011

A Java service is using several cores and requests are slow. How do you find the hot code?

*Rank 5 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d confirm which process and threads consume CPU, compare demand with actual core allocation and collect repeated stack evidence from the matching JVM. Distinguish productive work, a hot algorithm, GC activity and spinning threads. A single busy sample is a lead. Correlate it with the release timeline, request shape and throughput before acting.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ ps -p 4200 -o pid,pcpu,comm
> 4200 285 java
> $ top -H -p 4200   # selected row
> 4312  96%  api-worker
> $ jcmd 4200 Thread.print   # selected frame
> "api-worker" nid=0x10d8 RUNNABLE
>   at Pricing.expandRules(Pricing.java:87)
> ~~~
>
> The hot Linux thread ID 4312 corresponds to hexadecimal 10d8. Repeated Java platform-thread dumps in the same PID namespace place that native thread in a newly enabled pricing loop. A second worker shows the same path. Disable the expensive branch if safe, verify completed orders per CPU and tail latency, then reproduce with the triggering input and add a bounded-work test.

> [!question]- Interviewer follow-ups
>
> **Could 285% CPU be meaningful?** On tools displaying one full core as 100%, a multithreaded process can use nearly three cores.
>
> **What if GC threads dominate?** Inspect allocation rate, GC logs and post-collection occupancy before blaming business logic.
>
> **Why be careful with jcmd?** Confirm the correct JVM, permissions and diagnostic impact. Use short approved captures and protect potentially sensitive output.
>
> **What if the request runs on a virtual thread?** The native ID identifies the platform carrier. A virtual thread can resume on another carrier, so use a virtual-thread-aware dump or a JFR recording to attribute work to the request.

> [!hint]- Quick revision
>
> Map hot native threads to repeated JVM stacks and prove the customer impact changes.
>
> **Search terms** · Linux top ps Java CPU jcmd Thread.print hot thread
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-002](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-012

A Java container is killed but its heap graph looks normal. How would you investigate?

*Rank 7 · JVM and Linux · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d establish whether the JVM raised an exception, the container hit a memory boundary or the node evicted the Pod. Compare the last termination reason, cgroup memory and node events on the same timeline. Heap usage excludes many charged allocations such as direct buffers, thread stacks and native libraries. A sampled graph can miss the peak.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> last state  OOMKilled   limit=1024 MiB
> heap used=520 MiB   direct buffers=310 MiB   charged total=1019 MiB
> $ free -m   # host view
> Mem: total 16384   available 7900
> ~~~
>
> The container approached its 1 GiB limit while the heap stayed near 520 MiB. Direct-buffer usage rose with large uploads. Host memory was available, making local limit pressure more plausible than a node-wide shortage. Limit concurrent uploads, stream payloads and verify total memory margin under similar load. Compare restart counts and completed uploads after the fix.

> [!question]- Interviewer follow-ups
>
> **Is exit 137 sufficient evidence?** No. It indicates a kill under the usual shell convention. Check the recorded reason and cgroup or node events.
>
> **What if native memory tracking shows little growth?** It may be disabled or miss third-party allocations. Compare operating-system memory and buffer data.
>
> **Would increasing Xmx help?** It can reduce remaining space for native allocations. Rebudget total memory before changing it.

> [!hint]- Quick revision
>
> A healthy heap can coexist with a process near its memory ceiling. Identify the killing authority.
>
> **Search terms** · OOMKilled container memory direct buffers cgroup Java free
>
> [Reference](https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-011](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-011>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-013

Heap usage keeps climbing. What would convince you there is a memory leak?

*Rank 9 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d compare the live heap after comparable collection cycles under a stable workload. Allocation spikes can be healthy if memory is reclaimed. A rising retained baseline after warm-up suggests growing live state. Inspect class growth, cache cardinality and references keeping objects reachable. Collect more intrusive diagnostics only if their pause, disk and data-handling costs are acceptable.

> [!example]- Evidence and worked resolution · predict the result first
>
> After warming up, three comparable collection cycles leave 300, 480 and 670 MiB live at similar request volume. An unbounded per-customer map retains completed request objects. Compare retained paths in approved diagnostics, cap or remove the entries and repeat the same workload. Verify the live baseline flattens and response correctness is unchanged.

> [!question]- Interviewer follow-ups
>
> **What alternative fits the same graph?** A legitimate cache warming toward a documented bound. Continue through steady state and compare key counts with expected size.
>
> **Why not force a collection on every production instance?** It can disrupt latency and alter the workload. Prefer existing evidence and controlled reproduction.
>
> **Is a large heap dump safe to share?** It can contain customer records and credentials. Restrict collection, access and retention.

> [!hint]- Quick revision
>
> Compare retained memory after collection and explain who still owns it.
>
> **Search terms** · Java heap leak GC live set retained objects cache
>
> [Reference](https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-012](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-012>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-014

Linux shows a high load average but CPU usage is modest. What does that suggest?

*Rank 14 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> Linux load includes runnable tasks and tasks in uninterruptible sleep, often waiting for I/O. It is not a percentage of CPU utilization. I’d compare the run queue, blocked tasks, I/O wait, device latency and the workload’s usable CPU capacity. Check whether the host and container measurements cover the same resources.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ top   # selected counters
> load average: 18.2, 15.1, 9.6    CPU user 12%   idle 58%
> $ ps -eo pid,stat,wchan:24,comm
> 4301 D  io_schedule              importer
> 4302 D  io_schedule              importer
> ~~~
>
> A host has load near 18 but many tasks in D state and a long storage queue. The affected application workers are waiting on filesystem operations. Check device and mount latency, pause nonessential scans and compare request latency after pressure falls. A high count of runnable threads plus throttling instead would point toward CPU contention.

> [!question]- Interviewer follow-ups
>
> **Does D prove a failing local disk?** No. Kernel waits can involve network filesystems or other resources. Inspect wait channels and backing storage.
>
> **Why inspect more than one sample?** Load averages decay over time and can stay high after active pressure subsides.
>
> **What if the host has idle cores but the container is slow?** Check cgroup quota and CPU throttling rather than using host idle time alone.

> [!hint]- Quick revision
>
> Separate runnable tasks from uninterruptible waits and correlate with resource latency.
>
> **Search terms** · Linux load average ps top D state I/O wait
>
> [Reference](https://man7.org/linux/man-pages/man5/proc_loadavg.5.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-011](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-011>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-015

A filesystem stays full after a large log was deleted. How do you explain and fix it?

*Rank 15 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d confirm the exact mount and compare filesystem allocation from df with reachable file usage from du. When the last directory entry is removed, an open file can still consume blocks until its references close. Look for deleted open files and identify their owners before taking action. I’d also check hidden mount contents, permissions and filesystem reservations if the gap remains.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ df -h /var
> /dev/example  100G  98G  2G  98%  /var
> $ du -xsh /var
> 38G /var
> $ lsof +L1   # selected columns
> java 4200 12w 64424509440 /var/log/orders.log (deleted)
> ~~~
>
> The filesystem reports 98 GiB used while visible data accounts for roughly 38 GiB. A writer still holds a deleted 60 GiB log. Use the application’s supported log-reopen mechanism or a controlled drain and restart of that writer if necessary. Confirm blocks return, new logs are written and failed customer writes recover. Fix rotation to coordinate with the process.

> [!question]- Interviewer follow-ups
>
> **Why not delete another copy of the same pathname?** The descriptor refers to the original inode. A new file at that name is independent.
>
> **What if lsof shows nothing?** Check privileges, namespaces, mounts, snapshots and competing writers. Keep the comparison on the same filesystem.
>
> **Why be careful with du on a busy host?** Large scans can add I/O load. Start with the smallest relevant scope and approved monitoring.

> [!hint]- Quick revision
>
> Compare visible paths with allocated blocks and look for an open deleted inode.
>
> **Search terms** · Linux disk full df du lsof deleted open file log rotation
>
> [Reference](https://man7.org/linux/man-pages/man8/lsof.8.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-014](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-014>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-016

A service reports too many open files. How do you distinguish leaks from legitimate concurrency?

*Rank 21 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d identify the failing process and distinguish its open-file limit from a system-wide shortage. Compare current descriptor count with the process’s actual soft limit, then group descriptors by socket, regular file and pipe. Sample across rising and falling traffic. Continued growth after work completes suggests missing cleanup or an unbounded pool.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ cat /proc/4200/limits   # selected line
> Max open files    4096    8192    files
> $ ls /proc/4200/fd | wc -l
> 4083
> $ lsof -p 4200   # selected rows
> java 4200 57u IPv4 TCP app:40120->db:5432 (CLOSE_WAIT)
> ~~~
>
> The service has 4,083 descriptors against a soft limit of 4,096. Thousands of sockets stay in CLOSE_WAIT after traffic drops, suggesting the peer closed but the local application has not completed its close path. Correlate with request cancellation and pool lifecycle. Limit intake and drain affected replicas gradually. Verify descriptor counts return to baseline after repeated requests.

> [!question]- Interviewer follow-ups
>
> **Why not trust the shell’s ulimit?** A running service may inherit different limits from its supervisor or container runtime.
>
> **Can increasing the limit help?** It may buy time for legitimate concurrency if host resources permit. It does not fix monotonic leakage.
>
> **How would you prevent recurrence?** Test timeout and exception cleanup, bound pools and alarm on remaining descriptor headroom.

> [!hint]- Quick revision
>
> Measure descriptors against the service’s own limit and classify what remains after load falls.
>
> **Search terms** · Linux lsof file descriptors EMFILE CLOSE_WAIT socket leak
>
> [Reference](https://man7.org/linux/man-pages/man2/getrlimit.2.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-015](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-015>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-017

The disk has free bytes but the application cannot create files. What else can run out?

*Rank 28 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> Free byte capacity does not guarantee another file can be created. I’d check filesystem identity, inode availability, user or project quotas, mount flags and the actual error code from the service. A filesystem with many tiny files can exhaust metadata entries while large amounts of data space remain available.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ df -h /srv/spool
> /dev/example 100G 60G 40G 60% /srv/spool
> $ df -i /srv/spool
> /dev/example 6553600 6553600 0 100% /srv/spool
> ~~~
>
> The upload spool has 40 GiB free but zero free inodes. Millions of abandoned fragments remained after failed uploads. Stop creating runaway fragments, validate which sessions are expired and use the approved cleanup path in controlled batches. Check inode headroom and a successful new upload afterward. Add retention and inode alerts.

> [!question]- Interviewer follow-ups
>
> **How would a read-only remount look different?** Check mount state and kernel events. A read-only filesystem error is different from exhausted space.
>
> **Why inspect the specific path?** A container, volume or nested mount can use a different filesystem from the root disk.
>
> **What if inode usage is healthy?** Inspect quotas, process permissions and application errors before increasing the disk size.

> [!hint]- Quick revision
>
> Check bytes, inodes, quota and mount state on the failing path.
>
> **Search terms** · Linux df -i inode ENOSPC disk quota file creation
>
> [Reference](https://man7.org/linux/man-pages/man1/df.1.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-015](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-015>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-018

A Linux service gets permission denied after deployment. How do you debug it without broadening access blindly?

*Rank 29 · JVM and Linux · Trace · Medium*

> [!success]- Interview answer · first response
>
> I’d identify the failing operation and the service’s effective UID, groups and path inside its own mount namespace. Check search permission on every parent directory plus the permission needed for the final operation. Then inspect ACLs, read-only mounts and mandatory access controls if ordinary mode bits look correct. Compare against the last working deployment.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> Service identity  uid=10001  gid=10001
> drwx------ root root  /srv/orders
> -rw-r----- root 10001 /srv/orders/config.properties
> open config.properties → EACCES
> ~~~
>
> The config file is readable by the service group but its parent directory allows traversal only to root. A new non-root process therefore cannot open the file. Restore the intended directory ownership and narrow traversal rights in the deployment definition. Verify access as the service identity and confirm an unrelated identity remains denied.

> [!question]- Interviewer follow-ups
>
> **Why might a shell test succeed while the application fails?** The shell can run as another user or see another mount namespace.
>
> **What if writing a new file fails while reading an existing one works?** Creating an entry needs write and search permissions on the directory and a writable filesystem.
>
> **Why avoid a blanket permission change?** It can expose other data and hide the actual ownership defect. Test the minimum required access.

> [!hint]- Quick revision
>
> Check effective identity, every path component and the precise operation.
>
> **Search terms** · Linux permission denied UID directory traversal mount ACL
>
> [Reference](https://man7.org/linux/man-pages/man7/path_resolution.7.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-017](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-017>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-019

The Java service has low CPU and no throughput. How do you distinguish a deadlock from a saturated executor?

*Rank 35 · JVM and Linux · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d collect several time-separated thread dumps from the affected JVM and correlate them with executor active counts, queue length and completion rate. A deadlock requires a circular wait. A saturated pool can instead have every worker waiting on the same external dependency or queued child tasks. Low CPU is compatible with both. Determine which resource can still make progress.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ jcmd 4200 Thread.print   # summarized from three samples
> request-1 ... request-32  WAITING  FutureTask.get
> executor active=32 max=32 queued=32 completed=801 (unchanged)
> no monitor deadlock reported
> ~~~
>
> All 32 request threads wait on futures submitted to the same 32-thread executor. The queue contains those child tasks and completed work has not moved across three samples. This is thread starvation even without a reported monitor cycle. Stop new pressure and move the dependent work to an appropriate execution model with bounded concurrency. Verify queue progress and user latency.

> [!question]- Interviewer follow-ups
>
> **What would indicate a monitor deadlock?** Thread A owns a lock needed by B while B owns one needed by A. Look for the ownership cycle across stacks.
>
> **Why not double the thread count?** The same nested waits can exhaust the larger pool and increase downstream load.
>
> **What if the stacks change between samples?** Check successful task progress and dependency latency. It may be slow work rather than a permanent stall.

> [!hint]- Quick revision
>
> Find what each worker waits for and who can release it. Check progress across samples.
>
> **Search terms** · Java thread dump deadlock starvation executor jcmd future
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-011](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-011>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-020

How do you stop a Java process gracefully on Linux, and what if it will not exit?

*Rank 40 · JVM and Linux · Explain · Easy*

> [!success]- Interview answer · first response
>
> I’d identify the process owner and shutdown contract before signaling anything. Use the approved supervisor or orchestration path to withdraw traffic, stop job intake and request graceful termination. Ensure the intended process receives the signal and has time to finish bounded work. If termination stalls, collect permitted thread and dependency evidence before escalation. Forced termination can bypass cleanup.

> [!example]- Evidence and worked resolution · predict the result first
>
> The service manager allows 45 seconds. Removing traffic takes five seconds and closing the worker pool needs up to 30, leaving ten seconds for final cleanup. A repeated dump shows shutdown waiting indefinitely on a network call without a deadline. Preserve the operation ID and follow the incident procedure for a bounded stop. Verify replacement health and reconcile any interrupted effects.

> [!question]- Interviewer follow-ups
>
> **How do SIGTERM and SIGKILL differ?** SIGTERM allows a handler to initiate orderly shutdown. SIGKILL cannot be caught or handled for cleanup.
>
> **Why inspect the parent process?** A wrapper may receive the supervisor signal without forwarding it to the JVM.
>
> **How would you test the fix?** Terminate a controlled instance during an active request, observe completion or safe retry and confirm no duplicate effect.

> [!hint]- Quick revision
>
> Drain first, trace signal delivery and enforce a bounded shutdown with recovery for unfinished work.
>
> **Search terms** · Linux SIGTERM SIGKILL graceful shutdown process signals JVM
>
> [Reference](https://man7.org/linux/man-pages/man7/signal.7.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-019](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-019>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)
