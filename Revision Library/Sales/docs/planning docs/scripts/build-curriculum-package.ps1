$ErrorActionPreference = 'Stop'
$root = 'curricula/sales-management'
$plan = Get-Content "$root/completion-plan.json" -Raw | ConvertFrom-Json
$topicDoc = Get-Content "$root/topic-map.json" -Raw | ConvertFrom-Json
$objectiveDoc = Get-Content "$root/objectives.json" -Raw | ConvertFrom-Json
$moduleDoc = Get-Content "$root/module-resource-map.json" -Raw | ConvertFrom-Json
$resourceDoc = Get-Content "$root/resource-register.json" -Raw | ConvertFrom-Json
$assessmentDoc = Get-Content "$root/assessment-map.json" -Raw | ConvertFrom-Json
$topicById = @{}
foreach ($t in $topicDoc.topics) { $topicById[$t.id] = $t }
$objectiveById = @{}
foreach ($o in $objectiveDoc.learningObjectives) { $objectiveById[$o.id] = $o }
$subjectGoalById = @{}
foreach ($s in $objectiveDoc.subjectGoals) { $subjectGoalById[$s.subjectId] = $s }
$moduleGoalByRef = @{}
foreach ($g in $objectiveDoc.moduleGoals) { $moduleGoalByRef[$g.reviewReference] = $g }
$moduleByRef = @{}
foreach ($m in $moduleDoc.modules) { $moduleByRef[$m.moduleReference] = $m }
$moduleSelectionByKey = @{}
foreach ($s in $objectiveDoc.moduleTopicSelections) { $moduleSelectionByKey["$($s.moduleReference)|$($s.topicId)"] = $s }
$assessmentByModule = @{}
foreach ($a in $assessmentDoc.moduleAssessments) { $assessmentByModule[$a.moduleReference] = $a }
$goalRouteById = @{}
foreach ($g in $assessmentDoc.goalRoutes) { $goalRouteById[$g.goalId] = $g }

