/* Design Dojo demo site: shared helpers and the skill registry.
   Each file in js/skills/ calls DD.skill({...}) with its demos. */
try { const t = localStorage.getItem('dd-theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) {}

// Another page of the site (a demo frame, or the page around it) changed the theme
window.addEventListener?.('storage', e => {
  if (e.key !== 'dd-theme') return;
  if (e.newValue === 'light' || e.newValue === 'dark') document.documentElement.dataset.theme = e.newValue; else delete document.documentElement.dataset.theme;
  dispatchEvent(new Event('dd-theme'));
});

window.DD = (() => {
  const skills = [];
  const css = [];

  // Where a pattern sits when browsing. Every demo names one of these as `f`.
  const families = [
    { id: 'laws', layer: 'Principles', name: 'UX laws', line: 'How people see, choose and give up.' },
    { id: 'motion', layer: 'Principles', name: 'Motion', line: 'Curves, springs and timing that feel right.' },
    { id: 'colour', layer: 'Look', name: 'Colour', line: 'Palettes, gradients, shadows and dark mode.' },
    { id: 'type', layer: 'Look', name: 'Type', line: 'Sizes, weights, line height and numbers.' },
    { id: 'space', layer: 'Look', name: 'Layout and polish', line: 'Gaps, alignment, corners and edges.' },
    { id: 'buttons', layer: 'Components', name: 'Buttons', line: 'Presses, toggles, likes and submits.' },
    { id: 'inputs', layer: 'Components', name: 'Inputs', line: 'Fields, labels, errors and keyboards.' },
    { id: 'overlays', layer: 'Components', name: 'Overlays', line: 'Menus, sheets, tooltips and toasts.' },
    { id: 'cards', layer: 'Components', name: 'Cards', line: 'Lift, tilt, flip and fan out.' },
    { id: 'tables', layer: 'Components', name: 'Tables', line: 'Columns, rows, headers and empty cells.' },
    { id: 'gestures', layer: 'Components', name: 'Gestures', line: 'Swipe, pull, reorder and throw.' },
    { id: 'numbers', layer: 'Components', name: 'Moving text', line: 'Rolling prices and words that change.' },
    { id: 'loading', layer: 'Components', name: 'Loading', line: 'Skeletons, shimmer and lists arriving.' },
    { id: 'dashboards', layer: 'Components', name: 'Dashboards', line: 'Key figures, charts and which one leads.' },
    { id: 'billing', layer: 'Components', name: 'Billing', line: 'Charges, cards, invoices and cancelling.' },
    { id: 'pages', layer: 'Components', name: 'Pages', line: 'Heroes, share previews and final checks.' },
  ];

  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (root, sel) => root.querySelector(sel);
  const $$ = (root, sel) => [...root.querySelectorAll(sel)];

  // Restart a CSS animation that is driven by a class.
  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // Small inline icons (stroke 2, round caps), so nothing loads from outside.
  const path = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const icon = {
    copy: path('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),
    check: path('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    heart: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.5 1.1 5.1 3 1.6-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
    bell: path('<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
    cart: path('<path d="M3 4h2l2.2 11h10.6L20 7H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>'),
    plus: path('<path d="M12 5v14M5 12h14"/>'),
    play: '<svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
    arrow: path('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    search: path('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
    x: path('<path d="M6 6l12 12M18 6L6 18"/>'),
    refresh: path('<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>'),
    alert: path('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/>'),
    grip: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
    more: path('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
  };

  // Toast from overlay-and-loading-transitions.
  function toast(message, ms = 2600) {
    const el = document.createElement('div');
    el.className = 'dd-toast';
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }, ms);
  }

  // A two-option switch used by before/after demos. Returns the element; calls onChange(value).
  function seg(options, value, onChange, label = 'Show') {
    const wrap = document.createElement('div');
    wrap.className = 'seg-ctl';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', label);
    wrap.innerHTML = options.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === value}">${t}</button>`).join('');
    wrap.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      $$(wrap, 'button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      onChange(b.dataset.v);
    });
    return wrap;
  }

  return {
    skills, css, families, reduce, fine, $, $$, restart, wait, icon, toast, seg,
    skill(meta) { skills.push(meta); if (meta.css) css.push(meta.css); },
    gh: slug => `https://github.com/habom2310/design-dojo/blob/main/skills/${slug}/SKILL.md`,
  };
})();
