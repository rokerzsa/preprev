$ErrorActionPreference = 'Stop'
$path = 'curricula/sales-management/objectives.json'
$doc = Get-Content $path -Raw | ConvertFrom-Json
$topics = Get-Content 'curricula/sales-management/topic-map.json' -Raw | ConvertFrom-Json
$topicById = @{}
foreach ($topic in $topics.topics) { $topicById[$topic.id] = $topic }
function Get-ObservableText([string]$Skill, $Topic) {
  $action = switch -Regex ($Skill) {
    '^(Generate|Form a hypothesis|Test explanations)' { 'State at least two plausible explanations for the trigger or outcome, then name evidence that would distinguish them.'; break }
    '^(Ask|Explore use|Prepare questions|Prioritise questions|Prioritise under time|Choose an opening|Use buyer language)' { 'Use a relevant buyer-centred question or summary, record the response, and show which unknown it resolves or leaves open.'; break }
    '^(Compare|Contrast|Balance|Rank|Decompose|Classify costs)' { 'Compare the relevant options or groups against the same stated criteria, cite the supporting evidence, and explain the resulting trade-off.'; break }
    '^(Calculate|Model|Estimate|Reconcile totals|Audit calculation|Recalculate|Measure|Interpret results|Decompose mix)' { 'Show the formula or method, supplied inputs with units and period, result, decision implication, and any material exclusion or limit.'; break }
    '^(Trace|Map|Sequence|Connect|Carry|Transfer)' { 'Show the relevant events or roles in order, link each to its evidence and owner, and identify any unresolved handoff or downstream effect.'; break }
    '^(Record|Update|Create records|Maintain a record|Preserve|Correct records|Reassign|Assign|Specify routing|Set ownership)' { 'Complete the relevant record or handoff with source, accurate status, responsible owner, permission and next action; explain any change.'; break }
    '^(Represent delay|Reconcile data|Reconcile duplicates)' { 'Use stable identifiers and dated evidence to correct the record, preserve the reason and owner, and show how the change affects status, timing or the next decision.'; break }
    '^(Escalate unknowns|Identify escalation)' { 'Name the unresolved question, why it blocks the decision, who can verify it, and what customer or manager action must wait.'; break }
    '^(Resolve mismatch|Diagnose conflict)' { 'State the conflicting evidence or account, confirm each role and responsibility, and record a customer-safe resolution with an owner and review point.'; break }
    '^(Diagnose change)' { 'Compare the original and actual result for the same period, identify evidence for the cause, and separate mix or timing changes from performance.'; break }
    '^(Apply rules|Read the supplied terms|Read supplied terms)' { 'Identify the applicable dated agreement, purchase record or policy term, then choose only a permitted action and name any exception that needs approval.'; break }
    '^(State limits|Explain limits)' { 'State what the measure or available evidence can and cannot establish, identify a missing comparison or sample limitation, and avoid a causal claim the data do not support.'; break }
    '^(State assumptions|Record assumptions|State uncertainty|Record uncertainty)' { 'Separate each assumption from confirmed evidence, explain how it affects the decision, and name the observation or question that could test it.'; break }
    '^(Classify|Label evidence|Label)' { 'Label each item using the required categories, cite its source, and keep reported fact, observation, inference and unknown distinct.'; break }
    '^(Offer verification|Provide verification|Name a confirming question)' { 'Give the buyer a clear way to verify the claim or result, identify the source or owner, and leave the claim open until confirmed.'; break }
    '^(Ask|Check|Test|Verify|Audit|Review|Detect|Judge|Evaluate|Assess|Challenge|Locate|Match|Cite|Label|State uncertainty|Specify missing evidence|Name limits)' { 'Identify the claim or condition, compare it with the supplied evidence, state what is known or unknown, and name the confirming source or question.'; break }
    '^(Identify|Name|Locate|Group)' { 'Name the relevant person, item, criterion or unknown, cite the case evidence, and state what must be confirmed before acting.'; break }
    '^(Recommend|Choose|Select|Defend|Justify|Adapt|Respond|Suggest|Decide|Defer|Explain refusal|Make conditional offers|Revise|Adjust|Set a priority|Prioritise|Allocate|Reassign)' { 'State the action or recommendation, the criterion and case evidence supporting it, a reasonable alternative, and the condition that would change the decision.'; break }
    '^(Propose a test|Design trial|Design scenario)' { 'State the question to test, the baseline, success evidence, owner, time or sample boundary, and stop condition before interpreting results.'; break }
    '^(Include a justified pause or refusal)' { 'State the evidence that makes the offer unsuitable or unverified, document the customer decision and contact preference, and show the safe next step or stop.'; break }
    '^(Prepare|Plan|Build|Design|Write|Assemble|Develop|Define|Set|Specify|Sequence|Facilitate|Coordinate|Manage)' { 'Produce the requested plan or artifact with its purpose, required steps, owner, measure or review condition, and evidence for the choices.'; break }
    '^(Listen|Summarise|Summarize|Confirm|Restate|Invite correction|Agree)' { 'Capture the stated priority or commitment accurately, invite correction where appropriate, and distinguish agreement from an assumption.'; break }
    '^(Demonstrate|Present|Show|Explain|Answer accurately|Conduct simulation|Run a joint call)' { 'Show or explain the relevant action using verified case or product information, connect it to the buyer need, and label what remains unverified.'; break }
    '^(Stop|Prevent|Respect|Protect|Handle information|Separate support contact)' { 'Apply the stated boundary or safeguard to the decision and every affected record or action; show how an unwanted or unsafe step is stopped.'; break }
    '^(Coach|Observe|Give specific feedback|Reflect and retry|Apply rubric|Use stage criteria|Write a playbook)' { 'Cite an observable behavior, apply the stated standard, give one actionable change, and check the result in a retry or review.'; break }
    default { 'Provide a reviewable result for this skill, cite the case evidence that supports it, and label material assumptions or unknowns.' }
  }
  "Evidence of skill [$Skill]: $action Topic scope: $($Topic.description)"
}
foreach ($o in $doc.learningObjectives) {
  $topic = $topicById[$o.topicId]
  if ($null -eq $topic) { throw "Missing topic $($o.topicId) for objective $($o.id)" }
  $skills = @($o.performanceCriteria | ForEach-Object { $_.skill })
  foreach ($c in $o.performanceCriteria) {
    if ($o.required) {
      $c.observable = Get-ObservableText $c.skill $topic
    }
  }
  if ($o.required) {
    $o.evidence.artifact = "A response to the stated task containing observable evidence for: " + ($skills -join '; ') + '.'
  }
  $items = @($o.performanceCriteria | ForEach-Object {
    $text = $_.observable
    if ($text -match '^Evidence of skill \[[^]]+\]:\s*(.*)$') { $text = $Matches[1] }
    $text
  })
  if ($items.Count -eq 0) { throw "Objective $($o.id) has no performance criteria." }
  $prefix = if ($o.required) { 'The submitted evidence' } else { 'The optional extension evidence' }
  $suffix = if ($o.required) { ' It uses the stated case facts and conditions.' } else { ' It uses the stated case facts and conditions; this optional evidence does not affect course completion.' }
  $o.acceptableResult = "$prefix demonstrates all of the following: " + ($items -join ' ') + $suffix
}

