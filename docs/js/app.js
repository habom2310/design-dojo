/* Design Dojo demo site: home, pattern browser, pattern pages and skill pages, routed on the hash.
   #home  #patterns  #patterns/<family>  #pattern/<key>  #skills  #<skill-slug>
   Demos come from js/skills/, words and code from docs/data/ (built out of the skills themselves). */
{
  const { skills, families, $, $$, gh, icon } = DD;
  const REPO = 'https://github.com/habom2310/design-dojo';
  const V = window.DD_V || '';
  const ORDER = [
    'motion-principles', 'icon-and-button-feedback', 'hover-depth-effects', 'gesture-and-drag-motion',
    'text-and-number-motion', 'overlay-and-loading-transitions', 'color-and-palettes', 'dark-mode-and-theming',
    'typography', 'layout-and-spacing', 'data-tables', 'dashboard-screens', 'billing-screens', 'small-screen-layouts', 'visual-polish-details', 'form-input-fields', 'ux-laws',
    'landing-page-sections', 'launch-checklist',
  ];
  const at = s => { const i = ORDER.indexOf(s.slug); return i < 0 ? 99 : i; };
  skills.sort((a, b) => at(a) - at(b));
  const bySlug = Object.fromEntries(skills.map(s => [s.slug, s]));
  const famById = Object.fromEntries(families.map(f => [f.id, f]));

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };
  const text = (s, d) => DD.data?.[s.slug]?.[d.t];

  // One flat list: every pattern, in family order
  const patterns = skills.flatMap(s => s.demos.map(d => {
    const p = text(s, d);
    const fam = famById[d.f] || families[0];
    return { key: d.key, s, d, p, fam, hook: p ? p.hook : esc(plain(d.n).split(/(?<=[.!?])\s/)[0]),
      find: plain([d.t, fam.name, s.name, d.n, p ? [p.hook, ...p.insights].join(' ') : ''].join(' ')).toLowerCase() };
  })).sort((a, b) => families.indexOf(a.fam) - families.indexOf(b.fam));
  const byKey = Object.fromEntries(patterns.map(p => [p.key, p]));
  const inFam = id => patterns.filter(p => p.fam.id === id);

  // Demo styles, one block for the live previews
  const style = document.createElement('style');
  style.textContent = DD.css.join('\n');
  document.head.appendChild(style);

  // Family pictures: plain line drawings, one accent each
  const pic = inner => `<svg viewBox="0 0 120 72" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const PICS = {
    laws: pic('<rect x="14" y="20" width="32" height="32" rx="8"/><rect x="54" y="20" width="32" height="32" rx="8"/><path class="hot" d="M118 20h-16a8 8 0 0 0-8 8v16a8 8 0 0 0 8 8h16"/>'),
    motion: pic('<path d="M16 58h88M16 58V12"/><path class="hot" d="M16 58C30 14 48 14 104 14"/><circle class="hotfill" cx="104" cy="14" r="4"/>'),
    colour: pic('<circle cx="46" cy="36" r="20"/><circle cx="74" cy="36" r="20"/><path class="hotfill" d="M60 21.700a20 20 0 0 1 0 28.600a20 20 0 0 1 0-28.600z"/>'),
    type: pic('<path d="M18 56L36 16l18 40M25 42h22"/><path class="hot" d="M96 38a11 11 0 1 0 0 12M96 30v26"/><path d="M12 62h96" stroke-dasharray="2 5"/>'),
    space: pic('<rect x="14" y="12" width="92" height="48" rx="10"/><rect x="34" y="26" width="52" height="20" rx="5"/><path class="hot" d="M60 13v12M60 47v12M15 36h18M87 36h18"/>'),
    buttons: pic('<rect x="22" y="22" width="76" height="30" rx="15"/><path class="hot" d="M50 37l7 7 14-14"/>'),
    inputs: pic('<path d="M20 18h26"/><rect class="hot" x="16" y="26" width="88" height="28" rx="8"/><path d="M28 34v12M36 40h30"/>'),
    overlays: pic('<rect x="16" y="12" width="40" height="16" rx="8"/><rect class="hot" x="16" y="34" width="62" height="30" rx="8"/><path d="M26 44h34M26 54h24"/>'),
    cards: pic('<rect x="28" y="20" width="40" height="42" rx="8" transform="rotate(-10 48 41)"/><rect class="hot" x="48" y="14" width="40" height="42" rx="8" transform="rotate(8 68 35)"/>'),
    tables: pic('<path d="M16 14h88M16 28h88M16 58h88"/><path d="M20 21h22M20 36h34M20 50h26M90 21h10M84 36h16"/><rect class="hotfill" x="76" y="47" width="24" height="6" rx="3"/>'),
    gestures: pic('<rect x="22" y="14" width="44" height="44" rx="10"/><path class="hot" d="M76 36h28M94 26l10 10-10 10"/>'),
    numbers: pic('<rect x="20" y="16" width="24" height="40" rx="6"/><rect x="48" y="16" width="24" height="40" rx="6"/><rect class="hot" x="76" y="16" width="24" height="40" rx="6"/><path d="M29 30l4-3v18M55 45h10l-9-10a5 5 0 1 1 9-4"/><path class="hot" d="M88 45V27M82 33l6-6 6 6"/>'),
    loading: pic('<circle cx="28" cy="24" r="9"/><path d="M46 20h40M46 29h24"/><rect x="18" y="42" width="84" height="18" rx="6"/><path class="hot" d="M58 64L74 38"/>'),
    dashboards: pic('<rect class="hot" x="16" y="12" width="52" height="48" rx="7"/><path class="hot" d="M26 46l9-9 7 5 14-15"/><rect x="76" y="12" width="28" height="12" rx="4"/><rect x="76" y="30" width="28" height="12" rx="4"/><rect x="76" y="48" width="28" height="12" rx="4"/>'),
    billing: pic('<rect x="26" y="8" width="68" height="56" rx="7"/><path class="hot" d="M36 22h34"/><path d="M36 36h20M74 36h10M36 45h20M74 45h10M36 54h14"/>'),
    pages: pic('<rect x="16" y="10" width="88" height="52" rx="8"/><path d="M16 22h88M34 34h52M42 42h36"/><rect class="hotfill" x="50" y="49" width="20" height="7" rx="3.500"/>'),
  };

  // ---------- live previews ----------
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    const p = byKey[e.target.dataset.key], inner = $(e.target, '.peek-in');
    inner.innerHTML = p.d.h;
    try { p.d.i?.(inner, inner); } catch (err) { console.error(p.key, err); }
    // Scale to what's actually drawn, so a lone toggle isn't a speck and a tall card still fits
    const fit = () => {
      const now = +inner.style.scale || 1, b = inner.getBoundingClientRect(), mid = b.left + b.width / 2;
      let half = 40, h = inner.offsetHeight;
      $$(inner, '*').forEach(x => { if (x.childElementCount && !x.textContent.trim()) return; const r = x.getBoundingClientRect(); if (r.width && r.width < b.width - 2) half = Math.max(half, (mid - r.left) / now, (r.right - mid) / now); else if (!x.childElementCount && r.width) half = inner.offsetWidth / 2; });
      half = Math.min(half, inner.offsetWidth / 2);
      inner.style.scale = Math.min(1.5, (e.target.clientWidth - 24) / (half * 2), (e.target.clientHeight - 24) / Math.max(1, h)).toFixed(3);
    };
    fit(); requestAnimationFrame(fit);
    new ResizeObserver(fit).observe(e.target);
    e.target.classList.add('is-in');
  }), { rootMargin: '300px' });

  const card = p => `
    <article class="pcard">
      <div class="peek" data-key="${p.key}" inert aria-hidden="true"><div class="peek-in${p.d.wide ? ' is-wide' : ''}"></div></div>
      <div class="pcard-text"><span class="cat">${esc(p.fam.name)}</span>
      <h3><a href="#pattern/${p.key}">${esc(p.d.t)}</a></h3><p>${p.hook}</p></div>
    </article>`;
  const grid = list => `<div class="pgrid">${list.map(card).join('')}</div>`;
  const famCard = f => `<a class="fam" href="#patterns/${f.id}"><span class="fam-pic">${PICS[f.id] || ''}</span><span class="fam-name">${esc(f.name)} <i>${inFam(f.id).length}</i></span><span class="fam-line">${esc(f.line)}</span></a>`;
  const layers = () => [...new Set(families.map(f => f.layer))].map(l => {
    const fs = families.filter(f => f.layer === l && inFam(f.id).length);
    return `<div class="layer"><h3 class="layer-name">${l}</h3><div class="fams">${fs.map(famCard).join('')}</div></div>`;
  }).join('');
  const skillRows = () => `<ul class="srows">${skills.map(s => `<li><a href="#${s.slug}"><b>${esc(s.name)}.</b> <span>${esc(s.tagline)}</span><i>${s.demos.length}</i></a></li>`).join('')}</ul>`;
  const copyBtn = (value, label = 'Copy') => `<button class="copy" type="button" data-copy="${esc(value)}">${label}</button>`;

  // ---------- pages ----------
  const FEATURED = ['stacked-sheet', 'swipe-cards', 'error-shake', 'glowing-border', 'hicks-law', 'matching-skeleton'];
  const SAMPLER = ['like-pop', 'rolling-digits', 'toggle-stretch', 'submit-morph'];
  const ASKS = [
    ['Make the pay button in my SwiftUI app feel premium', 'icon-and-button-feedback'],
    ['Why does this settings page look so cramped?', 'layout-and-spacing'],
    ['Add a dark theme to this dashboard', 'dark-mode-and-theming'],
    ['Check this page before I publish it', 'launch-checklist'],
  ];
  const FAQ = [
    ['Do I have to pick a skill?', 'No. Ask for what you want in plain words. Claude reads each skill\'s short description and opens the ones that fit.'],
    ['Does it work for phone apps as well as websites?', 'Yes. Each pattern has a web version in CSS and JavaScript and notes for phones, with SwiftUI, Jetpack Compose and Flutter code where a pattern needs its own. Switch between Phone and Web on any pattern to see what changes.'],
    ['Can I use one skill without the rest?', 'Yes. Copy its folder from <code>skills/</code> into <code>~/.claude/skills/</code>, or into <code>.claude/skills/</code> in one project.'],
    ['Are the numbers fixed rules?', 'No. Timings, sizes and colours are good starting points. Tune them by eye on your own screen.'],
    ['What about people who turn animations off?', 'Moving patterns come with a calmer version for the reduced motion setting. Turn it on in your system settings and the demos here follow it.'],
    ['What does it cost?', 'Nothing. It\'s open source under the MIT licence.'],
  ];

  const pages = {
    home: () => ({
      html: `
      <section class="home-hero">
        <div>
          <h1 tabindex="-1">Interface rules you can see, try and use</h1>
          <p class="lead-in">Design Dojo teaches Claude Code how good buttons, gestures, colour, type and spacing behave. Each pattern says what to do and what to avoid, and you can try it here as a phone screen or a web page.</p>
          <div class="actions">
            <a class="btn" href="#patterns">Browse ${patterns.length} patterns</a>
            <a class="btn ghost" href="#skills">See the ${skills.length} skills</a>
          </div>
        </div>
        <div class="sampler" aria-label="Four patterns to try"></div>
      </section>

      <section class="sect use">
        <div>
          <h2>Install it once, then just ask</h2>
          <p class="sub">Type these two lines in Claude Code.</p>
          <div class="cmd"><code>/plugin marketplace add habom2310/design-dojo</code>${copyBtn('/plugin marketplace add habom2310/design-dojo')}</div>
          <div class="cmd"><code>/plugin install design-dojo@design-dojo</code>${copyBtn('/plugin install design-dojo@design-dojo')}</div>
        </div>
        <ul class="asks">${ASKS.filter(a => bySlug[a[1]]).map(([q, slug]) => `<li><p>${esc(q)}</p><a href="#${slug}">${esc(bySlug[slug].name)}</a></li>`).join('')}</ul>
      </section>

      <section class="sect">
        <h2>Same page, better choices</h2>
        <p class="sub">Turn each fix on and off and watch a plain hero section get clearer. Nothing here is a new feature, only small rules applied together.</p>
        <div class="live" data-live="hero-fixes"></div>
      </section>

      <section class="sect">
        <h2>Browse by what you're building</h2>
        ${layers()}
      </section>

      <section class="sect">
        <h2>A few to start with</h2>
        ${grid(FEATURED.map(k => byKey[k]).filter(Boolean))}
        <p class="see-all"><a class="btn quiet" href="#patterns">Browse all ${patterns.length} patterns</a></p>
      </section>

      <section class="sect">
        <h2>${skills.length} skills, one subject each</h2>
        ${skillRows()}
      </section>

      <section class="sect faq">
        <h2>Questions</h2>
        <div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
      </section>`,
      after(root) {
        const box = $(root, '.sampler');
        SAMPLER.map(k => byKey[k]).filter(Boolean).forEach(p => {
          const cell = document.createElement('div');
          cell.className = 'cell';
          cell.innerHTML = p.d.h + `<small><a href="#pattern/${p.key}">${esc(p.d.short || p.d.t)}</a></small>`;
          box.appendChild(cell);
          try { p.d.i?.(cell, cell); } catch (e) { console.error(e); }
        });
        $$(root, '[data-live]').forEach(el => { const p = byKey[el.dataset.live]; if (!p) return el.closest('section').remove(); el.innerHTML = p.d.h; p.d.i?.(el, el); });
      },
    }),

    patterns: famId => {
      const fam = famById[famId];
      return {
        title: fam ? fam.name : 'Patterns',
        html: `
        <header class="page-head">
          ${fam ? `<p class="crumb"><a href="#patterns">Patterns</a></p>` : ''}
          <h1 tabindex="-1">${fam ? esc(fam.name) : 'Patterns'}</h1>
          <p class="lead-in">${fam ? esc(fam.line) : 'One idea per page: why it works, what to do, what to avoid, and a live version for phone and web.'}</p>
        </header>
        ${fam ? '' : `<section class="sect first"><h2 class="vh">Browse by family</h2>${layers()}</section>`}
        <section class="sect${fam ? ' first' : ''}">
          <div class="find">
            <h2>${fam ? '' : 'Every pattern '}<span id="count" role="status"></span></h2>
            <label class="find-box"><span class="vh">Search patterns</span>${icon.search}<input type="search" placeholder="Search patterns" autocomplete="off" enterkeyhint="search"></label>
          </div>
          ${fam ? `<nav class="fchips" aria-label="Families">${families.filter(f => inFam(f.id).length).map(f => `<a href="#patterns/${f.id}"${f === fam ? ' aria-current="page"' : ''}>${esc(f.name)}</a>`).join('')}</nav>` : ''}
          <div id="results"></div>
        </section>`,
        after(root) {
          const list = fam ? inFam(fam.id) : patterns;
          const out = $(root, '#results'), count = $(root, '#count'), q = $(root, 'input[type="search"]');
          const draw = () => {
            const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
            const from = words.length ? patterns : list;
            const hit = from.filter(p => words.every(w => p.find.includes(w)));
            count.textContent = fam || words.length ? `${hit.length} pattern${hit.length === 1 ? '' : 's'}` : hit.length;
            out.innerHTML = hit.length ? grid(hit) : `<p class="none">Nothing matches "${esc(q.value)}". Try a part of the screen, like button, menu or price.</p>`;
            $$(out, '.peek').forEach(x => seen.observe(x));
          };
          let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(draw, 120); });
          draw();
          const cur = $(root, '.fchips [aria-current]');
          if (cur) cur.parentNode.scrollLeft = cur.offsetLeft - 60;
        },
      };
    },

    pattern: key => {
      const p = byKey[key];
      if (!p) return null;
      const { s, d, fam } = p, t = p.p;
      const views = d.views || ['phone', 'web'];
      const i = patterns.indexOf(p), prev = patterns[i - 1], next = patterns[i + 1];
      const sib = inFam(fam.id), k = sib.indexOf(p);
      const related = [...sib.slice(k + 1), ...sib.slice(0, k)].slice(0, 4);
      const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
      const ask = `Use the "${d.t}" pattern from Design Dojo on this screen.`;
      return {
        title: d.t,
        html: `
        <article class="pat">
          <header class="pat-head">
            <p class="crumb"><a href="#patterns">Patterns</a><span aria-hidden="true">/</span><a href="#patterns/${fam.id}">${esc(fam.name)}</a></p>
            <h1 tabindex="-1">${esc(d.t)}</h1>
            <p class="lead-in">${p.hook}</p>
          </header>
          <div class="pat-demo">
            <div class="view-row">${views.length > 1 ? '<span class="seg-slot"></span>' : `<span class="lab">${views[0] === 'phone' ? 'Phone only' : 'Web only'}</span>`}<button class="btn quiet small reload" type="button">Start over</button></div>
            <div class="device"><div class="dev-bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div><div class="dev-screen"></div></div>
            <p class="try"><b>Try it.</b> ${d.n}</p>
          </div>
          <div class="pat-text">
            ${t ? `<section><h2>Key insights</h2>${list(t.insights)}</section>
            <div class="dodont"><section class="do"><h2>${icon.check}Do</h2>${list(t.do)}</section><section class="dont"><h2>${icon.x}Don't</h2>${list(t.dont)}</section></div>
            <section class="onview"><h2></h2><p></p></section>${views.length > 1 ? '' : `<section class="onview other"><h2>${views[0] === 'phone' ? 'On the web' : 'On a phone'}</h2><p>${t[views[0] === 'phone' ? 'web' : 'phone']}</p></section>`}` : ''}
            <section class="code" hidden><div class="code-head"><h2>Code</h2><div class="tabs" role="group" aria-label="Language"></div></div><div class="code-box">${copyBtn('')}<pre tabindex="0"><code></code></pre></div></section>
            <section class="askbox"><h2>Ask for it</h2><div class="cmd"><code>${esc(ask)}</code>${copyBtn(ask)}</div><p class="from">Part of the <a href="#${s.slug}">${esc(s.name)}</a> skill. <a href="${gh(s.slug)}" target="_blank" rel="noopener">Read it on GitHub</a></p></section>
          </div>
        </article>
        ${related.length ? `<section class="sect"><h2>More in ${esc(fam.name)}</h2><div class="related">${grid(related)}</div></section>` : ''}
        <nav class="pager" aria-label="More patterns">
          ${prev ? `<a href="#pattern/${prev.key}"><small>Previous</small><span>${esc(prev.d.t)}</span></a>` : '<span></span>'}
          ${next ? `<a class="next" href="#pattern/${next.key}"><small>Next</small><span>${esc(next.d.t)}</span></a>` : '<span></span>'}
        </nav>`,
        after(root) { patternPage(root, p, views); },
      };
    },

    skills: () => ({
      title: 'Skills',
      html: `<header class="page-head"><h1 tabindex="-1">Skills</h1><p class="lead-in">Each skill covers one subject. You don't have to choose: ask Claude in your own words and it opens the ones that fit.</p></header>
        <section class="sect first">${skillRows()}</section>`,
    }),

    skill: slug => {
      const s = bySlug[slug], i = skills.indexOf(s), prev = skills[i - 1], next = skills[i + 1];
      return {
        title: s.name,
        html: `
        <header class="page-head">
          <p class="crumb"><a href="#skills">Skills</a></p>
          <h1 tabindex="-1">${esc(s.name)}</h1>
          <p class="lead-in">${esc(s.blurb)}</p>
          <p class="links"><a href="${gh(slug)}" target="_blank" rel="noopener">The skill</a><a href="${REPO}/blob/main/skills/${slug}/references/web.md" target="_blank" rel="noopener">Web code</a><a href="${REPO}/blob/main/skills/${slug}/references/phone.md" target="_blank" rel="noopener">Phone code</a></p>
        </header>
        <section class="sect first"><h2>${s.demos.length} pattern${s.demos.length === 1 ? '' : 's'}</h2>${grid(s.demos.map(d => byKey[d.key]))}</section>
        <nav class="pager" aria-label="More skills">
          ${prev ? `<a href="#${prev.slug}"><small>Previous</small><span>${esc(prev.name)}</span></a>` : '<span></span>'}
          ${next ? `<a class="next" href="#${next.slug}"><small>Next</small><span>${esc(next.name)}</span></a>` : '<span></span>'}
        </nav>`,
      };
    },
  };

  // ---------- pattern page: phone and web ----------
  const codeCache = {};
  const loadCode = slug => codeCache[slug] ??= fetch(`data/code/${slug}.json${V}`).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  // Dim comments, leave the rest plain
  const paint = src => esc(src).replace(/(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/|(?<![:\w&;"'])\/\/[^\n]*)/g, '<i>$1</i>');

  function patternPage(root, p, views) {
    const small = matchMedia('(max-width: 760px)').matches;
    let view = views[0], stored;
    try { stored = sessionStorage.getItem('dd-view'); } catch (e) {}
    if (views.includes(stored)) view = stored; else if (!small && views.includes('web') && p.d.wide) view = 'web';
    const article = $(root, '.pat'), device = $(root, '.device'), screen = $(root, '.dev-screen');
    const W = { phone: 375, web: 760 };
    let frame, height = 0;

    const size = () => {
      const real = view === 'phone' && small;               // a phone doesn't need a drawing of a phone
      device.classList.toggle('is-real', real);
      const room = device.parentNode.clientWidth - (view === 'phone' && !real ? 20 : 2);
      const w = real ? room : view === 'web' ? Math.max(Math.min(room, 900), 640) : W.phone;
      const k = Math.min(1, room / w);
      const h = view === 'phone' ? (real ? Math.min(Math.max(height, 340), 600) : 620) : Math.min(Math.max(height, 440), 760);
      frame.style.cssText = `width:${w}px;height:${h}px;transform:scale(${k})`;
      screen.style.cssText = `width:${w * k}px;height:${h * k}px`;
    };
    const load = () => {
      screen.innerHTML = ''; height = 0;
      frame = document.createElement('iframe');
      frame.title = `${p.d.t}, live demo, ${view} version`;
      frame.src = `frame.html?s=${p.s.slug}&p=${p.key}&view=${view}`;
      screen.appendChild(frame);
      size();
    };
    const onMsg = e => { if (e.source === frame?.contentWindow && e.data?.ddHeight) { height = e.data.ddHeight; size(); } };
    addEventListener('message', onMsg);
    const ro = new ResizeObserver(size);
    leave.push(() => { removeEventListener('message', onMsg); ro.disconnect(); });

    const code = async () => {
      const box = $(root, '.code'), tabs = $(root, '.tabs'), all = await loadCode(p.s.slug);
      const own = all[p.d.t] || {}, shared = all['Shared setup'] || {};
      let blocks = own[view], from = '';
      if (!blocks && shared[view]) { blocks = shared[view]; from = 'shared'; }
      box.hidden = !blocks;
      if (!blocks) return;
      const by = new Map(); blocks.forEach(([l, c]) => by.set(l, by.has(l) ? by.get(l) + '\n\n' + c : c));
      $(box, 'h2').textContent = from ? 'Code this skill shares' : 'Code';
      const show = l => { $(box, 'pre code').innerHTML = paint(by.get(l)); $(box, '.copy').dataset.copy = by.get(l); $$(tabs, 'button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === l))); $(box, 'pre').scrollTo(0, 0); };
      tabs.innerHTML = [...by.keys()].map(l => `<button type="button">${l}</button>`).join('');
      tabs.onclick = e => { const b = e.target.closest('button'); if (b) show(b.textContent); };
      show([...by.keys()][0]);
    };
    const set = v => {
      view = v;
      article.dataset.view = v; device.dataset.view = v;
      const on = $(root, '.onview');
      if (on) { $(on, 'h2').textContent = v === 'phone' ? 'On a phone' : 'On the web'; $(on, 'p').innerHTML = p.p[v]; }
      load(); code();
    };
    $(root, '.seg-slot')?.replaceWith(DD.seg([['phone', 'Phone'], ['web', 'Web']], view, v => { try { sessionStorage.setItem('dd-view', v); } catch (e) {} set(v); }, 'Show as'));
    $(root, '.reload').onclick = load;
    set(view);
    ro.observe(device.parentNode);
  }

  // ---------- router ----------
  const main = $(document, '#view'), titleBase = document.title;
  let leave = [], here = null, clicked = false;
  const spots = {};
  history.scrollRestoration = 'manual';
  addEventListener('scroll', () => { if (here !== null) spots[here] = scrollY; }, { passive: true });
  addEventListener('click', e => { if (e.target.closest?.('a[href^="#"]')) clicked = true; }, true);

  function route(first) {
    const hash = decodeURIComponent(location.hash.slice(1));
    const [a, b] = hash.split('/');
    const page = (a === 'patterns' && pages.patterns(b)) || (a === 'pattern' && pages.pattern(b)) || (a === 'skills' && pages.skills())
      || (bySlug[a] && pages.skill(a)) || pages.home();
    here = null;
    leave.forEach(f => f()); leave = [];
    main.innerHTML = page.html;
    page.after?.(main);
    $$(main, '.peek').forEach(x => seen.observe(x));
    document.title = page.title ? `${page.title} · Design Dojo` : titleBase;
    const tab = a === 'patterns' || a === 'pattern' ? 'patterns' : a === 'skills' || bySlug[a] ? 'skills' : '';
    $$(document, '.nav a[data-tab]').forEach(x => x.dataset.tab === tab ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
    scrollTo(0, clicked ? 0 : spots[hash] || 0);
    here = hash;
    if (first !== true && clicked) $(main, 'h1')?.focus({ preventScroll: true });
    clicked = false;
  }
  addEventListener('hashchange', route);

  // Copy buttons, anywhere on the page
  addEventListener('click', async e => {
    const b = e.target.closest?.('.copy');
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch (err) { b.textContent = 'Press and hold to copy'; }
    clearTimeout(b._t); b._t = setTimeout(() => b.textContent = 'Copy', 1600);
  });

  // Theme switch; a demo can change the theme too, and tells us through storage
  const rootEl = document.documentElement, themeBtn = $(document, '#theme');
  const dark = () => (rootEl.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const label = () => themeBtn.setAttribute('aria-label', dark() ? 'Switch to light theme' : 'Switch to dark theme');
  themeBtn.onclick = () => { rootEl.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('dd-theme', rootEl.dataset.theme); } catch (e) {} label(); };
  addEventListener('dd-theme', label);
  label();

  route(true);
}