$subjects = @()
$modules = @()
foreach ($s in $plan.subjectOrder) {
  $subjectNumber = [int]$s.subjectNumber
  $group = if ($subjectNumber -le 2) { @{ id='group-sales-foundations'; title='Sales foundations' } } elseif ($subjectNumber -le 8) { @{ id='group-customer-selling-and-relationships'; title='Selling and managing customer relationships' } } elseif ($subjectNumber -le 16) { @{ id='group-sales-function-leadership'; title='Leading the sales function' } } else { @{ id='group-integrated-application'; title='Applying the learning' } }
  $subjectId = "subject-sales-{0:D2}-" -f $subjectNumber
  $subjectId += (($s.subject.ToLower() -replace '[^a-z0-9]+','-').Trim('-'))
  $subjectGoal = $subjectGoalById[$subjectId]
  $subjectModules = @($s.modules | ForEach-Object { $_.reviewId })
  $subjects += [ordered]@{
    id = $subjectId
    sequence = $subjectNumber
    title = $s.subject
    groupId = $group.id
    groupTitle = $group.title
    required = [bool]$subjectGoal.required
    goalId = $subjectGoal.id
    goal = $subjectGoal.statement
    curriculumGoalIds = @($subjectGoal.curriculumGoalIds)
    achievementRule = $subjectGoal.achievementRule
    moduleReferences = $subjectModules
    integrativeEvidenceModuleId = $subjectGoal.integrativeEvidenceModuleId
  }
  $moduleSequence = 0
  foreach ($entry in $s.modules) {
    $moduleSequence++
    $ref = $entry.reviewId
    $m = $moduleByRef[$ref]
    $moduleGoal = $moduleGoalByRef[$ref]
    $moduleAssessment = $assessmentByModule[$ref]
    if ($null -eq $m -or $null -eq $moduleGoal -or $null -eq $moduleAssessment) { throw "Incomplete module source records for $ref" }
    $topicSelections = @()
    $topicSequenceWithinModule = 0
    $applicationMinutes = 0
    foreach ($selection in $m.topicSelections) {
      $topicSequenceWithinModule++
      $key = "$ref|$($selection.topicId)"
      $selectionDetail = $moduleSelectionByKey[$key]
      $canonicalTopic = $topicById[$selection.topicId]
      if ($null -eq $selectionDetail -or $null -eq $canonicalTopic) { throw "Incomplete topic selection records for $ref / $($selection.topicId)" }
      $applicationMinutes += [int]$selectionDetail.overrides.estimatedStudyMinutes
      $topicSelections += [ordered]@{
        topicId = $selection.topicId
        sequence = $topicSequenceWithinModule
        required = [bool]$selectionDetail.required
        objectiveIds = @($selectionDetail.selectedTopicObjectiveIds)
        task = $selectionDetail.task
        evidenceArtifact = $selectionDetail.evidenceArtifact
        successCheck = $selectionDetail.successCheck
        curriculumGoalIds = @($selectionDetail.curriculumGoalIds)
        criteriaIds = @($selectionDetail.criteriaIds)
        effortOverride = $selectionDetail.overrides
      }
    }
    $assessorPaths = @($m.assessorOnlyFiles | Where-Object { -not [string]::IsNullOrWhiteSpace($_) } | ForEach-Object { "./$_" })
    $modules += [ordered]@{
      id = $m.moduleId
      reference = $ref
      sequenceWithinSubject = $moduleSequence
      subjectId = $subjectId
      title = $m.title
      required = [bool]$moduleGoal.required
      goalId = $moduleGoal.id
      goal = $moduleGoal.statement
      curriculumGoalIds = @($moduleGoal.curriculumGoalIds)
      achievementRule = $moduleGoal.achievementRule
      topicSelections = $topicSelections
      practice = [ordered]@{
        task = $m.modulePractice
        requiredCoverageChecks = @($m.requiredCoverageChecks)
        evidenceArtifact = $m.topicSelections[0].evidenceArtifact
        successCheck = $m.moduleCheck
        caseIds = @($m.caseIds)
        caseFiles = @($m.caseFiles | ForEach-Object { "./$_" })
        assessorOnlyFiles = $assessorPaths
        resourceIds = @($m.resourceIds)
        estimatedContextApplicationMinutes = $applicationMinutes
      }
      assessment = [ordered]@{
        id = $moduleAssessment.id
        assessmentMapPath = './assessment-map.json'
        assessmentType = $moduleAssessment.assessmentType
        assessmentUse = $moduleAssessment.assessmentUse
        required = [bool]$moduleAssessment.required
        objectiveIds = @($moduleAssessment.topicObjectiveRoutes | ForEach-Object { $_.objectiveId } | Sort-Object -Unique)
      }
    }
  }
}

$curriculumGoals = @()
foreach ($g in $objectiveDoc.curriculumGoals) {
  $route = $goalRouteById[$g.id]
  $curriculumGoals += [ordered]@{
    id = $g.id
    title = $g.title
    description = $g.description
    required = [bool]$g.required
    priority = $g.priority
    assessmentModuleReferences = @($g.moduleRefs)
    developmentModuleReferences = @($g.developmentModuleRefs)
    achievementRule = $g.rule
    assessmentRoute = [ordered]@{
      goalId = $route.goalId
      assessmentIds = @($route.assessmentIds)
      criterionIds = @($route.criterionIds)
    }
  }
}

$topics = @()
foreach ($t in $topicDoc.topics) {
  $topicObjectives = @($objectiveDoc.learningObjectives | Where-Object { $_.topicId -eq $t.id })
  $usedRefs = @($moduleDoc.modules | Where-Object { $_.moduleId -in $t.usedByModules } | ForEach-Object { $_.moduleReference })
  $topicStudyMinutes = ($topicObjectives | Where-Object { $_.required } | Measure-Object -Property estimatedStudyMinutes -Sum).Sum
  $topics += [ordered]@{
    id = $t.id
    title = $t.name
    goal = $t.goal
    scope = $t.description
    keySkills = @($t.keySkills)
    required = $true
    sequence = [int]$t.sequence
    prerequisiteTopicIds = @($t.prerequisiteTopicIds)
    usedByModuleReferences = $usedRefs
    reusable = ($usedRefs.Count -gt 1)
    estimatedStudyMinutes = [int]$topicStudyMinutes
    requiredObjectiveIds = @($topicObjectives | Where-Object { $_.required } | ForEach-Object { $_.id })
    optionalObjectiveIds = @($topicObjectives | Where-Object { -not $_.required } | ForEach-Object { $_.id })
    curriculumGoalIds = @($topicObjectives | ForEach-Object { $_.curriculumGoalIds } | Sort-Object -Unique)
  }
}

