import React from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {buildProgressCatalog} from './progressCatalog';

function addChecks(problem) {
  const key = 'problem:dsa:' + problem.id;
  const criterion = (suffix, label) => ({
    id: key + ':' + suffix,
    legacyId: problem.legacyNumber && 'problem:dsa:' + problem.legacyNumber + ':' + suffix,
    label,
  });
  return {
    ...problem,
    criteria: [
      criterion('attempt', 'I restated the contract, tried a solution, and traced an edge case.'),
      criterion('review', 'I compared my attempt with the worked solution and explained its time and space cost.'),
    ],
  };
}

export function useProblemProgressCatalog() {
  const catalog = usePluginData('preprev-problem-progress');
  return React.useMemo(() => {
    const chapters = catalog.chapters.map(({number, title, problems}) => ({number, title, topics: problems.map(addChecks)}));
    return buildProgressCatalog([{indexId: catalog.indexId, chapters, problems: true}]);
  }, [catalog]);
}
