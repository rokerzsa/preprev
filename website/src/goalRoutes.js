import amazon from './goals/amazon-sde-2.json';
import google from './goals/google-sde-2.json';
import ai from './goals/ai-engineer.json';
import backend from './goals/backend-engineering.json';
import design from './goals/system-design.json';
import business from './goals/sales-marketing.json';

export const goals = [amazon, google, ai, backend, design, business];

export function getGoal(search) {
  const slug = new URLSearchParams(search).get('goal');
  return goals.find(goal => goal.slug === slug);
}

export function addGoal(url, slug, month, week) {
  const hashAt = url.indexOf('#');
  const hash = hashAt < 0 ? '' : url.slice(hashAt);
  const beforeHash = hashAt < 0 ? url : url.slice(0, hashAt);
  const queryAt = beforeHash.indexOf('?');
  const path = queryAt < 0 ? beforeHash : beforeHash.slice(0, queryAt);
  const query = new URLSearchParams(queryAt < 0 ? '' : beforeHash.slice(queryAt + 1));
  query.set('goal', slug);
  if (month !== undefined) query.set('month', String(month));
  if (week !== undefined) query.set('week', String(week));
  return path + '?' + query.toString() + hash;
}

export function fromAmazonWeekOne(search, destinationId) {
  const params = new URLSearchParams(search);
  return params.get('goal') === amazon.slug && params.get('week') === '1' &&
    (destinationId?.startsWith('Data Structures and Algorithm/') ||
      destinationId?.startsWith('Interview Preparation/'));
}

export function addStudyContext(url, slug, search, destinationId) {
  return slug === amazon.slug && fromAmazonWeekOne(search, destinationId)
    ? addGoal(url, slug, 1, 1)
    : addGoal(url, slug);
}

export function roadmapMonth(goal, search, docId) {
  const value = new URLSearchParams(search).get('month');
  if (!value || !/^[1-9]\d*$/.test(value)) return undefined;
  const number = Number(value);
  const month = goal.months[number - 1];
  return month?.weeks.some(week => week.links.some(link => link.id === docId))
    ? number
    : undefined;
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
