# Networking and HTTP documentation audit

[Progress](<SDE II Interview Revision - Progress.md>) · [Coverage review](<SDE II Networking and HTTP - Coverage Review.md>)

All 50 ranked prompts have answers, worked examples, answered probes, revision cues and related questions. The source checker passed the complete banks through NET, matching 800 neutral prompts in both rank orders and checking 7,659 local links across 142 notes.

Seven tests in `maintenance/check-sde-net.py` passed. The loopback HTTP/1.1 fixture exercises conditional GET, competing updates, repeated DELETE and a single open-ended range with resume, rejection and whole-file replacement. Deterministic exercises check fragmented messages, deadlines and numerical estimates.

The fixture does not simulate live DNS, TLS, congestion, browser policy or a real CDN. The website build, rendered links and final integration checks remain pending until all documents are ready.
