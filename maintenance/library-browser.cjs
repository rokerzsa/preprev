// Offline only. The full vault includes unpublished material.
const fs = require('node:fs');
module.exports = function browse(active) {
  const rows = active.map(({id, where, label, aliases}) => {
    const [, file, line] = /^(.*?)(?::([^:]+):[a-z0-9]+)?$/.exec(where);
    return [id, file, line || '', line ? label : file.split('/').pop(), aliases.join(' ')];
  });
  const template = fs.readFileSync('maintenance/library-browser.html', 'utf8');
  fs.mkdirSync('output', {recursive: true});
  fs.writeFileSync(
    'output/library-references.html',
    template.replace('/*DATA*/', () => JSON.stringify(rows).replaceAll('<', '\\u003c')),
  );
  console.log('Open output/library-references.html');
};
