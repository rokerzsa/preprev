import React from 'react';
import Link from '@docusaurus/Link';
import { useLatestVersion } from '@docusaurus/plugin-content-docs/client';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import courses from '../courses.json';

const icons = {
  'Data Structures and Algorithms': 'M9 3h6v5H9z M12 8v4M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z',
  'Core Java': 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
  'Design Patterns and System Design': 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  'Graph Theory': 'M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 6l8 2M6 8l2 8M11 17l6-6',
  'Matrix and Determinants': 'M6 3H3v18h3M18 3h3v18h-3M8 8h1m6 0h1M8 16h1m6 0h1',
  Marketing: 'M3 10v5h5l12 5V4L8 10zM8 10v5M5 15l2 6h3l-2-6',
  Sales: 'M3 3v18h18M6 15l5-5 3 3 7-8M15 5h6v6',
  'Interview Preparation': 'M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 13h6',
};

export default function Home() {
  const { docs } = useLatestVersion();
  const docPaths = new Map(docs.map((doc) => [doc.id, doc.path]));

  return (
    <Layout
      title="Revision Library"
      description="Explore revision notes on computing, mathematics, business and interview preparation."
    >
      <main className="libraryHome">
        <div className="container">
          <header className="libraryIntro">
            <Heading as="h1">Revision Library</Heading>
            <p>{courses.length} courses · {docs.length} notes</p>
          </header>
          <ul className="libraryCourses">
            {courses.map((course) => {
              const entryId = course.directory + '/' + course.entry.replace(/\.md$/, '');
              const to = docPaths.get(entryId);
              if (!to) throw new Error('Missing course entry document: ' + entryId);
              const count = docs.filter(doc => doc.id.startsWith(course.directory + '/')).length;
              return (
                <li key={course.directory}>
                  <Link className="libraryCourseCard" to={to}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                      <path d={icons[course.label] ?? 'M4 3h16v18H4zM8 8h8M8 12h8'} />
                    </svg>
                    <Heading as="h2">{course.label}</Heading>
                    <p>{course.description}</p>
                    <span>{count} {count === 1 ? 'note' : 'notes'} <b aria-hidden="true">→</b></span>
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
