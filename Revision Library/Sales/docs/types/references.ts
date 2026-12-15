/** Identifiers for learning entities whose full definitions are still being discussed. */
export type SubjectId = string;
export type ModuleId = string;
export type TopicId = string;
export type LessonId = string;
export type GoalId = string;
export type LearningObjectiveId = string;
export type ActivityId = string;
export type AssessmentId = string;

/** A subject's use of a reusable module. */
export interface SubjectModuleReference {
  moduleId: ModuleId;
  selectedTopicIds?: TopicId[];
  selectedSubjectObjectiveIds?: LearningObjectiveId[];
}

/** A module's use of a reusable topic. */
export interface ModuleTopicReference {
  topicId: TopicId;
  selectedTopicObjectiveIds?: LearningObjectiveId[];
}
