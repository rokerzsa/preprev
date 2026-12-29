// Index each track once. Worked reviews point to the same topic and criteria
// as their prompt, so the track counts the case once.
export function buildProgressCatalog(definitions) {
  const byIndexId = new Map();
  const byDocId = new Map();
  const criterionIds = new Set();

  for (const {indexId, chapters, problems = false} of definitions) {
    if (byIndexId.has(indexId)) throw new Error('Duplicate progress index: ' + indexId);
    const criteria = [];
    for (const {topics} of chapters) {
      for (const topic of topics) {
        for (const docId of [topic.docId, topic.reviewId].filter(Boolean)) {
          const items = byDocId.get(docId) ?? [];
          if (items.some(item => (item.anchor ?? 'completion') === (topic.anchor ?? 'completion'))) {
            throw new Error('Duplicate progress document or anchor: ' + docId);
          }
          byDocId.set(docId, [...items, topic]);
        }
        for (const criterion of topic.criteria) {
          if (criterionIds.has(criterion.id)) throw new Error('Duplicate progress check: ' + criterion.id);
          criterionIds.add(criterion.id);
          criteria.push(criterion);
        }
      }
    }
    byIndexId.set(indexId, {chapters, criteria, problems});
  }

  return {byIndexId, byDocId};
}
