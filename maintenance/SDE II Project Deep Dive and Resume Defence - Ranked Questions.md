# Project Deep Dive and Resume Defence — 50 ranked SDE II interview questions

[Coverage review](<SDE II Project Deep Dive and Resume Defence - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Practice with real evidence privately. The export case anchors rank four. IDs stay fixed across rank changes.

## Ranks 1 to 10

### PROJECT-001

**1.** Walk me through the project that best shows your engineering judgment.

*Story and scope · Explain · Easy*

### PROJECT-002

**2.** Which parts did you personally own from proposal through production?

*Story and scope · Explain · Easy*

### PROJECT-003

**3.** Can you draw the path of one user request and identify the source of truth?

*Story and scope · Trace · Medium*

### PROJECT-009

**4.** Did the export actually get faster?

*Measurement and impact · Evaluate · Medium*

### PROJECT-018

**5.** Why did you choose this architecture over the simplest alternative?

*Architecture and tradeoffs · Choose · Medium*

### PROJECT-043

**6.** Pick the strongest bullet on your resume. How would I verify it?

*Resume evidence · Evaluate · Medium*

### PROJECT-026

**7.** What was the hardest correctness problem you solved?

*Correctness and recovery · Trace · Hard*

### PROJECT-010

**8.** How much traffic did your system actually handle?

*Measurement and impact · Explain · Medium*

### PROJECT-019

**9.** Why use a database job table instead of Kafka or an in-process queue?

*Architecture and tradeoffs · Compare · Medium*

### PROJECT-034

**10.** How did you test the change that worried you most?

*Delivery and operations · Explain · Medium*

## Ranks 11 to 20

### PROJECT-004

**11.** Why did this problem deserve a sprint ahead of other work?

*Story and scope · Explain · Easy*

### PROJECT-011

**12.** If traffic doubled tomorrow, what would break first?

*Measurement and impact · Diagnose · Hard*

### PROJECT-035

**13.** How did you release safely and who could stop the rollout?

*Delivery and operations · Trace · Medium*

### PROJECT-027

**14.** Where did you enforce tenant isolation and how did you prove it?

*Correctness and recovery · Design · Medium*

### PROJECT-044

**15.** Your resume says you led the migration. Who made the final decision?

*Resume evidence · Explain · Medium*

### PROJECT-020

**16.** Sketch your data model and defend one index against a real query.

*Architecture and tradeoffs · Design · Medium*

### PROJECT-036

**17.** Tell me about a production failure your change contributed to.

*Delivery and operations · Diagnose · Medium*

### PROJECT-012

**18.** Where did the percentage improvement on your resume come from?

*Measurement and impact · Evaluate · Medium*

### PROJECT-028

**19.** What happens if a worker dies after uploading a file but before recording success?

*Correctness and recovery · Trace · Hard*

### PROJECT-005

**20.** How would you describe this project to a product director in thirty seconds?

*Story and scope · Explain · Easy*

## Ranks 21 to 30

### PROJECT-021

**21.** Which technology did you inherit and which choice did you challenge?

*Architecture and tradeoffs · Compare · Medium*

### PROJECT-037

**22.** How could you roll back while old and new versions shared data?

*Delivery and operations · Design · Hard*

### PROJECT-013

**23.** How did you know the feature was being used successfully?

*Measurement and impact · Evaluate · Medium*

### PROJECT-045

**24.** Your bullet claims end-to-end ownership. Where did your responsibility stop?

*Resume evidence · Evaluate · Easy*

### PROJECT-029

**25.** How did you keep results consistent while the underlying records changed?

*Correctness and recovery · Design · Hard*

### PROJECT-022

**26.** What did you deliberately leave out of the first version?

*Architecture and tradeoffs · Explain · Medium*

### PROJECT-038

**27.** What would wake you up at night for this service?

*Delivery and operations · Diagnose · Medium*

### PROJECT-014

**28.** How did you estimate the cost per successful operation?

*Measurement and impact · Compare · Medium*

### PROJECT-006

**29.** Where did your component depend on another team and how did you settle the contract?

*Story and scope · Trace · Medium*

### PROJECT-030

**30.** How did you prevent a slow dependency from making the whole system unavailable?

*Correctness and recovery · Diagnose · Hard*

## Ranks 31 to 40

### PROJECT-046

**31.** Can you reconstruct a consequential code change without showing company code?

*Resume evidence · Explain · Medium*

### PROJECT-023

**32.** If you rebuilt this project today, what would you change first?

*Architecture and tradeoffs · Design · Medium*

### PROJECT-015

**33.** Why could a better dashboard percentile hide a worse user experience?

*Measurement and impact · Diagnose · Medium*

### PROJECT-039

**34.** What did you hand over so someone else could operate the system?

*Delivery and operations · Explain · Medium*

### PROJECT-031

**35.** How did you handle cancellation racing with completion?

*Correctness and recovery · Trace · Hard*

### PROJECT-007

**36.** What was the most important assumption you got wrong during discovery?

*Story and scope · Explain · Medium*

### PROJECT-047

**37.** You list five technologies here. Which one can you defend in depth?

*Resume evidence · Evaluate · Easy*

### PROJECT-024

**38.** Why did you build this component instead of buying a managed service?

*Architecture and tradeoffs · Choose · Medium*

### PROJECT-040

**39.** How did you detect a silent data error when all requests returned success?

*Delivery and operations · Diagnose · Hard*

### PROJECT-016

**40.** Which other change might explain your reported improvement?

*Measurement and impact · Evaluate · Medium*

## Ranks 41 to 50

### PROJECT-032

**41.** How did you handle sensitive information after a user lost access?

*Correctness and recovery · Design · Hard*

### PROJECT-048

**42.** How do you defend scale when exact customer numbers are confidential?

*Resume evidence · Explain · Medium*

### PROJECT-008

**43.** Which of two projects would you select for this role and why?

*Story and scope · Compare · Easy*

### PROJECT-025

**44.** How did you evolve an API without coordinating every client release?

*Architecture and tradeoffs · Design · Medium*

### PROJECT-041

**45.** What technical debt did you accept and how did you keep it visible?

*Delivery and operations · Evaluate · Medium*

### PROJECT-017

**46.** How would you test whether a faster workflow caused fewer support requests?

*Measurement and impact · Design · Hard*

### PROJECT-033

**47.** How did you reconcile work when two systems disagreed about the outcome?

*Correctness and recovery · Diagnose · Hard*

### PROJECT-049

**48.** What would you remove from your resume after a skeptical technical review?

*Resume evidence · Evaluate · Easy*

### PROJECT-042

**49.** If the infrastructure budget were halved, what would you cut first?

*Delivery and operations · Design · Hard*

### PROJECT-050

**50.** How would you close a deep dive if a key result was never measured?

*Resume evidence · Explain · Medium*

## Ranking notes

Start with scope, the request path and proof of impact. Later prompts isolate failure paths, delivery and scrutiny of written claims. These are editorial priorities without company frequency estimates.
