import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {addGoal, goals, lessonTitle} from './goalRoutes';
import {GoalMark, GoalStats} from './GoalMark';

const times = ['7 days', '30 days', '60 days', '90 days'];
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

function LessonLink({id, docs, goal}) {
  const doc = docs.get(id);
  if (!doc) throw new Error('Missing public lesson for ' + goal.slug + ' — ' + id);
  return <Link to={addGoal(doc.path, goal.slug)}>{lessonTitle(id)}</Link>;
}

export default function GoalGuide({slug}) {
  const goal = goals.find(item => item.slug === slug);
  const {docs} = useLatestVersion();
  const byId = new Map(docs.map(doc => [doc.id, doc]));
  const first = goal.stages[0].lessons[0];
  const source = sources[slug];

  return (
    <Layout title={goal.title} description={goal.summary}>
      <main className="goalPage">
        <p className="goalBack"><Link to="/">← All goals</Link> <span aria-hidden="true">·</span> <Link to="/?mode=subjects">Browse subjects</Link></p>
        <header className="goalHero">
          <div className="goalIdentity"><GoalMark slug={slug} /><GoalStats goal={goal} /></div>
          <Heading as="h1">{goal.title}</Heading>
          <p>{goal.summary}</p>
          <div className="goalActions">
            {byId.has(first) && <Link className="button button--primary" to={addGoal(byId.get(first).path, goal.slug)}>Start the first lesson</Link>}
            <a className="button button--secondary" href="#roadmap">View roadmap ↓</a>
          </div>
        </header>
        <nav className="guideJumps" aria-label="Guide sections">
          <a href="#start">Starting check</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#schedule">Study plans</a>
          <a href="#rehearsal">Final rehearsal</a>
          <a href="#resources">Resources</a>
        </nav>
        <div id="start" className="goalOverview">
          <section className="goalPanel">
            <Heading as="h2">Before you begin</Heading>
            <p>{goal.prerequisite}</p>
            {source && <p>{source.note} Consult the <a href={source.href}>{source.label}</a> and use your invitation to choose the relevant rounds.</p>}
          </section>
          <section className="goalPanel">
            <Heading as="h2">Find your starting point</Heading>
            <p>{goal.diagnostic}</p>
            <details className="goalDiagnostic">
              <summary>Check your starting answer</summary>
              <p>{goal.diagnosticAnswer}</p>
            </details>
            <p className="goalHint">Try the question before opening the answer. Revisit a stage when its check is difficult.</p>
          </section>
        </div>
        <section id="roadmap" className="goalSection">
          <div className="goalSectionHead">
            <div><p className="goalEyebrow">Your route</p><Heading as="h2">Learn and practise in order</Heading></div>
            <p>Each stage combines a decision, selected lessons and a check. Keep your attempts in your own notes.</p>
          </div>
          <ol className="goalStages">
            {goal.stages.map((stage, index) => (
              <li className="goalStage" key={stage.title}>
                <div className="goalStageNumber" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
                <div>
                  <Heading as="h3">{stage.title}</Heading>
                  <p>{stage.task}</p>
                  <ul className="goalLessons">
                    {stage.lessons.map(id => <li key={id}><LessonLink id={id} docs={byId} goal={goal} /></li>)}
                  </ul>
                  <p className="goalCheck"><strong>Check your understanding.</strong> {stage.check}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="schedule" className="goalSection">
          <p className="goalEyebrow">Make a schedule</p>
          <Heading as="h2">Choose your available time</Heading>
          <p>These are starting plans. Adjust the pace to your baseline and the time you can give each session.</p>
          <div className="goalPlans">
            {goal.plans.map((plan, index) => <article className="goalPlan" key={times[index]}><Heading as="h3">{times[index]}</Heading><p>{plan}</p></article>)}
          </div>
        </section>
        <section id="rehearsal" className="goalSection goalFinal">
          <p className="goalEyebrow">Put it together</p>
          <Heading as="h2">Final rehearsal</Heading>
          <p>{goal.challenge}</p>
          <Heading as="h3">What readiness looks like</Heading>
          <p>{goal.criteria}</p>
          <p>Record the part that needed a hint, revisit that stage and repeat with a different input.</p>
        </section>
        <section id="resources" className="goalSection">
          <p className="goalEyebrow">When you want more depth</p>
          <Heading as="h2">Supporting material</Heading>
          <ul className="goalExtra">{goal.extra.map(id => <li key={id}><LessonLink id={id} docs={byId} goal={goal} /></li>)}</ul>
          <p><Link to="/?mode=subjects">Browse the complete subject catalogue</Link></p>
        </section>
      </main>
    </Layout>
  );
}
