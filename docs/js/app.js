/* Design Dojo demo site: renders the home page and one page per skill, routed on the hash (#skill-slug). */
{
  const { skills, $, $$, gh } = DD;
  const ORDER = [
    'motion-principles', 'icon-and-button-feedback', 'hover-depth-effects', 'gesture-and-drag-motion',
    'text-and-number-motion', 'overlay-and-loading-transitions', 'color-and-palettes', 'dark-mode-and-theming',
    'typography', 'layout-and-spacing', 'small-screen-layouts', 'visual-polish-details', 'form-input-fields', 'ux-laws',
    'landing-page-sections', 'launch-checklist',
  ];
  skills.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
  const bySlug = Object.fromEntries(skills.map(s => [s.slug, s]));

  // Demo styles, one block per skill
  const style = document.createElement('style');
  style.textContent = DD.css.join('\n');
  document.head.appendChild(style);

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const count = s => s.demos.length;

  // Skill nav
  const nav = $(document, '#skillnav');
  nav.innerHTML = `<a href="#home" data-slug="home">All skills</a>` +
    skills.map(s => `<a href="#${s.slug}" data-slug="${s.slug}">${esc(s.name)}</a>`).join('');
  const edges = () => {
    nav.classList.toggle('can-left', nav.scrollLeft > 4);
    nav.classList.toggle('at-end', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 4);
  };
  nav.addEventListener('scroll', edges, { passive: true });
  addEventListener('resize', edges);

  // Home
  const home = $(document, '#home-view');
  const total = skills.reduce((n, s) => n + count(s), 0);
  $(home, '#total').textContent = total;
  $(home, '#tiles').innerHTML = skills.map(s => `
    <a class="tile" href="#${s.slug}">
      <span class="tile-in">
        <span class="count">${esc(s.group)}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.tagline)}</p>
        <span class="count">${count(s) ? `${count(s)} live demo${count(s) === 1 ? '' : 's'}` : 'Guidance'}</span>
      </span>
    </a>`).join('');

  // Hero sampler: a few live demos from different skills
  const sampler = $(home, '#sampler');
  const picks = [['icon-and-button-feedback', 'like-pop'], ['text-and-number-motion', 'rolling-digits'],
    ['icon-and-button-feedback', 'toggle-stretch'], ['icon-and-button-feedback', 'submit-morph']];
  picks.forEach(([slug, key]) => {
    const s = bySlug[slug]; const d = s && s.demos.find(x => x.key === key);
    if (!d) return;
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.innerHTML = d.h + `<small>${esc(d.short || d.t)}</small>`;
    sampler.appendChild(cell);
    try { d.i?.(cell); } catch (e) { console.error(e); }
  });

  // Skill pages
  const views = $(document, '#skill-views');
  const built = new Set();
  function build(s) {
    const i = skills.indexOf(s);
    const prev = skills[i - 1], next = skills[i + 1];
    const sec = document.createElement('section');
    sec.className = 'skill-view';
    sec.dataset.slug = s.slug;
    sec.hidden = true;
    sec.innerHTML = `
      <header class="skill-head">
        <p class="grp">${esc(s.group)}</p>
        <h1>${esc(s.name)}</h1>
        <p class="blurb">${esc(s.blurb)}</p>
        <div class="actions">
          <a class="btn quiet small" href="${gh(s.slug)}" target="_blank" rel="noopener">Read SKILL.md</a>
          <span class="lab">${count(s) ? `${count(s)} live demo${count(s) === 1 ? '' : 's'}. Tap, drag or hover each one.` : ''}</span>
        </div>
      </header>
      ${s.guide ? `<div class="guide">${s.guide}</div>` : ''}
      <div class="demos">${s.demos.map((d, k) => `
        <article class="demo${d.wide ? ' wide' : ''}" data-k="${k}">
          <div class="stage">${d.h}</div>
          <div class="demo-text"><h3>${esc(d.t)}</h3><p>${d.n}</p></div>
        </article>`).join('')}</div>
      <nav class="pager" aria-label="More skills">
        ${prev ? `<a href="#${prev.slug}"><small>Previous</small><span>${esc(prev.name)}</span></a>` : '<span></span>'}
        ${next ? `<a class="next" href="#${next.slug}"><small>Next</small><span>${esc(next.name)}</span></a>` : `<a class="next" href="#home"><small>Back to</small><span>All skills</span></a>`}
      </nav>`;
    views.appendChild(sec);
    return sec;
  }
  function init(sec, s) {
    $$(sec, '.demo').forEach(card => {
      const d = s.demos[+card.dataset.k];
      try { d.i?.($(card, '.stage'), card); } catch (e) { console.error(s.slug, d.t, e); }
    });
  }

  // Router
  const titleBase = document.title;
  function route() {
    const slug = location.hash.slice(1);
    const s = bySlug[slug];
    home.hidden = !!s;
    $$(views, '.skill-view').forEach(v => { v.hidden = v.dataset.slug !== slug; });
    if (s) {
      let sec = $(views, `.skill-view[data-slug="${slug}"]`);
      if (!sec) sec = build(s);
      sec.hidden = false;
      if (!built.has(slug)) { built.add(slug); init(sec, s); }
      document.title = `${s.name} · ${titleBase}`;
    } else {
      document.title = titleBase;
    }
    $$(nav, 'a').forEach(a => a.toggleAttribute('aria-current', a.dataset.slug === (s ? slug : 'home')));
    $$(nav, 'a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page'));
    const cur = $(nav, 'a[aria-current]');
    if (cur) nav.scrollTo({ left: cur.offsetLeft - nav.clientWidth / 2 + cur.offsetWidth / 2, behavior: DD.reduce() ? 'auto' : 'smooth' });
    scrollTo({ top: 0 });
    edges();
  }
  addEventListener('hashchange', route);
  route();
}
