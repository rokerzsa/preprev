$ErrorActionPreference = 'Stop'
$root = 'curricula/sales-management'
$errors = [System.Collections.Generic.List[string]]::new()
$jsonNames = @('topic-map.json','objectives.json','module-resource-map.json','resource-register.json','assessment-map.json','lesson-content-index.json','completion-plan.json','curriculum.json')
$jsonData = @{}
foreach ($name in $jsonNames) {
  try { $jsonData[$name] = Get-Content "$root/$name" -Raw | ConvertFrom-Json }
  catch { $errors.Add("Invalid JSON: $name — $($_.Exception.Message)") }
}
$topics = $jsonData['topic-map.json'].topics
$objectives = $jsonData['objectives.json'].learningObjectives
$mapModules = $jsonData['module-resource-map.json'].modules
$resources = $jsonData['resource-register.json'].resources
$assessments = $jsonData['assessment-map.json']
$index = $jsonData['lesson-content-index.json']
$curriculum = $jsonData['curriculum.json']
$plan = $jsonData['completion-plan.json']
$topicIds = @($topics | ForEach-Object { $_.id })
$objectiveIds = @($objectives | ForEach-Object { $_.id })
$requiredIds = @($objectives | Where-Object { $_.required } | ForEach-Object { $_.id })
$optionalIds = @($objectives | Where-Object { -not $_.required } | ForEach-Object { $_.id })
$lessonFiles = @(Get-ChildItem "$root/lessons/topics" -Filter '*.md' -File)
if ($topics.Count -ne 122) { $errors.Add("Expected 122 unique topics; found $($topics.Count).") }
if ($mapModules.Count -ne 60 -or $assessments.moduleAssessments.Count -ne 60) { $errors.Add('The source/module assessment count is not 60.') }
if ($index.lessons.Count -ne $topics.Count -or $lessonFiles.Count -ne $topics.Count) { $errors.Add("Lesson coverage mismatch: topics=$($topics.Count), index=$($index.lessons.Count), files=$($lessonFiles.Count).") }
if ($curriculum.subjects.Count -ne 20 -or $curriculum.modules.Count -ne 60 -or $curriculum.topics.Count -ne 122 -or $curriculum.learningObjectives.Count -ne 140) { $errors.Add('Structured curriculum counts do not match the approved source records.') }
if ($curriculum.course.effortEstimate.requiredTotalMinutes -ne $jsonData['objectives.json'].effortEstimate.requiredTotalMinutes -or $index.requiredTotalMinutes -ne $curriculum.course.effortEstimate.requiredTotalMinutes) { $errors.Add('Required study-effort totals do not agree across curriculum and lesson index.') }
$curriculumTopicIds = @($curriculum.topics | ForEach-Object { $_.id })
$curriculumSubjectGoalIds = @($curriculum.subjectGoals | ForEach-Object { $_.id })
$curriculumModuleGoalIds = @($curriculum.moduleGoals | ForEach-Object { $_.id })
if (@($curriculumTopicIds | Sort-Object -Unique).Count -ne 122) { $errors.Add('Structured curriculum duplicates a canonical Topic ID.') }
$curriculumObjectiveIds = @($curriculum.learningObjectives | ForEach-Object { $_.id })
$curriculumGoalIds = @($curriculum.course.goals | ForEach-Object { $_.id })
foreach ($s in $curriculum.subjects) {
  if ($curriculumSubjectGoalIds -notcontains $s.goalId) { $errors.Add("Subject goal does not resolve: $($s.goalId)") }
  if ($s.curriculumGoalIds.Count -eq 0) { $errors.Add("Subject is not mapped to a curriculum goal: $($s.title)") }
  foreach ($gid in $s.curriculumGoalIds) { if ($curriculumGoalIds -notcontains $gid) { $errors.Add("Subject has an unknown curriculum goal: $($s.title) / $gid") } }
  foreach ($ref in $s.moduleReferences) { if (@($curriculum.modules.reference) -notcontains $ref) { $errors.Add("Subject module reference does not resolve: $ref") } }
}
foreach ($m in $curriculum.modules) {
  if ($curriculumModuleGoalIds -notcontains $m.goalId) { $errors.Add("Module goal does not resolve: $($m.goalId)") }
  if ($m.curriculumGoalIds.Count -eq 0) { $errors.Add("Module is not mapped to a curriculum goal: $($m.reference)") }
  if (@($curriculum.subjects.id) -notcontains $m.subjectId) { $errors.Add("Module parent does not resolve: $($m.reference) / $($m.subjectId)") }
  if (@($assessments.moduleAssessments.id) -notcontains $m.assessment.id) { $errors.Add("Module assessment does not resolve: $($m.reference)") }
  foreach ($selection in $m.topicSelections) {
    if ($curriculumTopicIds -notcontains $selection.topicId) { $errors.Add("Module topic reference does not resolve: $($m.reference) / $($selection.topicId)") }
    if ($selection.curriculumGoalIds.Count -eq 0) { $errors.Add("Module topic selection has no curriculum goal: $($m.reference) / $($selection.topicId)") }
    foreach ($id in $selection.objectiveIds) { if ($curriculumObjectiveIds -notcontains $id) { $errors.Add("Module objective reference does not resolve: $($m.reference) / $id") } }
  }
}
foreach ($topic in $curriculum.topics) {
  if ($topic.requiredObjectiveIds.Count -eq 0) { $errors.Add("Structured Topic has no required objective: $($topic.id)") }
  if ($topic.curriculumGoalIds.Count -eq 0) { $errors.Add("Structured Topic has no curriculum-goal mapping: $($topic.id)") }
  $lessonPath = "$root/$($topic.canonicalLesson.contentPath.TrimStart('./'))"
  if (-not (Test-Path $lessonPath)) { $errors.Add("Structured Topic lesson path does not resolve: $($topic.id)") }
}
$outlinePath = "$root/curriculum-outline.md"
if (-not (Test-Path $outlinePath)) { $errors.Add('Reader syllabus is missing.') } else {
  $outline = Get-Content $outlinePath -Raw
  foreach ($module in $mapModules) { if ($outline -notmatch [regex]::Escape($module.moduleReference)) { $errors.Add("Module missing from reader syllabus: $($module.moduleReference)") } }
  foreach ($subject in $plan.subjectOrder) { if ($outline -notmatch [regex]::Escape($subject.subject)) { $errors.Add("Subject missing from reader syllabus: $($subject.subject)") } }
}
$indexedTopicIds = @($index.lessons | ForEach-Object { $_.topicId })
foreach ($id in $topicIds) { if ($indexedTopicIds -notcontains $id) { $errors.Add("Topic has no lesson: $id") } }
$lessonRequiredIds = @($index.lessons | ForEach-Object { $_.requiredObjectiveIds })
foreach ($id in $requiredIds) { if ($lessonRequiredIds -notcontains $id) { $errors.Add("Required objective has no lesson: $id") } }
$lessonOptionalIds = @($index.lessons | ForEach-Object { $_.optionalObjectiveIds })
foreach ($id in $optionalIds) { if ($lessonOptionalIds -notcontains $id) { $errors.Add("Optional objective has no extension record: $id") } }
$routeObjectiveIds = @($assessments.moduleAssessments | ForEach-Object { $_.topicObjectiveRoutes } | ForEach-Object { $_.objectiveId } | Sort-Object -Unique)
foreach ($id in $requiredIds) { if ($routeObjectiveIds -notcontains $id) { $errors.Add("Required objective has no assessment route: $id") } }
$lessonByTopic = @{}
foreach ($lesson in $index.lessons) { $lessonByTopic[$lesson.topicId] = $lesson }
$topicPosition = @{}
for ($i=0; $i -lt $topics.Count; $i++) { $topicPosition[$topics[$i].id] = $i }
foreach ($topic in $topics) {
  foreach ($prereq in $topic.prerequisiteTopicIds) {
    if ($topicIds -notcontains $prereq) { $errors.Add("Unresolved prerequisite $prereq for $($topic.id)") }
    elseif ($topicPosition[$prereq] -ge $topicPosition[$topic.id]) { $errors.Add("Prerequisite is not taught first: $($topic.id) depends on $prereq") }
  }
}
$resourceIds = @($resources | ForEach-Object { $_.id })
$caseRoot = (Resolve-Path "$root/case-materials").Path
foreach ($lesson in $index.lessons) {
  foreach ($rid in $lesson.resourceIds) { if ($resourceIds -notcontains $rid) { $errors.Add("Unknown resource $rid in $($lesson.lessonId)") } }
  foreach ($case in $lesson.caseFiles) { if (-not (Test-Path "$root/$case")) { $errors.Add("Missing case $case in $($lesson.lessonId)") } }
  $contentPath = "$root/$($lesson.contentPath.TrimStart('./'))"
  if (-not (Test-Path $contentPath)) { $errors.Add("Missing lesson file $contentPath"); continue }
  $content = Get-Content $contentPath -Raw
  foreach ($section in @('## Purpose','## Teach the concept','## Worked example','## Guided practice','## Independent evidence','## Quick check','## Sources and materials')) {
    if ($content -notmatch [regex]::Escape($section)) { $errors.Add("Missing $section in $contentPath") }
  }
  if ($content -notmatch [regex]::Escape($lesson.topicId)) { $errors.Add("Lesson topic ID does not match its index entry: $contentPath") }
}
foreach ($assessment in $assessments.moduleAssessments) {
  foreach ($route in $assessment.topicObjectiveRoutes) { if ($objectiveIds -notcontains $route.objectiveId) { $errors.Add("Unknown objective $($route.objectiveId) in $($assessment.id)") } }
  foreach ($path in $assessment.learnerSubmission.caseFiles) { if (-not (Test-Path "$root/$path")) { $errors.Add("Missing case $path in $($assessment.id)") } }
  foreach ($rid in $assessment.learnerSubmission.resourceIds) { if ($resourceIds -notcontains $rid) { $errors.Add("Unknown resource $rid in $($assessment.id)") } }
}
if ($assessments.goalRoutes.Count -ne 5) { $errors.Add('Assessment map must include all five goal routes.') }
$goalOne = $assessments.goalRoutes | Where-Object { $_.goalId -eq 'goal-sales-01-conduct-a-sale' }
if ($null -eq $goalOne -or $goalOne.achievementRule.rules[1].kind -ne 'any' -or $goalOne.achievementRule.rules[1].rules.Count -ne 2) { $errors.Add('Goal 1 must retain the accepted-sale/no-sale alternative.') }
foreach ($goal in $assessments.goalRoutes) {
  foreach ($aid in $goal.assessmentIds) { if (@($assessments.moduleAssessments.id) -notcontains $aid) { $errors.Add("Goal assessment reference does not resolve: $aid") } }
}
foreach ($goal in $curriculum.course.goals) {
  if ($goal.developmentModuleReferences.Count -eq 0 -or $goal.assessmentModuleReferences.Count -eq 0) { $errors.Add("Goal is missing development or assessment module references: $($goal.id)") }
  foreach ($ref in $goal.developmentModuleReferences) { if (@($curriculum.modules.reference) -notcontains $ref) { $errors.Add("Goal development module does not resolve: $($goal.id) / $ref") } }
}
$markdown = @(Get-ChildItem $root -Filter '*.md' -Recurse -File | Where-Object { $_.FullName -notmatch '\\scripts\\' })
foreach ($file in $markdown) {
  $text = Get-Content $file.FullName -Raw
  foreach ($match in [regex]::Matches($text, '\[[^\]]+\]\(([^)]+)\)')) {
    $target = $match.Groups[1].Value.Trim()
    if ($target -match '^(https?:|mailto:|#)') { continue }
    $relative = [uri]::UnescapeDataString(($target -split '#')[0])
    if ([string]::IsNullOrWhiteSpace($relative)) { continue }
    $resolved = [System.IO.Path]::GetFullPath((Join-Path $file.DirectoryName $relative))
    if (-not (Test-Path -LiteralPath $resolved)) { $errors.Add("Broken Markdown link in $($file.FullName): $target") }
  }
}
$missingGoalLinks = @($index.lessons | Where-Object { $_.curriculumGoalIds.Count -eq 0 }).Count
$coreMinutes = ($objectives | Where-Object { $_.required } | ForEach-Object { [int]$_.estimatedStudyMinutes } | Measure-Object -Sum).Sum
Write-Output "Topics: $($topics.Count); modules: $($mapModules.Count); lesson files: $($lessonFiles.Count); required objectives: $($requiredIds.Count); optional objectives: $($optionalIds.Count); assessment objective IDs: $($routeObjectiveIds.Count); structured curriculum: $($curriculum.subjects.Count) subjects / $($curriculum.modules.Count) modules / $($curriculum.topics.Count) topics; required minutes: $($curriculum.course.effortEstimate.requiredTotalMinutes); lessons without direct goal tagging: $missingGoalLinks."
if ($errors.Count -gt 0) {
  Write-Output "CONTENT REVIEW FAILED: $($errors.Count) issue(s)."
  $errors | ForEach-Object { Write-Output "- $_" }
  exit 1
}
Write-Output 'Content consistency review passed: objectives, topics, prerequisites, goals, cases, resources, lesson sections and local Markdown links resolve.'
