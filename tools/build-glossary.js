// Rebuilds glossary.html from tools/glossary-terms.json and links each term to the labs that use it.
// Run from the repo root: node tools/build-glossary.js
const fs = require('fs');
const T = JSON.parse(fs.readFileSync('tools/glossary-terms.json', 'utf8'));
// Labs that use a term: search each lab's visible text for the term (and its bracketed acronym).
const LABS = [['lab-01','Lab 01'],['lab-02','Lab 02'],['lab-03','Lab 03'],['lab-04','Lab 04'],['lab-05','Lab 05'],['lab-06','Lab 06'],['lab-07','Lab 07'],['lab-08','Lab 08'],['capstone','Capstone']]
  .filter(([f]) => fs.existsSync(`labs/${f}.html`))
  .map(([f, name]) => [f, name, fs.readFileSync(`labs/${f}.html`, 'utf8').replace(/<(svg|script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ')]);
const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const usedIn = term => {
  const plain = term.replace(/<[^>]+>/g, '');
  const names = [plain.replace(/\s*\(.*?\)\s*/g, ' ').trim(), ...(plain.match(/\(([^)]+)\)/g) || []).map(x => x.slice(1, -1))]
    .flatMap(n => n.split(/\s*\/\s*|\s+or\s+/)).filter(n => n.length > 1);
  const res = names.map(n => /^[A-Z0-9-]{2,6}$/.test(n) ? new RegExp(`\\b${esc(n)}\\b`) : new RegExp(`\\b${esc(n)}`, 'i'));
  return LABS.filter(([, , text]) => res.some(r => r.test(text)));
};
T.sort((a, b) => a[0].replace(/<[^>]+>/g, '').localeCompare(b[0].replace(/<[^>]+>/g, ''), 'en', { sensitivity: 'base' }));
const where = l => { let m; if ((m = /modules\/(\d\d)/.exec(l))) return `Taught in Chapter ${m[1]} →`; if ((m = /labs\/lab-(\d\d)/.exec(l))) return `Taught in Lab ${m[1]} →`; if (/capstone/.test(l)) return "Taught in the Capstone →"; if (/^setup\.html/.test(l)) return "Set it up →"; if (/^sql-cheat-sheet/.test(l)) return "See the cheat sheet →"; if (/^labs\.html/.test(l)) return "Explained in the Workbook →"; if (l.startsWith("#")) return "Go to the entry →"; return "Where it is taught →"; };
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const groups = {};
for (const t of T) { const L = t[0].replace(/<[^>]+>/g, '')[0].toUpperCase(); (groups[L] = groups[L] || []).push(t); }
const letters = Object.keys(groups);
let body = '';
for (const L of letters) {
  body += `\n<section id="letter-${L.toLowerCase()}">\n  <h2>${L}</h2>\n  <dl class="gloss">\n`;
  for (const [term, def, link] of groups[L]) { const labs = usedIn(term); body += `    <dt id="${slug(term)}">${term}</dt>\n    <dd>${def} <a href="${link}">${where(link)}</a>${labs.length ? `<span class="used-in">Used in: ${labs.map(([f, n]) => `<a href="labs/${f}.html">${n}</a>`).join(', ')}</span>` : ''}</dd>\n`; }
  body += '  </dl>\n</section>\n';
}
const ids = T.map(t => slug(t[0])); const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
if (dup.length) throw new Error('duplicate terms: ' + dup);
let html = fs.readFileSync('tools/glossary.template.html', 'utf8')
  .replace('<!--BODY-->', body).replace('<!--COUNT-->', T.length)
  .replace('<!--LETTERS-->', letters.map(L => `<a href="#letter-${L.toLowerCase()}">${L}</a>`).join(''));
fs.writeFileSync('glossary.html', html);
console.log('glossary.html rebuilt with', T.length, 'terms');
