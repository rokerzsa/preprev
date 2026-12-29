import React from 'react';
import {countChecked, StudyChecklist, StudyStorageNote, useStudyProgress} from './studyProgress';

const evidence = {
  numbered: [
    'I attempted an answer and traced it on an example.',
    'I compared my answer with the worked result and explained one edge case.',
  ],
  spoken: [
    'I answered aloud before opening the worked response.',
    'I compared my decision with the worked response and identified one claim I can support or need to revise.',
  ],
  incident: [
    'I recorded my initial hypothesis and first check before opening the evidence.',
    'I revised the hypothesis as evidence arrived and compared my mitigation and recovery check with the worked resolution.',
  ],
  worksheet: [
    'I completed the worksheet privately with an anonymized example.',
    'I compared my example with the rehearsal and identified a claim I could narrow or support.',
  ],
};

export function questionCriteria(id, kind = 'numbered') {
  const [attempt, review] = evidence[kind];
  return [
    {id: `interview-question:${id}:attempt`, label: attempt},
    {id: `interview-question:${id}:review`, label: review},
  ];
}

export function InterviewQuestionProgress({
  'data-question-id': questionId, 'data-question-label': title, 'data-question-kind': kind,
}) {
  const criteria = React.useMemo(() => questionCriteria(questionId, kind), [questionId, kind]);
  const progress = useStudyProgress(criteria);
  const count = countChecked(criteria, progress);
  return (
    <div data-interview-question={questionId}>
      <details className="studyTask studyQuestionProgress">
        <summary>
          Study progress
          {progress.ready && <span className="studyTag"> · {count} of 2 checked</span>}
        </summary>
        <StudyChecklist title={`Attempt and review for ${title}`} criteria={criteria} progress={progress} />
        <StudyStorageNote progress={progress} />
      </details>
    </div>
  );
}

export function InterviewBankProgress({'data-question-ids': ids}) {
  const questions = React.useMemo(() => ids.split(',').map(id => questionCriteria(id)), [ids]);
  const criteria = React.useMemo(() => questions.flat(), [questions]);
  const progress = useStudyProgress(criteria);
  const complete = questions.filter(group => group.every(({id}) => progress.checked[id])).length;
  const partial = questions.filter(group => group.some(({id}) => progress.checked[id])).length - complete;
  return (
    <div className="studyTopicProgress">
      <p>Open <strong>Study progress</strong> below a question to record your attempt and review.</p>
      <p className="studyStatus" role="status">
        {progress.ready && `${complete} of ${questions.length} complete · ${partial} in progress · ${questions.length - complete} remaining`}
      </p>
      <StudyStorageNote progress={progress} />
    </div>
  );
}
