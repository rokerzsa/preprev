import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useIsBrowser from '@docusaurus/useIsBrowser';
import OriginalDocBreadcrumbs from '@theme-original/DocBreadcrumbs';
import {getGoal} from '../../goalRoutes';

export default function DocBreadcrumbs(props) {
  const {search} = useLocation();
  const {metadata} = useDoc();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  if (!goal) return <OriginalDocBreadcrumbs {...props} />;
  return (
    <nav className="goalBreadcrumb" aria-label="Breadcrumb">
      <Link to={'/goals/' + goal.slug}>{goal.title}</Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{metadata.title}</span>
    </nav>
  );
}
