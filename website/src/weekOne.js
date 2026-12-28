import {foundationTopics, referenceChecks} from './dsaTopics';

export const amazon = 'amazon-sde-2';
export const storyBank = 'Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank';

export const storyChecks = [
  {id: 'goal:amazon-sde-2:ownership-example-one', label: 'I described one decision I owned, who depended on it, and what happened.'},
  {id: 'goal:amazon-sde-2:ownership-example-two', label: 'I did the same for a second decision and named the evidence for its outcome.'},
];

export const amazonWeekOneTasks = {
  [foundationTopics[0].docId]: {
    type: 'Lesson',
    instructions: 'Try the shared-array example before opening the answer.',
    title: 'Array practice',
    criteria: referenceChecks,
  },
  [storyBank]: {
    type: 'Practice',
    instructions: 'Write down two real decisions using the story template. Keep your examples in your own notes.',
    title: 'Ownership practice',
    criteria: storyChecks,
  },
};
