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

export function addGoal(url, slug) {
  const hashAt = url.indexOf('#');
  const hash = hashAt < 0 ? '' : url.slice(hashAt);
  const beforeHash = hashAt < 0 ? url : url.slice(0, hashAt);
  const queryAt = beforeHash.indexOf('?');
  const path = queryAt < 0 ? beforeHash : beforeHash.slice(0, queryAt);
  const query = new URLSearchParams(queryAt < 0 ? '' : beforeHash.slice(queryAt + 1));
  query.set('goal', slug);
  return path + '?' + query.toString() + hash;
}

export function samePath(left, right) {
  const normalize = value => {
    try { return decodeURIComponent(value || '').replace(/\/$/, '').toLowerCase(); }
    catch { return (value || '').replace(/\/$/, '').toLowerCase(); }
  };
  return normalize(left) === normalize(right);
}

export function lessonTitle(id) {
  const title = id.split('/').pop()
    .replace(/^\d+\.\d+\s*-\s*/, '')
    .replace(/^(?:AI Engineering|Amazon Leadership Principles|Core Java|Distributed Systems|Microservices Architecture|Design Pattern and System Design|Mathematics for ML|Perceptrons to LLMs|Marketing|Sales|Interview Preparation)\s*-\s*/, '');
  return ['Reading Index', 'Start Here'].includes(title) ? id.split('/')[0] + ' — ' + title : title;
}

export function goalLessons(goal, docs) {
  const byId = new Map(docs.map(doc => [doc.id, doc]));
  return goal.stages.flatMap(stage => stage.lessons.map(id => {
    const doc = byId.get(id);
    return {id, title: lessonTitle(id), path: doc?.path};
  }));
}