$course = [ordered]@{
  id = 'curriculum-sales-management'
  title = 'Sales Management'
  description = 'A beginner-to-advanced course in personal selling and management of a sales function across B2B, B2C, service and partner contexts.'
  version = '1.0.0'
  status = 'complete'
  date = '2026-12-13'
  hierarchy = @('Curriculum','Subject','Module','Topic')
  entryRequirements = @('No prior sales experience required. The curriculum introduces sales concepts and basic case calculations before application.')
  goals = $curriculumGoals
  subjectIds = @($subjects | ForEach-Object { $_.id })
  moduleIds = @($modules | ForEach-Object { $_.id })
  goalPolicy = 'All five curriculum goals are required. A justified no-sale route can meet Goal 1; an actual sale is not a scoring requirement.'
  caseContext = [ordered]@{
    primaryB2B = [ordered]@{ name='Zoho CRM'; purpose='Main fictional business-sales and CRM-use project'; replaceable=$true; verifiedProductFactsPath='./case-materials/zoho-crm-product-facts.md' }
    consumerComparison = [ordered]@{ name='Decathlon'; purpose='Retail and consumer-sales comparison; all exercise customer/product terms are fictional'; replaceable=$true; casePath='./case-materials/consumer-retail-case.md' }
    otherPracticeCases = @([ordered]@{ name='Asterline Field Services'; path='./case-materials/asterline-field-services.md'; fictional=$true },[ordered]@{ name='BridgeLoop partner scenario'; path='./case-materials/partner-channel-case.md'; fictional=$true },[ordered]@{ name='Gym membership scenario'; path='./case-materials/gym-service-case.md'; fictional=$true })
  }
  aiPracticePolicy = 'AI is integrated across the course and may role-play a buyer. AI participation is optional; a human or written branch uses the same rubric. Use fictional data only. The assessor, not AI, scores the learner against observable evidence.'
  effortEstimate = [ordered]@{
    requiredUniqueTopicMinutes = [int]$objectiveDoc.effortEstimate.requiredUniqueTopicMinutes
    requiredContextApplicationMinutes = [int]$objectiveDoc.effortEstimate.requiredContextApplicationMinutes
    requiredTotalMinutes = [int]$objectiveDoc.effortEstimate.requiredTotalMinutes
    requiredTotalHours = [int]$objectiveDoc.effortEstimate.requiredTotalHours
    optionalExtensionMinutes = [int]$objectiveDoc.effortEstimate.optionalExtensionMinutes
    optionalExtensionHours = [math]::Round($objectiveDoc.effortEstimate.optionalExtensionMinutes / 60,1)
    scope = 'Unique-topic objective study plus module-specific context applications. Reused topics are counted once; their contextual practice is counted for each module selection. This is study effort, not a lesson count or calendar.'
  }
  sourceFiles = [ordered]@{
    discussion = './discussion.md'
    topicMap = './topic-map.json'
    objectives = './objectives.json'
    goalDevelopmentMap = './goal-development-map.md'
    resourceRegister = './resource-register.json'
    moduleCaseMap = './module-resource-map.json'
    assessmentMap = './assessment-map.json'
    syllabus = './curriculum-outline.md'
    completionReview = './completion-review.md'
  }
}
$doc = [ordered]@{
  documentType = 'learning-curriculum'
  schemaVersion = '1.0.0'
  generated = '2026-12-13'
  status = 'complete'
  course = $course
  subjectGroups = @(
    [ordered]@{ id='group-sales-foundations'; title='Sales foundations'; subjectNumbers=@(1,2) },
    [ordered]@{ id='group-customer-selling-and-relationships'; title='Selling and managing customer relationships'; subjectNumbers=@(3,4,5,6,7,8) },
    [ordered]@{ id='group-sales-function-leadership'; title='Leading the sales function'; subjectNumbers=@(9,10,11,12,13,14,15,16) },
    [ordered]@{ id='group-integrated-application'; title='Applying the learning'; subjectNumbers=@(17,18,19,20) }
  )
  subjects = $subjects
  subjectGoals = @($objectiveDoc.subjectGoals)
  modules = $modules
  moduleGoals = @($objectiveDoc.moduleGoals)
  topics = $topics
  learningObjectives = @($objectiveDoc.learningObjectives)
  resources = @($resourceDoc.resources)
  assessmentPolicy = $assessmentDoc.scoring
  assessmentMapPath = './assessment-map.json'
}
$doc | ConvertTo-Json -Depth 60 | Set-Content "$root/curriculum.json" -Encoding utf8

