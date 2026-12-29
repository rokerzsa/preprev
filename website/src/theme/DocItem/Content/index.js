import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import OriginalContent from '@theme-original/DocItem/Content';
import {storyBank, storyChecks} from '../../../weekOne';
import {fromAmazonWeekOne} from '../../../goalRoutes';
import {lessonProgress} from '../../../lessonProgress';
import TrackProgress from '../../../TrackProgress';
import TopicProgress from '../../../TopicProgress';
import {useProblemProgressCatalog} from '../../../problemProgress';
import {useSalesProgressCatalog} from '../../../salesProgressCatalog';

export default function Content(props) {
  const {metadata} = useDoc();
  const {search} = useLocation();
  const problems = useProblemProgressCatalog();
  const sales = useSalesProgressCatalog();
  const topics = lessonProgress.byDocId.get(metadata.id) ?? sales.byDocId.get(metadata.id) ?? [];
  const [problem] = problems.byDocId.get(metadata.id) ?? [];
  const track = problems.byIndexId.get(metadata.id) ?? lessonProgress.byIndexId.get(metadata.id) ?? sales.byIndexId.get(metadata.id);
  const isBrowser = useIsBrowser();
  const isAmazonStory = isBrowser && metadata.id === storyBank && fromAmazonWeekOne(search, metadata.id);
  return <>
    <OriginalContent {...props} />
    {topics.filter(topic => !topic.inline).map(topic => (
      <TopicProgress key={topic.criteria[0].id} criteria={topic.criteria}
        title={topic.anchor ? topic.title : isAmazonStory ? 'Story preparation checklist' : topic.reviewId ? 'Attempt and review' : undefined}
        anchor={isAmazonStory && !topic.anchor ? 'story-preparation' : topic.anchor} folded={Boolean(topic.anchor)} />
    ))}
    {problem && <TopicProgress criteria={problem.criteria} title="Attempt and review" />}
    {isAmazonStory && <TopicProgress criteria={storyChecks} title="Week 1 ownership checklist" />}
    {track && <TrackProgress {...track} />}
  </>;
}
