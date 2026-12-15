import type {
  ActivityId,
  AssessmentId,
  GoalId,
  LearningObjectiveId,
  ModuleId,
  ModuleTopicReference,
} from './references';

/** A learning unit that can be referenced by multiple subjects. */
export interface Module {
  id: ModuleId;
  name: string;
  description: string;
  goalIds: GoalId[];
  objectiveIds: LearningObjectiveId[];
  topics: ModuleTopicReference[];
  activityIds: ActivityId[];
  assessmentIds: AssessmentId[];
}
