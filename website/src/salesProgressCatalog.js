import React from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {buildProgressCatalog} from './progressCatalog';

export function useSalesProgressCatalog() {
  const definition = usePluginData('preprev-sales-progress');
  return React.useMemo(() => buildProgressCatalog([definition]), [definition]);
}
