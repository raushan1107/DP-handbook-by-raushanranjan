// Checks that a prose-only rewrite left the "hard" content untouched.
// Usage: node tools/voice-guard.js <original.html> <edited.html>
// Compares, in order: every <svg>…</svg>, every <pre>…</pre>, every <code>…</code>, every id="…",
// every href="…", every data-correct attribute, and the numbers inside <table> cells.
const fs = require('fs');
const [a, b] = process.argv.slice(2).map(f => fs.readFileSync(f, 'utf8'));
const grab = (s, re) => [...s.matchAll(re)].map(m => m[0]);
const tableNums = s => grab(s, /<table[\s\S]*?<\/table>/g).map(t => (t.replace(/<[^>]+>/g, ' ').match(/\d[\d,.]*/g) || []).join(' '));
const checks = {
  svg: s => grab(s, /<svg[\s\S]*?<\/svg>/g),
  pre: s => grab(s, /<pre[\s\S]*?<\/pre>/g),
  code: s => grab(s, /<code>[\s\S]*?<\/code>/g).sort(),
  ids: s => grab(s, /\sid="[^"]+"/g),
  hrefs: s => grab(s, /href="[^"]+"/g).sort(),
  answers: s => grab(s, /data-correct="[^"]+"/g),
  tableNumbers: s => tableNums(s),
};
let bad = 0;
for (const [name, f] of Object.entries(checks)) {
  const x = f(a), y = f(b);
  if (name === 'code' || name === 'hrefs') {           // added code/links are fine; removed ones are not
    const ys = new Set(y); const lost = x.filter(v => !ys.has(v));
    if (lost.length) { bad++; console.log(`✗ ${name}: ${lost.length} removed, e.g.`, lost.slice(0, 3)); }
    continue;
  }
  if (x.length !== y.length) { bad++; console.log(`✗ ${name}: count ${x.length} → ${y.length}`); continue; }
  const diff = x.findIndex((v, i) => v !== y[i]);
  if (diff >= 0) { bad++; console.log(`✗ ${name}: #${diff + 1} changed:\n  was: ${x[diff].slice(0, 160)}\n  now: ${y[diff].slice(0, 160)}`); }
}
console.log(bad ? `${bad} guard failure(s)` : '✓ guard passed: diagrams, commands, code, ids, links, answers and table numbers intact');
process.exitCode = bad ? 1 : 0;
