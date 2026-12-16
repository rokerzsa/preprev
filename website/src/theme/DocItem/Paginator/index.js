import React from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import DocPaginator from '@theme/DocPaginator';
import OriginalPaginator from '@theme-original/DocItem/Paginator';

export default function DocItemPaginator(props) {
  const { metadata } = useDoc();
  const decision = metadata.frontMatter.marketingDecision;
  if (!decision) return <OriginalPaginator {...props} />;

  // Docusaurus validates the target document ID but pagination_next cannot
  // carry a fragment. Use the same heading as the lesson's Continue link.
  const next = {
    title: decision.title,
    permalink: metadata.next.permalink + '#' + encodeURIComponent(decision.anchor),
  };
  return <DocPaginator className="docusaurus-mt-lg" previous={metadata.previous} next={next} />;
}
