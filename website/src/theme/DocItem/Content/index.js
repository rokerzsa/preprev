import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import OriginalContent from '@theme-original/DocItem/Content';
import {storyBank, storyChecks} from '../../../weekOne';
import {fromAmazonWeekOne} from '../../../goalRoutes';
import {lessonProgress} from '../../../lessonProgress';
import TrackProgress from '../../../TrackProgress';
import {StudyChecklist, StudyStorageNote, useStudyProgress} from '../../../studyProgress';
import {useProblemProgressCatalog} from '../../../problemProgress';

function TopicProgress({criteria, title = 'Completion checklist'}) {
  const progress = useStudyProgress(criteria);
  useBrokenLinks().collectAnchor('completion');
  return (
    <section className="studyTopicProgress" id="completion" aria-label="Topic progress">
      <StudyChecklist title={title} criteria={criteria} progress={progress} />
      <StudyStorageNote progress={progress} />
    </section>
  );
}

export default function Content(props) {
  const {metadata} = useDoc();
  const {search} = useLocation();
  const problems = useProblemProgressCatalog();
  const topic = lessonProgress.byDocId.get(metadata.id);
  const problem = problems.byDocId.get(metadata.id);
  const track = problems.byIndexId.get(metadata.id) ?? lessonProgress.byIndexId.get(metadata.id);
  const isBrowser = useIsBrowser();
  const isAmazonStory = isBrowser && metadata.id === storyBank && fromAmazonWeekOne(search, metadata.id);
  return <>
    <OriginalContent {...props} />
    {topic && <TopicProgress criteria={topic.criteria} title={topic.reviewId ? 'Attempt and review' : undefined} />}
    {problem && <TopicProgress criteria={problem.criteria} title="Attempt and review" />}
    {isAmazonStory && <TopicProgress criteria={storyChecks} />}
    {track && <TrackProgress {...track} />}
  </>;
}
