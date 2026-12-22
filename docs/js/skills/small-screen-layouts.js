/* small-screen-layouts: table to cards, one-line big numbers, 44px on touch only, bottom bar with room below */
{
const { $, $$ } = DD;

const orders = [
  ['Oak desk, 140 cm', 'Late', 'Mina Park', '12 May', '$1,280'],
  ['Reading lamp', 'Packed', 'Theo Lind', '19 May', '$86'],
  ['Wool rug, sand', 'Paid', 'Ana Costa', '23 May', '$410'],
];
const badge = s => `<span class="sl-badge" data-s="${s}">${s}</span>`;
const row = ([item, state, who, due, total]) => `<tr role="row"><td role="cell" class="lead">${item}</td><td role="cell" data-label="Customer">${who}</td><td role="cell" data-label="Due">${due}</td><td role="cell" data-label="Total" class="num">${total}</td><td role="cell" class="state">${badge(state)}</td></tr>`;
const slot = '<div class="seg-slot"></div>';

DD.skill({
  slug: 'small-screen-layouts',
  name: 'Small-screen layouts',
  group: 'Type and layout',
  tagline: 'Fits the laptop. Now make it fit the phone.',
  blurb: 'Four places where a laptop screen breaks at 375 px, and the fix for each: wide tables become cards, big numbers stay on one line, targets grow to 44 px for thumbs only, and the bottom bar leaves room for the last row.',
  css: `
  .sl-phone { width: 100%; max-width: 320px; background: var(--bg); border: 1px solid var(--line); border-radius: 24px; overflow: hidden; text-align: left; font-size: 14px; line-height: 1.4; position: relative; }
  :root[data-view=web] .sl-phone:has(.sl-table, .sl-kpis) { max-width: 520px; border-radius: 16px; }
  .sl-scroll { height: 340px; overflow: auto; padding: 12px; overscroll-behavior: contain; }
  .sl-badge { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--surface); color: var(--ink-2); white-space: nowrap; }
  .sl-badge[data-s=Late] { background: var(--accent-soft); color: light-dark(oklch(45% 0.16 32), oklch(84% 0.1 32)); }
  .sl-badge[data-s=Paid] { background: light-dark(oklch(94% 0.05 150), oklch(31% 0.06 150)); color: light-dark(oklch(40% 0.11 150), oklch(85% 0.1 150)); }

  .sl-table { border-collapse: collapse; }
  :root[data-view=web] .sl-scroll:has(.sl-table) { height: auto; min-height: 220px; max-height: 340px; }
  .sl-table .num { font-variant-numeric: tabular-nums; }
  [data-v=table] .sl-table { min-width: 540px; }
  :root[data-view=web] [data-v=table] .sl-table { min-width: 0; width: 100%; }
  [data-v=table] .sl-table :is(th, td) { text-align: left; padding: 12px 8px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  [data-v=table] .sl-table th { font-size: 12px; font-weight: 500; color: var(--ink-2); }
  [data-v=cards] .sl-table, [data-v=cards] .sl-table tbody { display: block; width: 100%; }
  [data-v=cards] .sl-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  [data-v=cards] .sl-table tbody tr { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; padding: 14px 16px; margin-bottom: 8px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface-2); }
  [data-v=cards] .sl-table td { padding: 0; }
  [data-v=cards] .sl-table .lead { font-weight: 600; grid-row: 1; margin-bottom: 4px; }
  [data-v=cards] .sl-table .state { grid-row: 1; grid-column: 2; }
  [data-v=cards] .sl-table td[data-label] { grid-column: 1 / -1; display: flex; justify-content: space-between; gap: 16px; }
  [data-v=cards] .sl-table td[data-label]::before { content: attr(data-label); color: var(--ink-2); }

  .sl-kpis { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 12px; align-items: stretch; min-height: 180px; align-content: center; }
  .sl-kpi { background: var(--surface-2); border: 1px solid var(--line); border-radius: 14px; padding: 12px; overflow: hidden; }
  .sl-kpi small { display: block; font-size: 12px; color: var(--ink-2); }
  .sl-kpi strong { display: block; font-weight: 650; letter-spacing: -0.02em; line-height: 1.1; margin-block: 6px 4px; font-variant-numeric: tabular-nums; }
  [data-v=wrap] .sl-kpi strong { font-size: 48px; }
  .sl-kpi { container-type: inline-size; }
  [data-v=line] .sl-kpi strong { font-size: clamp(18px, 24cqi, 28px); white-space: nowrap; }

  .sl-touch { --h: 28px; --g: 4px; padding: 8px 12px; cursor: default; touch-action: manipulation; user-select: none; -webkit-user-select: none; }
  .sl-touch[data-v=thumb] { --h: 44px; --g: 8px; }
  .sl-line { display: flex; align-items: center; gap: var(--g); padding-block: 6px; border-bottom: 1px solid var(--line); }
  .sl-line:last-child { border-bottom: 0; }
  .sl-line span { flex: 1; font-weight: 500; }
  .sl-line button { min-height: var(--h); min-width: var(--h); padding: 0 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface-2); font-size: 13px; font-weight: 500; cursor: pointer; transition: min-height 200ms var(--ease-out); }
  .sl-thumb { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; background: var(--accent); opacity: 0; pointer-events: none; }
  .sl-thumb.go { animation: sl-thumb 600ms var(--ease-out); }
  @keyframes sl-thumb { from { opacity: 0.4; } to { opacity: 0; } }
  .sl-say { font-size: 13px; color: var(--ink-2); margin: 0; min-height: 1.5em; text-align: center; }

  .sl-bar { position: absolute; inset: auto 0 0 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 16px; background: var(--surface-2); border-top: 1px solid var(--line); }
  .sl-bar b { font-variant-numeric: tabular-nums; }
  .sl-bar button { min-height: 44px; padding: 0 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 600; }
  .sl-home { position: absolute; inset: auto 0 8px 0; margin-inline: auto; width: 110px; height: 5px; border-radius: 9px; background: var(--ink); opacity: 0.55; pointer-events: none; }
  [data-v=room] .sl-bar { padding-bottom: calc(8px + 22px); }
  [data-v=room] .sl-list { padding-bottom: calc(60px + 22px + 16px); }
  .sl-item { display: flex; justify-content: space-between; gap: 12px; padding: 14px 16px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface-2); margin-bottom: 8px; }
  .sl-item:last-child { margin-bottom: 0; border-color: var(--accent); }
  @media (prefers-reduced-motion: reduce) { .sl-line button { transition: none; } }
  `,
  demos: [
    {
      key: 'table-cards', f: 'pages',
      t: 'Table to cards on a phone',
      n: 'On the web the table fits. At phone width, pick <b>Table</b> and look for the late order: the status is off the right edge. As cards, the name and status come first and nothing needs a sideways swipe.',
      h: `<div class="stack-v">${slot}<div class="sl-phone" data-v="cards"><div class="sl-scroll" tabindex="0" role="region" aria-label="Orders"><table class="sl-table" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">Order</th><th role="columnheader">Customer</th><th role="columnheader">Due</th><th role="columnheader">Total</th><th role="columnheader">Status</th></tr></thead><tbody role="rowgroup">${orders.map(row).join('')}</tbody></table></div></div></div>`,
      i(el) {
        const p = $(el, '.sl-phone'), box = $(el, '.sl-scroll');
        if (DD.view === 'web') p.dataset.v = 'table';
        $(el, '.seg-slot').replaceWith(DD.seg([['cards', 'Cards'], ['table', 'Table']], DD.view === 'web' ? 'table' : 'cards', v => { p.dataset.v = v; box.scrollTo(0, 0); }, 'Orders as'));
      },
    },
    {
      key: 'kpi-one-line', f: 'numbers',
      t: 'Big numbers stay on one line',
      n: 'At the laptop\'s <b>48 px</b> the plus sign ends up alone and the figure runs out of its card. Capped and kept on one line, both cards stay level.',
      h: `<div class="stack-v">${slot}<div class="sl-phone"><div class="sl-kpis" data-v="line"><div class="sl-kpi"><small>Revenue</small><strong>+<wbr>$12.8K</strong><small>vs last month</small></div><div class="sl-kpi"><small>Refunds</small><strong>-<wbr>$940</strong><small>vs last month</small></div></div></div></div>`,
      i(el) { const k = $(el, '.sl-kpis'); $(el, '.seg-slot').replaceWith(DD.seg([['line', 'One line'], ['wrap', '48 px']], 'line', v => { k.dataset.v = v; }, 'Number size')); },
    },
    {
      key: 'thumb-targets', f: 'buttons',
      t: '44px for thumbs, dense for a mouse',
      n: 'Tap Edit or Share quickly at both sizes. At <b>28 px</b> a thumb easily hits the wrong one or the gap; at <b>44 px</b> there\'s room to be a little off. It starts on 44 px on a phone and 28 px on the web.',
      h: `<div class="stack-v">${slot}<div class="sl-phone"><div class="sl-touch">${['Oak desk', 'Reading lamp', 'Wool rug'].map(t => `<div class="sl-line"><span>${t}</span><button type="button">Edit</button><button type="button">Share</button></div>`).join('')}</div><i class="sl-thumb"></i></div><p class="sl-say" role="status"></p></div>`,
      i(el) {
        const coarse = DD.view ? DD.view === 'phone' : matchMedia('(pointer: coarse)').matches;
        const phone = $(el, '.sl-phone'), box = $(el, '.sl-touch'), dot = $(el, '.sl-thumb'), say = $(el, '.sl-say');
        box.dataset.v = coarse ? 'thumb' : 'mouse';
        say.textContent = coarse ? 'A finger needs 44 px targets.' : 'A mouse is fine with 28 px targets.';
        $(el, '.seg-slot').replaceWith(DD.seg([['mouse', 'Mouse, 28 px'], ['thumb', 'Thumb, 44 px']], box.dataset.v, v => { box.dataset.v = v; say.textContent = ''; }, 'Target size'));
        box.addEventListener('click', e => {
          const b = e.target.closest('button');
          if (e.detail) {                                // a real tap or click, not the keyboard
            const r = phone.getBoundingClientRect();
            dot.style.left = `${e.clientX - r.left}px`; dot.style.top = `${e.clientY - r.top}px`;
            DD.restart(dot, 'go');
          }
          say.textContent = b ? `${b.textContent}: ${$(b.parentElement, 'span').textContent}` : 'Missed the buttons.';
        });
      },
    },
    {
      key: 'bottom-bar-room', f: 'pages',
      t: 'Bottom bar that hides nothing',
      n: 'The list is scrolled to its end. With <b>no room</b>, the outlined last order is stuck behind the bar and the button sits on the home indicator. With room below, both are clear.',
      h: `<div class="stack-v">${slot}<div class="sl-phone" data-v="room"><div class="sl-scroll sl-list" tabindex="0" role="region" aria-label="Order list">${['Oak desk', 'Reading lamp', 'Wool rug', 'Desk chair', 'Book stand', 'Wall hooks', 'Last order'].map((t, k) => `<div class="sl-item"><span>${t}</span><span>$${[1280, 86, 410, 320, 48, 24, 65][k].toLocaleString('en-US')}</span></div>`).join('')}</div><div class="sl-bar"><b>$2,233</b><button type="button">Check out</button></div><i class="sl-home"></i></div></div>`,
      i(el) {
        const p = $(el, '.sl-phone'), list = $(el, '.sl-list');
        const end = () => { list.scrollTop = list.scrollHeight; };
        $(el, '.seg-slot').replaceWith(DD.seg([['room', 'Room below'], ['hidden', 'No room']], 'room', v => { p.dataset.v = v; end(); }, 'Bottom bar'));
        $(el, '.sl-bar button').addEventListener('click', () => DD.toast('Nothing to pay here, it\'s a demo'));
        end(); requestAnimationFrame(end);
      },
    },
  ],
});
}
