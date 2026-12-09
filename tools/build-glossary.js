// Rebuilds glossary.html from tools/glossary-terms.json.  Run: node tools/build-glossary.js "Phases 1–2"
const fs = require('fs');
const T = JSON.parse(fs.readFileSync('tools/glossary-terms.json', 'utf8'));
const phase = process.argv[2] || 'Phases 1–2';
T.sort((a, b) => a[0].replace(/<[^>]+>/g, '').localeCompare(b[0].replace(/<[^>]+>/g, ''), 'en', { sensitivity: 'base' }));
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const groups = {};
for (const t of T) { const L = t[0].replace(/<[^>]+>/g, '')[0].toUpperCase(); (groups[L] = groups[L] || []).push(t); }
const letters = Object.keys(groups);
let body = '';
for (const L of letters) {
  body += `\n<section id="letter-${L.toLowerCase()}">\n  <h2>${L}</h2>\n  <dl class="gloss">\n`;
  for (const [term, def, link] of groups[L]) body += `    <dt id="${slug(term)}">${term}</dt>\n    <dd>${def} <a href="${link}">Where it is taught →</a></dd>\n`;
  body += '  </dl>\n</section>\n';
}
const ids = T.map(t => slug(t[0])); const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
if (dup.length) throw new Error('duplicate terms: ' + dup);
let html = fs.readFileSync('tools/glossary.template.html', 'utf8')
  .replace('<!--BODY-->', body).replace('<!--COUNT-->', T.length).replace('<!--PHASE-->', phase)
  .replace('<!--LETTERS-->', letters.map(L => `<a href="#letter-${L.toLowerCase()}">${L}</a>`).join(''));
fs.writeFileSync('glossary.html', html);
console.log('glossary.html rebuilt with', T.length, 'terms');
