import React from 'react';
import {goals} from './goalRoutes';
import {amazon, amazonWeekOneTasks} from './weekOne';
import {lessonProgress} from './lessonProgress';
import {questionCriteria} from './interviewQuestionProgress';
import {useProblemProgressCatalog} from './problemProgress';
import {useSalesProgressCatalog} from './salesProgressCatalog';
import {useStudyProgress} from './studyProgress';

const weekOneChecks = Object.values(amazonWeekOneTasks).flatMap(task => task.criteria);

function requiredTopic(link, salesTopics) {
  const candidates = lessonProgress.byDocId.get(link.id) ?? salesTopics.get(link.id);
  const topic = link.requiredQuestion ? {criteria: questionCriteria(link.requiredQuestion)}
    : candidates?.find(item => !item.optional && item.anchor === (link.requiredAnchor ?? undefined));
  if (!topic) throw new Error('No shared checks for required guide topic: ' + link.id);
  return {...link, criteria: topic.criteria};
}

function buildGoalProgress(goal, byNumber, salesTopics) {
  const namespace = 'goal:' + goal.slug + ':';
  const rehearsal = {
    id: namespace + 'final-rehearsal',
    label: 'I completed the final rehearsal and demonstrated the skills above.',
  };
  const months = goal.months.map((month, monthIndex) => {
    const number = monthIndex + 1;
    const weeks = month.weeks.map((week, weekIndex) => {
      const weekNumber = number * 4 - 3 + weekIndex;
      const target = 'week-' + weekNumber;
      const deliverable = {
        id: namespace + 'deliverable:' + week.progressId,
        label: 'I completed the deliverable above and checked it against the practice task.',
      };
      const amazonFirst = goal.slug === amazon && weekNumber === 1;
      const shared = week.links.filter(link => link.required).map(link => requiredTopic(link, salesTopics));
      const usesRehearsal = week.usesRehearsal === true;
      const criteria = amazonFirst ? weekOneChecks : [
        ...shared.flatMap(topic => topic.criteria),
        ...(usesRehearsal ? [rehearsal] : []),
        deliverable,
      ];
      const practice = week.links.filter(link => link.practiceChapter).map(link => {
        const chapter = byNumber.get(link.practiceChapter);
        if (!chapter) throw new Error('Missing guide practice chapter: ' + link.practiceChapter);
        return {docId: link.id, topics: chapter.topics};
      });
      return {number: weekNumber, target, criteria, shared, deliverable, usesRehearsal, practice};
    });
    const assessment = {
      id: namespace + 'assessment:' + month.progressId,
      label: 'I completed the assessment and can explain my result.',
    };
    return {number, weeks, assessment, target: 'assessment-' + number};
  });
  const criteria = Array.from(new Map([
    ...months.flatMap(month => [
      ...month.weeks.flatMap(week => [
        ...week.criteria,
        ...week.practice.flatMap(chapter => chapter.topics.flatMap(topic => topic.criteria)),
      ]),
      month.assessment,
    ]),
    rehearsal,
  ].map(item => [item.id, item])).values());
  return {months, rehearsal, criteria, namespace};
}

export function useGuideProgress(slug) {
  const catalog = useProblemProgressCatalog();
  const sales = useSalesProgressCatalog();
  const plans = React.useMemo(() => {
    const {chapters} = catalog.byIndexId.values().next().value;
    const byNumber = new Map(chapters.map(chapter => [chapter.number, chapter]));
    return Object.fromEntries(goals.map(goal => [goal.slug, buildGoalProgress(goal, byNumber, sales.byDocId)]));
  }, [catalog, sales]);
  const criteria = React.useMemo(() => slug ? plans[slug].criteria : Array.from(new Map(
    Object.values(plans).flatMap(goal => goal.criteria.map(item => [item.id, item])),
  ).values()), [plans, slug]);
  return {plans, progress: useStudyProgress(criteria)};
}

export function goalCompletion(plan, checked) {
  let next;
  let weeksDone = 0;
  let monthsDone = 0;
  const months = plan.months.map(month => {
    const weeks = month.weeks.map(week => {
      const count = week.criteria.filter(item => checked[item.id]).length;
      const practice = week.practice.map(chapter => ({
        docId: chapter.docId,
        complete: chapter.topics.some(topic => topic.criteria.every(item => checked[item.id])),
        started: chapter.topics.some(topic => topic.criteria.some(item => checked[item.id])),
      }));
      const complete = count === week.criteria.length && practice.every(chapter => chapter.complete);
      if (complete) weeksDone++;
      else if (week.usesRehearsal && count === week.criteria.length - 1 && !checked[plan.rehearsal.id]) {
        next ??= {target: 'rehearsal', label: 'Final rehearsal'};
      } else {
        next ??= {target: week.target, label: 'Week ' + week.number};
      }
      return {...week, complete, count, practice, started: count > 0 || practice.some(chapter => chapter.started)};
    });
    const assessmentDone = Boolean(checked[month.assessment.id]);
    if (!assessmentDone) next ??= {target: month.target, label: 'Month ' + month.number + ' assessment'};
    const complete = assessmentDone && weeks.every(week => week.complete);
    if (complete) monthsDone++;
    return {...month, weeks, assessmentDone, complete};
  });
  const rehearsalDone = Boolean(checked[plan.rehearsal.id]);
  next ??= {target: 'rehearsal', label: rehearsalDone ? 'Review final rehearsal' : 'Final rehearsal'};
  return {months, weeksDone, monthsDone, rehearsalDone, complete: monthsDone === months.length && rehearsalDone, next};
}
