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
import {countChecked, StudyChecklist, StudyStorageNote, useStudyProgress} from './studyProgress';

const weekOneChecks = Object.values(amazonWeekOneTasks).flatMap(task => task.criteria);

function AmazonWeekOne({week, lessonPath}) {
  const progress = useStudyProgress(weekOneChecks);
  const count = countChecked(weekOneChecks, progress);
  return (
    <li id="week-1" className="studyWeek">
      <Heading as="h3">Week 1 · {week.title}</Heading>
      <p>{week.learn}</p>
      {progress.ready && <p className="studyStatus" aria-live="polite">
        {count === weekOneChecks.length ? 'Week 1 complete' : 'Week 1'} · {count} of {weekOneChecks.length} checks done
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
      <StudyStorageNote progress={progress} />
      {progress.ready && count === weekOneChecks.length && <a href="#week-2">Continue to Week 2</a>}
    </li>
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
  const [openMonths, setOpenMonths] = React.useState({1: true});
  React.useEffect(() => {
    const match = /^#month-([1-6])$/.exec(hash);
    const month = match?.[1] ?? (slug === amazon && /^#week-[12]$/.test(hash) ? 1 : undefined);
    if (month) setOpenMonths(months => ({...months, [month]: true}));
  }, [hash, slug]);
  const byId = new Map(docs.map(doc => [doc.id, doc]));
  const source = sources[slug];
  const practice = goalPractice[slug];
  const scoped = path => addGoal(path, slug);

  function lessonPath({id, anchor}, query = '') {
    const doc = byId.get(id);
    if (!doc) throw new Error('Missing guide link for ' + slug + ' — ' + id);
    return doc.path + query + (anchor ? '#' + anchor : '');
  }

  function lessonLinks(links, monthNumber) {
    return (
      <ul className="goalLessons">
        {links.map(link => {
          const path = lessonPath(link);
          return <li key={path}><Link to={addGoal(path, slug, monthNumber)}>{link.label}</Link></li>;
        })}
      </ul>
    );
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
          <p className="goalPace">{goal.audience}</p>
          <p className="goalPace"><strong>Before you start</strong> {goal.prerequisites}</p>
          <ul className="goalPace" aria-label="What you will be able to do">
            {goal.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
          </ul>
          <p className="goalPace">{goal.pace}</p>
          <div className="goalMonths">
            {goal.months.map((month, index) => (
              <details className="goalMonth" key={month.title} id={'month-' + (index + 1)}
                open={Boolean(openMonths[index + 1])}
                onToggle={event => {
                  const open = event.currentTarget.open;
                  setOpenMonths(months => Boolean(months[index + 1]) === open
                    ? months
                    : {...months, [index + 1]: open});
                }}>
                <summary>
                  <span>Month {index + 1}</span>
                  <strong>{month.title}</strong>
                </summary>
                <div className="goalMonthBody">
                  <ol className="goalWeeks" start={index * 4 + 1}>
                    {month.weeks.map((week, weekIndex) => slug === amazon && index === 0 && weekIndex === 0
                      ? <AmazonWeekOne key={week.title} week={week} lessonPath={lessonPath} />
                      : (
                      <li key={week.title} id={slug === amazon && index === 0 && weekIndex === 1 ? 'week-2' : undefined}>
                        <Heading as="h3">Week {index * 4 + weekIndex + 1} · {week.title}</Heading>
                        <p>{week.learn}</p>
                        <p><strong>Practise</strong> {week.practice}</p>
                        <p><strong>Show</strong> {week.output}</p>
                        {lessonLinks(week.links, index + 1)}
                      </li>
                    ))}
                  </ol>
                  <p className="goalCheck"><strong>Month-end check</strong> {month.outcome}</p>
                  <p className="goalRetry"><strong>To retry</strong> {month.retry}</p>
                </div>
              </details>
            ))}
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
        <section id="rehearsal" className="goalSection goalFinal">
          <Heading as="h2">Final rehearsal</Heading>
          <p>{goal.challenge}</p>
          <p><strong>What to demonstrate</strong> {goal.criteria}</p>
        </section>
        {slug !== 'sales-marketing' && (
          <section id="resources" className="goalSection">
            <Heading as="h2">Interview reference</Heading>
            <p>Use the question bank for extra practice by topic. <Link to={scoped(questionBank.to)}>{questionBank.label}</Link></p>
          </section>
        )}
      </main>
    </Layout>
  );
}
