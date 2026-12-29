import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import {addGoal, goals, goalSubjects} from './goalRoutes';
import useCourses from './useCourses';
import {GoalMark, GoalStats} from './GoalMark';
import goalPractice from './goalPractice';
import {amazon, amazonWeekOneTasks} from './weekOne';
import {goalCompletion, useGuideProgress} from './goalProgress';
import {resetStudyProgress, StudyChecklist, StudyStorageNote} from './studyProgress';

function AmazonWeekOne({week, state, progress, lessonPath}) {
  return (
    <li id="week-1" className="studyWeek" tabIndex={-1}>
      <Heading as="h3">Week 1 · {week.title}</Heading>
      <p>{week.learn}</p>
      {progress.ready && <p className="studyStatus" aria-live="polite">
        {state.complete ? 'Week 1 complete' : 'Week 1'} · {state.count} of {state.criteria.length} checks done
      </p>}
      {week.links.map(link => {
        const task = amazonWeekOneTasks[link.id];
        return (
        <div className="studyTask" key={link.id}>
          <span className="studyTag">{task ? task.type + ' · Required' : 'Reference'}</span>
          <Heading as="h4"><Link to={addGoal(lessonPath(link), amazon, 1, 1)}>{link.label}</Link></Heading>
          {task && <>
            <p>{task.instructions}</p>
            <StudyChecklist title={task.title} criteria={task.criteria} progress={progress} />
          </>}
        </div>
        );
      })}
      {progress.ready && state.complete && <a href="#week-2">Continue to Week 2</a>}
    </li>
  );
}

function GoalCheck({criterion, progress}) {
  return (
    <label className="goalCompletionCheck">
      <input type="checkbox" disabled={!progress.ready} checked={Boolean(progress.checked[criterion.id])}
        onChange={event => progress.setChecked(criterion.id, event.currentTarget.checked)} />
      <span>{criterion.label}</span>
    </label>
  );
}

const sources = {
  'amazon-sde-2': {
    href: 'https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii',
    label: 'Amazon SDE II interview preparation',
    note: 'Amazon describes coding, system design and leadership in its preparation guide.',
  },
  'google-sde-2': {
    href: 'https://services.google.com/fh/files/misc/technical_virtual_interviews_candidate_resource.pdf',
    label: 'Google virtual technical interview drawing guide',
    note: 'Google provides drawing guidance for some virtual design questions. It does not specify every role or interview round.',
  },
};

