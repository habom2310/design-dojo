/* dashboard-screens: from a generated dashboard to one where a number leads */
{
const { $, $$, reduce } = DD;

const slot = '<div class="seg-slot"></div>';
const FIXES = [['flat', 'One flat accent'], ['figure', 'Figures, not icons'], ['rank', 'One leads'], ['ground', 'Shadow on the menu only']];

const svg = d => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const figures = [
  ['Bookings', '$36,480', '+8.4%', svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')],
  ['New members', '214', '+3.1%', svg('<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>')],
  ['Returning', '61%', '+1.8 pts', svg('<path d="M20 12a8 8 0 1 1-2.3-5.700M20 4v5h-5"/>')],
  ['Cancelled', '2.6%', '-0.4 pts', svg('<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>')],
];
const kpis = `<dl class="db-kpis">${figures.map(([name, value, change, icon], k) => `<div class="db-card db-kpi${k ? '' : ' db-main'}" style="--tile:var(--t${k})"><i class="db-tile" aria-hidden="true">${icon}</i><dt>${name}</dt><dd class="db-val">${value}</dd><dd class="db-chg">${change}${k ? '' : '<span class="db-from"> from last month</span>'}</dd>${k ? '' : '<dd class="db-parts"><span>Classes <b>$29,150</b></span><span>Workshops <b>$7,330</b></span></dd>'}</div>`).join('')}</dl>`;
const LINE = '0 78L30 70L60 74L90 58L120 62L150 48L180 52L210 36L240 41L270 27L300 18';
const more = '<div class="db-more"><button type="button" class="db-dots" aria-expanded="false" aria-label="Chart options">' + DD.icon.more + '</button><div class="db-menu" hidden><button type="button">Export</button><button type="button">Compare</button><button type="button">Hide chart</button></div></div>';
const chart = (menu = '') => `<div class="db-card db-panel"><div class="db-cap"><b>Daily bookings</b>${menu}</div><div class="db-plot" role="img" aria-label="Daily bookings, rising from June 1 to June 30"><svg class="db-area" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${LINE}V100H0Z"/></svg><svg class="db-line" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path class="db-rule" d="M0 25H300M0 50H300M0 75H300"/><path class="db-ink" d="M${LINE}"/></svg></div><div class="db-axis"><span>Jun 1</span><span>Jun 30</span></div></div>`;
const head = '<div class="db-head"><b>Clay Room</b><button type="button" class="db-go">New class</button></div>';
const board = (inner, on = '') => `<div class="db"><div class="db-in"${on.split(' ').filter(Boolean).map(k => ` data-${k}`).join('')}>${inner}</div></div>`;

// The cards glide to their new places, so you can follow which one became the leader
function glide(box, change) {
  const cards = $$(box, '.db-kpi'), was = cards.map(c => c.getBoundingClientRect());
  change();
  if (reduce()) return;
  const k = box.getBoundingClientRect().width / box.offsetWidth || 1;
  cards.forEach((c, i) => {
    const now = c.getBoundingClientRect(), x = (was[i].left - now.left) / k, y = (was[i].top - now.top) / k;
    if (Math.abs(x) + Math.abs(y) > 1) c.animate([{ translate: `${x}px ${y}px` }, { translate: '0 0' }], { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  });
}
const set = (box, key, on) => (key === 'rank' ? glide(box, () => box.toggleAttribute('data-rank', on)) : box.toggleAttribute(`data-${key}`, on));

function menu(el) {
  const wrap = $(el, '.db-more'), dots = $(wrap, '.db-dots'), list = $(wrap, '.db-menu');
  const open = on => { list.hidden = !on; dots.setAttribute('aria-expanded', String(on)); };
  dots.addEventListener('click', () => open(list.hidden));
  list.addEventListener('click', e => { if (e.target.closest('button')) { open(false); dots.focus(); } });
  wrap.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { open(false); dots.focus(); } });
  return open;
}
const swap = (el, key, before, after, label) => {
  const box = $(el, '.db-in');
  $(el, '.seg-slot').replaceWith(DD.seg([['before', before], ['after', after]], 'before', v => set(box, key, v === 'after'), label));
};

DD.skill({
  slug: 'dashboard-screens',
  name: 'Dashboard screens',
  group: 'Pages',
  tagline: 'One number leads, the rest support it.',
  blurb: 'What to take away from a dashboard that looks generated: the gradients, the coloured icon tiles, the row of equal cards and the shadow under everything. What stays is one flat accent, a plain line chart, one leading figure and a shadow only on things that open.',
  css: `
  .db { container-type: inline-size; width: 100%; max-width: 680px; text-align: left; font-size: 14px; line-height: 1.35; }
  .db-in { --t0: oklch(58% 0.19 262); --t1: oklch(58% 0.14 155); --t2: oklch(58% 0.2 305); --t3: oklch(64% 0.16 55); --glow: oklch(56% 0.2 292);
    display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 12px; background: var(--surface); border-radius: 16px; }
  .db-in :is(dl, dd) { margin: 0; }
  .db-in button { font: inherit; font-weight: 600; border: 0; cursor: pointer; }

  .db-head { display: flex; align-items: center; justify-content: space-between; margin: -12px -12px 0; padding: 12px 16px; border-radius: 16px 16px 0 0; border-bottom: 1px solid transparent; color: white; background: linear-gradient(100deg, oklch(50% 0.22 295), oklch(52% 0.19 262)); }
  .db-head b { font-size: 16px; }
  .db-go { min-height: 40px; padding: 0 14px; border-radius: 16px; color: white; background: linear-gradient(100deg, oklch(54% 0.21 330), oklch(50% 0.22 295)); }
  .db-in[data-flat] .db-head { background: var(--surface-2); color: var(--ink); border-bottom-color: var(--line); }
  .db-in[data-flat] .db-go { background: oklch(52% 0.18 32); }

  .db-card { background: var(--surface-2); border: 1px solid transparent; border-radius: 16px; padding: 14px; box-shadow: 0 6px 18px light-dark(rgb(0 0 0 / 0.13), rgb(0 0 0 / 0.55)); }
  .db-in[data-ground] .db-card { border-color: var(--line); border-radius: 12px; box-shadow: none; }
  .db-in[data-ground] .db-go { border-radius: 8px; }

  .db-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .db-kpi { position: relative; display: grid; align-content: start; justify-items: start; gap: 4px; }
  .db-kpi dt { font-weight: 550; }
  .db-tile { display: grid; place-items: center; width: 36px; height: 36px; margin-bottom: 6px; border-radius: 12px; color: white; background: var(--tile); }
  .db-val { font-size: 19px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .db-chg { margin-top: 4px !important; padding: 2px 8px; border-radius: 16px; font-size: 12px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; background: light-dark(oklch(94% 0.05 150), oklch(31% 0.06 150)); color: light-dark(oklch(40% 0.11 150), oklch(85% 0.1 150)); }
  .db-in[data-ground] .db-chg { border-radius: 6px; padding-inline: 6px; }
  .db-from, .db-parts { display: none; }
  .db-in[data-figure] .db-tile { display: none; }
  .db-in[data-figure] dt { font-size: 13px; font-weight: 400; color: var(--ink-2); }
  .db-in[data-figure] .db-val { font-size: 25px; }

  .db-in[data-rank] .db-kpis { grid-template-columns: minmax(0, 1fr); }
  .db-in[data-rank] .db-main { padding: 20px; }
  .db-in[data-rank] .db-main .db-val { font-size: 39px; line-height: 1.1; }
  .db-in[data-rank] .db-from { display: inline; }
  .db-in[data-rank] .db-parts { display: flex; gap: 28px; width: 100%; margin-top: 12px; padding-top: 14px; border-top: 1px solid var(--line); font-size: 13px; color: var(--ink-2); }
  .db-parts b { display: block; font-size: 16px; font-weight: 600; color: var(--ink); font-variant-numeric: tabular-nums; }
  .db-in[data-rank] .db-kpi:not(.db-main) { grid-template-columns: auto 1fr auto; align-items: center; column-gap: 12px; row-gap: 0; padding-block: 10px; }
  .db-in[data-rank] .db-kpi:not(.db-main) .db-tile { grid-row: 1 / span 2; margin: 0; }
  .db-in[data-rank] .db-kpi:not(.db-main) :is(dt, .db-val) { grid-column: 2; }
  .db-in[data-rank][data-figure] .db-kpi:not(.db-main) :is(dt, .db-val) { grid-column: 1 / span 2; }
  .db-in[data-rank] .db-kpi:not(.db-main) .db-chg { grid-column: 3; grid-row: 1 / span 2; margin: 0 !important; }
  @container (min-width: 560px) {
    .db-in { gap: 16px; padding: 16px; }
    .db-head { margin: -16px -16px 0; }
    .db-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .db-in[data-rank] .db-kpis { grid-template-columns: 3fr 2fr; }
    .db-in[data-rank] .db-main { grid-row: 1 / span 3; align-content: center; padding: 24px; }
  }

  .db-cap { display: flex; align-items: center; justify-content: space-between; min-height: 32px; }
  .db-plot { position: relative; height: 96px; margin-block: 8px; }
  .db-plot svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .db-area { color: var(--glow); -webkit-mask-image: linear-gradient(rgb(0 0 0 / 0.55), transparent); mask-image: linear-gradient(rgb(0 0 0 / 0.55), transparent); }
  .db-area path { fill: currentColor; }
  .db-line path { fill: none; vector-effect: non-scaling-stroke; }
  .db-rule { stroke: var(--line); }
  .db-ink { stroke: var(--glow); stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
  .db-in[data-flat] .db-area { display: none; }
  .db-in[data-flat] .db-ink { stroke: var(--ink); stroke-width: 1.5; }
  .db-axis { display: flex; justify-content: space-between; font-size: 12px; color: var(--ink-2); }

  .db-more { position: relative; margin: -6px -8px -6px 0; }
  .db-dots { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 8px; background: none; color: var(--ink-2); }
  .db-menu { position: absolute; z-index: 3; inset: calc(100% - 4px) 4px auto auto; width: 148px; padding: 4px; display: grid; border-radius: 16px; background: var(--surface-2); box-shadow: 0 6px 18px light-dark(rgb(0 0 0 / 0.13), rgb(0 0 0 / 0.55)); }
  .db-menu button { min-height: 40px; padding: 0 12px; text-align: start; font-weight: 500; border-radius: 12px; background: none; }
  .db-menu button:active { background: var(--surface); }
  @media (hover: hover) { .db-menu button:hover, .db-dots:hover { background: color-mix(in oklab, var(--surface-2), var(--ink) 6%); } }
  .db-in[data-ground] .db-menu { border-radius: 12px; background: var(--surface-3); box-shadow: 0 0 0 1px var(--line), var(--shadow-3); }
  .db-in[data-ground] .db-menu button { border-radius: 8px; }

  .db-fixes { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
  .db-fixes button { font-size: 13px; min-height: 44px; padding: 6px 14px; border: 1px solid var(--line); border-radius: 999px; background: var(--surface-2); cursor: pointer; }
  .db-fixes button[aria-pressed=true] { background: var(--ink); color: var(--bg); border-color: transparent; }
  `,
  demos: [
    {
      wide: true,
      key: 'dashboard-fixes', f: 'dashboards',
      t: 'Fix a generic dashboard, one habit at a time',
      n: 'This starts as the typical generated dashboard. Tap the fixes from left to right, or <b>All fixes</b> for the result. The numbers never change, only which one you see first.',
      h: `<div class="stack-v">${slot}${board(head + kpis + chart(more))}<div class="db-fixes" role="group" aria-label="Fixes">${FIXES.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="false">${t}</button>`).join('')}</div></div>`,
      i(el) {
        const box = $(el, '.db-in'), buttons = $$(el, '.db-fixes button');
        const put = (b, on) => { b.setAttribute('aria-pressed', String(on)); set(box, b.dataset.k, on); };
        menu(el);
        const both = DD.seg([['before', 'Generated'], ['after', 'All fixes']], 'before', v => buttons.forEach(b => put(b, v === 'after')), 'Dashboard');
        $(el, '.seg-slot').replaceWith(both);
        $(el, '.db-fixes').addEventListener('click', e => {
          const b = e.target.closest('button');
          if (!b) return;
          put(b, b.getAttribute('aria-pressed') !== 'true');
          const on = buttons.filter(x => x.getAttribute('aria-pressed') === 'true').length;
          $$(both, 'button').forEach(x => x.setAttribute('aria-pressed', String(on === (x.dataset.v === 'after' ? buttons.length : 0))));
        });
      },
    },
    {
      wide: true,
      key: 'dashboard-flat-accent', f: 'dashboards',
      t: 'One flat accent, a plain line chart',
      n: 'With <b>gradients</b>, the header, the button and the chart all glow at once. With <b>one accent</b>, the button is the only coloured thing, and the line is easier to follow without the fill under it.',
      h: `<div class="stack-v">${slot}${board(head + chart(), 'ground')}</div>`,
      i(el) { swap(el, 'flat', 'Gradients', 'One accent', 'Colour'); },
    },
    {
      wide: true,
      key: 'dashboard-figures', f: 'dashboards',
      t: 'The number is the hero, not its icon',
      n: 'Glance at the cards and look away. With <b>icon tiles</b> you remember four colours. With <b>figures</b> you remember a number.',
      h: `<div class="stack-v">${slot}${board(kpis, 'ground')}</div>`,
      i(el) { swap(el, 'figure', 'Icon tiles', 'Figures', 'Cards'); },
    },
    {
      wide: true,
      key: 'dashboard-one-leads', f: 'dashboards',
      t: 'One primary figure, three secondary',
      n: 'Switch to <b>One leads</b> and watch Bookings grow. It gets the size, the comparison and its two parts. The other three keep their numbers and give up the space.',
      h: `<div class="stack-v">${slot}${board(kpis, 'ground figure')}</div>`,
      i(el) { swap(el, 'rank', 'All equal', 'One leads', 'Figures'); },
    },
    {
      wide: true,
      key: 'dashboard-shadow', f: 'dashboards',
      t: 'Shadow only on what floats',
      n: 'The menu is open; tap the three dots to close or reopen it. With <b>shadows everywhere</b> it blends in with the cards. With <b>menu only</b> it clearly sits above them, and the corners go 12, 8 and 6 px by size.',
      h: `<div class="stack-v">${slot}${board(kpis + chart(more), 'flat figure')}</div>`,
      i(el) { menu(el)(true); swap(el, 'ground', 'Everywhere', 'Menu only', 'Shadows'); },
    },
  ],
});
}
