import React from 'react';
import {countChecked, StudyStorageNote, useStudyProgress} from './studyProgress';

const DirectoryProgress = React.createContext(null);
const criterionId = id => `ai-directory:${id}:review`;

export function AiDirectoryList({'data-cue-ids': ids, children}) {
  const criteria = React.useMemo(() => ids.split(',').map(id => ({id: criterionId(id)})), [ids]);
  const progress = useStudyProgress(criteria);
  return (
    <DirectoryProgress.Provider value={progress}>
      <div>
        <p className="studyTag" role="status">
          {progress.ready && `${countChecked(criteria, progress)} of ${criteria.length} cues reviewed`}
        </p>
        {children}
        {progress.temporary && <StudyStorageNote progress={progress} />}
      </div>
    </DirectoryProgress.Provider>
  );
}

export function AiDirectoryCue({'data-cue-id': cueId, 'data-cue-label': label}) {
  const progress = React.useContext(DirectoryProgress);
  const id = criterionId(cueId);
  return (
    <label className="studyDirectoryCue">
      <input type="checkbox" aria-label={`Reviewed ${label}`} disabled={!progress.ready}
        checked={Boolean(progress.checked[id])}
        onChange={event => progress.setChecked(id, event.currentTarget.checked)} />
      Reviewed
    </label>
  );
}
