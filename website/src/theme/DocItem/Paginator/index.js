import React from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import DocPaginator from '@theme/DocPaginator';
import {addGoal, getGoal, goalLessons, samePath} from '../../../goalRoutes';

export default function DocItemPaginator(props) {
  const { metadata } = useDoc();
  const {docs} = useLatestVersion();
  const {search} = useLocation();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  const guidePath = useBaseUrl('/goals/' + (goal?.slug || ''));

  if (goal) {
    const lessons = goalLessons(goal, docs).filter(lesson => lesson.path);
    const position = lessons.findIndex(lesson => lesson.id === metadata.id);
    const guide = {title: goal.title + ' guide', permalink: guidePath};
    const item = lesson => ({title: lesson.title, permalink: addGoal(lesson.path, goal.slug)});
    const previous = position > 0 ? item(lessons[position - 1]) : guide;
    const next = position >= 0 && position < lessons.length - 1 ? item(lessons[position + 1]) : position >= 0 ? guide : undefined;
    return <DocPaginator className="docusaurus-mt-lg" previous={previous} next={next} />;
  }

  // The generated sidebar contains every subject. Keep navigation inside the
  // current subject when it is being browsed on its own.
  const directory = metadata.id.split('/')[0];
  const inSubject = item => {
    if (!item?.permalink) return false;
    const path = item.permalink.split('#')[0].split('?')[0];
    return docs.some(doc => samePath(doc.path, path) && doc.id.split('/')[0] === directory);
  };
  const previous = inSubject(metadata.previous) ? metadata.previous : undefined;
  let next = inSubject(metadata.next) ? metadata.next : undefined;
  const decision = metadata.frontMatter.marketingDecision;
  if (decision && next) next = {
    title: decision.title,
    permalink: next.permalink + '#' + encodeURIComponent(decision.anchor),
  };
  return <DocPaginator className="docusaurus-mt-lg" previous={previous} next={next} />;
}
