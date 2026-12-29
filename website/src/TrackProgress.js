import React from 'react';
import Link from '@docusaurus/Link';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Heading from '@theme/Heading';
import {addStudyContext, getGoal} from './goalRoutes';
import {countChecked, StudyStorageNote, useStudyProgress} from './studyProgress';

export default function TrackProgress({chapters, criteria, problems = false}) {
  const progress = useStudyProgress(criteria);
  const {docs} = useLatestVersion();
  const {search} = useLocation();
  const isBrowser = useIsBrowser();
  const goal = isBrowser ? getGoal(search) : undefined;
  const [filter, setFilter] = React.useState('All');
  const byId = new Map(docs.map(doc => [doc.id, doc.path]));
  const itemsLabel = problems ? 'problems' : 'topics';
  const complete = item => item.count === item.criteria.length;
  const chapterProgress = chapters.map(({title, topics}) => {
    const items = topics.map(topic => ({...topic, count: countChecked(topic.criteria, progress)}));
    const required = items.filter(item => !item.optional);
    const visible = items.filter(item =>
      filter === 'All' || (filter === 'Complete' ? complete(item) : !complete(item)));
    return {title, items, required, visible};
  });
  const visibleChapters = chapterProgress.filter(chapter => chapter.visible.length);
  const next = chapterProgress.flatMap(chapter => chapter.required).find(item => !complete(item));

  function topicPath(item) {
    const path = byId.get(item.docId);
    if (!path) throw new Error('Missing topic document: ' + item.docId);
    const destination = item.anchor ? path + '#' + item.anchor : path;
    return goal ? addStudyContext(destination, goal.slug, search, item.docId) : destination;
  }

  return (
    <section className="studyTopicProgress" aria-labelledby="topic-progress">
      <Heading as="h2" id="topic-progress">{problems ? 'Problem progress' : 'Topic progress'}</Heading>
      <p>{problems
        ? 'Open a problem to attempt it and record your review.'
        : 'Open a lesson to record its checks. Chapter totals count required topics.'}</p>
      {progress.ready && next && <p>
        <Link to={topicPath(next)}>Continue with {next.title}</Link>
      </p>}
      <div role="group" aria-label={`Filter ${itemsLabel}`} className="areaFilters">
        {['All', 'Remaining', 'Complete'].map(option => (
          <button key={option} type="button" disabled={!progress.ready}
            aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>
      {!visibleChapters.length && <p role="status">
        {filter === 'Complete' ? `No completed ${itemsLabel} yet.` : `No remaining ${itemsLabel}.`}
      </p>}
      {visibleChapters.map(({title, items, required, visible}, index) => (
          <details key={title} className="studyChapter" open={index === 0 || filter !== 'All'}>
            <summary>
              <strong>{title}</strong>
              {progress.ready && <span className="studyChapterCount" aria-live="polite">
                {required.length
                  ? `${required.filter(complete).length} of ${required.length} ${problems ? '' : 'required '}${itemsLabel} complete`
                  : `${items.filter(complete).length} of ${items.length} optional topics complete`}
              </span>}
            </summary>
            <ul className="studyChapterTopics">
              {visible.map(item => (
                  <li key={item.criteria[0].id}>
                    <Link to={topicPath(item)}>{item.title}</Link>
                    <span className="studyTag">
                      {item.optional && 'Optional'}
                      {item.optional && progress.ready && ' · '}
                      {progress.ready && (complete(item) ? 'Complete' : item.count ? 'In progress' : 'Not started')}
                    </span>
                  </li>
              ))}
            </ul>
          </details>
      ))}
      <StudyStorageNote progress={progress} />
    </section>
  );
}
