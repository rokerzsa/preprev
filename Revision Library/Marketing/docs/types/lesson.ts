import type { LessonId, TopicId } from './references';

/** Minimal lesson definition; teaching details will be defined later. */
export interface Lesson {
  id: LessonId;
  topicId: TopicId;
  title: string;
}
