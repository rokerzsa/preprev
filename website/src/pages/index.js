import React from 'react';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useCourses, {areas} from '../useCourses';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {goals} from '../goalRoutes';
import {GoalMark, GoalStats} from '../GoalMark';
import {goalCompletion, useGuideProgress} from '../goalProgress';

const icons = {
  'Cloud Infrastructure and Platform Engineering': 'M6 16a4 4 0 1 1 0-8 6 6 0 0 1 11.6 1A3.5 3.5 0 1 1 18 16M12 12v8M8 20h8M9 15l3-3 3 3',
  'Data Structures and Algorithms': 'M9 3h6v5H9z M12 8v4M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z',
  'Core Java': 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
  'Design Patterns and System Design': 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  'Distributed Systems': 'M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM10 8l-5 8M14 8l5 8M8 18h8',
  'Microservices Architecture': 'M2 9h6v6H2zM16 3h6v6h-6zM16 15h6v6h-6zM8 12h4M12 6v12M12 6h4M12 18h4',
  'Graph Theory': 'M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 6l8 2M6 8l2 8M11 17l6-6',
  'Mathematics for ML': 'M6 3H3v18h3M18 3h3v18h-3M8 8h1m6 0h1M8 16h1m6 0h1',
  'Perceptrons to LLMs': 'M6 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M6 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M22 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M6 7l4 4M6 17l4-4M14 12h4',
  'AI Engineering': 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  Marketing: 'M3 10v5h5l12 5V4L8 10zM8 10v5M5 15l2 6h3l-2-6',
  Sales: 'M3 3v18h18M6 15l5-5 3 3 7-8M15 5h6v6',
  'Interview Preparation': 'M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 13h6',
};

function Icon({path}) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      <path d={path} />
    </svg>
  );
}

export default function Home() {
  const courses = useCourses();
  const {plans, progress} = useGuideProgress();
  const history = useHistory();
  const {pathname, search} = useLocation();
  const isBrowser = useIsBrowser();
  const params = new URLSearchParams(isBrowser ? search : '');
  // Existing area and view bookmarks continue to open the subject catalogue.
  const showSubjects = params.get('mode') === 'subjects' ||
    (!params.has('mode') && (params.has('area') || params.has('view')));
  const area = areas.find(item => item === params.get('area'));
  const list = params.get('view') === 'list';
  const visible = courses.filter(course => !area || course.area === area);
  const count = visible.reduce((total, course) => total + course.count, 0);

  function select(key, value) {
    params.set('mode', 'subjects');
    if (value) params.set(key, value);
    else params.delete(key);
    history.replace({pathname, search: params.toString()});
  }

  return (
    <Layout title="Revision library" description="Browse computing, mathematics, AI, business and interview preparation notes.">
      <main className="libraryHome">
        <header className="libraryIntro">
          <div>
            <p className="goalEyebrow">Revision library</p>
            <Heading as="h1">{showSubjects ? 'Explore subjects' : 'Choose your study path'}<span>.</span></Heading>
            <p>{showSubjects ? 'Filter by area or open a subject to browse its notes.' : 'Choose a goal to open its complete subjects and a six-month study guide.'}</p>
          </div>
          <img src={useBaseUrl('/study-path.svg')} alt="" width="540" height="210" />
        </header>
        <nav className="libraryMode" aria-label="Choose how to browse">
          <Link to="/" className={!showSubjects ? 'isActive' : ''} aria-current={!showSubjects ? 'page' : undefined}>Study by goal <span>{goals.length}</span></Link>
          <Link to="/?mode=subjects" className={showSubjects ? 'isActive' : ''} aria-current={showSubjects ? 'page' : undefined}>Browse subjects <span>{courses.length}</span></Link>
        </nav>
        {!showSubjects && <section className="goalCatalogue">
          <ul className="libraryCourses">
            {goals.map(goal => {
              const completion = goalCompletion(plans[goal.slug], progress.checked);
              return (
              <li key={goal.slug}>
                <Link className="libraryCourseCard goalCard" to={'/goals/' + goal.slug}>
                  <GoalMark slug={goal.slug} />
                  <Heading as="h2">{goal.title}</Heading>
                  <p>{goal.summary}</p>
                  <span className="goalCardFocus">{goal.focus}</span>
                  {progress.ready && <span className="goalCardProgress">
                    {completion.complete ? 'Goal complete' : completion.weeksDone + ' of 24 weeks complete'}
                  </span>}
                  <span className="goalCardFoot">
                    <GoalStats goal={goal} />
                    <Icon path="M4 12h16m-7-7 7 7-7 7" />
                  </span>
                </Link>
              </li>
              );
            })}
          </ul>
        </section>}
        {showSubjects && <>
        <div className="libraryControls">
          <div role="group" aria-label="Filter by subject area" className="areaFilters">
            {[undefined, ...areas].map(item => (
              <button key={item || 'all'} aria-pressed={area === item} onClick={() => select('area', item)}>
                {item || 'All subjects'}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Layout" className="viewModes">
            <button aria-label="Grid view" title="Grid view" aria-pressed={!list} onClick={() => select('view')}>
              <Icon path="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
            </button>
            <button aria-label="List view" title="List view" aria-pressed={list} onClick={() => select('view','list')}>
              <Icon path="M3 5h1m5 0h12M3 12h1m5 0h12M3 19h1m5 0h12" />
            </button>
          </div>
        </div>
        <p className="resultCount" aria-live="polite">{visible.length} {visible.length === 1 ? 'subject' : 'subjects'} · {count.toLocaleString('en-US')} notes</p>
        <ul className={list ? 'libraryCourses compact' : 'libraryCourses'}>
          {visible.map(course => (
            <li key={course.directory}>
              <Link className="libraryCourseCard" data-field={course.area} to={course.to}>
                <span className="courseIcon"><Icon path={icons[course.label] || 'M4 3h16v18H4zM8 8h8M8 12h8'} /></span>
                <span className="courseMeta">{course.area} · {course.count} {course.count === 1 ? 'note' : 'notes'}</span>
                <Heading as="h2">{course.label}</Heading>
                <p>{course.description}</p>
                <Icon path="M4 12h16m-7-7 7 7-7 7" />
              </Link>
            </li>
          ))}
        </ul>
        </>}
      </main>
    </Layout>
  );
}
