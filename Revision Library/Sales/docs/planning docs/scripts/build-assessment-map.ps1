$ErrorActionPreference = 'Stop'
$root = 'curricula/sales-management'
$map = Get-Content "$root/module-resource-map.json" -Raw | ConvertFrom-Json
$obj = Get-Content "$root/objectives.json" -Raw | ConvertFrom-Json
$byObjective = @{}
foreach ($o in $obj.learningObjectives) { $byObjective[$o.id] = $o }
$byModuleGoal = @{}
foreach ($g in $obj.moduleGoals) { $byModuleGoal[$g.reviewReference] = $g }
$byAchievement = @{}
foreach ($c in $obj.achievementCriteria) { $byAchievement[$c.id] = $c }
$moduleAssessments = @()
foreach ($m in $map.modules) {
  $ref = $m.moduleReference
  $n = [int]$ref.Substring(1)
  if ($n -ge 58) { $kind = 'integrated_capstone' }
  elseif ($n -in @(9,11,16,17,18,19,20,21,36,44,53,56)) { $kind = 'roleplay_simulation' }
  elseif ($n -eq 14) { $kind = 'product_demonstration' }
  elseif ($n -in @(8,12,31,32,33,41,55,57)) { $kind = 'record_audit' }
  elseif ($n -in @(25,26,27,28,29,30,37,38,39,46,47,48,59)) { $kind = 'data_analysis' }
  else { $kind = 'case_decision' }
  $objectiveRoutes = @()
  foreach ($selection in $m.topicSelections) {
    foreach ($oid in $selection.objectiveIds) {
      if (-not $byObjective.ContainsKey($oid)) { throw "Missing objective $oid at $ref" }
      $o = $byObjective[$oid]
      $criteria = @()
      foreach ($c in $o.performanceCriteria) {
        $criteria += [ordered]@{
          id = $c.id
          skill = $c.skill
          observable = $c.observable
          scoreLevels = [ordered]@{
            '0' = 'Not demonstrated: no relevant evidence, or evidence contradicts the required behavior.'
            '1' = 'Developing: partial evidence; a material assumption, step or correction is missing.'
            '2' = 'Meets: observable behavior satisfies the stated criterion using the supplied evidence and conditions.'
            '3' = 'Strong: meets the criterion and explains a relevant trade-off or what evidence could change the decision.'
          }
        }
      }
      $objectiveRoutes += [ordered]@{
        objectiveId = $oid
        statement = $o.statement
        required = [bool]$o.required
        task = $o.task
        conditions = @($o.conditions)
        acceptableResult = $o.acceptableResult
        evidenceArtifact = $o.evidence.artifact
        moduleSuccessCheck = $selection.successCheck
        assessmentMethod = $o.evidence.assessmentMethod
        evidence = $o.evidence
        criterionIds = @($o.performanceCriteria | ForEach-Object { $_.id })
        performanceCriteria = $criteria
        feedbackRule = $o.feedbackRule
      }
    }
  }
  $moduleGoal = $byModuleGoal[$ref]
  $casePaths = @($m.caseFiles | ForEach-Object { "./$_" })
  $assessorPaths = @($m.assessorOnlyFiles | Where-Object { -not [string]::IsNullOrWhiteSpace($_) } | ForEach-Object { "./$_" })
  $moduleAssessments += [ordered]@{
    id = "assessment-$($ref.ToLower())"
    moduleReference = $ref
    moduleId = $m.moduleId
    title = $m.title
    required = [bool]$moduleGoal.required
    assessmentType = $kind
    assessmentUse = if ($n -ge 58) { if ($n -eq 60) { 'summative_capstone' } else { 'capstone_checkpoint' } } else { 'module_formative_and_performance_evidence' }
    prompt = $m.modulePractice
    requiredCoverageChecks = @($m.requiredCoverageChecks)
    learnerSubmission = [ordered]@{ artifact = $m.topicSelections[0].evidenceArtifact; moduleEvidence = $m.moduleCheck; caseFiles = $casePaths; resourceIds = @($m.resourceIds) }
    assessorOnlyFiles = $assessorPaths
    moduleAchievementRule = $moduleGoal.achievementRule
    topicObjectiveRoutes = $objectiveRoutes
  }
}
$goalRoutes = @()
foreach ($g in $obj.curriculumGoals) {
  $criteria = @()
  foreach ($cid in $g.criterionIds) {
    $c = $byAchievement[$cid]
    if ($null -ne $c) { $criteria += $c }
  }
  $goalRoutes += [ordered]@{
    goalId = $g.id
    title = $g.title
    description = $g.description
    required = [bool]$g.required
    moduleReferences = @($g.moduleRefs)
    assessmentIds = @($g.moduleRefs | ForEach-Object { "assessment-$($_.ToLower())" })
    achievementRule = $g.rule
    criterionIds = @($g.criterionIds)
    criteria = $criteria
  }
}
$doc = [ordered]@{
  documentType = 'sales-management-assessment-map'
  schemaVersion = '1.0.0'
  date = '2026-12-13'
  status = 'complete'
    sourceFiles = @('./objectives.json','./module-resource-map.json','./assessment-guide.md','./simulation-learner-prompts.md','./simulation-assessor-briefs.md','./capstone-rubric.md')
  scoring = [ordered]@{ scale = '0-3'; labels = @('Not demonstrated','Developing','Meets','Strong'); passRule = 'Every required criterion must score at least 2; critical safety, fit, accuracy and permission criteria are non-compensatory.'; noAverage = $true; optionalObjectivesBlockCompletion = $false }
  goalRoutes = $goalRoutes
  moduleAssessments = $moduleAssessments
  assessmentCoverageRules = [ordered]@{
    requiredObjectiveRule = 'Every required selected topic objective appears in at least one module assessment route and is taught before independent scoring.'
    optionalObjectiveRule = 'Optional extensions can be assessed for feedback and never change required completion.'
    noSaleRule = 'Goal 1 permits either an accepted sale with accurate handoff or a justified no-sale plus separate Greengrid handoff practice.'
    simulationRule = 'AI is optional; a human or written branch uses the same prompt facts and scoring criteria. AI never assigns a pass.'
  }
}
$doc | ConvertTo-Json -Depth 60 | Set-Content "$root/assessment-map.json" -Encoding utf8
Write-Output "Wrote $($moduleAssessments.Count) module assessments; $($goalRoutes.Count) curriculum goal routes."
