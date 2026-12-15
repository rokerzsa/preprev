import type {
  ActivityId,
  AssessmentId,
  GoalId,
  LearningObjectiveId,
  LessonId,
  TopicId,
} from './references';

/** A reusable concept or skill with one main goal. */
export interface Topic {
  id: TopicId;
  name: string;
  description: string;
  goalId: GoalId;
  objectiveIds: LearningObjectiveId[];
  lessonIds: LessonId[];
  activityIds: ActivityId[];
  assessmentIds: AssessmentId[];
}
