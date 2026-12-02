import React from 'react';
import Link from '@docusaurus/Link';
import { useLatestVersion } from '@docusaurus/plugin-content-docs/client';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import courses from '../courses.json';

export default function Home() {
  const { docs } = useLatestVersion();
  const docPaths = new Map(docs.map((doc) => [doc.id, doc.path]));

  return (
    <Layout
      title="Revision Library"
      description="A structured library for technical interview preparation."
    >
      <main className="libraryHome">
        <div className="container">
          <header className="libraryIntro">
            <Heading as="h1">Revision Library</Heading>
            <p>Study computing fundamentals and practise for software engineering interviews.</p>
          </header>
          <ul className="libraryCourses">
            {courses.map((course) => {
              const entryId = course.directory + '/' + course.entry.replace(/\.md$/, '');
              const to = docPaths.get(entryId);
              if (!to) throw new Error('Missing course entry document: ' + entryId);
              return (
                <li key={course.directory}>
                  <Link className="libraryCourseCard" to={to}>
                    <Heading as="h2">{course.label}</Heading>
                    <p>{course.description}</p>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
    </Layout>
  );
}
