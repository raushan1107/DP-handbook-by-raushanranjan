// Builds concept-map.html from tools/concept-map-data.js and tools/glossary-terms.json.
// Run: node tools/build-concept-map.js
const fs = require('fs');
const fams = require('./concept-map-data.js');
const G = Object.fromEntries(JSON.parse(fs.readFileSync('tools/glossary-terms.json', 'utf8')).map(t => [t[0], t]));
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esc = s => s.replace(/&(?!amp;|lt;|gt;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Link label: the section's own number and title, read from the target page (e.g. "01.2 · Data, information, knowledge, decision").
const sectionLabel = href => {
  const [file, id] = href.split('#'); if (file.includes('capstone')) return 'Capstone'; if (!id || !fs.existsSync(file)) return 'Where it is taught';
  const s = fs.readFileSync(file, 'utf8'), at = s.indexOf(`id="${id}"`); if (at < 0) return 'Where it is taught';
  const near = s.slice(s.lastIndexOf('<', at), at + 600);
  const h = near.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/) || near.match(/<span class="ex-num">([\s\S]*?)<\/span>/);
  if (!h) return 'Where it is taught';
  const num = (h[1].match(/<span class="sec-num">([^<]*)<\/span>/) || [])[1];
  const title = h[1].replace(/<span class="sec-num">[^<]*<\/span>/, '').replace(/<[^>]+>/g, '').trim();
  const m = file.match(/(?:modules\/(\d\d)|labs\/lab-(\d\d))-?/);
  const where = /^\d\d\./.test(num || '') ? '' : m && m[2] ? `Lab ${m[2]} · ` : m && m[1] ? `Chapter ${m[1]} · ` : file.includes('cheat') ? 'SQL cheat sheet · ' : file === 'labs.html' ? 'Workbench · ' : '';
  return where + (num && /^\d\d\./.test(num) ? `${num} · ` : '') + title;
};
let total = 0; const missing = [];
const icon = { green: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12h4M11.5 12l5-5M11.5 12l5 5"/>', blue: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/>', teal: '<path d="M4 6h5v5H4zM15 13h5v5h-5zM9 8.5h3a2 2 0 0 1 2 2V13"/>', violet: '<path d="M3 6h18M3 12h18M3 18h18M9 6v12"/>', accent: '<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9z"/>', amber: '<path d="M8 3H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2M16 3h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/>', rose: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>' };
const tone = t => `--tone:var(--${t});--tone-soft:var(--${t}-soft)`;
let tree = '';
for (const f of fams) {
  const n = f.groups.reduce((a, g) => a + g[2].length, 0); total += n;
  tree += `<li class="tn-branch lvl1" id="t-${f.id}" style="${tone(f.tone)}"><details open>
  <summary><span class="tn-plus" aria-hidden="true"></span><span class="tn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon[f.tone]}</svg></span><span class="tn-name">${f.name}</span><span class="tn-hint">${f.q} · ${f.ch}</span><span class="tn-count" title="${n} concepts">${n}</span></summary>
  <ul class="tree">\n`;
  for (const [gname, ghint, items] of f.groups) {
    tree += `  <li class="tn-branch lvl2"><details>
    <summary><span class="tn-plus" aria-hidden="true"></span><span class="tn-name">${gname}</span><span class="tn-hint">${ghint}</span><span class="tn-count">${items.length}</span></summary>
    <ul class="tree">\n`;
    for (const [term, hint, ex] of items) {
      const g = G[term]; if (!g) { missing.push(term); continue; }
      tree += `<li class="tn-leaf" id="c-${slug(term)}"><details>
  <summary><span class="tn-plus" aria-hidden="true"></span><span class="tn-dot"></span><span class="tn-name">${term}</span><span class="tn-hint">${hint}</span></summary>
  <div class="tn-card">
    <p class="tn-what">${g[1]}</p>
    <div class="tn-rows"><div class="tn-row use"><b>At Kettle &amp; Co.</b>${esc(ex)}</div></div>
    <div class="tn-links"><a class="tn-link" href="${g[2]}">${sectionLabel(g[2])} →</a><a class="tn-link" href="glossary.html#${slug(term)}">Glossary →</a></div>
  </div>
</details></li>\n`;
    }
    tree += '    </ul>\n  </details></li>\n';
  }
  tree += '  </ul>\n</details></li>\n';
}
if (missing.length) throw new Error('Not in glossary: ' + missing.join(', '));
// Map 1: family overview figure
const colW = 160, gap = 8, x0 = 12, W = x0 * 2 + fams.length * colW + (fams.length - 1) * gap, mid = W / 2;
let fam = `<rect class="b-accent" x="${mid - 120}" y="10" width="240" height="48" rx="12"/><text x="${mid}" y="40" text-anchor="middle" class="t-head" font-size="18">Working with data</text>
<path class="ln" d="M${mid} 58 V78 H${x0 + colW / 2} M${mid} 78 H${x0 + (fams.length - 1) * (colW + gap) + colW / 2}"/>`;
fams.forEach((f, i) => {
  const x = x0 + i * (colW + gap), cx = x + colW / 2; let y = 152;
  fam += `<path class="ln" d="M${cx} 78 V96"/><a href="#t-${f.id}"><rect class="b-${f.tone}" x="${x}" y="96" width="${colW}" height="44" rx="10"/><text x="${cx}" y="${f.label.length > 1 ? 114 : 123}" text-anchor="middle" class="t-head" font-size="13">${f.label[0]}</text>${f.label[1] ? `<text x="${cx}" y="131" text-anchor="middle" class="t-head" font-size="13">${f.label[1]}</text>` : ""}</a>
<text x="${cx}" y="${y}" text-anchor="middle" class="t-mono t-muted" font-size="10">${f.ch.toUpperCase()}</text>`;
  y += 16;
  for (const [gname, , items] of f.groups) {
    y += 8; fam += `<rect class="b-surface" x="${x + 4}" y="${y}" width="${colW - 8}" height="34" rx="7"/><text x="${x + 12}" y="${y + 15}" font-size="11.5" font-weight="600">${gname}</text><text x="${x + 12}" y="${y + 28}" class="t-muted" font-size="10.5">${items.length} concepts</text>`;
    y += 34;
  }
});
const famH = 152 + 16 + Math.max(...fams.map(f => f.groups.length)) * 42 + 20;
// Map 3: learning sequence
const seq = [['00', 'Before you begin', 'soft'], ['01', 'What is data?', 'blue'], ['02', 'Workloads & roles', 'teal'], ['03', 'Relational & SQL', 'violet'], ['04', 'Relational on Azure', 'accent'], ['05', 'Non-relational', 'amber'], ['06', 'Analytics', 'rose'], ['07', 'Connected', 'green'], ['08', 'Visualising', 'rose'], ['09', 'Beyond DP-900', 'green']];
let sq = '<defs><marker id="seqA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arrow-fill"/></marker></defs>';
seq.forEach(([n, t, c], i) => { const x = 10 + i * 110; sq += `<rect class="b-${c}" x="${x}" y="40" width="96" height="70" rx="10"/><text x="${x + 48}" y="66" text-anchor="middle" class="t-mono t-muted" font-size="11">CH ${n}</text><text x="${x + 48}" y="88" text-anchor="middle" font-size="11.5" font-weight="600">${t.split(' ').slice(0, 2).join(' ')}</text><text x="${x + 48}" y="102" text-anchor="middle" font-size="11.5" font-weight="600">${t.split(' ').slice(2).join(' ')}</text>`; if (i) sq += `<path class="ln" d="M${x - 14} 75 H${x - 2}" marker-end="url(#seqA)"/>`; });
const deps = [[1, 3, 'file formats → tables'], [2, 6, 'OLAP → warehouses'], [3, 8, 'joins → models'], [5, 6, 'lake storage → lakehouse'], [4, 7, 'every store → one app']];
deps.forEach(([a, b, l], i) => { const xa = 58 + a * 110, xb = 58 + b * 110, y = 140 + i * 30; sq += `<path class="ln-dash" d="M${xa} 110 V${y} H${xb} V114" marker-end="url(#seqA)"/><text x="${(xa + xb) / 2}" y="${y - 5}" text-anchor="middle" class="t-muted" font-size="11">${l}</text>`; });
const tpl = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Concept map of the Data, Decoded handbook: every data concept from what data is to analytics and Power BI, in one expandable tree linked to the chapters and glossary.">
<meta name="author" content="Raushan Ranjan">
<meta name="theme-color" content="#0b6a8f">
<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
<title>Concept Map | Data, Decoded</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body data-base="." data-page="keep">
<!-- Generated by tools/build-concept-map.js. Edit tools/concept-map-data.js, then regenerate. -->
<div id="site-header"></div>
<main id="main" class="map-page">

<header class="chapter-head" style="padding-top:8px">
  <div class="crumbs"><a href="index.html">Handbook</a> / <a href="index.html#keep">Part III · Keep</a> / Concept map</div>
  <span class="eyebrow">Part III · Keep</span>
  <h1>Concept Map</h1>
  <p class="lead">Every idea in the handbook on one page and how it fits with the rest. See the whole subject in the family tree, drill from a family to a single concept in the decomposition tree, and follow the learning sequence to see what builds on what.</p>
  <div class="hero-meta"><span class="chip accent">${total} concepts</span><span class="chip">${fams.length} families</span><span class="chip">Click + to expand</span><span class="chip">Linked to chapters and glossary</span></div>
  <hr class="rule">
</header>

<div class="how-grid">
  <div class="how-item"><b>Map 1 · Family tree</b><span>The whole subject at a glance: seven families, one per part of the journey. Click a family to jump to it.</span></div>
  <div class="how-item"><b>Map 2 · Decomposition tree</b><span>Family → group → concept. Each concept opens to its definition, a Kettle &amp; Co. example and where it is taught.</span></div>
  <div class="how-item"><b>Map 3 · Learning sequence</b><span>The order of the chapters and the ideas a later chapter relies on.</span></div>
  <div class="how-item"><b>Deep links</b><span>Every concept has an address, e.g. <a href="#c-partition-key">concept-map.html#c-partition-key</a>, which opens its card directly.</span></div>
</div>

<section id="family">
  <span class="sec-num">Map 1</span>
  <h2 style="margin-top:.2em">The family tree</h2>
  <p>Read left to right: first the data itself, then what organisations do with it, then where it is stored (relational, then non-relational), and finally how it becomes decisions. One thing to know: I put Chapter 07 right after 04 and 05 because it connects their stores, but please read it after Chapter 06. Map 3 shows the reading order.</p>
  <figure class="big-figure" style="overflow-x:auto">
    <svg viewBox="0 0 ${W} ${famH}" role="img" aria-label="Family tree: seven families of concepts from data itself to analytics, including how Azure data services connect in a real app, each with its groups" style="min-width:820px;width:100%;height:auto;display:block">
${fam}
    </svg>
  </figure>
</section>

<section id="tree">
  <span class="sec-num">Map 2</span>
  <h2 style="margin-top:.2em">The decomposition tree</h2>
  <p>Open a family, then a group, then a concept for its card. Filter by a word you remember, such as <em>key</em>, <em>Parquet</em>, <em>stream</em> or <em>Cosmos</em>.</p>
  <div class="tree-tools" data-tree-tools>
    <label class="tree-search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
      <input type="search" data-tree-filter placeholder="Filter by keyword: key, Parquet, stream, Cosmos…" aria-label="Filter the tree by keyword">
    </label>
    <div class="tree-btns">
      <button type="button" data-tree-expand="branches">Show all concepts</button>
      <button type="button" data-tree-expand="all">Expand everything</button>
      <button type="button" data-tree-expand="none">Collapse</button>
    </div>
    <p class="tree-status" data-tree-status aria-live="polite"></p>
  </div>
  <div class="tn-legends">
${fams.map(f => `    <a class="tn-legend" href="#t-${f.id}" style="${tone(f.tone)}"><span class="tn-dot"></span>${f.name}</a>`).join('\n')}
  </div>
  <div class="dtree" data-tree>
    <div class="tn-root"><i class="tn-root-mark" style="font-style:normal">DD</i><div><b>Working with data</b><span>From what data is to decisions on Azure: the Data, Decoded handbook</span></div></div>
    <ul class="tree">
${tree}    </ul>
  </div>
</section>

<section id="sequence">
  <span class="sec-num">Map 3</span>
  <h2 style="margin-top:.2em">The learning sequence</h2>
  <p>Read the chapters in order. The dashed links show the ideas a later chapter relies on, so a trainer covering only part of the path knows what learners need first.</p>
  <figure class="big-figure" style="overflow-x:auto">
    <svg viewBox="0 0 1110 300" role="img" aria-label="Chapters 00 to 09 in order, with dashed links showing which earlier idea each later chapter builds on" style="min-width:820px;width:100%;height:auto;display:block">
${sq}
    </svg>
  </figure>
</section>

<nav class="page-nav" style="max-width:1100px;margin:30px auto">
  <a href="index.html"><small>Back</small>← Handbook home</a>
  <a class="next" href="glossary.html"><small>Also</small>Glossary →</a>
</nav>
</main>
<div id="site-footer"></div>
<script src="assets/js/site.js"></script>
</body>
</html>
`;
fs.writeFileSync('concept-map.html', tpl);
console.log('concept-map.html built:', total, 'concepts in', fams.length, 'families');
