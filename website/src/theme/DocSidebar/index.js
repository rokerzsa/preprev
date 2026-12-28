import React from 'react';
import OriginalDocSidebar from '@theme-original/DocSidebar';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import courses from '../../courses.json';
import {addGoal, getGoal, goalSubjects, samePath, subjectTree, withGoal} from '../../goalRoutes';

export default function DocSidebar(props) {
  const {search} = useLocation();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  const {docs} = useLatestVersion();
  const guidePath = useBaseUrl('/goals/' + (goal?.slug || ''));
  const homePath = useBaseUrl('/');
  const current = docs.find(doc => samePath(doc.path, props.path));

  const course = courses.find(item => current?.id.startsWith(item.directory + '/'));
  if (!course) return <OriginalDocSidebar {...props} />;
  const subject = subjectTree(props.sidebar, course);
  if (!subject) return <OriginalDocSidebar {...props} />;

  if (goal) {
    const link = (label, href) => ({type: 'link', label, href, autoAddBaseUrl: false});
    const subjects = goalSubjects(goal, courses);
    const items = [
      {type: 'html', value: goal.title, className: 'subjectArea'},
      link('← Course guide', guidePath),
      ...subjects.map(item => withGoal(subjectTree(props.sidebar, item), goal.slug)),
    ];
    if (!goal.subjects.includes(course.key)) {
      items.push({type: 'html', value: 'Reference', className: 'subjectArea'}, withGoal(subject, goal.slug));
    }
    items.push(link('Switch goal', homePath), link('Browse subjects', homePath + '?mode=subjects'));
    return <OriginalDocSidebar {...props} sidebar={items} path={addGoal(current.path, goal.slug)} />;
  }

  const heading = {type: 'html', value: course.area, className: 'subjectArea'};
  const browse = {type: 'link', label: 'Browse all subjects', href: homePath + '?mode=subjects', autoAddBaseUrl: false};
  return <OriginalDocSidebar {...props} sidebar={[heading, subject, browse]} />;
}
