import type {
  ActivityId,
  AssessmentId,
  GoalId,
  LearningObjectiveId,
  SubjectId,
  SubjectModuleReference,
} from './references';

/** A reusable area of study within a curriculum. */
export interface Subject {
  id: SubjectId;
  name: string;
  description: string;
  goalIds: GoalId[];
  objectiveIds: LearningObjectiveId[];
  modules: SubjectModuleReference[];
  activityIds: ActivityId[];
  assessmentIds: AssessmentId[];
}
