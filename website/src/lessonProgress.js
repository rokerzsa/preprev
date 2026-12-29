import {dataStructuresIndex, dataStructureChapters} from './dsaTopics';
import {algorithmsIndex, algorithmChapters} from './algorithmTopics';
import {coreJavaIndex, coreJavaChapters} from './coreJavaTopics';
import {graphTheoryIndex, graphTheoryChapters} from './graphTheoryTopics';
import {designIndex, designChapters} from './designTopics';
import {sqlIndex, sqlChapters} from './sqlTopics';
import {distributedSystemsIndex, distributedSystemsChapters} from './distributedSystemsTopics';
import {microservicesIndex, microservicesChapters} from './microservicesTopics';
import {cloudIndex, cloudChapters} from './cloudTopics';
import {mathIndex, mathChapters} from './mathTopics';
import {modelsIndex, modelChapters} from './modelTopics';
import {aiIndex, aiChapters} from './aiTopics';
import {leadershipIndex, leadershipChapters} from './leadershipTopics';
import {interviewIndex, interviewChapters} from './interviewTopics';
import {marketingIndex, marketingChapters} from './marketingTopics';
import {buildProgressCatalog} from './progressCatalog';

export const lessonProgress = buildProgressCatalog([
  {indexId: dataStructuresIndex, chapters: dataStructureChapters},
  {indexId: algorithmsIndex, chapters: algorithmChapters},
  {indexId: coreJavaIndex, chapters: coreJavaChapters},
  {indexId: graphTheoryIndex, chapters: graphTheoryChapters},
  {indexId: designIndex, chapters: designChapters},
  {indexId: sqlIndex, chapters: sqlChapters},
  {indexId: distributedSystemsIndex, chapters: distributedSystemsChapters},
  {indexId: microservicesIndex, chapters: microservicesChapters},
  {indexId: cloudIndex, chapters: cloudChapters},
  {indexId: mathIndex, chapters: mathChapters},
  {indexId: modelsIndex, chapters: modelChapters},
  {indexId: aiIndex, chapters: aiChapters},
  {indexId: leadershipIndex, chapters: leadershipChapters},
  {indexId: interviewIndex, chapters: interviewChapters},
  {indexId: marketingIndex, chapters: marketingChapters},
]);
