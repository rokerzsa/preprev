const coding = {
  type: 'Coding',
  title: 'Solve an unseen problem',
  instruction: 'Pick an unfamiliar prompt. Restate the contract, write a solution and trace a boundary case before opening any hints.',
  start: {
    label: 'Open the cold attempt directory',
    id: 'Data Structures and Algorithm/03 Problem Solving/00.00 - Problem Solving',
    anchor: 'cold-attempt-directory',
  },
  review: {
    label: 'Record the attempt',
    id: 'Interview Preparation/04.01 - Review an Interview Attempt',
    anchor: 'record-one-attempt-in-two-minutes',
  },
};

export default {
  'amazon-sde-2': [
    coding,
    {
      type: 'Design case',
      title: 'Design seat reservation',
      instruction: 'Pick a booking guarantee. Draw the normal path and a race for the same seat before comparing the worked design.',
      start: {label: 'Open the case prompt', id: 'Design Pattern and System Design/05 Case Studies/05.01 - Design Pattern and System Design - Seat Reservation'},
      review: {label: 'Compare the worked design', id: 'Design Pattern and System Design/05 Case Studies/05.05 - Design Pattern and System Design - Seat Reservation Worked Design'},
    },
    {
      type: 'Behavioral rehearsal',
      title: 'Defend a decision from your own work',
      instruction: 'Choose an unfamiliar prompt number. Tell a real story and identify the evidence you can defend before asking for a follow-up.',
      start: {label: 'Choose a mixed prompt', id: 'Amazon Leadership Principles/03.02 - Amazon Leadership Principles - Mixed Question Practice', anchor: 'prompts'},
      review: {label: 'Find its review row', id: 'Amazon Leadership Principles/03.03 - Amazon Leadership Principles - Review an Attempt'},
    },
  ],
  'google-sde-2': [
    coding,
    {
      type: 'Coding follow-up',
      title: 'Adapt to a changed contract',
      instruction: 'Choose A, B or C and implement the baseline before revealing its change. Rework one invariant and trace the input that broke it.',
      start: {label: 'Choose a baseline contract', id: 'Interview Preparation/06.01 - Live Coding Choices'},
      review: {label: 'Open the changed-constraint notes', id: 'Interview Preparation/06.04 - Coding Changes Under Pressure'},
    },
    {
      type: 'Project rehearsal',
      title: 'Explain a project under questioning',
      instruction: 'Give a short opening and have a partner change one constraint. Keep your own decision and its evidence clear.',
      start: {label: 'Open the project walkthrough', id: 'Interview Preparation/01.02 - Interview Preparation - Project Walkthrough'},
      review: coding.review,
    },
  ],
  'ai-engineer': [
    {
      type: 'Model experiment',
      title: 'Compare two decoding settings',
      instruction: 'Hold the checkpoint, prompt and seed fixed. Compare two temperatures and explain what changes even if the samples match.',
      start: {label: 'Open the sampling exercise', id: 'Perceptrons to LLMs/07 Large Language Models/07.05 - Perceptrons to LLMs - Autoregressive sampling'},
      review: {label: 'Compare the evaluation criteria', id: 'Perceptrons to LLMs/07 Large Language Models/07.06 - Perceptrons to LLMs - Evaluation and failure analysis'},
    },
    {
      type: 'Local exercise',
      title: 'Find missing policy evidence',
      instruction: 'Make a prediction for the baseline case. Restrict one source and check which answer and citations change.',
      start: {label: 'Run the first request', id: 'AI Engineering/09.01 - AI Engineering - Local policy assistant', anchor: 'run-the-first-request'},
      review: {label: 'Score decisions and citations', id: 'AI Engineering/02 Evaluation/02.01 - AI Engineering - Scoring rubric', anchor: 'score-three-replies-against-v7'},
    },
    {
      type: 'Release rehearsal',
      title: 'Decide whether to ship',
      instruction: 'Name the first wrong stage and state what the customer can safely be told. Keep the trace folded until you have chosen the evidence you need.',
      start: {label: 'Open the release scenario', id: 'AI Engineering/09.00 - AI Engineering - Release rehearsal', anchor: '1--find-the-first-wrong-stage'},
      review: {label: 'Compare the release checks', id: 'AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks'},
    },
  ],
  'backend-engineering': [
    {
      type: 'Local exercise',
      title: 'Recover a checkout receipt',
      instruction: 'Submit an order, observe its simulated receipt and interrupt the worker before completion. Compare the order ID and receipt after restart.',
      start: {label: 'Run the checkout service', id: 'Interview Preparation/07.04 - Run a Local Checkout Service'},
      review: {label: 'Trace an uncertain provider result', id: 'Microservices Architecture/10 Java Integration Labs/10.03 - Microservices Architecture - Provider Failures'},
    },
    {
      type: 'Database exercise',
      title: 'Preserve unpaid orders',
      instruction: 'Predict how split payments affect the result grain. Write your query before opening the answer.',
      start: {label: 'Open SQL-003', id: 'SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/SQL Joins and missing data', anchor: 'sql-003'},
      review: coding.review,
    },
    {
      type: 'Incident scenario',
      title: 'Investigate a checkout slowdown',
      instruction: 'Write two possible causes and one observation that distinguishes them. Reveal the evidence in order.',
      start: {label: 'Open the checkout incident', id: 'SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/More replicas make checkout slower'},
      review: coding.review,
    },
  ],
  'system-design': [
    {
      type: 'Design case',
      title: 'Design URL redirection',
      instruction: 'Choose a peak request rate and a freshness promise. Sketch the read path and trace one revocation while a lookup is in flight.',
      start: {label: 'Open the case prompt', id: 'Design Pattern and System Design/05 Case Studies/05.02 - Design Pattern and System Design - URL Redirection'},
      review: {label: 'Compare the worked design', id: 'Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design'},
    },
    {
      type: 'Design follow-up',
      title: 'Revise a design under a new constraint',
      instruction: 'Choose an interruption. State which original guarantee still holds and what assumption the new requirement changes.',
      start: {label: 'Choose a design interruption', id: 'Interview Preparation/10.02 - Design Interruptions'},
      review: coding.review,
    },
    {
      type: 'Incident rehearsal',
      title: 'Diagnose before choosing a mitigation',
      instruction: 'Choose a case letter. State two competing explanations before opening the incident timeline.',
      start: {label: 'Open the cold incident round', id: 'Cloud Infrastructure and Platform Engineering/00.05 - Cloud Infrastructure and Platform Engineering - Interview Practice', anchor: 'cold-incident-round'},
      review: {label: 'Browse the retrospective index', id: 'Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.00 - Cloud Infrastructure and Platform Engineering - Incident Retrospectives'},
    },
  ],
  'sales-marketing': [
    {
      type: 'Marketing assignment',
      title: 'Defend a launch decision',
      instruction: 'Choose a target and channel. Write what evidence supports the promise and what result would change your choice.',
      start: {label: 'Choose a prompt from the practice record', id: 'Marketing/00.05 - Marketing - Practice Record', anchor: '13--launch-and-final-assessment'},
      review: {label: 'Compare the final strategy rubric', id: 'Marketing/00.03 - Marketing - Overall Roadmap', anchor: 'how-to-assess-the-final-strategy'},
    },
    {
      type: 'Sales rehearsal',
      title: 'Hand off an accepted order',
      instruction: 'Check the accepted terms and identify work that still needs approval. Ask a partner to take the receiver role before opening the feedback.',
      start: {label: 'Open the receiver exercise', id: 'Sales/08 Account Management and Customer Growth/08.01 - Sales - Handoff commitments and scope'},
      review: {label: 'Compare the seller handoff', id: 'Sales/20 Integrated Sales Management/20.02 - Sales - Seller recommendation and handoff'},
    },
    {
      type: 'Management exercise',
      title: 'Revise a forecast after new evidence',
      instruction: 'Save your first forecast and capacity decision. Reveal the buyer update and record the changes against the original assumptions.',
      start: {label: 'Open the changed-plan exercise', id: 'Sales/20 Integrated Sales Management/20.05 - Sales - Adapting the integrated plan to new evidence'},
      review: {label: 'Compare the team reconciliation', id: 'Sales/20 Integrated Sales Management/20.03 - Sales - Team plan and reconciliation'},
    },
  ],
};
