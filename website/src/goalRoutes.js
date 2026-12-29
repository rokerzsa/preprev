import amazon from './goals/amazon-sde-2.json';
import google from './goals/google-sde-2.json';
import ai from './goals/ai-engineer.json';
import backend from './goals/backend-engineering.json';
import design from './goals/system-design.json';
import business from './goals/sales-marketing.json';
import goalPractice from './goalPractice';

export const goals = [amazon, google, ai, backend, design, business];

export function getGoal(search) {
  const slug = new URLSearchParams(search).get('goal');
  return goals.find(goal => goal.slug === slug);
}

export function addGoal(url, slug, month, week, practice = false) {
  const hashAt = url.indexOf('#');
  const hash = hashAt < 0 ? '' : url.slice(hashAt);
  const beforeHash = hashAt < 0 ? url : url.slice(0, hashAt);
  const queryAt = beforeHash.indexOf('?');
  const path = queryAt < 0 ? beforeHash : beforeHash.slice(0, queryAt);
  const query = new URLSearchParams(queryAt < 0 ? '' : beforeHash.slice(queryAt + 1));
  query.set('goal', slug);
  if (month !== undefined) query.set('month', String(month));
  if (week !== undefined) query.set('week', String(week));
  if (practice) query.set('practice', '1');
  return path + '?' + query.toString() + hash;
}

export function fromAmazonWeekOne(search, destinationId) {
  const params = new URLSearchParams(search);
  return params.get('goal') === amazon.slug && params.get('week') === '1' &&
    (destinationId?.startsWith('Data Structures and Algorithm/') ||
      destinationId?.startsWith('Interview Preparation/'));
}

export function addStudyContext(url, slug, search, destinationId) {
  if (slug === amazon.slug && fromAmazonWeekOne(search, destinationId)) {
    return addGoal(url, slug, 1, 1);
  }
  const goal = getGoal(search);
  if (goal?.slug !== slug) return addGoal(url, slug);
  const month = roadmapMonth(goal, search);
  return addGoal(url, slug, month, month && roadmapWeek(goal, search, destinationId),
    fromPractice(goal, search, destinationId));
}

function fromPractice(goal, search, id) {
  return Boolean(id) && new URLSearchParams(search).get('practice') === '1' &&
    goalPractice[goal.slug].some(({start, review}) => samePath(start.id, id) || samePath(review.id, id));
}

export function studyReturn(goal, search, id) {
  const week = fromAmazonWeekOne(search, id) ? 1 : roadmapWeek(goal, search, id);
  if (week) return {anchor: '#week-' + week, label: 'Week ' + week};
  const month = roadmapMonth(goal, search);
  if (month) return {anchor: '#month-' + month, label: 'Month ' + month};
  if (fromPractice(goal, search, id)) return {anchor: '#practice', label: 'Practice'};
  return {anchor: '', label: 'Course guide'};
}

export function roadmapWeek(goal, search, destinationId) {
  const month = roadmapMonth(goal, search);
  const raw = new URLSearchParams(search).get('week');
  if (!month || !destinationId || !/^[1-9]\d*$/.test(raw ?? '')) return undefined;
  const week = Number(raw);
  const assigned = goal.months[month - 1].weeks[week - (month - 1) * 4 - 1];
  const subject = destinationId.split('/')[0];
  return assigned?.links.some(link => link.id.split('/')[0] === subject) ? week : undefined;
}

export function roadmapMonth(goal, search) {
  const params = new URLSearchParams(search);
  const value = params.get('month');
  if (params.get('goal') !== goal.slug || !value || !/^[1-9]\d*$/.test(value)) return undefined;
  const number = Number(value);
  return number <= goal.months.length ? number : undefined;
}

export function samePath(left, right) {
  const normalize = value => {
    try { return decodeURIComponent(value || '').replace(/\/$/, '').toLowerCase(); }
    catch { return (value || '').replace(/\/$/, '').toLowerCase(); }
  };
  return normalize(left) === normalize(right);
}

export function goalSubjects(goal, courses) {
  return goal.subjects.map(key => {
    const course = courses.find(item => item.key === key);
    if (!course) throw new Error('Unknown subject ' + key + ' in ' + goal.slug);
    return course;
  });
}

export function subjectTree(items, course) {
  return items.find(item => item.type === 'category' && item.label === course.label);
}

// Keep the existing category links, lesson labels and child order.
export function withGoal(item, slug, search, destinationId) {
  return {
    ...item,
    ...(item.href && {href: addStudyContext(item.href, slug, search, destinationId)}),
    ...(item.items && {items: item.items.map(child => withGoal(child, slug, search, destinationId))}),
  };
}

export function lastPage(tree) {
  return tree.items?.length ? lastPage(tree.items[tree.items.length - 1]) : tree;
}
