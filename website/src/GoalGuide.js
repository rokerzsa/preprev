import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {addGoal, goals, goalSubjects} from './goalRoutes';
import useCourses from './useCourses';
import {GoalMark, GoalStats} from './GoalMark';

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
  const byId = new Map(docs.map(doc => [doc.id, doc]));
  const source = sources[slug];
  const scoped = path => addGoal(path, slug);

  return (
    <Layout title={goal.title} description={goal.summary}>
      <main className="goalPage">
        <p className="goalBack"><Link to="/">← All goals</Link> <span aria-hidden="true">·</span> <Link to="/?mode=subjects">Browse subjects</Link></p>
        <header className="goalHero">
          <div className="goalIdentity"><GoalMark slug={slug} /><GoalStats goal={goal} /></div>
          <Heading as="h1">{goal.title}</Heading>
          <p>{goal.summary}</p>
          <div className="goalActions">
            <Link className="button button--primary" to={scoped(start.to)}>Start with {start.key === 'dsa' ? 'DSA' : start.label}</Link>
            <a className="button button--secondary" href="#roadmap">View six-month plan</a>
          </div>
        </header>
        <section id="subjects" className="goalSection">
          <Heading as="h2">Course subjects</Heading>
          <ul className="goalSubjects">
            {subjects.map(subject => (
              <li key={subject.key}>
                <Link className="goalSubject" to={scoped(subject.to)}>
                  <span><strong>{subject.label}</strong><span className="goalSubjectDescription">{subject.description}</span></span>
                  <span className="goalSubjectCount">{subject.count} notes →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section id="roadmap" className="goalSection">
          <Heading as="h2">Six-month study plan</Heading>
          <p>{goal.pace}</p>
          {start.key === 'dsa' && <p>All 167 standalone problems are available. Spread them across more weeks if you need additional time for first attempts, retries or design practice.</p>}
          {source && <p>{source.note} Check your invitation for the format of your rounds. <a href={source.href}>{source.label}</a></p>}
          <div className="goalMonths">
            {goal.months.map((month, index) => (
              <details className="goalMonth" key={month.title} open={index === 0 ? true : undefined}>
                <summary><span>Month {index + 1}</span>{month.title}</summary>
                <div className="goalMonthBody">
                  <p><strong>Weeks 1–2</strong> {month.first}</p>
                  <p><strong>Weeks 3–4</strong> {month.second}</p>
                  <p className="goalCheck"><strong>Month-end check</strong> {month.outcome}</p>
                  <ul className="goalLessons">
                    {month.links.map(({label, id}) => {
                      const doc = byId.get(id);
                      if (!doc) throw new Error('Missing guide link for ' + slug + ' — ' + id);
                      return <li key={id}><Link to={scoped(doc.path)}>{label}</Link></li>;
                    })}
                  </ul>
                </div>
              </details>
            ))}
          </div>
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
