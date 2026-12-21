/* overlay-and-loading-transitions: expand, grow from trigger, tooltips, toasts, island, skeleton, cascade */
{
const { $, $$, restart, reduce, icon, toast, wait } = DD;

DD.skill({
  slug: 'overlay-and-loading-transitions',
  name: 'Overlay and loading transitions',
  group: 'Overlays and loading',
  tagline: 'Cards that open into detail, menus that grow from their button.',
  blurb: 'Things that appear on top should come from somewhere: a card grows into its detail view, a menu grows out of its trigger and shrinks back into it, an alert grows out of a pill. Loading states cross-fade into content.',
  css: `
  .ov-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; position: relative; min-height: 220px; }
  .ov-card { border: 0; border-radius: 16px; padding: 12px; text-align: left; cursor: pointer; color: white; font-weight: 600; display: grid; align-content: end; min-height: 100px; background: var(--c); }
  .ov-detail { position: absolute; inset: 0; border-radius: 18px; color: white; padding: 18px; display: grid; align-content: start; gap: 8px; background: var(--c); cursor: pointer; }
  .ov-detail b { font-size: 24px; letter-spacing: -0.02em; } .ov-detail p { margin: 0; font-size: 14px; opacity: .9; }
  ::view-transition-group(ov-hero) { animation-duration: 350ms; animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
  .ov-menu-wrap { position: relative; width: 220px; height: 210px; }
  .ov-trigger { display: inline-flex; gap: 6px; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 12px; border: 0; background: var(--surface); font-weight: 600; cursor: pointer; }
  .ov-menu { position: absolute; top: 50px; left: 0; width: 200px; background: var(--surface-3); border-radius: 14px; box-shadow: var(--shadow-3); padding: 6px; list-style: none; margin: 0; border: 1px solid var(--line);
    transform-origin: top left; transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out); }
  .ov-menu:not([data-open]) { opacity: 0; transform: scale(0.95); pointer-events: none; transition-duration: 160ms; }
  .ov-menu.center { transform-origin: center; }
  .ov-menu li button { width: 100%; text-align: left; border: 0; background: none; padding: 10px 12px; border-radius: 9px; cursor: pointer; font-size: 15px; min-height: 40px; }
  .ov-menu li button:hover { background: var(--surface); }
  .ov-tools { display: flex; gap: 4px; background: var(--surface); padding: 6px; border-radius: 14px; position: relative; margin-top: 40px; }
  .ov-tools button { position: relative; width: 44px; height: 44px; border: 0; background: none; border-radius: 10px; cursor: pointer; display: grid; place-items: center; color: var(--ink); }
  .ov-tools button:hover { background: var(--surface-2); }
  .tip { position: absolute; bottom: calc(100% + 8px); left: 50%; translate: -50% 0; white-space: nowrap; background: var(--ink); color: var(--bg); font-size: 13px; font-weight: 500; padding: 6px 10px; border-radius: 8px; pointer-events: none;
    opacity: 0; transform: scale(0.97); transform-origin: bottom center; transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out); }
  .tip[data-open] { opacity: 1; transform: none; }
  .tip[data-instant] { transition: none; }
  .island-stage { position: relative; width: 100%; max-width: 300px; height: 200px; border-radius: 30px; background: var(--surface); overflow: hidden; }
  .island { position: absolute; top: 12px; left: 50%; translate: -50% 0; width: 110px; height: 32px; border-radius: 16px; background: #000; color: #fff; overflow: hidden; display: grid; place-items: center;
    transition: width 450ms var(--ease-spring), height 450ms var(--ease-spring), border-radius 450ms var(--ease-spring); }
  .island[data-open="true"] { width: calc(100% - 24px); height: 80px; border-radius: 30px; }
  .island-content { opacity: 0; filter: blur(4px); transition: opacity 150ms, filter 150ms; white-space: nowrap; display: flex; align-items: center; gap: 12px; font-size: 15px; }
  .island-content i { width: 40px; height: 40px; border-radius: 50%; background: oklch(70% .17 40); display: grid; place-items: center; font-style: normal; }
  .island-content small { display: block; opacity: .7; font-size: 13px; }
  .island[data-open="true"] .island-content { opacity: 1; filter: none; transition-delay: 180ms; }
  .island-stage .btn { position: absolute; bottom: 14px; left: 50%; translate: -50% 0; }
  .load-swap { display: grid; width: 100%; max-width: 300px; }
  .load-swap > * { grid-area: 1 / 1; transition: opacity 300ms var(--ease-out), filter 300ms var(--ease-out); }
  .load-swap[data-loaded="false"] .content, .load-swap[data-loaded="true"] .skeleton { opacity: 0; filter: blur(6px); pointer-events: none; }
  .skeleton, .content { display: grid; grid-template-columns: 56px 1fr; gap: 12px; align-items: center; background: var(--surface); border-radius: 16px; padding: 14px; }
  .skeleton .av { width: 56px; height: 56px; border-radius: 50%; background: var(--line); animation: pulse 1.4s ease-in-out infinite; }
  .skeleton .bar { height: 12px; border-radius: 6px; background: var(--line); animation: pulse 1.4s ease-in-out infinite; margin: 6px 0; }
  @keyframes pulse { 50% { opacity: 0.5; } }
  .content .av { width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, oklch(75% .12 40), oklch(60% .15 10)); }
  .content b { display: block; } .content span { font-size: 14px; color: var(--ink-2); }
  .cascade { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; width: 100%; max-width: 300px; }
  .cascade > li { background: var(--surface); border-radius: 12px; padding: 12px 14px; font-size: 14px; display: flex; justify-content: space-between; animation: row-in 300ms var(--ease-out) both; animation-delay: calc(min(var(--i, 0), 7) * 70ms); }
  .cascade > li span:last-child { color: var(--ink-2); font-variant-numeric: tabular-nums; }
  @keyframes row-in { from { opacity: 0; transform: translateY(8px); } }
  @media (prefers-reduced-motion: reduce) {
    .island { transition-duration: 1ms; } .island-content { filter: none; } .skeleton .bar, .skeleton .av { animation: none; } .load-swap > * { filter: none !important; }
    .cascade > li { animation: row-fade 150ms linear both; animation-delay: 0ms; } @keyframes row-fade { from { opacity: 0; } }
  }`,
  demos: [
    {
      t: 'Card that expands into its detail view',
      n: 'With the View Transitions API the tapped card itself grows into the detail in <b>350 ms</b>, fast then slow. Tap the detail to go back. Browsers without the API just switch.',
      h: `<div class="ov-grid">${[['Kyoto', 330], ['Lisbon', 30], ['Oslo', 230], ['Lima', 80]].map(([t, h]) => `<button class="ov-card" type="button" style="--c:linear-gradient(160deg in oklch, oklch(70% .13 ${h}), oklch(46% .14 ${h + 30}))">${t}</button>`).join('')}</div>`,
      i(el) {
        const grid = $(el, '.ov-grid');
        grid.addEventListener('click', e => {
          const card = e.target.closest('.ov-card'), open = $(grid, '.ov-detail');
          if (open) {
            const back = () => { const src = $(grid, `.ov-card[data-src]`); open.remove(); if (src) { src.style.visibility = ''; src.style.viewTransitionName = 'ov-hero'; src.removeAttribute('data-src'); } };
            open.style.viewTransitionName = 'ov-hero';
            if (!document.startViewTransition || reduce()) return back();
            document.startViewTransition(() => { open.style.viewTransitionName = ''; back(); }).finished.then(() => $$(grid, '.ov-card').forEach(c => c.style.viewTransitionName = ''));
            return;
          }
          if (!card) return;
          const update = () => {
            card.style.viewTransitionName = ''; card.style.visibility = 'hidden'; card.dataset.src = '';
            const d = document.createElement('div');
            d.className = 'ov-detail'; d.style.setProperty('--c', card.style.getPropertyValue('--c')); d.style.viewTransitionName = 'ov-hero';
            d.innerHTML = `<b>${card.textContent}</b><p>Four nights, two neighbourhoods, one long lunch. Tap to close.</p>`;
            grid.appendChild(d);
          };
          if (!document.startViewTransition || reduce()) return update();
          card.style.viewTransitionName = 'ov-hero';
          document.startViewTransition(update).finished.then(() => { const d = $(grid, '.ov-detail'); if (d) d.style.viewTransitionName = ''; });
        });
      },
    },
    {
      t: 'Menu that grows from its trigger',
      n: 'Scale from 0.95 with the origin at the <b>corner nearest the button</b>, 200 ms in and 160 ms out, back into it. Switch to a centre origin and it seems to appear from nowhere.',
      h: `<div class="stack-v"><div class="ov-menu-wrap"><button class="ov-trigger" type="button" aria-expanded="false" aria-haspopup="menu">Sort by ▾</button><ul class="ov-menu" role="menu">${['Newest', 'Price, low to high', 'Price, high to low', 'Most popular'].map(t => `<li role="none"><button role="menuitem" type="button">${t}</button></li>`).join('')}</ul></div><span class="seg-slot"></span></div>`,
      i(el) {
        const trig = $(el, '.ov-trigger'), menu = $(el, '.ov-menu');
        const set = o => { menu.toggleAttribute('data-open', o); trig.setAttribute('aria-expanded', String(o)); };
        trig.onclick = () => set(!menu.hasAttribute('data-open'));
        menu.onclick = e => { const b = e.target.closest('button'); if (b) { trig.firstChild.textContent = b.textContent + ' ▾'; set(false); } };
        $(el, '.seg-slot').replaceWith(DD.seg([['corner', 'From the trigger'], ['center', 'From the centre']], 'corner', v => menu.classList.toggle('center', v === 'center'), 'Origin'));
      },
    },
    {
      t: 'Toolbar tooltips: only the first waits',
      n: 'The first tooltip waits 500 ms and fades in. Slide along to the next icon within 300 ms and it shows <b>instantly with no animation</b>, because you are already reading tooltips. Needs a mouse, or press and hold on touch.',
      h: `<div class="ov-tools">${[['Bold', 'B'], ['Italic', 'I'], ['Link', '🔗'], ['Search', null], ['More', null]].map(([t, g]) => `<button type="button" aria-label="${t}">${g === 'B' ? '<b>B</b>' : g === 'I' ? '<i style="font-family:serif;font-size:18px">I</i>' : t === 'Search' ? icon.search : t === 'More' ? icon.more : icon.arrow}<span class="tip" role="tooltip">${t}</span></button>`).join('')}</div>`,
      i(el) {
        let lastClosed = 0;
        const show = tip => { const instant = $(el, '.tip[data-open]') || performance.now() - lastClosed < 300; tip.toggleAttribute('data-instant', !!instant); clearTimeout(tip._t); tip._t = setTimeout(() => tip.setAttribute('data-open', ''), instant ? 0 : 500); };
        const hide = tip => { clearTimeout(tip._t); if (tip.hasAttribute('data-open')) lastClosed = performance.now(); tip.removeAttribute('data-open'); };
        $$(el, '.ov-tools button').forEach(b => {
          const tip = $(b, '.tip');
          b.addEventListener('pointerenter', () => show(tip)); b.addEventListener('pointerleave', () => hide(tip));
          b.addEventListener('focus', () => show(tip)); b.addEventListener('blur', () => hide(tip));
          b.addEventListener('contextmenu', e => e.preventDefault());
        });
      },
    },
    {
      t: 'Toast in and out',
      n: 'Rises 16 px out of a blur in 350 ms and leaves in <b>180 ms</b>, about half the time, because nobody watches a toast go.',
      h: `<button class="btn" type="button">Archive message</button>`,
      i(el) { $(el, '.btn').onclick = () => toast('Message archived'); },
    },
    {
      t: 'Alert that grows out of a pill',
      n: 'A Dynamic Island style pill springs open to hold the alert. The content waits <b>180 ms</b> for the shape, and on close it fades first, then the pill shrinks.',
      h: `<div class="island-stage"><div class="island" data-open="false" role="status" aria-live="polite"><div class="island-content"><i>⏱</i><span>Timer done<small>Pasta, 9 minutes</small></span></div></div><button class="btn small" type="button">Show alert</button></div>`,
      i(el) {
        const isl = $(el, '.island');
        $(el, '.btn').onclick = () => { isl.dataset.open = 'true'; clearTimeout(isl._t); isl._t = setTimeout(() => isl.dataset.open = 'false', 2600); };
      },
    },
    {
      t: 'Skeleton to content',
      n: 'The real content sits in the same grid cell as the skeleton, so it <b>cross-fades through a blur</b> without any layout jump.',
      h: `<div class="stack-v"><div class="load-swap" data-loaded="false"><div class="skeleton" aria-hidden="true"><span class="av"></span><div><div class="bar" style="width:60%"></div><div class="bar"></div></div></div><div class="content"><span class="av"></span><div><b>Rosa Delgado</b><span>Product designer · Lisbon</span></div></div></div><button class="btn quiet small" type="button">Reload</button></div>`,
      i(el) {
        const sw = $(el, '.load-swap');
        const load = async () => { sw.dataset.loaded = 'false'; await wait(1400); sw.dataset.loaded = 'true'; };
        load(); $(el, '.btn').onclick = load;
      },
    },
    {
      t: 'List rows that cascade in',
      n: 'Each row rises 8 px, <b>70 ms</b> after the one above, and the delay stops growing after the eighth row so long lists don\'t keep you waiting.',
      h: `<div class="stack-v"><ul class="cascade"></ul><button class="btn quiet small" type="button">Replay</button></div>`,
      i(el) {
        const ul = $(el, '.cascade');
        const rows = [['Coffee, Ritual', '£3.40'], ['Train to Leeds', '£42.10'], ['Groceries', '£27.85'], ['Cinema', '£12.00'], ['Bike repair', '£18.00']];
        const draw = () => { ul.innerHTML = rows.map(([a, b], i) => `<li style="--i:${i}"><span>${a}</span><span>${b}</span></li>`).join(''); };
        draw(); $(el, '.btn').onclick = draw;
      },
    },
  ],
});
}
