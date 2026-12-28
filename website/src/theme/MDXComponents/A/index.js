import React from 'react';
import OriginalA from '@theme-original/MDXComponents/A';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {addStudyContext, getGoal} from '../../../goalRoutes';

export default function GoalAwareLink(props) {
  const location = useLocation();
  const docsRoot = useBaseUrl('/docs/');
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(location.search) : undefined;
  const href = props.href;

  // Leave in-page anchors and external links with their normal behaviour.
  if (!goal || !href || href.startsWith('#') || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) {
    return <OriginalA {...props} />;
  }

  // Resolve relative lesson links before adding the active route. This keeps
  // headings and any existing query parameters intact.
  const target = new URL(href, 'https://library.invalid' + location.pathname);
  if (target.origin !== 'https://library.invalid' || !target.pathname.startsWith(docsRoot)) {
    return <OriginalA {...props} />;
  }
  const destinationId = decodeURI(target.pathname.slice(docsRoot.length));
  return <OriginalA {...props} href={addStudyContext(target.pathname + target.search + target.hash, goal.slug,
    location.search, destinationId)} />;
}
