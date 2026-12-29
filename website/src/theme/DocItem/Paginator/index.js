import React from 'react';
import courses from '../../../courses.json';
import {useDoc, useDocsSidebar, useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import DocPaginator from '@theme/DocPaginator';
import {addStudyContext, getGoal, goalSubjects, lastPage, samePath, studyReturn, subjectTree} from '../../../goalRoutes';

export default function DocItemPaginator() {
  const { metadata } = useDoc();
  const sidebar = useDocsSidebar();
  const {docs} = useLatestVersion();
  const {search} = useLocation();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  const guidePath = useBaseUrl('/goals/' + (goal?.slug || ''));

  const directory = metadata.id.split('/')[0];
  const inSubject = item => {
    if (!item?.permalink) return false;
    const path = item.permalink.split('#')[0].split('?')[0];
    return docs.some(doc => samePath(doc.path, path) && doc.id.split('/')[0] === directory);
  };
  let previous = inSubject(metadata.previous) ? metadata.previous : undefined;
  let next = inSubject(metadata.next) ? metadata.next : undefined;
  const decision = metadata.frontMatter.marketingDecision;
  if (decision && next) next = {
    title: decision.title,
    permalink: next.permalink + '#' + encodeURIComponent(decision.anchor),
  };
  if (goal && sidebar) {
    const ordered = goalSubjects(goal, courses);
    const index = ordered.findIndex(course => course.directory === directory);
    const {anchor} = studyReturn(goal, search, metadata.id);
    const guide = {
      title: 'Return to ' + goal.title,
      permalink: guidePath + anchor,
    };
    const scoped = item => {
      if (!item) return undefined;
      const target = docs.find(doc => samePath(doc.path, item.permalink.split(/[?#]/)[0]));
      return {...item, permalink: addStudyContext(item.permalink, goal.slug, search, target?.id)};
    };
    previous = scoped(previous);
    next = scoped(next);

    // Keep intentional pauses and custom decision links within each subject.
    // Bridge only the actual endpoints of the generated tree.
    if (index < 0) {
      previous ??= guide;
      next ??= guide;
    } else {
      const tree = subjectTree(sidebar.items, ordered[index]);
      const neighbor = (course, backwards) => {
        if (!course) return guide;
        const root = subjectTree(sidebar.items, course);
        const page = backwards ? lastPage(root) : root;
        return scoped({title: backwards ? course.label + ' · ' + page.label : course.label, permalink: page.href});
      };
      if (!previous && samePath(metadata.permalink, tree.href)) previous = neighbor(ordered[index - 1], true);
      if (!next && samePath(metadata.permalink, lastPage(tree).href)) next = neighbor(ordered[index + 1], false);
    }
  }
  return <DocPaginator className="docusaurus-mt-lg" previous={previous} next={next} />;
}
