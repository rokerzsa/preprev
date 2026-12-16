import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import courses from './courses.json';

export const areas = Array.from(new Set(courses.map(course => course.area)));

export default function useCourses() {
  const {docs} = useLatestVersion();
  const paths = new Map();
  const counts = new Map();
  for (const {id, path} of docs) {
    paths.set(id, path);
    const directory = id.split('/')[0];
    counts.set(directory, (counts.get(directory) || 0) + 1);
  }
  return courses.map(course => {
    const id = course.directory + '/' + course.entry.replace(/\.md$/, '');
    if (!paths.has(id)) throw new Error('Missing subject entry: ' + id);
    return {...course, to: paths.get(id), count: counts.get(course.directory)};
  });
}
