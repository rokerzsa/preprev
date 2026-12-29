import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {useSalesProgressCatalog} from './salesProgressCatalog';
import TopicProgress from './TopicProgress';

export default function SalesProgress({'data-progress-anchor': anchor}) {
  const {metadata} = useDoc();
  const {byDocId} = useSalesProgressCatalog();
  const topic = byDocId.get(metadata.id)?.find(item => item.anchor === anchor);
  if (!topic) throw new Error(`Missing Sales progress: ${metadata.id}#${anchor}`);
  return <TopicProgress criteria={topic.criteria} title={topic.title + ' progress'} anchor={anchor} folded />;
}
