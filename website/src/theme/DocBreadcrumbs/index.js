import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useIsBrowser from '@docusaurus/useIsBrowser';
import OriginalDocBreadcrumbs from '@theme-original/DocBreadcrumbs';
import courses from '../../courses.json';
import {addStudyContext, getGoal, samePath, studyReturn} from '../../goalRoutes';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';

export default function DocBreadcrumbs(props) {
  const {search} = useLocation();
  const {metadata} = useDoc();
  const {docs} = useLatestVersion();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  if (!goal) return <OriginalDocBreadcrumbs {...props} />;
  const guide = '/goals/' + goal.slug;
  const {anchor, label} = studyReturn(goal, search, metadata.id);
  const course = courses.find(item => metadata.id.startsWith(item.directory + '/'));
  const entryId = course && course.directory + '/' + course.entry.replace(/\.md$/, '');
  const entry = entryId && docs.find(doc => doc.id === entryId);
  return (
    <nav className="goalBreadcrumb" aria-label="Breadcrumb">
      <Link to={guide}>{goal.title}</Link>
      <span aria-hidden="true"> / </span>
      <Link to={guide + (anchor || '#roadmap')}>{anchor ? label : 'Roadmap'}</Link>
      {entry && !samePath(entry.path, metadata.permalink) && <>
        <span aria-hidden="true"> / </span>
        <Link to={addStudyContext(entry.path, goal.slug, search, entry.id)}>{course.label}</Link>
      </>}
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{metadata.title}</span>
    </nav>
  );
}
