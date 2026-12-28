import React from 'react';
import {countChecked, StudyChecklist, StudyStorageNote, useStudyProgress} from './studyProgress';

export function SqlQuestionProgress({'data-question-id': questionId}) {
  const criteria = React.useMemo(() => [
    {id: `interview-question:${questionId}:attempt`, label: 'I attempted an answer and traced it on an example.'},
    {id: `interview-question:${questionId}:review`, label: 'I compared my answer with the worked result and explained one edge case.'},
  ], [questionId]);
  const progress = useStudyProgress(criteria);
  const count = countChecked(criteria, progress);
  return (
    <div>
      <details className="studyTask studyQuestionProgress">
        <summary>
          Study progress
          {progress.ready && <span className="studyTag"> · {count} of 2 checked</span>}
        </summary>
        <StudyChecklist title={`Attempt and review for ${questionId.toUpperCase()}`}
          criteria={criteria} progress={progress} />
        <StudyStorageNote progress={progress} />
      </details>
    </div>
  );
}