# performanceCriteria is the single source of wording for each criterion ID.
# Keep the serialized achievement-rule tree in sync so it cannot present a
# second, contradictory definition of the same criterion.
$criterionById = @{}
foreach ($o in $doc.learningObjectives) {
  foreach ($c in $o.performanceCriteria) { $criterionById[$c.id] = $c }
}
function Sync-RuleCriterion($rule, $byId) {
  if ($rule.kind -eq 'criterion' -and $null -ne $rule.criterion) {
    $id = $rule.criterion.id
    if ($byId.ContainsKey($id)) { $rule.criterion.description = $byId[$id].observable }
  }
  foreach ($child in $rule.rules) { Sync-RuleCriterion $child $byId }
}
foreach ($o in $doc.learningObjectives) {
  Sync-RuleCriterion $o.defaultAchievementRule $criterionById
}
$doc | ConvertTo-Json -Depth 60 | Set-Content $path -Encoding utf8
$bad = @($doc.learningObjectives | Where-Object { $_.acceptableResult -match 'A completed .*that demonstrates each key skill and satisfies the module check' }).Count
if ($bad -ne 0) { throw "Still found $bad inherited module-level acceptable results." }
Write-Output "Rewrote acceptable results for $($doc.learningObjectives.Count) objectives using their own observable criteria."
