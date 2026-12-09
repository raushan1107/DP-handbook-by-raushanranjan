// Site checks: missing files and anchors, duplicate ids, undefined SVG markers, unbalanced tags,
// content SVGs without aria-label.  Run from the repo root: node tools/check-site.js
const fs = require('fs'), path = require('path');
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html'))
  .concat(...['modules', 'labs'].map(d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.html')).map(f => d + '/' + f) : []));
const idsOf = p => [...fs.readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const ids = Object.fromEntries(pages.map(p => [p, idsOf(p)]));
let problems = 0; const seen = new Map(); const bad = (...a) => { const k = a.join(' '); if (!seen.has(k)) problems++; seen.set(k, (seen.get(k) || 0) + 1); };
for (const p of pages) {
  const s = fs.readFileSync(p, 'utf8');
  const dup = ids[p].filter((x, i, a) => a.indexOf(x) !== i); if (dup.length) bad(p, 'duplicate ids', [...new Set(dup)].join(' '));
  for (const m of s.matchAll(/(?:href|src)="([^"#:]*)(#[^"]*)?"/g)) {
    const [, u, h] = m; if (!u && !h) continue;
    const target = u ? path.posix.normalize(path.posix.join(path.posix.dirname(p), u)) : p;
    if (u && !fs.existsSync(target)) { bad(p, 'missing file', u); continue; }
    if (h && h.length > 1 && target.endsWith('.html') && !(ids[target] || idsOf(target)).includes(h.slice(1))) bad(p, 'missing anchor', (u || '') + h);
  }
  for (const m of s.matchAll(/url\(#([^)]+)\)/g)) if (!ids[p].includes(m[1])) bad(p, 'undefined marker', m[1]);
  for (const t of ['div', 'section', 'svg', 'figure', 'table', 'details', 'article', 'g', 'ul', 'ol', 'pre', 'nav', 'main'])
  { const o = (s.match(new RegExp('<' + t + '[\\s>]', 'g')) || []).length, c = (s.match(new RegExp('</' + t + '>', 'g')) || []).length; if (o !== c) bad(p, 'unbalanced <' + t + '>', o, c); }
  const unl = [...s.matchAll(/<svg (?![^>]*aria-label)[^>]*viewBox="0 0 (\d+) /g)].filter(m => +m[1] > 40).length;
  if (unl) bad(p, unl + ' content SVG(s) without aria-label');
  const figs = (s.match(/<figure/g) || []).length, svgs = (s.match(/<svg /g) || []).length;
  console.log(p.padEnd(36), String(Math.round(s.length / 1024)).padStart(4) + ' KB', 'svg', String(svgs).padStart(3), 'figures', figs);
}
for (const [k, n] of seen) console.log('  ✗', k + (n > 1 ? '  (x' + n + ')' : ''));
console.log(problems ? `\n${problems} problem(s)` : '\nNo problems found');
process.exitCode = problems ? 1 : 0;
