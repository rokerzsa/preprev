import React from 'react';
import OriginalDocSidebar from '@theme-original/DocSidebar';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import courses from '../../courses.json';
import {addGoal, getGoal, lessonTitle, samePath} from '../../goalRoutes';

export default function DocSidebar(props) {
  const {search} = useLocation();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  const {docs} = useLatestVersion();
  const guidePath = useBaseUrl('/goals/' + (goal?.slug || ''));
  const homePath = useBaseUrl('/');
  const byId = new Map(docs.map(doc => [doc.id, doc]));
  const current = docs.find(doc => samePath(doc.path, props.path));

  if (goal) {
    const link = (label, href) => ({type: 'link', label, href, autoAddBaseUrl: false});
    const items = [
      {type: 'html', value: goal.title, className: 'subjectArea'},
      link('← Goal guide', guidePath),
      ...goal.stages.map((stage, index) => ({
        type: 'category',
        label: String(index + 1).padStart(2, '0') + ' · ' + stage.title,
        collapsible: true,
        collapsed: true,
        items: stage.lessons.flatMap(id => {
          const doc = byId.get(id);
          return doc ? [link(lessonTitle(id), addGoal(doc.path, goal.slug))] : [];
        }),
      })),
      link('Switch goal', homePath),
      link('Browse subjects', homePath + '?mode=subjects'),
    ];
    return <OriginalDocSidebar {...props} sidebar={items} path={addGoal(current?.path || props.path, goal.slug)} />;
  }

  const course = courses.find(item => current?.id.startsWith(item.directory + '/'));
  if (!course) return <OriginalDocSidebar {...props} />;
  const subject = props.sidebar.find(item => item.type === 'category' && item.label === course.label);
  if (!subject) return <OriginalDocSidebar {...props} />;
  const heading = {type: 'html', value: course.area, className: 'subjectArea'};
  const browse = {type: 'link', label: 'Browse all subjects', href: homePath + '?mode=subjects', autoAddBaseUrl: false};
  return <OriginalDocSidebar {...props} sidebar={[heading, subject, browse]} />;
}
