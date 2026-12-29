import React from 'react';

const prefix = 'preprev:progress:v1:';
const eventName = 'preprev-progress';
const temporary = new Map();

export function resetStudyProgress(namespace = '') {
  const scope = prefix + namespace;
  const matches = key => key?.startsWith(scope);
  try {
    const storage = window.localStorage;
    const keys = Array.from({length: storage.length}, (_, index) => storage.key(index)).filter(matches);
    for (const key of keys) storage.removeItem(key);
  } catch {
    window.dispatchEvent(new Event(eventName));
    return false;
  }
  for (const key of temporary.keys()) {
    if (matches(key)) temporary.delete(key);
  }
  window.dispatchEvent(new Event(eventName));
  return true;
}

export function useStudyProgress(criteria) {
  const [state, setState] = React.useState({ready: false, checked: {}, temporary: false});

  const refresh = React.useCallback(() => {
    const checked = {};
    let unsaved = false;
    for (const {id, legacyId} of criteria) {
      const key = prefix + id;
      let raw;
      try {
        raw = window.localStorage.getItem(key);
        if (raw === null && legacyId) raw = window.localStorage.getItem(prefix + legacyId);
      } catch {
        unsaved = true;
      }
      try {
        checked[id] = temporary.has(key) ? temporary.get(key) : JSON.parse(raw ?? 'null')?.checked === true;
      } catch {
        checked[id] = false;
      }
      unsaved ||= temporary.has(key);
    }
    setState({ready: true, checked, temporary: unsaved});
  }, [criteria]);

  React.useEffect(() => {
    refresh();
    const onStorage = event => {
      if (event.key === null || event.key.startsWith(prefix)) refresh();
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(eventName, refresh);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(eventName, refresh);
    };
  }, [refresh]);

  function setChecked(id, checked) {
    const key = prefix + id;
    try {
      window.localStorage.setItem(key, JSON.stringify({checked, changedAt: Date.now()}));
      temporary.delete(key);
    } catch {
      temporary.set(key, checked);
    }
    window.dispatchEvent(new Event(eventName));
  }

  return {...state, setChecked};
}

export function countChecked(criteria, progress) {
  return criteria.filter(({id}) => progress.checked[id]).length;
}

export function StudyChecklist({title, criteria, progress}) {
  const count = countChecked(criteria, progress);
  return (
    <fieldset className="studyChecklist" disabled={!progress.ready}>
      <legend>{title}</legend>
      {criteria.map(({id, label}) => (
        <label key={id}>
          <input type="checkbox" checked={Boolean(progress.checked[id])}
            onChange={event => progress.setChecked(id, event.currentTarget.checked)} />
          <span>{label}</span>
        </label>
      ))}
      <p className="studyStatus" aria-live="polite">
        {progress.ready && (count === criteria.length ? 'Complete' : count === 0 ? 'Not started' : 'In progress')}
        {progress.ready && ` · ${count} of ${criteria.length} checked`}
      </p>
    </fieldset>
  );
}

export function StudyStorageNote({progress}) {
  return progress.ready && <p className="studyStorage" role="status">
    {progress.temporary ? 'Progress is temporary. Changes could not be saved.' : 'Progress is saved in this browser on this device.'}
  </p>;
}
