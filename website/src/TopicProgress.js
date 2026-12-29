import React from 'react';
import {useLocation} from '@docusaurus/router';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {StudyChecklist, StudyStorageNote, useStudyProgress} from './studyProgress';

export default function TopicProgress({criteria, title = 'Completion checklist', anchor = 'completion', folded = false}) {
  const progress = useStudyProgress(criteria);
  const {hash} = useLocation();
  const panel = React.useRef(null);
  React.useEffect(() => {
    if (panel.current && hash === '#' + anchor) panel.current.open = true;
  }, [anchor, hash]);
  useBrokenLinks().collectAnchor(anchor);
  const checklist = <>
    <StudyChecklist title={title} criteria={criteria} progress={progress} />
    <StudyStorageNote progress={progress} />
  </>;
  if (folded) return (
    <details className="studyTopicProgress" id={anchor} ref={panel}>
      <summary>{title}</summary>
      {checklist}
    </details>
  );
  return (
    <section className="studyTopicProgress" id={anchor} aria-label="Topic progress">
      {checklist}
    </section>
  );
}
