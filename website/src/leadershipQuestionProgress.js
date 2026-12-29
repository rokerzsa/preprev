import React from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {countChecked, StudyChecklist, StudyStorageNote, useStudyProgress} from './studyProgress';

const reviewCriterion = number => ({
  id: `leadership-question:${number}:review`,
  label: 'I compared my answer with the evidence guide and answered a follow-up.',
});

export function LeadershipQuestionProgress({'data-question-number': number, children}) {
  const criteria = React.useMemo(() => [
    {id: `leadership-question:${number}:attempt`, label: 'I answered the question aloud using a real event.'},
    reviewCriterion(number),
  ], [number]);
  const progress = useStudyProgress(criteria);
  return (
    <details className="studyTask studyQuestionProgress">
      <summary>
        Study progress
        {progress.ready && <span className="studyTag"> · {countChecked(criteria, progress)} of 2 checked</span>}
      </summary>
      <StudyChecklist title={`Attempt and review for question ${number}`} criteria={criteria} progress={progress} />
      <StudyStorageNote progress={progress} />
      {children}
    </details>
  );
}

export function LeadershipReviewTarget({'data-question-number': number}) {
  const anchor = `leadership-review-${number}`;
  const criteria = React.useMemo(() => [reviewCriterion(number)], [number]);
  const progress = useStudyProgress(criteria);
  const [{id}] = criteria;
  useBrokenLinks().collectAnchor(anchor);
  return (
    <label id={anchor} className="studyDirectoryCue">
      <input type="checkbox" aria-label={`Reviewed leadership question ${number}`}
        disabled={!progress.ready} checked={Boolean(progress.checked[id])}
        onChange={event => progress.setChecked(id, event.currentTarget.checked)} />
      Reviewed
      {progress.temporary && <span className="studyTag" role="status">Unsaved</span>}
    </label>
  );
}
