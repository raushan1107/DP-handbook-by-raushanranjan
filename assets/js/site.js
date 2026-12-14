/* Data, Decoded: The Practical Data Fundamentals Handbook · Written by Raushan Ranjan (MCT) */
(() => {
  const TITLE = 'Data, Decoded';
  const GITHUB = 'https://github.com/raushan1107';
  const LINKEDIN = 'https://www.linkedin.com/in/raushanranjan/';
  const AUTHOR = 'Written by Raushan Ranjan (MCT)';
  const base = document.body.dataset.base || '.';
  const current = document.body.dataset.page || '';

  /* ---- theme ---- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  const savedTheme = store.get('dd-theme');
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;

  /* ---- header ---- */
  const links = [
    ['Chapters', `${base}/index.html#read`, 'read'],
    ['Workbook', `${base}/labs.html`, 'practise'],
    ['Career paths', `${base}/index.html#paths`, 'paths'],
    ['Glossary', `${base}/glossary.html`, 'glossary'],
    ['<span aria-hidden="true">🎁</span> Projects', `${base}/projects.html`, 'projects', 'gift-link']
  ];
  const header = document.querySelector('#site-header');
  if (header) {
    header.outerHTML = `<a class="skip" href="#main">Skip to content</a>
<header class="topbar"><div class="topbar-inner">
  <a class="brand" href="${base}/index.html"><span class="brand-mark">DD</span><span class="brand-text"><b>${TITLE}</b><span>${AUTHOR}</span></span></a>
  <nav>${links.map(([t, h, k, c]) => `<a class="hide-sm${c ? ' ' + c : ''}" href="${h}"${c ? ' title="A little gift: Project Brewery, portfolio projects for your résumé"' : ''}${current === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
    <details class="toolkit hide-sm"><summary>Toolkit</summary><div class="toolkit-menu"><a href="${base}/setup.html">Set up your database</a><a href="${base}/practice-files.html">Practice files</a><a href="${base}/sql-cheat-sheet.html">SQL cheat sheet</a><a href="${base}/concept-map.html">Concept map</a><a href="${base}/exam-readiness.html">DP-900 readiness</a><a href="${base}/references.html">References</a></div></details>
    <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle light or dark theme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
    <button class="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </nav>
  <div class="progress"></div>
</div>
<nav class="mobile-nav" id="mobile-nav" hidden>
  <a href="${base}/index.html"${current === 'home' ? ' aria-current="page"' : ''}>Home</a>
  ${links.map(([t, h, k]) => `<a href="${h}"${current === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
  <a href="${base}/setup.html">Set up your database</a>
  <a href="${base}/practice-files.html">Practice files</a>
  <a href="${base}/concept-map.html">Concept map</a>
  <a href="${base}/sql-cheat-sheet.html">SQL cheat sheet</a>
  <a href="${base}/exam-readiness.html">DP-900 readiness</a>
  <a href="${base}/references.html">References</a>
  <a href="${LINKEDIN}" rel="author me noopener">About the author ↗</a>
</nav></header>`;
  }
  document.addEventListener('click', e => { const tk = document.querySelector('details.toolkit'); if (tk && tk.open && !tk.contains(e.target)) tk.open = false; });
  const menuBtn = document.querySelector('.menu-btn');
  const mobileNav = document.querySelector('#mobile-nav');
  const setMenu = (open) => {
    if (!menuBtn || !mobileNav) return;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn?.addEventListener('click', () => setMenu(mobileNav.hidden));
  mobileNav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 820) setMenu(false); });
  const footer = document.querySelector('#site-footer');
  if (footer) {
    footer.outerHTML = `<footer class="site-footer"><div class="inner">
  <span><b>${TITLE}</b>: the practical data fundamentals handbook · <a href="${LINKEDIN}" rel="author me noopener">${AUTHOR}</a> · <a href="${GITHUB}" rel="me noopener">GitHub</a></span>
  <span>Independent learning resource, not affiliated with or endorsed by Microsoft. Azure services, prices and exam outlines change: confirm in the official documentation.</span>
</div></footer>`;
  }

  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = isDark ? 'light' : 'dark';
    store.set('dd-theme', root.dataset.theme);
  });

  /* ---- reading progress ---- */
  const bar = document.querySelector('.progress');
  const onScroll = () => {
    const d = document.documentElement; const max = d.scrollHeight - d.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (d.scrollTop / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- figures on small screens: show a swipe hint only when the diagram is wider than the screen ---- */
  const figs = [...document.querySelectorAll('.fig, .big-figure, .ex-illus')];
  figs.forEach(f => {
    if (f.querySelector(':scope > .swipe-hint')) return;
    const hint = document.createElement('div');
    hint.className = 'swipe-hint'; hint.setAttribute('aria-hidden', 'true');
    hint.textContent = 'Swipe sideways to see the whole figure →';
    f.prepend(hint);
    f.addEventListener('scroll', () => { if (f.scrollLeft > 20) f.classList.add('swiped'); }, { passive: true });
  });
  const markScrollable = () => figs.forEach(f => f.classList.toggle('can-scroll', f.scrollWidth > f.clientWidth + 4));
  addEventListener('resize', markScrollable); addEventListener('load', markScrollable); markScrollable();

  /* ---- auto table of contents ---- */
  const page = document.querySelector('.page.has-toc');
  const sections = [...document.querySelectorAll('.content > section[id], .content > .ex[id]')];
  if (page && sections.length) {
    const label = s => {
      const h = s.querySelector('h2'); if (!h) return s.id;
      const num = h.querySelector('.sec-num')?.textContent.trim();
      const rest = [...h.childNodes].filter(n => !(n.classList && n.classList.contains('sec-num'))).map(n => n.textContent).join('');
      return ((num ? num + ' ' : '') + rest).replace(/\s+/g, ' ').trim();
    };
    const aside = document.createElement('aside');
    aside.className = 'toc-side';
    aside.innerHTML = `<div class="toc-title">${page.dataset.tocTitle || 'In this chapter'}</div>` +
      sections.map(s => `<a href="#${s.id}">${label(s)}</a>`).join('');
    page.prepend(aside);
    const inline = document.querySelector('.toc-inline[data-auto]');
    if (inline) inline.innerHTML = `<b>${page.dataset.tocTitle || 'In this chapter'}</b><ol>${sections.map(s => `<li><a href="#${s.id}">${label(s).replace(/^\d+(\.\d+)?\s*/, '')}</a></li>`).join('')}</ol>`;
    const map = new Map(sections.map(s => [s, aside.querySelector(`a[href="#${s.id}"]`)]));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { aside.querySelectorAll('a').forEach(a => a.classList.remove('active')); map.get(e.target)?.classList.add('active'); }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      sections.forEach(s => io.observe(s));
    }
  }

  /* ---- clipboard ---- */
  const copyText = async (text, btn, doneLabel = 'Copied') => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) { /* ignore */ } ta.remove();
    }
    const old = btn.textContent; btn.textContent = doneLabel; btn.classList.add('done');
    setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1400);
  };
  // Prompt copy. data-with-doc="id-of-doc-pre" appends the practice document underneath.
  document.querySelectorAll('.copy-btn').forEach(btn => btn.addEventListener('click', () => {
    const pre = btn.closest('.prompt')?.querySelector('pre');
    // Command blocks: leave out prompt symbols (.p) and printed output (.o) so only the commands are copied.
    let text = btn.dataset.copy || '';
    if (pre) { const c = pre.cloneNode(true); c.querySelectorAll('.p, .o').forEach(x => x.remove());
      text = c.textContent.split('\n').map(l => l.replace(/\s+$/, '')).filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n').trim(); }
    // Comma-separated ids allowed; a pre's data-doc-label becomes a heading line, e.g. "SOURCE THREAD:".
    if (btn.dataset.withDoc) {
      btn.dataset.withDoc.split(',').map(s => s.trim()).filter(Boolean).forEach(id => {
        const doc = document.getElementById(id);
        if (!doc) return;
        const label = doc.dataset.docLabel ? doc.dataset.docLabel + '\n' : '';
        text += '\n\n' + label + '"""\n' + doc.innerText.trim() + '\n"""';
      });
    }
    copyText(text, btn);
  }));
  document.querySelectorAll('.doc-copy').forEach(btn => btn.addEventListener('click', () => {
    const pre = btn.closest('.doc')?.querySelector('pre');
    if (pre) copyText(pre.innerText.trim(), btn);
  }));

  /* ---- route tabs ----
     Two choices are remembered and kept in step across every tab group on every page:
     the operating system (Windows / macOS / Linux) and the database (SQL Server / PostgreSQL / MySQL).
     Other choice tabs (clean-up, account, route) always open on their first tab. Tab groups may be nested. */
  /* every remembered choice a tab label names: [['engine','postgresql']] or [['os','macos'],['os','linux']] */
  const kindsOf = s => {
    const out = []; s = s || '';
    for (const m of s.matchAll(/\b(sql server|postgresql|postgres|mysql)\b/gi)) { const v = m[1].toLowerCase(); out.push(['engine', v === 'sql server' ? 'sqlserver' : v.startsWith('postgres') ? 'postgresql' : 'mysql']); }
    if (!out.length) for (const m of s.matchAll(/\b(windows|macos|mac|linux)\b/gi)) { const v = m[1].toLowerCase(); out.push(['os', v === 'mac' ? 'macos' : v]); }
    return out;
  };
  const groups = [];
  let userClick = true;
  document.querySelectorAll('.routes').forEach((box, bi) => {
    const tabs = [...box.querySelectorAll(':scope > [role="tablist"] > [role="tab"]')];
    const panels = [...box.querySelectorAll(':scope > [role="tabpanel"]')];
    const select = i => tabs.forEach((x, j) => { x.setAttribute('aria-selected', String(j === i)); if (panels[j]) panels[j].hidden = j !== i; });
    const find = (kind, val) => tabs.findIndex(x => kindsOf(x.textContent).some(([k, v]) => k === kind && v === val));
    groups.push({ tabs, select, find });
    tabs.forEach((t, i) => {
      t.id = t.id || `rt-${bi}-${i}`; panels[i]?.setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', () => {
        select(i);
        const ks = kindsOf(t.textContent);
        /* remember only an unambiguous choice (a 'macOS / Linux' tab doesn't say which one you use) */
        if (ks.length !== 1 || !userClick) return;
        const [kind, val] = ks[0];
        store.set(`dd-${kind}`, val);
        groups.forEach(g => { if (g.tabs === tabs) return; const j = g.find(kind, val); if (j >= 0) g.select(j); });
      });
    });
    let pick = -1;
    for (const kind of ['engine', 'os']) { const v = store.get(`dd-${kind}`); if (v && pick < 0) pick = find(kind, v); }
    userClick = false; select(pick >= 0 ? pick : 0); userClick = true;
  });

  /* ---- quizzes ---- */
  document.querySelectorAll('.quiz').forEach(q => q.addEventListener('click', e => {
    const opt = e.target.closest('.quiz-option'); if (!opt) return;
    q.querySelectorAll('.quiz-option').forEach(x => x.classList.remove('right', 'wrong'));
    const ok = opt.dataset.correct === 'true';
    opt.classList.add(ok ? 'right' : 'wrong');
    const fb = q.querySelector('.quiz-feedback');
    if (fb) fb.textContent = (ok ? 'Correct. ' : 'Not quite. ') + (opt.dataset.why || '');
  }));

  /* ---- concept map tree: filter, expand, collapse ---- */
  document.querySelectorAll('[data-tree]').forEach(tree => {
    const tools = document.querySelector('[data-tree-tools]');
    const input = tools?.querySelector('[data-tree-filter]');
    const status = tools?.querySelector('[data-tree-status]');
    const items = [...tree.querySelectorAll('li')];
    const setOpen = (mode) => {
      tree.querySelectorAll('details').forEach(d => {
        const li = d.parentElement;
        if (mode === 'none') d.open = false;
        else if (mode === 'all') d.open = true;
        else d.open = !li.classList.contains('tn-leaf'); // branches: open everything except leaf cards
      });
    };
    tools?.querySelectorAll('[data-tree-expand]').forEach(b => b.addEventListener('click', () => {
      if (input) { input.value = ''; applyFilter(''); }
      setOpen(b.dataset.treeExpand);
    }));
    const applyFilter = (q) => {
      q = q.trim().toLowerCase();
      items.forEach(li => li.classList.remove('tn-hide', 'tn-hit'));
      if (!q) { if (status) status.textContent = ''; return; }
      let hits = 0;
      items.filter(li => li.classList.contains('tn-leaf')).forEach(li => {
        const match = li.textContent.toLowerCase().includes(q);
        if (match) {
          hits++; li.classList.add('tn-hit');
          let p = li.parentElement;
          while (p && p !== tree) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
        }
      });
      items.forEach(li => {
        if (!li.classList.contains('tn-leaf')) {
          const anyHit = li.querySelector('li.tn-hit') || li.querySelector(':scope > details > summary')?.textContent.toLowerCase().includes(q);
          if (!anyHit) li.classList.add('tn-hide');
        } else if (!li.classList.contains('tn-hit')) {
          const parentBranchHit = li.closest('li:not(.tn-leaf)')?.querySelector(':scope > details > summary')?.textContent.toLowerCase().includes(q);
          if (!parentBranchHit) li.classList.add('tn-hide');
        }
      });
      if (status) status.textContent = hits ? `${hits} matching ${hits === 1 ? 'concept' : 'concepts'}` : 'No concepts match. Try a shorter word.';
    };
    input?.addEventListener('input', () => applyFilter(input.value));
    // open a leaf when arriving via #anchor
    const openHash = () => {
      const el = location.hash && document.getElementById(location.hash.slice(1));
      if (el && tree.contains(el)) {
        let p = el; while (p && p !== tree) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
        el.querySelector(':scope > details')?.setAttribute('open', '');
      }
    };
    addEventListener('hashchange', openHash); openHash();
  });

  /* ---- persistent checklists ---- */
  document.querySelectorAll('.persist-check').forEach((box, i) => {
    const key = box.dataset.key ? `dd-check:${box.dataset.key}` : `dd-check-${location.pathname}-${i}`;
    const oldKey = `dd-check-${location.pathname}-${i}`; /* ticks saved before data-keys existed */
    if (box.dataset.key && store.get(key) == null && store.get(oldKey) != null) store.set(key, store.get(oldKey));
    box.checked = store.get(key) === '1';
    box.addEventListener('change', () => store.set(key, box.checked ? '1' : '0'));
  });
  /* ---- workbook: tick off each exercise, see progress per lab (saved in this browser only) ---- */
  const labSlug = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  const doneKey = (lab, id) => `dd-done:${lab}:${id}`;
  /* Lab 08 exercises were renamed ex-7-N → ex-8-N (December 2026): carry old ticks over once */
  for (let n = 1; n <= 7; n++) { const o = store.get(`dd-done:lab-08:ex-7-${n}`); if (o != null && store.get(`dd-done:lab-08:ex-8-${n}`) == null) store.set(`dd-done:lab-08:ex-8-${n}`, o); }
  const exercises = current === 'practise' ? [...document.querySelectorAll('section.ex[id]')] : [];
  if (exercises.length) {
    const meta = document.querySelector('.chapter-head .hero-meta');
    const chip = document.createElement('span');
    chip.className = 'chip lab-progress';
    chip.setAttribute('aria-live', 'polite');
    meta?.appendChild(chip);
    const refresh = () => {
      const n = exercises.filter(ex => store.get(doneKey(labSlug, ex.id)) === '1').length;
      chip.textContent = n === exercises.length ? `All ${n} exercises done ✓` : `${n} of ${exercises.length} exercises done`;
      chip.classList.toggle('is-complete', n === exercises.length);
    };
    exercises.forEach(ex => {
      const name = ex.querySelector('.ex-num')?.textContent.split('·')[0].trim() || 'this exercise';
      const label = document.createElement('label');
      label.className = 'done-toggle';
      label.innerHTML = `<input type="checkbox"> <span>I have finished ${name} and my result matches the expected one</span>`;
      const box = label.querySelector('input');
      box.checked = store.get(doneKey(labSlug, ex.id)) === '1';
      label.classList.toggle('is-done', box.checked);
      box.addEventListener('change', () => { store.set(doneKey(labSlug, ex.id), box.checked ? '1' : '0'); label.classList.toggle('is-done', box.checked); refresh(); });
      (ex.querySelector('.ex-body') || ex).appendChild(label);
    });
    refresh();
  }
  /* labs hub: <div class="lab-meter" data-lab="lab-03" data-exercises="ex-3-1 ex-3-2 …"> */
  document.querySelectorAll('.lab-meter[data-lab]').forEach(m => {
    const ids = (m.dataset.exercises || '').split(/\s+/).filter(Boolean);
    const n = ids.filter(id => store.get(doneKey(m.dataset.lab, id)) === '1').length;
    m.innerHTML = `<span>${n ? (n === ids.length ? 'Finished ✓' : `${n} of ${ids.length} exercises done`) : `${ids.length} exercises · not started`}</span><div class="bar"><i style="width:${ids.length ? Math.round(100 * n / ids.length) : 0}%"></i></div>`;
  });
  /* labs hub: "Continue where you left off" goes to the first unticked exercise, once anything is ticked */
  const cont = document.querySelector('[data-continue]');
  if (cont) {
    const meters = [...document.querySelectorAll('.lab-meter[data-lab]')];
    const all = meters.flatMap(m => (m.dataset.exercises || '').split(/\s+/).filter(Boolean).map(id => [m.dataset.lab, id]));
    const next = all.find(([lab, id]) => store.get(doneKey(lab, id)) !== '1');
    if (next && all.some(([lab, id]) => store.get(doneKey(lab, id)) === '1')) {
      cont.href = `${base}/labs/${next[0]}.html#${next[1]}`;
      cont.hidden = false;
    }
  }

  /* ---- glossary: live search ---- */
  const glossInput = document.querySelector('[data-gloss-filter]');
  if (glossInput) {
    const status = document.querySelector('[data-gloss-status]');
    const terms = [...document.querySelectorAll('.gloss dt')];
    const total = terms.length;
    const run = () => {
      const q = glossInput.value.trim().toLowerCase();
      let hits = 0;
      terms.forEach(dt => {
        const dd = dt.nextElementSibling;
        const hit = !q || (dt.textContent + ' ' + (dd?.textContent || '')).toLowerCase().includes(q);
        dt.hidden = !hit; if (dd) dd.hidden = !hit; if (hit) hits++;
      });
      document.querySelectorAll('.gloss').forEach(dl => { const sec = dl.closest('section'); if (sec) sec.hidden = ![...dl.querySelectorAll('dt')].some(d => !d.hidden); });
      if (status) status.textContent = q ? (hits ? `${hits} of ${total} terms match` : 'No terms match. Try a shorter word.') : `${total} terms`;
    };
    glossInput.addEventListener('input', run);
    run();
  }

})();
