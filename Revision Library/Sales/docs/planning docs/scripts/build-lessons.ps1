$ErrorActionPreference = 'Stop'
$root = 'curricula/sales-management'
$topicDoc = Get-Content "$root/topic-map.json" -Raw | ConvertFrom-Json
$objectiveDoc = Get-Content "$root/objectives.json" -Raw | ConvertFrom-Json
$moduleDoc = Get-Content "$root/module-resource-map.json" -Raw | ConvertFrom-Json
$resourcesDoc = Get-Content "$root/resource-register.json" -Raw | ConvertFrom-Json
$answersPath = "$root/case-materials/worked-answers.md"
$answerText = Get-Content $answersPath -Raw
$answerBlocks = [regex]::Split($answerText, '(?m)(?=^#{2,3} )')
$objectiveByTopic = @{}
foreach ($o in $objectiveDoc.learningObjectives) {
  if (-not $objectiveByTopic.ContainsKey($o.topicId)) { $objectiveByTopic[$o.topicId] = @() }
  $objectiveByTopic[$o.topicId] += $o
}
$moduleById = @{}
foreach ($m in $moduleDoc.modules) { $moduleById[$m.moduleId] = $m }
$resourceById = @{}
foreach ($r in $resourcesDoc.resources) { $resourceById[$r.id] = $r }
$created = @()
foreach ($topic in $topicDoc.topics) {
  $topicObjectives = @($objectiveByTopic[$topic.id])
  $requiredObjectives = @($topicObjectives | Where-Object { $_.required })
  $optionalObjectives = @($topicObjectives | Where-Object { -not $_.required })
  if ($requiredObjectives.Count -eq 0) { throw "No required objective for $($topic.id)" }
  $duration = [int](($requiredObjectives | Measure-Object -Property estimatedStudyMinutes -Sum).Sum)
  if ($duration -le 0) { throw "Invalid lesson effort for $($topic.id)" }
  $contexts = @()
  $caseFiles = @()
  $resourceIds = @()
  foreach ($moduleId in $topic.usedByModules) {
    $module = $moduleById[$moduleId]
    if ($null -eq $module) { throw "Missing module $moduleId for $($topic.id)" }
    $selected = @($module.topicSelections | Where-Object { $_.topicId -eq $topic.id })
    if ($selected.Count -eq 0) { throw "Missing topic selection $($topic.id) in $($module.moduleReference)" }
    $context = [ordered]@{
      moduleReference = $module.moduleReference
      moduleTitle = $module.title
      modulePractice = $module.modulePractice
      moduleCheck = $module.moduleCheck
      topicTasks = @($selected | ForEach-Object { $_.task })
      evidenceArtifacts = @($selected | ForEach-Object { $_.evidenceArtifact })
      caseFiles = @($module.caseFiles | ForEach-Object { "../../$_" })
      resourceIds = @($module.resourceIds)
    }
    $contexts += $context
    $caseFiles += @($context.caseFiles)
    $resourceIds += @($context.resourceIds)
  }
  $caseFiles = @($caseFiles | Sort-Object -Unique)
  $resourceIds = @($resourceIds | Sort-Object -Unique)
  $resourceLines = @()
  foreach ($rid in $resourceIds) {
    $r = $resourceById[$rid]
    if ($null -ne $r) { $resourceLines += "- [$($r.title)]($($r.url)) — $($r.publisher); see [access and use notes](../../resource-register.json)." }
  }
  $prereqLines = @()
  foreach ($prereqId in $topic.prerequisiteTopicIds) {
    $p = $topicDoc.topics | Where-Object { $_.id -eq $prereqId } | Select-Object -First 1
    if ($null -eq $p) { throw "Unresolved prerequisite $prereqId for $($topic.id)" }
    $prereqLines += "- [$($p.name)](./$prereqId.md)"
  }
  $reviews = @()
  if ($topic.reviewReferences) { $reviews = @($topic.reviewReferences) }
  elseif ($topic.reviewReference) { $reviews = @($topic.reviewReference) }
  else { $reviews = @($contexts | ForEach-Object { $_.moduleReference }) }
  $modelLines = @()
  $workedExamples = @()
  foreach ($ref in $reviews) {
    $answerLine = Select-String -Path $answersPath -Pattern ("^\| $ref \|") | Select-Object -First 1
    if ($null -ne $answerLine) {
      $cells = $answerLine.Line.Trim('|').Split('|')
      if ($cells.Count -ge 2) { $modelLines += "- **${ref}:** $($cells[1].Trim())" }
    }
    $moduleNo = [int]$ref.Substring(1)
    foreach ($block in $answerBlocks) {
      $header = ($block -split "`r?`n", 2)[0]
      foreach ($range in [regex]::Matches($header, 'M(\d{2})(?:[–-]M?(\d{2}))?')) {
        $firstNo = [int]$range.Groups[1].Value
        $lastNo = if ($range.Groups[2].Success) { [int]$range.Groups[2].Value } else { $firstNo }
        if ($moduleNo -ge $firstNo -and $moduleNo -le $lastNo) {
          $body = [regex]::Replace($block, '(?m)^### [^\r\n]+\r?\n', '', 1).Trim()
          $headingText = $header -replace '^###\s*', ''
          if (-not [string]::IsNullOrWhiteSpace($body)) { $workedExamples += "**$headingText**`n`n$body" }
          break
        }
      }
      if ($workedExamples.Count -gt 0) { break }
    }
  }
  if ($modelLines.Count -eq 0) { $modelLines += '- Use the stated performance criteria to check your response; the worked-answer guide explains how to evaluate open decisions.' }
  $skillLines = @($requiredObjectives | ForEach-Object { $_.performanceCriteria } | ForEach-Object {
    $skill = $_.skill
    $detail = $_.observable
    if ($detail -match '^Evidence of skill \[[^]]+\]:\s*(.*)$') { $detail = $Matches[1] }
    $detail = $detail.Replace('this skill', $skill)
    "- **$skill** — $detail"
  })
  $objectiveLines = @($requiredObjectives | ForEach-Object { "- **Required:** $($_.statement) ($($_.id))" })
  $optionalLines = @($optionalObjectives | ForEach-Object { "- **Optional extension:** $($_.statement) ($($_.id)). It is enrichment only and does not block completion." })
  $prereqBlock = if ($prereqLines.Count) { $prereqLines -join "`n" } else { '- None; this is an entry topic.' }
  $resourceBlock = if ($resourceLines.Count) { $resourceLines -join "`n" } else { '- Use the case materials and course guide linked below.' }
  $caseBlock = if ($caseFiles.Count) { $caseFiles | ForEach-Object { "- [$(Split-Path $_ -Leaf)]($_)" } | Join-String -Separator "`n" } else { '- No case file is needed for this topic.' }
  $modelBlock = (@($workedExamples) + @($modelLines)) -join "`n`n"
  $optionalBlock = if ($optionalLines.Count) { "`n## Optional extension`n`n$($optionalLines -join "`n")`n" } else { '' }
  $contextBlock = @($contexts | ForEach-Object {
    $taskText = $_.topicTasks -join ' '
    "### $($_.moduleReference) · $($_.moduleTitle)`n`n**Context task:** $taskText`n`n**Module check:** $($_.moduleCheck)"
  }) -join "`n`n"
  $guidedTask = if ($contexts.Count -gt 0 -and $contexts[0].topicTasks.Count -gt 0) { $contexts[0].topicTasks -join ' ' } else { $requiredObjectives[0].task }
  $criterionBullets = @($requiredObjectives | ForEach-Object { $_.performanceCriteria } | ForEach-Object {
    $skill = $_.skill
    $text = $_.observable
    if ($text -match '^Evidence of skill \[[^]]+\]:\s*(.*)$') { $text = $Matches[1] }
    $text = $text.Replace('this skill', $skill)
    "- $text"
  })
  $objectiveTasks = @($requiredObjectives | ForEach-Object {
    "### $($_.statement)`n`n$($_.task)`n`n**Conditions:**`n" + (($_.conditions | ForEach-Object { "- $_" }) -join "`n") + "`n`n**Evidence artifact:** $($_.evidence.artifact)"
  }) -join "`n`n"
  $lessonId = "lesson-$($topic.id)"
  $filePath = "$root/lessons/topics/$($topic.id).md"
  $reviewRefs = $reviews -join ', '
  $lesson = @"
# $($topic.name)

**Lesson ID:** $lessonId  
**Topic ID:** $($topic.id)  
**Sequence:** $($topic.sequence) · first use $reviewRefs  
**Estimated study time:** $duration minutes  
**Required objectives:** $($requiredObjectives.Count) · **Optional objectives:** $($optionalObjectives.Count)

## Purpose

$($topic.goal)

This topic helps the learner make a sound decision in this scope: $($topic.description)

## Before the lesson

$prereqBlock

Bring the case file and an empty copy of the artifact named in the task. A spreadsheet is acceptable for any CRM record or calculation.

## Teach the concept

Use the topic description as the boundary of the lesson. Explain the difference between what is known, what is inferred and what remains open wherever the case gives incomplete evidence. Have the learner state the decision this topic supports before proposing an action. A persuasive response is not sufficient when it is inaccurate, unsuitable or outside the buyer's permission.

### Skills to practise

$($skillLines -join "`n")

Use these behaviors as the lesson's decision rule. A label, intention or persuasive explanation does not replace evidence in the learner's artifact.

## Worked example

Use the case and the module-specific answer below. Model four moves: (1) name the decision; (2) point to the case evidence; (3) apply the skill without adding an unsupported fact; and (4) state the conclusion, uncertainty and owner of any next action. Show how a different fact could change the conclusion.

$modelBlock

The detailed rationale and checkable calculations are in [worked answers](../../case-materials/worked-answers.md). Do not memorize the model wording; explain the evidence behind it.

## Guided practice

**Practice task:** $guidedTask

Have the learner build a first version while narrating which supplied case fact supports each field or conclusion. The instructor checks the criterion behaviors above and asks one counterfactual question: what new fact would change the choice, status or next step?

## Independent evidence

### Required learning objectives

$($objectiveLines -join "`n")

$objectiveTasks

### Check your work

The evidence meets this topic when it demonstrates all of the following:

$($criterionBullets -join "`n")

**Feedback and retry:** Use [objective evidence and feedback rules](../../objectives.json) and the [assessment rubric](../../assessment-guide.md). Point to the exact missing fact, line, calculation or record; ask for one focused correction; then retry with one changed case fact. A justified pause, refusal or no-sale remains valid when the evidence supports it.
$optionalBlock
## Apply it across the course

$contextBlock

The lesson teaches the topic once. Each module context above supplies a new case application; it does not create a duplicate Topic or relax the objective.

## Lesson timing

Use the objective estimate of **$duration minutes** for this lesson. Suggested sequence: 10% retrieval and case orientation; 25% concept teaching; 25% worked example; 30% guided practice; 10% exit check. Adjust the split to the case while keeping time for the learner to explain the evidence. A module containing multiple topics may combine their lessons into a class; this content file does not assign a calendar schedule.

## Quick check

**Question:** $($contexts[0].moduleCheck) What evidence would make your answer defensible, and what remains unknown?

**Answer key:** A defensible answer meets each criterion listed above, uses the supplied case conditions and names material uncertainty. See the module decision check in [worked answers](../../case-materials/worked-answers.md).

## Sources and materials

$resourceBlock

### Case files

$caseBlock

### Module activities

See the [module exercise bank](../../exercises/module-exercise-bank.md), [objective records](../../objectives.json), [assessment map](../../assessment-map.json) and [source-and-case review](../../source-and-case-review.md).
"@
  $dir = Split-Path $filePath -Parent
  New-Item -ItemType Directory -Path $dir -Force | Out-Null
  Set-Content -Path $filePath -Value $lesson -Encoding utf8
  $lessonContexts = @($contexts | ForEach-Object { $_.moduleReference })
  $topicObjectiveIds = @($topicObjectives | ForEach-Object { $_.id })
  $lessonGoalIds = @($topicObjectives | ForEach-Object { $_.curriculumGoalIds } | Sort-Object -Unique)
  $entry = [ordered]@{
    lessonId = $lessonId
    topicId = $topic.id
    title = $topic.name
    sequence = [int]$topic.sequence
    estimatedStudyMinutes = $duration
    contentPath = "./lessons/topics/$($topic.id).md"
    prerequisiteTopicIds = @($topic.prerequisiteTopicIds)
    requiredObjectiveIds = @($requiredObjectives | ForEach-Object { $_.id })
    optionalObjectiveIds = @($optionalObjectives | ForEach-Object { $_.id })
    moduleReferences = $lessonContexts
    curriculumGoalIds = $lessonGoalIds
    caseFiles = @($caseFiles | ForEach-Object { $_ -replace '^\.\./\.\./', './' })
    resourceIds = $resourceIds
  }
  $created += $entry
}
$totalMinutes = ($created | ForEach-Object { [int]$_.estimatedStudyMinutes } | Measure-Object -Sum).Sum
$index = [ordered]@{
  documentType = 'sales-management-lesson-content-index'
  schemaVersion = '1.0.0'
  date = '2026-12-13'
  status = 'complete'
  sourceFiles = @('./topic-map.json','./objectives.json','./module-resource-map.json','./resource-register.json','./case-materials/worked-answers.md')
  lessonCount = $created.Count
  topicCount = $topicDoc.topics.Count
  requiredObjectiveCount = @($objectiveDoc.learningObjectives | Where-Object { $_.required }).Count
  optionalObjectiveCount = @($objectiveDoc.learningObjectives | Where-Object { -not $_.required }).Count
  totalEstimatedStudyMinutes = $totalMinutes
  requiredContextApplicationMinutes = [int]$objectiveDoc.effortEstimate.requiredContextApplicationMinutes
  requiredTotalMinutes = [int]$objectiveDoc.effortEstimate.requiredTotalMinutes
  requiredTotalHours = [int]$objectiveDoc.effortEstimate.requiredTotalHours
  optionalExtensionMinutes = [int]$objectiveDoc.effortEstimate.optionalExtensionMinutes
  lessons = $created
}
$index | ConvertTo-Json -Depth 40 | Set-Content "$root/lesson-content-index.json" -Encoding utf8
Write-Output "Wrote $($created.Count) topic lessons; $($index.requiredObjectiveCount) required and $($index.optionalObjectiveCount) optional objectives; $($index.totalEstimatedStudyMinutes) estimated study minutes."