export default function GoalGuide({slug}) {
  const goal = goals.find(item => item.slug === slug);
  const courses = useCourses();
  const subjects = goalSubjects(goal, courses);
  const start = subjects.find(subject => subject.key === goal.start);
  const questionBank = courses.find(course => course.key === 'questions');
  const {docs} = useLatestVersion();
  const {hash} = useLocation();
  const [nativeHash, setNativeHash] = React.useState(hash);
  const {plans, progress} = useGuideProgress(slug);
  const plan = plans[slug];
  const completion = goalCompletion(plan, progress.checked);
  const [openMonths, setOpenMonths] = React.useState({1: true});
  const [remainingOnly, setRemainingOnly] = React.useState(false);
  const [resetMessage, setResetMessage] = React.useState('');
  React.useEffect(() => {
    function syncHash() {
      setNativeHash(window.location.hash);
    }
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [hash]);
  React.useEffect(() => {
    const monthLink = /^#(?:month|assessment)-([1-6])$/.exec(nativeHash);
    const weekLink = /^#week-([1-9]|1\d|2[0-4])$/.exec(nativeHash);
    const month = monthLink ? Number(monthLink[1]) : weekLink && Math.ceil(Number(weekLink[1]) / 4);
    if (!month && nativeHash !== '#rehearsal') return;
    if (month) {
      setOpenMonths(months => ({...months, [month]: true}));
      setRemainingOnly(false);
    }
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(nativeHash.slice(1));
      target?.focus({preventScroll: true});
      target?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [nativeHash]);
  const byId = new Map(docs.map(doc => [doc.id, doc]));
  const source = sources[slug];
  const practice = goalPractice[slug];
  const scoped = path => addGoal(path, slug);

  function lessonPath({id, anchor}, query = '') {
    const doc = byId.get(id);
    if (!doc) throw new Error('Missing guide link for ' + slug + ' — ' + id);
    return doc.path + query + (anchor ? '#' + anchor : '');
  }

  function lessonLinks(links, monthNumber, state) {
    return (
      <ul className="goalLessons">
        {links.map(link => {
          const path = lessonPath(link);
          const chapter = state.practice.find(item => item.docId === link.id);
          return (
            <li key={path}>
              <Link to={addGoal(path, slug, monthNumber, state.number)}>{link.label}</Link>
              {chapter && progress.ready && <span className="studyTag">
                {chapter.complete ? ' · Practice complete' : chapter.started ? ' · Practice in progress' : ' · Practice remaining'}
              </span>}
            </li>
          );
        })}
      </ul>
    );
  }

  function reset(all) {
    const question = all
      ? 'Clear all Preprev progress saved in this browser, including shared topics and all goals?'
      : 'Clear this goal’s deliverables, assessments and final rehearsal? Shared topic checks and other goals will stay checked.';
    if (!window.confirm(question)) return;
    setResetMessage(resetStudyProgress(all ? '' : plan.namespace)
      ? all ? 'All Preprev progress was reset.' : 'Goal progress was reset. Shared topic checks are still saved.'
      : 'Progress could not be fully cleared in this browser.');
  }

  return (
    <Layout title={goal.title} description={goal.summary}>
      <main className="goalPage">
        <p className="goalBack"><Link to="/">← All goals</Link></p>
        <header className="goalHero">
          <div>
            <div className="goalIdentity"><GoalMark slug={slug} /><GoalStats goal={goal} /></div>
            <Heading as="h1">{goal.title}</Heading>
            <p>{goal.summary}</p>
          </div>
          <div className="goalActions">
            {slug === amazon
              ? <a className="button button--primary" href="#week-1">Open Week 1</a>
              : <Link className="button button--primary" to={scoped(start.to)}>Start with {start.key === 'dsa' ? 'DSA' : start.label}</Link>}
          </div>
        </header>
        <nav className="goalGuideNav" aria-label="On this guide">
          <a href="#roadmap">Roadmap</a>
          <a href="#practice">Practice</a>
          <a href="#subjects">Subjects</a>
          <a href="#rehearsal">Final rehearsal</a>
          {slug !== 'sales-marketing' && <a href="#resources">Interview reference</a>}
        </nav>
        <section id="roadmap" className="goalSection goalRoadmap">
          <Heading as="h2">Six-month study plan</Heading>
          <div className="goalProgressPanel">
            <div aria-live="polite">
              {progress.ready && <>
                <strong>{completion.weeksDone} of 24 weeks complete · {24 - completion.weeksDone} left</strong>
                <p>{completion.monthsDone} of 6 months complete · {completion.complete ? 'Goal complete' : 'Goal in progress'}</p>
              </>}
            </div>
            {progress.ready && <div className="goalProgressActions">
              <Link className="button button--primary" to={'#' + completion.next.target} onClick={() => setRemainingOnly(false)}>
                {completion.complete ? 'Review final rehearsal' : 'Continue to ' + completion.next.label}
              </Link>
              <button type="button" className="button button--secondary" aria-pressed={remainingOnly}
                onClick={() => setRemainingOnly(value => !value)}>Remaining only</button>
            </div>}
            <StudyStorageNote progress={progress} />
          </div>
          <p className="goalPace">{goal.audience}</p>
          <p className="goalPace"><strong>Before you start</strong> {goal.prerequisites}</p>
          <ul className="goalPace" aria-label="What you will be able to do">
            {goal.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
          </ul>
          <p className="goalPace">{goal.pace}</p>
          <div className="goalMonths">
            {goal.months.map((month, index) => {
              const monthState = completion.months[index];
              if (remainingOnly && monthState.complete) return null;
              return (
              <details className="goalMonth" key={month.title} id={'month-' + (index + 1)}
                tabIndex={-1}
                open={Boolean(openMonths[index + 1])}
                onToggle={event => {
                  const open = event.currentTarget.open;
                  setOpenMonths(months => Boolean(months[index + 1]) === open
                    ? months
                    : {...months, [index + 1]: open});
                }}>
                <summary>
                  <span>Month {index + 1}</span>
                  <strong>{month.title}{progress.ready &&
                    <small className="goalMonthProgress">{monthState.weeks.filter(week => week.complete).length} of 4 weeks · {monthState.complete ? 'Complete' : monthState.assessmentDone ? 'Assessment complete' : 'Assessment remaining'}</small>}</strong>
                </summary>
                <div className="goalMonthBody">
                  <ol className="goalWeeks" start={index * 4 + 1}>
                    {month.weeks.map((week, weekIndex) => {
                      const state = monthState.weeks[weekIndex];
                      if (remainingOnly && state.complete) return null;
                      if (slug === amazon && state.number === 1) {
                        return <AmazonWeekOne key={week.progressId} week={week} state={state} progress={progress} lessonPath={lessonPath} />;
                      }
                      return (
                      <li key={week.progressId} id={state.target} className="studyWeek" tabIndex={-1}>
                        <Heading as="h3">Week {state.number} · {week.title}</Heading>
                        <p>{week.learn}</p>
                        <p><strong>Practise</strong> {week.practice}</p>
                        {state.practice.length > 0 && <p><strong>Chapter practice</strong> Attempt and review at least one problem in each chapter below.</p>}
                        {lessonLinks(week.links, index + 1, state)}
                        {state.shared.map(topic => <StudyChecklist key={topic.id + (topic.anchor ?? '')}
                          title={'Required topic · ' + topic.label} criteria={topic.criteria} progress={progress} />)}
                        {state.usesRehearsal && <p>
                          <a href="#rehearsal">Final rehearsal</a>
                          {progress.ready && (completion.rehearsalDone ? ' · Complete' : ' · Required')}
                        </p>}
                        <p><strong>Deliverable</strong> {week.output}</p>
                        <GoalCheck criterion={state.deliverable} progress={progress} />
                        {progress.ready && <p className="studyStatus">
                          {state.complete ? 'Week complete' : state.started ? 'Week in progress' : 'Week remaining'}
                        </p>}
                      </li>
                      );
                    })}
                  </ol>
                  {(!remainingOnly || !monthState.assessmentDone) && (
                    <div id={monthState.target} className="goalAssessment" tabIndex={-1}>
                      <p className="goalCheck"><strong>Month {monthState.number} assessment</strong> {month.outcome}</p>
                      <p className="goalRetry"><strong>To retry</strong> {month.retry}</p>
                      <GoalCheck criterion={monthState.assessment} progress={progress} />
                    </div>
                  )}
                </div>
              </details>
              );
            })}
            {remainingOnly && completion.monthsDone === plan.months.length && <p>All six months are complete.</p>}
          </div>
          {source && <p className="goalRoadmapNote">{source.note} Check your invitation for the format of your rounds. <a href={source.href}>{source.label}</a></p>}
        </section>
        <section id="practice" className="goalSection">
          <Heading as="h2">Practice and revision</Heading>
          <ul className="goalPractice">
            {practice.map(({type, title, instruction, start, review}) => (
              <li key={title}>
                <span className="goalPracticeType">{type}</span>
                <Heading as="h3">{title}</Heading>
                <p>{instruction}</p>
                <Link to={scoped(lessonPath(start, '?practice=1'))}>{start.label}</Link>
                <details>
                  <summary>After your attempt</summary>
                  <Link to={scoped(lessonPath(review, '?practice=1'))}>{review.label}</Link>
                </details>
              </li>
            ))}
          </ul>
        </section>
        <section id="subjects" className="goalSection">
          <Heading as="h2">Course subjects</Heading>
          <ul className="goalSubjects">
            {subjects.map(subject => (
              <li key={subject.key}>
                <Link className="goalSubject" to={scoped(subject.to)}>
                  <span>
                    <strong>{subject.label}</strong>
                    <span className="goalSubjectDescription">
                      {subject.key === 'java' && start.key === 'dsa'
                        ? 'Use alongside DSA whenever you need a Java refresher.'
                        : subject.description}
                    </span>
                  </span>
                  <span className="goalSubjectCount">{subject.count} notes <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section id="rehearsal" className="goalSection goalFinal" tabIndex={-1}>
          <Heading as="h2">Final rehearsal</Heading>
          <p>{goal.challenge}</p>
          <p><strong>What to demonstrate</strong> {goal.criteria}</p>
          <GoalCheck criterion={plan.rehearsal} progress={progress} />
        </section>
        {slug !== 'sales-marketing' && (
          <section id="resources" className="goalSection">
            <Heading as="h2">Interview reference</Heading>
            <p>Use the question bank for extra practice by topic. <Link to={scoped(questionBank.to)}>{questionBank.label}</Link></p>
          </section>
        )}
        {progress.ready && <details className="goalReset">
          <summary>Manage saved progress</summary>
          <p>Progress is available on this site in this browser. Clearing site data removes it.</p>
          <div className="goalProgressActions">
            <button className="button button--secondary" type="button" onClick={() => reset(false)}>Reset this goal</button>
            <button className="button button--secondary" type="button" onClick={() => reset(true)}>Reset all progress</button>
          </div>
          <p role="status">{resetMessage}</p>
        </details>}
      </main>
    </Layout>
  );
}
