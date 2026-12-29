import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {lessonProgress} from './lessonProgress';
import TopicProgress from './TopicProgress';

export default function MarketingProgress({'data-progress-anchor': anchor}) {
  const {metadata} = useDoc();
  const topic = lessonProgress.byDocId.get(metadata.id)?.find(item => item.anchor === anchor);
  if (!topic) throw new Error(`Missing marketing progress: ${metadata.id}#${anchor}`);
  return <TopicProgress criteria={topic.criteria} title={topic.title + ' progress'} anchor={anchor} folded />;
}
