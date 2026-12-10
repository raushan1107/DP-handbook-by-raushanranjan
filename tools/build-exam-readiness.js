// Builds exam-readiness.html. Run: node tools/build-exam-readiness.js
const fs = require('fs');
const M = (n, id) => `modules/0${n}-${['', 'what-is-data', 'core-concepts', 'relational-sql', 'relational-azure', 'non-relational-azure', 'analytics', 'azure-data-services', 'visualising-data'][n]}.html#${id}`;
const areas = [
 ['core', 'Describe core data concepts', 'accent', '25–30%', [
  ['Tell structured, semi-structured and unstructured data apart, with an example of each.', M(1, 'shapes')],
  ['Name common file formats (CSV, JSON, XML, Parquet) and say when each fits.', M(1, 'formats')],
  ['Explain the difference between a file store and a database, and what a DBMS does.', M(2, 'stores')],
  ['Describe a transactional (OLTP) workload and what ACID guarantees.', M(2, 'oltp')],
  ['Describe an analytical (OLAP) workload and why it is kept apart from OLTP.', M(2, 'olap')],
  ['Explain batch versus streaming processing, and what a window is.', M(2, 'batch-stream')],
  ['Describe the jobs of a database administrator, a data engineer and a data analyst.', M(2, 'roles')]]],
 ['relational', 'Identify considerations for relational data on Azure', 'teal', '20–25%', [
  ['Explain tables, rows, columns, primary keys and foreign keys.', M(3, 'tables-keys')],
  ['Explain what normalisation is for, and when denormalising helps.', M(3, 'normalisation')],
  ['Recognise DDL, DML and DCL statements and read a simple SELECT with a join.', M(3, 'sql-intro')],
  ['Describe views, indexes and stored procedures.', M(3, 'objects')],
  ['Compare SQL Server on Azure VMs, Azure SQL Managed Instance and Azure SQL Database.', M(4, 'azure-sql')],
  ['Name the managed open-source databases: Azure Database for PostgreSQL and for MySQL.', M(4, 'open-source')],
  ['Describe how Azure SQL is secured and protected (firewall, Entra ID, encryption, backups).', M(4, 'security')],
  ['Choose the right store for a real need (Azure SQL, PostgreSQL, MySQL, Cosmos DB, Blob Storage or a cache) and say why.', M(7, 'choose')]]],
 ['nonrelational', 'Describe considerations for working with non-relational data on Azure', 'violet', '15–20%', [
  ['Describe key-value, document, column-family and graph data models.', M(5, 'models')],
  ['Describe Azure Blob Storage, its containers and access tiers.', M(5, 'blob')],
  ['Explain what Azure Data Lake Storage Gen2 adds (hierarchical namespace).', M(5, 'adls')],
  ['Describe Azure Files and Azure Table storage and when to use them.', M(5, 'files-tables')],
  ['Describe Azure Cosmos DB, its APIs, partition keys and request units.', M(5, 'cosmos')],
  ['Explain where Blob Storage, Cosmos DB and a cache each fit inside one working app.', M(7, 'workflow-order')]]],
 ['analytics', 'Describe an analytics workload', 'amber', '25–30%', [
  ['Describe the parts of a large-scale analytics solution, from ingestion to visualisation.', M(6, 'architecture')],
  ['Explain data warehouses, star schemas, facts and dimensions.', M(6, 'warehouse')],
  ['Explain data lakes, the lakehouse and Delta Lake.', M(6, 'lakehouse')],
  ['Describe Microsoft Fabric, OneLake and its main workloads.', M(6, 'fabric')],
  ['Describe Azure Databricks and how it relates to Fabric.', M(6, 'databricks-synapse')],
  ['Describe real-time analytics on Azure and in Fabric.', M(6, 'real-time')],
  ['Describe Power BI: data models, measures, reports and dashboards.', M(8, 'powerbi')],
  ['Choose a suitable chart for a question and spot a misleading one.', M(8, 'choose')],
  ['Tell apart the services that move data: Event Hubs, IoT Hub, Stream Analytics, Data Factory, Synapse Link and Fabric mirroring.', M(7, 'confusing-pairs')]]],
];
// Stable tick keys: area + chapter + section, so adding a line later never shifts saved ticks.
const keyOf = (area, href) => area + '-' + href.replace(/^modules\/0(\d)-[^#]*#/, 'ch$1-');
const allKeys = areas.flatMap(([id, , , , items]) => items.map(([, h]) => keyOf(id, h)));
if (new Set(allKeys).size !== allKeys.length) throw new Error('Duplicate data-key in exam-readiness');
// Lab meters: copied from the lab cards on labs.html, so both pages always use the same exercise ids.
const meters = Object.fromEntries([...fs.readFileSync('labs.html', 'utf8').matchAll(/<div class="lab-meter" data-lab="([^"]+)" data-exercises="([^"]+)"><\/div>/g)].map(m => [m[1], m[0]]));
let body = '';
for (const [id, name, tone, w, items] of areas) {
  body += `
<section id="${id}">
  <h2>${name}</h2>
  <p class="muted">Weight in the study guide at the time of writing: ${w}. Check the current study guide.</p>
  <ul class="checklist">
${items.map(([t, href]) => `    <li><label><input type="checkbox" class="persist-check" data-key="${keyOf(id, href)}"><span>I can ${t[0].toLowerCase() + t.slice(1)} <a href="${href}">Revise →</a></span></label></li>`).join('\n')}
  </ul>
</section>
`;
}
const labs = [['labs/lab-01.html', 'Lab 01 · Meet Kettle & Co.\'s Data'], ['labs/lab-02.html', 'Lab 02 · Workloads in Practice'], ['labs/lab-03.html', 'Lab 03 · Build Kettle & Co.\'s Database'], ['labs/lab-04.html', 'Lab 04 · Kettle & Co. in Azure SQL Database'], ['labs/lab-05.html', 'Lab 05 · Files, Lakes and Documents in Azure'], ['labs/lab-06.html', 'Lab 06 · Build a Mini Lakehouse'], ['labs/lab-07.html', 'Lab 07 · The Architect’s Desk'], ['labs/lab-08.html', 'Lab 08 · Kettle & Co. Sales Report in Power BI']];
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="DP-900 readiness checklist: every Azure Data Fundamentals skill area as an I-can statement linked to the chapter that teaches it, plus the labs to complete and how to prepare.">
<meta name="author" content="Raushan Ranjan">
<meta name="theme-color" content="#0b6a8f">
<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
<title>DP-900 Readiness Checklist | Data, Decoded</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body data-base="." data-page="keep">
<!-- Generated by tools/build-exam-readiness.js -->
<div id="site-header"></div>
<main id="main">
<div class="page has-toc" data-toc-title="Readiness checklist">
<article class="content">

<header class="chapter-head">
  <div class="crumbs"><a href="index.html">Handbook</a> / <a href="index.html#keep">Part III · Keep</a> / DP-900 readiness</div>
  <span class="eyebrow">Part III · Keep</span>
  <h1>DP-900 Readiness Checklist</h1>
  <p class="lead">Tick a line only when you could explain it out loud to a friend, with a Kettle &amp; Co. example, without looking. Every line links to the section that teaches it. Ticks are saved in this browser.</p>
  <div class="hero-meta"><span class="chip accent">${areas.reduce((a, x) => a + x[4].length, 0)} skills</span><span class="chip">4 skill areas</span><span class="chip">8 labs + capstone</span></div>
  <hr class="rule">
</header>

<section id="how">
  <h2>How to use it</h2>
  <figure class="fig scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Three passes: tick what you can explain, revise the unticked lines, then take the free official practice assessment">
      <defs><marker id="er1a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arrow-fill"/></marker></defs>
      <g font-size="13">
        <rect class="b-accent" x="10" y="20" width="210" height="70" rx="12"/><text x="26" y="48" font-weight="600">1 · Tick honestly</text><text x="26" y="70" class="t-muted" font-size="12">only what you can explain</text>
        <rect class="b-teal" x="255" y="20" width="210" height="70" rx="12"/><text x="271" y="48" font-weight="600">2 · Revise the gaps</text><text x="271" y="70" class="t-muted" font-size="12">follow each Revise → link</text>
        <rect class="b-amber" x="500" y="20" width="210" height="70" rx="12"/><text x="516" y="48" font-weight="600">3 · Practice assessment</text><text x="516" y="70" class="t-muted" font-size="12">free, on Microsoft Learn</text>
      </g>
      <path class="ln" d="M220 55 H251" marker-end="url(#er1a)"/><path class="ln" d="M465 55 H496" marker-end="url(#er1a)"/>
    </svg>
  </figure>
  <div class="block tip"><div class="bh">The exam changes; the ideas do not</div><p>This list follows the four skill areas of the DP-900 study guide at the time of writing. Before you book, compare it with the current <a href="https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-900" rel="noopener">DP-900 study guide</a> and read the <a href="https://learn.microsoft.com/credentials/certifications/azure-data-fundamentals/" rel="noopener">certification page</a> for format, price in your country and the free practice assessment.</p></div>
</section>
${body}
<section id="labs">
  <h2>Hands-on evidence</h2>
  <p>Reading is not enough. Tick each lab when you have finished it and your results matched the expected ones. The bar next to each lab fills in by itself from the exercises you ticked inside that lab.</p>
  <ul class="checklist">
${labs.map(([h, t]) => { const l = h.match(/(lab-\d\d)/)[1]; return `    <li><label><input type="checkbox" class="persist-check" data-key="${l}"><span>${t.replace('&', '&amp;')} <a href="${h}">Open →</a></span></label>${meters[l] || ''}</li>`; }).join('\n')}
    <li><label><input type="checkbox" class="persist-check" data-key="capstone"><span>Capstone · Design Kettle &amp; Co.'s Data Platform <a href="labs/capstone.html">Open →</a></span></label>${meters.capstone || ''}</li>
  </ul>
</section>

<section id="exam-day">
  <h2>Before and on exam day</h2>
  <div class="grid g2">
    <div class="card t-accent"><h4>The week before</h4><ul>
      <li>Take Microsoft's free <a href="https://aka.ms/DP900-PA" rel="noopener">DP-900 practice assessment</a> and revise every topic you miss.</li>
      <li>Try the free <a href="https://go.microsoft.com/fwlink/?linkid=2226877" rel="noopener">exam sandbox</a> on Microsoft Learn (a demo of the exam screen and question types, with no real questions) so nothing about the screen surprises you.</li>
      <li>Re-read the <a href="glossary.html">glossary</a> and the <a href="concept-map.html">concept map</a>: most questions test whether you can tell two similar services apart.</li>
    </ul></div>
    <div class="card t-teal"><h4>On the day</h4><ul>
      <li>For an online exam, run the system test the day before (the exam provider's check of your camera, microphone and network), and clear your desk as the rules require.</li>
      <li>Read every option; many questions differ in a single word (<em>managed</em>, <em>real-time</em>, <em>relational</em>).</li>
      <li>Ask: is this <em>running</em> the business or <em>understanding</em> it? Is it a table, a document, a file or a stream?</li>
    </ul></div>
  </div>
  <div class="block trap"><div class="bh">Avoid exam dumps</div><p>Sites selling “real exam questions” break the exam agreement you accept, can get a certification revoked, and teach you answers instead of understanding. Everything you need is in the free official resources and in the labs here.</p></div>
</section>

<nav class="page-nav">
  <a href="concept-map.html"><small>Also</small>← Concept map</a>
  <a class="next" href="modules/09-beyond-dp900.html"><small>After the exam</small>Chapter 09 · Beyond DP-900 →</a>
</nav>

</article>
</div>
</main>
<div id="site-footer"></div>
<script src="assets/js/site.js"></script>
</body>
</html>
`;
fs.writeFileSync('exam-readiness.html', html);
console.log('exam-readiness.html built');
