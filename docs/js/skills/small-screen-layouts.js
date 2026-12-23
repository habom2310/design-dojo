/* small-screen-layouts: table to cards, one-line big numbers, 44px on touch only, bottom bar with room below, picking several rows */
{
const { $, $$ } = DD;

const orders = [
  ['Oak desk, 140 cm', 'Late', 'Mina Park', '12 May', '$1,280'],
  ['Reading lamp', 'Packed', 'Theo Lind', '19 May', '$86'],
  ['Wool rug, sand', 'Paid', 'Ana Costa', '23 May', '$410'],
];
const badge = s => `<span class="sl-badge" data-s="${s}">${s}</span>`;
const row = ([item, state, who, due, total]) => `<tr role="row"><td role="cell" class="lead">${item}</td><td role="cell" data-label="Customer">${who}</td><td role="cell" data-label="Due">${due}</td><td role="cell" data-label="Total" class="num">${total}</td><td role="cell" class="state">${badge(state)}</td><td role="cell" class="acts"><button type="button">Invoice</button><button type="button" class="main">Ship</button></td></tr>`;
const slot = '<div class="seg-slot"></div>';
const claims = [['Train to Leeds', 'Ana Costa', '$86'], ['Client lunch', 'Theo Lind', '$142'], ['Desk lamp', 'Mina Park', '$54'], ['Hotel, 2 nights', 'Ana Costa', '$318'], ['Taxi home', 'Sam Reed', '$27']];

DD.skill({
  slug: 'small-screen-layouts',
  name: 'Small-screen layouts',
  group: 'Type and layout',
  tagline: 'Fits the laptop. Now make it fit the phone.',
  blurb: 'Places where a laptop screen breaks at 375 px, and the fix for each: wide tables become cards, big numbers stay on one line, targets grow to 44 px for thumbs only, the bottom bar leaves room for the last row, and several rows can be picked and handled with one press.',
  css: `
  .sl-phone { width: 100%; max-width: 320px; background: var(--bg); border: 1px solid var(--line); border-radius: 24px; overflow: hidden; text-align: left; font-size: 14px; line-height: 1.4; position: relative; }
  :root[data-view=web] .sl-phone:has(.sl-table, .sl-kpis, .sl-pickbar) { max-width: 520px; border-radius: 16px; }
  :root[data-view=web] .sl-phone:has(.sl-table) { max-width: 660px; }
  .sl-scroll { height: 340px; overflow: auto; padding: 12px; overscroll-behavior: contain; }
  .sl-badge { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--surface); color: var(--ink-2); white-space: nowrap; }
  .sl-badge[data-s=Late] { background: var(--accent-soft); color: light-dark(oklch(45% 0.16 32), oklch(84% 0.1 32)); }
  .sl-badge[data-s=Paid] { background: light-dark(oklch(94% 0.05 150), oklch(31% 0.06 150)); color: light-dark(oklch(40% 0.11 150), oklch(85% 0.1 150)); }

  .sl-table { border-collapse: collapse; }
  :root[data-view=web] .sl-scroll:has(.sl-table) { height: auto; min-height: 220px; max-height: 340px; }
  .sl-table .num { font-variant-numeric: tabular-nums; }
  [data-v=table] .sl-table { min-width: 640px; }
  [data-v=key] .sl-table { width: 100%; }
  [data-v=key] .sl-table tr > :is(:nth-child(2), :nth-child(3), :nth-child(6)) { display: none; }
  :root[data-view=web] [data-v=table] .sl-table { min-width: 0; width: 100%; }
  :is([data-v=table], [data-v=key]) .sl-table :is(th, td) { text-align: left; padding: 12px 8px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  :is([data-v=table], [data-v=key]) .sl-table th { font-size: 12px; font-weight: 500; color: var(--ink-2); }
  [data-v=cards] .sl-table, [data-v=cards] .sl-table tbody { display: block; width: 100%; }
  [data-v=cards] .sl-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  [data-v=cards] .sl-table tbody tr { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; padding: 14px 16px; margin-bottom: 8px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface-2); }
  [data-v=cards] .sl-table td { padding: 0; }
  [data-v=cards] .sl-table .lead { font-weight: 600; grid-row: 1; margin-bottom: 4px; }
  [data-v=cards] .sl-table .state { grid-row: 1; grid-column: 2; }
  [data-v=cards] .sl-table td[data-label] { grid-column: 1 / -1; display: flex; justify-content: space-between; gap: 16px; }
  [data-v=cards] .sl-table td[data-label]::before { content: attr(data-label); color: var(--ink-2); }
  .sl-table .acts button { min-height: 32px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: transparent; font-size: 13px; font-weight: 600; cursor: pointer; }
  .sl-table .acts button + button { margin-left: 6px; }
  .sl-table .acts .main { background: var(--ink); border-color: var(--ink); color: var(--bg); }
  [data-v=cards] .sl-table .acts { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }
  [data-v=cards] .sl-table .acts button { min-height: 44px; margin: 0; border-radius: 10px; font-size: 14px; }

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

  .sl-pickhead { display: flex; align-items: center; justify-content: space-between; height: 60px; padding: 0 16px; border-bottom: 1px solid var(--line); }
  .sl-pickhead span { color: var(--ink-2); font-size: 13px; }
  .sl-picks { list-style: none; margin: 0; padding: 12px; display: grid; gap: 8px; align-content: start; height: 330px; overflow: auto; overscroll-behavior: contain; }
  .sl-picks li { margin: 0; }
  .sl-pick { display: grid; grid-template-columns: 20px 1fr auto; gap: 0 12px; align-items: center; padding: 10px 14px; min-height: 60px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface-2); cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
  .sl-pick:has(:checked) { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  .sl-pick:has(:focus-visible) { outline: 2px solid var(--focus); outline-offset: 2px; }
  .sl-pick input { grid-row: 1 / 3; width: 20px; height: 20px; margin: 0; accent-color: var(--accent); outline: none; cursor: inherit; }
  .sl-pick b { font-weight: 600; }
  .sl-pick small { grid-column: 2; font-size: 12px; color: var(--ink-2); }
  .sl-pick em { grid-area: 1 / 3 / 3 / 4; font-style: normal; font-variant-numeric: tabular-nums; }
  .sl-none { text-align: center; color: var(--ink-2); padding-block: 48px; }
  .sl-none button { display: block; margin: 8px auto 0; min-height: 44px; padding: 0 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface-2); font-weight: 600; cursor: pointer; }
  .sl-pickbar { position: absolute; inset: auto 0 0 0; display: flex; align-items: center; gap: 8px; padding: 8px 12px 30px 8px; background: var(--surface-2); border-top: 1px solid var(--line); font-variant-numeric: tabular-nums; translate: 0 100%; visibility: hidden; transition: translate var(--dur-m) var(--ease-out), visibility 0s var(--dur-m); }
  .is-picking .sl-pickbar { translate: 0 0; visibility: visible; transition-delay: 0s; }
  .is-picking .sl-picks { padding-bottom: 98px; scroll-padding-bottom: 98px; }
  .sl-pickbar span { flex: 1; font-weight: 500; }
  .sl-pickbar button { min-height: 44px; border: 0; border-radius: 12px; font-weight: 600; cursor: pointer; }
  .sl-pickbar .sl-x { width: 44px; display: grid; place-items: center; background: transparent; color: var(--ink-2); }
  .sl-pickbar .sl-act { padding: 0 20px; background: var(--ink); color: var(--bg); }
  :root[data-view=web] .sl-pickbar { inset: 0 0 auto 0; height: 60px; padding: 0 8px; border-top: 0; border-bottom: 1px solid var(--line); translate: 0 -100%; }
  :root[data-view=web] .is-picking .sl-pickbar { translate: 0 0; }
  :root[data-view=web] .sl-pickbar button { min-height: 36px; }
  :root[data-view=web] .sl-picks { height: auto; min-height: 352px; padding-bottom: 12px; }
  :root[data-view=web] .sl-phone:has(.sl-pickbar) .sl-home { display: none; }
  @media (prefers-reduced-motion: reduce) { .sl-line button, .sl-pickbar, .is-picking .sl-pickbar { transition: none; } }
  `,
  demos: [
    {
      key: 'table-cards', f: 'pages',
      t: 'Table to cards on a phone',
      wide: true,
      n: 'On the web the table fits. At phone width, pick <b>All columns</b> and look for the late order: its status and buttons are off the right edge. As cards, name and status come first and both buttons are easy to hit. <b>Key columns</b> keeps a table for looking things up.',
      h: `<div class="stack-v">${slot}<div class="sl-phone" data-v="cards"><div class="sl-scroll" tabindex="0" role="region" aria-label="Orders"><table class="sl-table" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">Order</th><th role="columnheader">Customer</th><th role="columnheader">Due</th><th role="columnheader">Total</th><th role="columnheader">Status</th><th role="columnheader">Actions</th></tr></thead><tbody role="rowgroup">${orders.map(row).join('')}</tbody></table></div></div></div>`,
      i(el) {
        const p = $(el, '.sl-phone'), box = $(el, '.sl-scroll');
        if (DD.view === 'web') p.dataset.v = 'table';
        $(el, '.seg-slot').replaceWith(DD.seg([['cards', 'Cards'], ['key', 'Key columns'], ['table', 'All columns']], DD.view === 'web' ? 'table' : 'cards', v => { p.dataset.v = v; box.scrollTo(0, 0); }, 'Orders as'));
        box.addEventListener('click', e => { if (e.target.closest('.acts button')) DD.toast('Nothing is sent, it\'s a demo'); });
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
    {
      key: 'pick-several', f: 'tables',
      t: 'Select a few, act once',
      n: 'Tap the claims you want. The bar and its button <b>count along</b>, and pressing it once handles them all. Undo stays in the same place. On the web the bar covers the header instead, so no row moves.',
      h: `<div class="stack-v"><div class="sl-phone"><div class="sl-pickhead"><b>Expense claims</b><span></span></div><ul class="sl-picks" aria-label="Expense claims">${claims.map(([t, who, sum], k) => `<li><label class="sl-pick"><input type="checkbox"${k < 2 ? ' checked' : ''}><b>${t}</b><small>${who}</small><em>${sum}</em></label></li>`).join('')}<li class="sl-none" hidden>All claims handled.<button type="button">Start again</button></li></ul><div class="sl-pickbar" role="group" aria-label="Selected claims"><button type="button" class="sl-x" aria-label="Clear selection">${DD.icon.x}</button><span></span><button type="button" class="sl-act"></button></div><i class="sl-home"></i></div><p class="vh" role="status"></p></div>`,
      i(el) {
        const p = $(el, '.sl-phone'), list = $(el, '.sl-picks'), none = $(el, '.sl-none'), act = $(el, '.sl-act'), x = $(el, '.sl-x');
        const count = $(el, '.sl-pickbar span'), left = $(el, '.sl-pickhead span'), say = $(el, '[role=status]');
        const boxes = $$(el, '.sl-pick input'), row = b => b.closest('li');
        const picked = () => boxes.filter(b => b.checked && !row(b).hidden);
        let done = [];                                   // the last batch, for Undo
        const draw = () => {
          const n = picked().length, waiting = boxes.filter(b => !row(b).hidden).length;
          left.textContent = `${waiting} waiting`;
          none.hidden = waiting > 0;
          p.classList.toggle('is-picking', n > 0 || done.length > 0);
          if (!n && !done.length) return;                // keep the words while the bar slides away
          count.textContent = done.length ? `${done.length} approved` : `${n} selected`;
          act.textContent = done.length ? 'Undo' : `Approve ${n}`;
          x.setAttribute('aria-label', done.length ? 'Close' : 'Clear selection');
        };
        const tell = t => { say.textContent = t; };
        list.addEventListener('change', e => {
          done = []; draw();
          tell(`${picked().length} selected`);
          if (e.target.checked) row(e.target).scrollIntoView({ block: 'nearest' });
        });
        act.addEventListener('click', () => {
          if (done.length) { done.forEach(b => { row(b).hidden = false; b.checked = true; }); done = []; tell('Undone'); }
          else { done = picked(); done.forEach(b => { row(b).hidden = true; b.checked = false; }); tell(`${done.length} approved`); }
          draw();
        });
        x.addEventListener('click', () => {
          tell(done.length ? '' : 'Selection cleared');
          boxes.forEach(b => { b.checked = false; }); done = []; draw();
          (boxes.find(b => !row(b).hidden) || $(none, 'button')).focus({ preventScroll: true });
        });
        $(none, 'button').addEventListener('click', () => { boxes.forEach(b => { row(b).hidden = false; b.checked = false; }); done = []; draw(); boxes[0].focus({ preventScroll: true }); });
        draw();
      },
    },
  ],
});
}