$lines = [System.Collections.Generic.List[string]]::new()
$lines.Add('# Sales Management course outline')
$lines.Add('')
$lines.Add('**Version:** 1.0 · **Status:** Complete · **Date:** 13 December 2026')
$lines.Add('')
$lines.Add('## At a glance')
$lines.Add('')
$lines.Add('| Item | Course design |')
$lines.Add('| --- | --- |')
$lines.Add('| Audience | New to sales; builds from fundamentals through sales leadership and integrated management decisions. |')
$lines.Add('| Structure | Curriculum → Subject → Module → Topic. A Topic may be taught through one or more Lessons, planned separately. |')
$lines.Add('| Scope | 20 subjects · 60 modules · 122 unique topics in 131 module selections · five required curriculum goals. |')
$lines.Add('| Required effort | 6,960 minutes (116 hours): 4,550 minutes for unique-topic learning and 2,410 minutes for module-specific application. Optional depth adds up to 450 minutes (7.5 hours). |')
$lines.Add('| Main cases | Zoho CRM for B2B selling and CRM use; Decathlon for the consumer retail comparison. Both case choices can be changed. |')
$lines.Add('')
$lines.Add('No prior sales experience is expected. The curriculum introduces sales concepts and basic calculations before case application. Topic study estimates are not class durations; lesson boundaries and lesson content are deferred to a separate session. Existing topic-lesson files are separate prior artifacts and are not inputs to this syllabus seed.')
$lines.Add('')
$lines.Add('## Required curriculum goals')
$lines.Add('')
$lines.Add('| Goal | Learner evidence |')
$lines.Add('| --- | --- |')
foreach ($g in $objectiveDoc.curriculumGoals) {
  $ev = switch ($g.id) {
    'goal-sales-01-conduct-a-sale' { 'A linked outreach, discovery, recommendation, decision and handoff record; either a valid sale or justified no-sale plus separate won-account handoff practice.' }
    'goal-sales-02-adapt-across-contexts' { 'Fit-based decisions across B2B, consumer retail, consultative service and partner selling.' }
    'goal-sales-03-manage-sales-function' { 'A feasible, evidence-based plan for targets, resources, pipeline, forecast, people, process and economics.' }
    'goal-sales-04-use-evidence-and-ai-responsibly' { 'Source checks, corrected AI output and transcript-based evaluation with human judgment.' }
    default { 'One integrated seller and manager plan, reconciled and revised when new buyer evidence arrives.' }
  }
  $lines.Add("| **$($g.title)** | $ev |")
}
$lines.Add('')
$lines.Add('All five goals are required. Objective and module achievement rules are explicit in [the structured curriculum](./curriculum.json), [objective records](./objectives.json) and [assessment map](./assessment-map.json). Scoring uses observable criteria; a sale by itself cannot compensate for a poor recommendation.')
$lines.Add('See the [goal development map](./goal-development-map.md) for the distinction between modules that build each goal and the modules that supply its assessed completion evidence.')
$lines.Add('')
$lines.Add('## Course groups')
$lines.Add('')
$lines.Add('The four groups organise the subject sequence; they do not add a new level to the Curriculum → Subject → Module → Topic hierarchy.')
$lines.Add('')
$lines.Add('- **Sales foundations:** Subjects 1–2.')
$lines.Add('- **Selling and managing customer relationships:** Subjects 3–8.')
$lines.Add('- **Leading the sales function:** Subjects 9–16.')
$lines.Add('- **Applying the learning:** Subjects 17–20.')
$lines.Add('')
$lines.Add('## Subject-by-subject syllabus')
$lines.Add('')
foreach ($s in $plan.subjectOrder) {
  $subjectNumber = [int]$s.subjectNumber
  $subjectId = "subject-sales-{0:D2}-" -f $subjectNumber
  $subjectId += (($s.subject.ToLower() -replace '[^a-z0-9]+','-').Trim('-'))
  $sg = $subjectGoalById[$subjectId]
  $groupName = if ($subjectNumber -le 2) { 'Sales foundations' } elseif ($subjectNumber -le 8) { 'Selling and managing customer relationships' } elseif ($subjectNumber -le 16) { 'Leading the sales function' } else { 'Applying the learning' }
  $lines.Add("### $subjectNumber. $($s.subject)")
  $lines.Add('')
  $lines.Add("**Group:** $groupName  ")
  $lines.Add("**Subject goal:** $($sg.statement)  ")
  $lines.Add("**Decision:** $($s.decision)")
  $lines.Add('')
  foreach ($entry in $s.modules) {
    $ref = $entry.reviewId
    $m = $moduleByRef[$ref]
    $mg = $moduleGoalByRef[$ref]
    $appMinutes = 0
    foreach ($selection in $m.topicSelections) { $appMinutes += [int]$moduleSelectionByKey["$ref|$($selection.topicId)"].overrides.estimatedStudyMinutes }
    $lines.Add("#### $ref · $($m.title)")
    $lines.Add('')
    $lines.Add("**Module goal:** $($mg.statement)  ")
    $lines.Add("**Context practice estimate:** $appMinutes minutes")
    $lines.Add('')
    foreach ($selection in $m.topicSelections) {
      $topic = $topicById[$selection.topicId]
      $selectionDetail = $moduleSelectionByKey["$ref|$($selection.topicId)"]
      $topicMinutes = ($objectiveDoc.learningObjectives | Where-Object { $_.topicId -eq $selection.topicId -and $_.required } | Measure-Object -Property estimatedStudyMinutes -Sum).Sum
      $optionalNote = @($selection.objectiveIds | Where-Object { $objectiveById[$_].required -eq $false })
      $lines.Add("- **$($topic.name)** — $($topic.goal) *Topic study estimate: $topicMinutes minutes.*")
      if (@($topic.usedByModules).Count -gt 1) { $lines.Add('  - Reusable topic; the application below is specific to this module.') }
      foreach ($objectiveId in $selectionDetail.selectedTopicObjectiveIds) {
        $objective = $objectiveById[$objectiveId]
        $objectiveRequirement = if ($objective.required) { 'Required' } else { 'Optional' }
        $lines.Add("  - **$objectiveRequirement objective:** $($objective.statement)")
      }
      if ($optionalNote.Count -gt 0) { $lines.Add('  - Optional objective extensions add depth and do not block curriculum completion.') }
      if ($topic.prerequisiteTopicIds.Count -gt 0) {
        $prerequisiteNames = @($topic.prerequisiteTopicIds | ForEach-Object { $topicById[$_].name }) -join ', '
        $lines.Add("  - **Prerequisite topic(s):** $prerequisiteNames")
      }
      $lines.Add("  - **M$($ref.Substring(1)) application:** $($selectionDetail.task)")
    }
    $caseLinks = @($m.caseFiles | ForEach-Object { "[$(Split-Path $_ -Leaf)](./$_)" }) -join ', '
    $lines.Add('')
    $lines.Add("**Module evidence:** $($m.moduleCheck)")
    $lines.Add("**Case files:** $caseLinks  ")
    $lines.Add("**Assessment:** $($assessmentByModule[$ref].assessmentType); see [assessment map](./assessment-map.json).")
    $lines.Add('')
  }
}
$lines.Add('## Integrated project and cases')
$lines.Add('')
$lines.Add('- **Zoho CRM:** the main B2B case for selling a CRM and using CRM records to manage prospects, opportunities, handoff and forecasts. Product claims are limited to the dated official facts in the case pack.')
$lines.Add('- **Decathlon:** a consumer retail comparison about fit, budget, channel choice, service and after-sale support. Exercise prices, products and policies are fictional and replaceable.')
$lines.Add('- **Asterline Field Services:** fictional business buyer used for the integrated opportunity, decision and management plan. A separate won account supports handoff practice after a justified refusal.')
$lines.Add('- **BridgeLoop:** fictional partner-selling case for referral/resale roles, joint calls, credit and delivery responsibility.')
$lines.Add('- **Gym service:** fictional consultative consumer offer used to compare realistic use, price and commitment.')
$lines.Add('')
$lines.Add('The seller and manager work on one opportunity identity and amount basis. The capstone saves a baseline before revealing a new buyer condition, then updates only the affected recommendation, figures, forecast, capacity and management actions.')
$lines.Add('')
$lines.Add('## Assessment, AI and completion')
$lines.Add('')
$lines.Add('- Module assessments use case decisions, data analysis, record audits, product demonstration, role-play and three integrated capstone steps.')
$lines.Add('- A common 0–3 rubric is used. Every required criterion must reach “Meets”; critical fit, accuracy, permission and record-integrity failures are not averaged away.')
$lines.Add('- AI role-play is optional. Written or human role-play uses the same brief and rubric. Use only synthetic case information; AI does not assign a pass.')
$lines.Add('- Goal 1 has two valid completion branches: an accepted and accurately handed-off sale, or a justified pause/refusal/no-sale followed by a separate won-account handoff exercise.')
$lines.Add('- The final project requires evidence across B2B, B2C, service and partner contexts, sales management, responsible AI use and the integrated plan.')
$lines.Add('')
$lines.Add('## Learning resources and case boundaries')
$lines.Add('')
$lines.Add('See the [reading and case guide](./reading-and-case-guide.md), [resource register](./resource-register.json), [case index](./case-materials/case-index.md) and [worked answers](./case-materials/worked-answers.md). MIT and IIM materials inform the academic standard; the linked materials are not represented as complete free MIT or IIM sales courses. Check access and licensing in the register before reuse.')
$lines.Add('')
$lines.Add('**Supporting records:** [completion plan](./completion-plan.md) · [completion review](./completion-review.md) · [goal map](./goal-development-map.md) · [source and case review](./source-and-case-review.md)')
$lines | Set-Content "$root/curriculum-outline.md" -Encoding utf8
$goalLines = [System.Collections.Generic.List[string]]::new()
$goalLines.Add('# Sales Management goal development and assessment map')
$goalLines.Add('')
$goalLines.Add('A **development module** teaches or practises part of a goal. An **assessment module** supplies required evidence for the goal achievement rule. The assessment list is intentionally smaller; it avoids treating every practice repetition as a separate final test.')
$goalLines.Add('')
$goalLines.Add('| Required goal | Development modules | Assessed evidence modules |')
$goalLines.Add('| --- | --- | --- |')
foreach ($g in $objectiveDoc.curriculumGoals) {
  $development = @($g.developmentModuleRefs) -join ', '
  $assessed = @($g.moduleRefs) -join ', '
  $goalLines.Add("| **$($g.title)** | $development | $assessed |")
}
$goalLines.Add('')
$goalLines.Add('Every subject goal, module goal and selected topic objective links to the relevant required curriculum goals in the structured files. A reused Topic receives the union of the goals from its module contexts. Lesson content is not included in this curriculum seed.')
$goalLines.Add('')
$goalLines.Add('The evidence rule for each goal, including the Goal 1 accepted-sale/no-sale branch, is in [assessment-map.json](./assessment-map.json).')
$goalLines | Set-Content "$root/goal-development-map.md" -Encoding utf8
Write-Output "Wrote outline and structured curriculum: $($subjects.Count) subjects, $($modules.Count) modules, $($topics.Count) unique topics, $($objectiveDoc.learningObjectives.Count) objectives."
