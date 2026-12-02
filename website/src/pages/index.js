import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

export default function Home() {
  return (
    <Layout
      title="Revision Library"
      description="A structured library for technical interview preparation."
    >
      <main className="libraryHome">
        <div className="container">
          <Heading as="h1">Revision Library</Heading>
          <p>
            Technical interview notes maintained in Obsidian and rendered from
            the same source files.
          </p>
          <p>
            Open <strong>Reading</strong> in the navigation to browse the current
            public note. Course navigation will be expanded in a later phase.
          </p>
        </div>
      </main>
    </Layout>
  );
}
