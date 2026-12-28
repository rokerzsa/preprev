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
          if (byDocId.has(docId)) throw new Error('Duplicate progress document: ' + docId);
          byDocId.set(docId, topic);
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
