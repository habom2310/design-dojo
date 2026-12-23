/* data-tables: alignment, hairline rows, row heights, pinned header and columns, missing values, one line per row, status shapes */
{
const { $, $$ } = DD;

const slot = '<div class="seg-slot"></div>';
const say = '<p class="dt-say" role="status"></p>';
const money = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const orders = [
  ['F-318', 'Larkspur Studio', 1860, 'Paid', 'Jun 9'],
  ['F-319', 'Otto Brandt', 75, 'Sent', 'Jun 12'],
  ['F-320', 'Harbour Lane', 9415.5, 'Late', 'May 30'],
  ['F-321', 'Mei Tanaka', 412, 'Paid', 'Jun 18'],
  ['F-322', 'Fold & Co', 6.8, 'Draft', 'Jun 21'],
  ['F-323', 'Rosa Alvim', 1148.25, 'Sent', 'Jun 24'],
  ['F-324', 'Pine Street Gym', 230, 'Paid', 'Jun 25'],
  ['F-325', 'Ivo Marsh', 57.4, 'Sent', 'Jun 28'],
];
const state = s => `<span class="dt-state" data-s="${s}">${s}</span>`;
// Name, amount and date fit a phone. The status column joins them on the web.
const head = '<thead><tr><th scope="col">Customer</th><th scope="col" class="dt-num">Amount</th><th scope="col" class="dt-web">Status</th><th scope="col">Due date</th></tr></thead>';
const line = ([, who, amount, s, due]) => `<tr><th scope="row">${who}</th><td class="dt-num">${money(amount)}</td><td class="dt-web">${state(s)}</td><td>${due}</td></tr>`;
const table = (rows, attrs = '') => `<table class="dt"${attrs}>${head}<tbody>${rows.join('')}</tbody></table>`;

const region = ['North', 'West', 'East', 'South'];
const plan = ['Starter', 'Team', 'Team', 'Studio'];
const wide = orders.map(([id, who, amount, s, due], k) => `<tr><th scope="row">${who}</th><td>${id}</td><td class="dt-num">${money(amount)}</td><td>${state(s)}</td><td>${due}</td><td>${plan[k % 4]}</td><td>${region[k % 4]}</td><td class="dt-num">${k * 3 % 7 + 1}</td></tr>`).join('');

const longNames = [
  ['Harbour Lane Ceramics and Glass Workshop', 9415.5, 'May 30'],
  ['Otto Brandt', 75, 'Jun 12'],
  ['Larkspur Studio for Landscape and Garden Design', 1860, 'Jun 9'],
  ['Mei Tanaka', 412, 'Jun 18'],
];

// Status and priority, each drawn twice: as a grey shape and as a coloured pill. The words stay for screen readers either way.
const mark = d => `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/>${d}</svg>`;
const marks = { 'To do': mark(''), 'In progress': mark('<path d="M8 4.5a3.5 3.5 0 0 1 0 7z" fill="currentColor" stroke="none"/>'), Done: mark('<path d="M5.5 8.2l1.8 1.8 3.4-3.8"/>') };
const hues = { 'To do': 'blue', 'In progress': 'amber', Done: 'green', High: 'red', Medium: 'orange', Bug: 'violet', Design: 'pink', Infra: 'teal' };
const levels = ['', 'Low', 'Medium', 'High'];
const bars = n => `<span class="dt-lv" data-n="${n}" aria-hidden="true"><i></i><i></i><i></i></span>`;
const pill = w => `<span class="dt-pill" data-c="${hues[w] || ''}">${w}</span>`;
const tasks = [
  ['Fix the focus ring in the date picker', 'In progress', 3, 'Bug', 'Sep 1'],
  ['Move billing emails to the new sender', 'To do', 3, 'Infra', 'Sep 1'],
  ['Empty state for archived projects', 'To do', 2, 'Design', 'Sep 2'],
  ['Export the member list as a file', 'Done', 1, 'Infra', 'Sep 3'],
  ['Avatars flicker while the page loads', 'In progress', 2, 'Bug', 'Sep 4'],
  ['Quieter colours for the calendar', 'To do', 1, 'Design', 'Sep 5'],
  ['Search forgets the last filter', 'Done', 2, 'Bug', 'Sep 5'],
];
const task = ([name, s, n, tag, due]) => `<tr><td title="${s}"><span class="dt-shape">${marks[s]}</span>${pill(s)}</td><td title="${levels[n]} priority"><span class="dt-shape">${bars(n)}</span>${pill(levels[n])}</td><th scope="row"><button type="button">${name}</button></th><td class="dt-web">${pill(tag)}</td><td class="dt-web">${due}</td></tr>`;

DD.skill({
  slug: 'data-tables',
  name: 'Data tables',
  group: 'Type and layout',
  tagline: 'Scan down, compare, then act.',
  blurb: 'What makes a table easy to scan: numbers on the right, one hairline between rows, a row height that suits the job, headers and names that stay put while you scroll, a dash where a value is missing, one line per row, and small shapes instead of coloured pills.',
  css: `
  .dt-card { position: relative; width: 100%; max-width: 343px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; text-align: left; font-size: 14px; line-height: 1.35; }
  :root[data-view=web] .dt-card { max-width: 520px; }
  .dt { --row: var(--surface-2); --row-hover: color-mix(in oklab, var(--surface-2), var(--ink) 6%); --row-h: 48px; width: 100%; border-collapse: separate; border-spacing: 0; }
  .dt :is(th, td) { padding: 0 12px; text-align: start; white-space: nowrap; font-weight: 400; }
  .dt :is(th, td):first-child { padding-inline-start: 16px; }
  .dt :is(th, td):last-child { padding-inline-end: 16px; }
  .dt thead th { height: 40px; font-size: 13px; font-weight: 500; color: var(--ink-2); background: var(--surface-2); border-bottom: 1px solid var(--line); }
  .dt tbody th { font-weight: 550; }
  .dt tbody :is(th, td) { height: var(--row-h); background: var(--row); border-bottom: 1px solid var(--line); }
  .dt tbody tr:last-child :is(th, td) { border-bottom: 0; }
  .dt .dt-num { text-align: end; font-variant-numeric: tabular-nums; }
  :root:not([data-view=web]) .dt-web { display: none; }
  .dt-state { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--surface); color: var(--ink-2); box-shadow: inset 0 0 0 1px var(--line); }
  .dt-state[data-s=Late] { background: var(--accent-soft); color: light-dark(oklch(45% 0.16 32), oklch(84% 0.1 32)); box-shadow: none; }
  .dt-state[data-s=Paid] { background: light-dark(oklch(94% 0.05 150), oklch(31% 0.06 150)); color: light-dark(oklch(40% 0.11 150), oklch(85% 0.1 150)); box-shadow: none; }
  .dt-say { font-size: 13px; color: var(--ink-2); margin: 0; min-height: 1.6em; text-align: center; }

  .dt[data-v=centre] :is(th, td) { text-align: center; font-variant-numeric: normal; }
  .dt[data-v=centre] thead th { text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em; }

  .dt-rows tbody tr { cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .dt-rows tbody tr > :first-child { box-shadow: inset 2px 0 var(--bar, transparent); }
  .dt-rows button { all: unset; cursor: pointer; }
  @media (hover: hover) { :root[data-view=web] .dt-rows tbody tr:hover { --row: var(--row-hover); --bar: var(--accent); } }
  .dt-rows tbody tr:is(:active, .is-open, :has(:focus-visible)) { --row: var(--row-hover); --bar: var(--accent); }
  .dt-rows[data-v=grid] :is(th, td) { border-inline-end: 1px solid var(--line); }
  .dt-rows[data-v=grid] :is(th, td):last-child { border-inline-end: 0; }
  .dt-rows[data-v=grid] tbody tr:nth-child(odd) { --row: color-mix(in oklab, var(--surface-2), var(--ink) 9%); }
  .dt-rows[data-v=grid] tbody tr:nth-child(even) { --row: var(--surface-2); }

  .dt-fit { height: 328px; overflow: auto; overscroll-behavior: contain; }
  .dt-fit thead th { position: sticky; inset-block-start: 0; z-index: 2; }

  .dt-pin { --pin: 132px; --id: 72px; height: 280px; overflow: auto; overscroll-behavior: contain; scroll-padding: 40px 0 0 var(--pin); }
  .dt-pin .dt :is(th, td) { padding-inline: 12px; }
  .dt-pin tr > :first-child { min-width: var(--pin); max-width: var(--pin); overflow: visible; }
  .dt-pin tr > :nth-child(2) { min-width: var(--id); max-width: var(--id); }
  .dt-pin[data-v=on] thead th { position: sticky; inset-block-start: 0; z-index: 2; }
  .dt-pin[data-v=on] tr > :first-child { position: sticky; inset-inline-start: 0; z-index: 1; }
  .dt-pin[data-v=on] thead tr > :first-child { z-index: 4; }
  .dt-pin[data-v=on] tr > :first-child::after, :root[data-view=web] .dt-pin[data-v=on] tr > :nth-child(2)::after { content: ""; position: absolute; inset-block: 0; inset-inline-start: 100%; width: 10px; background: linear-gradient(to right, light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.45)), transparent); opacity: 0; transition: opacity 150ms; pointer-events: none; }
  .dt-pin[data-v=on][data-scrolled] tr > :first-child::after, :root[data-view=web] .dt-pin[data-v=on][data-scrolled] tr > :nth-child(2)::after { opacity: 1; }
  :root[data-view=web] .dt-pin[data-v=on] tr > :nth-child(2) { position: sticky; inset-inline-start: var(--pin); z-index: 1; }
  :root[data-view=web] .dt-pin[data-v=on] thead tr > :nth-child(2) { z-index: 3; }
  :root[data-view=web] .dt-pin[data-v=on] tr > :first-child::after { content: none; }

  .dt-none { color: color-mix(in oklab, var(--ink), transparent 50%); }
  .dt-bar { display: inline-block; vertical-align: middle; width: 56px; height: 10px; border-radius: 5px; background: color-mix(in oklab, var(--surface-2), var(--ink) 12%); }
  [data-v=blank] :is(.dt-none, .dt-bar, .dt-zero) { visibility: hidden; }

  :root[data-view=web] .dt-card:has(.dt-long) { max-width: 420px; }
  .dt-long { table-layout: fixed; }
  .dt-long :is(th, td):nth-child(2) { width: 104px; }
  .dt-long :is(th, td):nth-child(3) { width: 84px; }
  .dt-long button { all: unset; box-sizing: border-box; display: block; max-width: 100%; padding-block: 6px; cursor: pointer; }
  .dt-long button:focus-visible { outline: 2px solid var(--focus); border-radius: 4px; }
  .dt-long[data-v=cut] button { overflow: hidden; text-overflow: ellipsis; }
  .dt-long[data-v=wrap] button { white-space: normal; }
  .dt-tasks { --row-h: 48px; --bar: transparent; }
  :root[data-view=web] .dt-tasks { --row-h: 32px; font-size: 13px; }
  .dt-tasks tbody :is(th, td) { padding-inline: 0 10px; }
  .dt-tasks tbody th { width: 100%; max-width: 0; }
  .dt-tasks button { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; line-height: 28px; }
  .dt-tasks button:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; border-radius: 4px; }
  .dt-tasks tbody tr.is-open { --row: color-mix(in oklab, var(--surface-2), var(--accent) 12%); --bar: transparent; }
  .dt-tasks td { color: var(--ink-2); }
  .dt-bar-top { display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 8px 16px; border-bottom: 1px solid var(--line); font-weight: 600; }
  .dt-bar-top button { font: inherit; font-size: 13px; min-height: 32px; padding: 0 12px; border: 0; border-radius: 8px; background: oklch(52% 0.18 32); color: white; cursor: pointer; }
  :root[data-view=phone] .dt-bar-top button { min-height: 44px; }
  .dt-shape { display: grid; place-items: center; width: 18px; }
  .dt-lv { display: inline-flex; align-items: end; gap: 2px; height: 12px; }
  .dt-lv i { width: 3px; border-radius: 1px; background: currentColor; opacity: 0.25; }
  .dt-lv i:nth-child(1) { height: 5px; } .dt-lv i:nth-child(2) { height: 8px; } .dt-lv i:nth-child(3) { height: 11px; }
  .dt-lv[data-n="1"] i:nth-child(1), .dt-lv[data-n="2"] i:nth-child(-n+2), .dt-lv[data-n="3"] i { opacity: 1; }
  .dt-pill { display: inline-block; font-size: 12px; font-weight: 600; line-height: 20px; padding: 0 8px; border-radius: 999px; background: color-mix(in oklab, var(--surface-2), var(--ink) 7%); color: var(--ink-2); }
  .dt-tasks[data-v=pill] .dt-shape { display: none; }
  .dt-tasks[data-v=shape] td:nth-child(-n+2) .dt-pill { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }
  .dt-tasks[data-v=shape] .dt-pill { border-radius: 6px; font-weight: 500; }
  .dt-tasks[data-v=pill] .dt-pill[data-c=blue] { --h: 255; } .dt-tasks[data-v=pill] .dt-pill[data-c=amber] { --h: 85; } .dt-tasks[data-v=pill] .dt-pill[data-c=green] { --h: 150; }
  .dt-tasks[data-v=pill] .dt-pill[data-c=red] { --h: 20; } .dt-tasks[data-v=pill] .dt-pill[data-c=orange] { --h: 55; } .dt-tasks[data-v=pill] .dt-pill[data-c=violet] { --h: 300; }
  .dt-tasks[data-v=pill] .dt-pill[data-c=pink] { --h: 350; } .dt-tasks[data-v=pill] .dt-pill[data-c=teal] { --h: 195; }
  .dt-tasks[data-v=pill] .dt-pill:not([data-c=""]) { background: light-dark(oklch(91% 0.075 var(--h)), oklch(37% 0.09 var(--h))); color: light-dark(oklch(38% 0.12 var(--h)), oklch(90% 0.08 var(--h))); }
  .dt-tip { position: absolute; z-index: 5; left: 16px; max-width: calc(100% - 32px); padding: 6px 10px; border-radius: 8px; background: var(--ink); color: var(--bg); font-size: 13px; font-weight: 500; pointer-events: none; opacity: 0; transition: opacity 150ms var(--ease-out); }
  .dt-tip.is-on { opacity: 1; }
  @media (prefers-reduced-motion: reduce) { .dt-tip, .dt-pin tr > *::after { transition: none !important; } }
  `,
  demos: [
    {
      key: 'table-align', f: 'tables',
      t: 'Numbers right, text left',
      n: 'Find the biggest amount. <b>Aligned</b>, it\'s the one that sticks out furthest. <b>Centred</b>, you have to read every number, and the headers float over nothing in particular.',
      h: `<div class="stack-v">${slot}<div class="dt-card">${table(orders.slice(0, 5).map(line), ' data-v="ok"')}</div></div>`,
      i(el) { const t = $(el, '.dt'); $(el, '.seg-slot').replaceWith(DD.seg([['ok', 'Aligned'], ['centre', 'Centred']], 'ok', v => { t.dataset.v = v; }, 'Columns')); },
    },
    {
      key: 'table-hairline', f: 'tables',
      t: 'One hairline between rows',
      n: 'On the web, move the pointer down the rows. On a phone, tap one. With <b>one hairline</b> the row you\'re on is the only thing lit. With <b>stripes and a grid</b> it has to compete with every other row.',
      h: `<div class="stack-v">${slot}<div class="dt-card">${table(orders.slice(0, 5).map(o => line(o).replace(o[1], `<button type="button">${o[1]}</button>`)), ' data-v="line"').replace('class="dt"', 'class="dt dt-rows"')}</div>${say}</div>`,
      i(el) {
        const t = $(el, '.dt'), p = $(el, '.dt-say');
        $(el, '.seg-slot').replaceWith(DD.seg([['line', 'One hairline'], ['grid', 'Stripes and grid']], 'line', v => { t.dataset.v = v; }, 'Rows'));
        $(t, 'tbody').addEventListener('click', e => {
          const r = e.target.closest('tr');
          $$(t, 'tr').forEach(x => x.classList.toggle('is-open', x === r));
          p.textContent = `Row picked: ${$(r, 'button').textContent}`;
        });
      },
    },
    {
      key: 'table-density', f: 'tables',
      t: 'Three row heights',
      n: 'The box never changes size, only the rows do. <b>Compact</b> fits more on screen for people who work here all day, <b>comfortable</b> gives each row room to be read. On a phone, compact stops at 44 px so a thumb can still hit the row.',
      h: `<div class="stack-v">${slot}<div class="dt-card"><div class="dt-fit" tabindex="0" role="region" aria-label="Invoices">${table(orders.map(line))}</div></div>${say}</div>`,
      i(el) {
        const t = $(el, '.dt'), p = $(el, '.dt-say'), small = DD.view === 'web' ? 40 : 44;
        const set = v => {
          t.style.setProperty('--row-h', `${v}px`);
          p.textContent = `${v} px rows: ${+(288 / v).toFixed(1)} fit in the same space`;
        };
        $(el, '.seg-slot').replaceWith(DD.seg([[String(small), 'Compact'], ['48', 'Default'], ['56', 'Comfortable']], '48', set, 'Row height'));
        set(48);
      },
    },
    {
      key: 'table-pinned', f: 'tables',
      t: 'Pinned header and first column',
      n: 'Scroll the table sideways and down. <b>Pinned</b>, the customer and the header stay with you, and a soft shadow shows where the rest slides under. <b>Not pinned</b>, you\'re left with plans and regions and no idea whose they are.',
      h: `<div class="stack-v">${slot}<div class="dt-card"><div class="dt-pin" data-v="on" tabindex="0" role="region" aria-label="Invoices, scrolls both ways"><table class="dt"><thead><tr><th scope="col">Customer</th><th scope="col">Invoice</th><th scope="col" class="dt-num">Amount</th><th scope="col">Status</th><th scope="col">Due date</th><th scope="col">Plan</th><th scope="col">Region</th><th scope="col" class="dt-num">Seats</th></tr></thead><tbody>${wide}</tbody></table></div></div></div>`,
      i(el) {
        const box = $(el, '.dt-pin');
        const mark = () => box.toggleAttribute('data-scrolled', box.scrollLeft > 0);
        box.addEventListener('scroll', mark, { passive: true });
        $(el, '.seg-slot').replaceWith(DD.seg([['on', 'Pinned'], ['off', 'Not pinned']], 'on', v => { box.dataset.v = v; }, 'Header and first column'));
        const start = () => { box.scrollLeft = 150; mark(); };      // already part way across, so the difference shows at once
        start(); requestAnimationFrame(start);
      },
    },
    {
      key: 'table-missing', f: 'tables',
      t: 'Missing gets a dash, not a blank',
      n: 'Three rows have no ordinary value: one is <b>missing</b>, one is really <b>zero</b> and one is still <b>loading</b>. Switch to blanks and try to tell which is which.',
      h: `<div class="stack-v">${slot}<div class="dt-card" data-v="dash"><table class="dt"><thead><tr><th scope="col">Customer</th><th scope="col" class="dt-num">Paid so far</th><th scope="col">Due date</th></tr></thead><tbody>
        <tr><th scope="row">Larkspur Studio</th><td class="dt-num">$1,860.00</td><td>Jun 9</td></tr>
        <tr><th scope="row">Otto Brandt</th><td class="dt-num">$75.00</td><td><span class="dt-none" aria-hidden="true">–</span><span class="vh">No due date</span></td></tr>
        <tr><th scope="row">Harbour Lane</th><td class="dt-num"><span class="dt-zero">$0.00</span></td><td>May 30</td></tr>
        <tr><th scope="row">Mei Tanaka</th><td class="dt-num"><span class="dt-bar" aria-hidden="true"></span><span class="vh">Loading</span></td><td>Jun 18</td></tr>
      </tbody></table></div>${say}</div>`,
      i(el) {
        const c = $(el, '.dt-card'), p = $(el, '.dt-say');
        const set = v => { c.dataset.v = v; p.textContent = v === 'dash' ? 'Dash: missing. $0.00: nothing paid. Bar: loading.' : 'Missing, zero or loading?'; };
        $(el, '.seg-slot').replaceWith(DD.seg([['dash', 'Three looks'], ['blank', 'All blank']], 'dash', set, 'Empty cells'));
        set('dash');
      },
    },
    {
      key: 'table-one-line', f: 'tables',
      t: 'One line per row',
      n: 'Names are cut, amounts never are. On the web, rest the pointer on a cut name or tab to it for the full one. On a phone, tap the name. <b>Wrapped</b>, two long names push the rows out of step.',
      h: `<div class="stack-v">${slot}<div class="dt-card"><table class="dt dt-long" data-v="cut"><thead><tr><th scope="col">Customer</th><th scope="col" class="dt-num">Amount</th><th scope="col">Due date</th></tr></thead><tbody>${longNames.map(([who, amount, due]) => `<tr><th scope="row"><button type="button">${who}</button></th><td class="dt-num">${money(amount)}</td><td>${due}</td></tr>`).join('')}</tbody></table><div class="dt-tip" aria-hidden="true"></div></div>${say}</div>`,
      i(el) {
        const card = $(el, '.dt-card'), t = $(el, '.dt'), tip = $(el, '.dt-tip'), p = $(el, '.dt-say');
        const cut = b => b.scrollWidth > b.clientWidth;
        let timer;
        const hide = () => { clearTimeout(timer); tip.classList.remove('is-on'); };
        const show = b => {
          if (!cut(b)) return;
          tip.textContent = b.textContent;
          const r = b.getBoundingClientRect(), c = card.getBoundingClientRect(), k = c.width / card.offsetWidth || 1;
          const above = (r.top - c.top) / k - tip.offsetHeight - 2;
          tip.style.top = `${above}px`;
          tip.classList.add('is-on');
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['cut', 'One line'], ['wrap', 'Wrapped']], 'cut', v => { t.dataset.v = v; hide(); p.textContent = ''; }, 'Long names'));
        for (const b of $$(t, 'button')) {
          b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && DD.view === 'web') { clearTimeout(timer); timer = setTimeout(show, 400, b); } });
          b.addEventListener('pointerleave', hide);
          b.addEventListener('focus', () => { if (b.matches(':focus-visible')) show(b); });
          b.addEventListener('blur', hide);
          b.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
          b.addEventListener('click', () => { p.textContent = b.textContent; });
        }
      },
    },
    {
      key: 'table-status-shape', f: 'tables',
      t: 'Status as a shape, not a coloured pill',
      n: 'Switch to <b>coloured pills</b> and look for the main button. With <b>shapes</b> it\'s the only strong colour left, and the titles get their width back. Rest the pointer on a shape for its name, or pick a row to read it.',
      h: `<div class="stack-v">${slot}<div class="dt-card"><div class="dt-bar-top"><span>Open tasks</span><button type="button">New task</button></div><table class="dt dt-rows dt-tasks" data-v="shape"><thead class="vh"><tr><th scope="col">Status</th><th scope="col">Priority</th><th scope="col">Task</th><th scope="col" class="dt-web">Type</th><th scope="col" class="dt-web">Due date</th></tr></thead><tbody>${tasks.map(task).join('')}</tbody></table></div>${say}</div>`,
      i(el) {
        const t = $(el, '.dt'), p = $(el, '.dt-say');
        const count = () => new Set($$(t, '.dt-pill').filter(x => DD.view === 'web' || !x.closest('.dt-web')).map(x => x.dataset.c).filter(Boolean)).size;
        const set = v => {
          t.dataset.v = v;
          p.textContent = v === 'pill' ? `${count() + 1} colours, all asking for attention` : '1 colour, on the button and the row you\'re on';
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['shape', 'Shapes'], ['pill', 'Coloured pills']], 'shape', set, 'Status'));
        const pick = r => $$(t, 'tbody tr').forEach(x => x.classList.toggle('is-open', x === r));
        $(t, 'tbody').addEventListener('click', e => {
          const r = e.target.closest('tr'), [s, n] = $$(r, 'td .dt-pill');
          pick(r);
          p.textContent = `${s.textContent}, ${n.textContent.toLowerCase()} priority`;
        });
        $(el, '.dt-bar-top button').onclick = () => { p.textContent = 'That\'s the button people came for'; };
        pick($$(t, 'tbody tr')[2]);
        set('shape');
      },
    },
  ],
});
}
