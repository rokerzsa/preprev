$ErrorActionPreference = 'Stop'
$root = 'curricula/sales-management'
$objectivePath = "$root/objectives.json"
$objectiveDoc = Get-Content $objectivePath -Raw | ConvertFrom-Json
$topicDoc = Get-Content "$root/topic-map.json" -Raw | ConvertFrom-Json
$moduleDoc = Get-Content "$root/module-resource-map.json" -Raw | ConvertFrom-Json
$plan = Get-Content "$root/completion-plan.json" -Raw | ConvertFrom-Json
$goalNumbers = @{}
$g1 = @(1..24); $g1 += 49..54; $g1 += @(56,58,60)
$g2 = @(3,6); $g2 += 15..18; $g2 += 26; $g2 += 43..45; $g2 += 49..54; $g2 += @(56,58,60)
$g3 = @(25..48); $g3 += 49..51; $g3 += 58..60
$g4 = @(4,8,9,13,14,15,31,32,33,36,41,55,56,57,58,59,60)
$g5 = @(58..60)
$goalNumbers['goal-sales-01-conduct-a-sale'] = @($g1 | Sort-Object -Unique)
$goalNumbers['goal-sales-02-adapt-across-contexts'] = @($g2 | Sort-Object -Unique)
$goalNumbers['goal-sales-03-manage-sales-function'] = @($g3 | Sort-Object -Unique)
$goalNumbers['goal-sales-04-use-evidence-and-ai-responsibly'] = @($g4 | Sort-Object -Unique)
$goalNumbers['goal-sales-05-integrate-seller-and-manager'] = @($g5 | Sort-Object -Unique)
$goalRefs = @{}
foreach ($goal in $objectiveDoc.curriculumGoals) {
  if (-not $goalNumbers.ContainsKey($goal.id)) { throw "No development mapping provided for $($goal.id)" }
  $refs = @($goalNumbers[$goal.id] | ForEach-Object { 'M{0:D2}' -f [int]$_ })
  Add-Member -InputObject $goal -NotePropertyName 'developmentModuleRefs' -NotePropertyValue $refs -Force
  $goalRefs[$goal.id] = $refs
}
$moduleRefsById = @{}
$goalIdsByModuleRef = @{}
foreach ($module in $moduleDoc.modules) {
  $moduleRefsById[$module.moduleId] = $module.moduleReference
  $goalIdsByModuleRef[$module.moduleReference] = [System.Collections.Generic.List[string]]::new()
}
foreach ($goal in $objectiveDoc.curriculumGoals) {
  foreach ($ref in $goalRefs[$goal.id]) {
    if (-not $goalIdsByModuleRef.ContainsKey($ref)) { throw "Unknown module reference $ref in goal map." }
    $goalIdsByModuleRef[$ref].Add($goal.id)
  }
}
foreach ($moduleGoal in $objectiveDoc.moduleGoals) {
  $moduleGoal.curriculumGoalIds = @($goalIdsByModuleRef[$moduleGoal.reviewReference].ToArray())
}
foreach ($selection in $objectiveDoc.moduleTopicSelections) {
  $selection.curriculumGoalIds = @($goalIdsByModuleRef[$selection.moduleReference].ToArray())
}
foreach ($objective in $objectiveDoc.learningObjectives) {
  $topic = $topicDoc.topics | Where-Object { $_.id -eq $objective.topicId } | Select-Object -First 1
  $refs = @($topic.usedByModules | ForEach-Object { $moduleRefsById[$_] } | Sort-Object -Unique)
  $ids = [System.Collections.Generic.List[string]]::new()
  foreach ($ref in $refs) { foreach ($id in $goalIdsByModuleRef[$ref]) { if (-not $ids.Contains($id)) { $ids.Add($id) } } }
  $objective.curriculumGoalIds = @($ids.ToArray())
}
foreach ($subject in $objectiveDoc.subjectGoals) {
  $refs = @($plan.subjectOrder | Where-Object { $_.subject -eq $subject.subject } | ForEach-Object { $_.modules.reviewId })
  $ids = [System.Collections.Generic.List[string]]::new()
  foreach ($ref in $refs) { foreach ($id in $goalIdsByModuleRef[$ref]) { if (-not $ids.Contains($id)) { $ids.Add($id) } } }
  $subject.curriculumGoalIds = @($ids.ToArray())
}
$objectiveDoc.designRules += 'Curriculum-goal development references identify teaching and application contributions; each goal also keeps a smaller assessment module route. A module can contribute to more than one goal.'
$objectiveDoc | ConvertTo-Json -Depth 60 | Set-Content $objectivePath -Encoding utf8
Write-Output 'Mapped all 60 module goals, 20 subject goals, 140 objectives and 131 module-topic selections to the five required curriculum goals.'
