import {dataStructuresIndex, dataStructureChapters} from './dsaTopics';
import {algorithmsIndex, algorithmChapters} from './algorithmTopics';
import {coreJavaIndex, coreJavaChapters} from './coreJavaTopics';
import {graphTheoryIndex, graphTheoryChapters} from './graphTheoryTopics';
import {designIndex, designChapters} from './designTopics';
import {distributedSystemsIndex, distributedSystemsChapters} from './distributedSystemsTopics';
import {microservicesIndex, microservicesChapters} from './microservicesTopics';
import {cloudIndex, cloudChapters} from './cloudTopics';
import {buildProgressCatalog} from './progressCatalog';

export const lessonProgress = buildProgressCatalog([
  {indexId: dataStructuresIndex, chapters: dataStructureChapters},
  {indexId: algorithmsIndex, chapters: algorithmChapters},
  {indexId: coreJavaIndex, chapters: coreJavaChapters},
  {indexId: graphTheoryIndex, chapters: graphTheoryChapters},
  {indexId: designIndex, chapters: designChapters},
  {indexId: distributedSystemsIndex, chapters: distributedSystemsChapters},
  {indexId: microservicesIndex, chapters: microservicesChapters},
  {indexId: cloudIndex, chapters: cloudChapters},
]);
