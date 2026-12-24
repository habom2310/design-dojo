/* overlay-and-loading-transitions: expand, grow from trigger, command palette, tooltips, toasts, island, skeleton, cascade */
{
const { $, $$, restart, reduce, icon, toast, wait } = DD;
// One post card and its matching skeleton, shared by the three skeleton demos
const realPost = `<div class="sk-post sk-real"><span class="av"></span><b>Rosa Delgado</b><div class="txt"><span>First swim of the year.</span><span>Colder than it looks!</span></div><span class="pic"></span></div>`;
const ghostPost = `<div class="sk-post sk-ghost" aria-hidden="true"><span class="av"></span><i style="width:55%"></i><div class="txt"><i></i><i style="width:60%"></i></div><span class="pic"></span></div>`;

// Command palette: one list feeds the rows, the shortcuts and the hints
const mac = /mac|iphone|ipad/i.test(globalThis.navigator?.platform || '');
const openKey = mac ? '⌘K' : 'Ctrl K';
const commands = [['New task', 'N'], ['Set priority', 'P'], ['Assign to me', 'I'], ['Filter the list', 'F'], ['Mark as done', 'D']];
const cpRows = ['Fix the focus ring', 'Move billing emails', 'Empty state for archives', 'Export the member list', 'Quieter calendar colours', 'Search forgets the filter'];

// Tooltips: one set of timers for a group of buttons. The first waits 500 ms, the next is instant,
// and it closes 100 ms after the pointer leaves. On a phone (hold) it takes a long press instead.
const tipGroup = (buttons, show, hide, hold = false) => {
  let on = null, opening, closing, closedAt = -Infinity;
  const shut = () => { clearTimeout(opening); clearTimeout(closing); if (on) { hide(on); on = null; closedAt = performance.now(); } };
  const enter = (b, now) => {
    clearTimeout(opening); clearTimeout(closing);
    if (on === b) return;
    const instant = !!on || performance.now() - closedAt < 300;
    const go = () => { if (on) hide(on); on = b; show(b, instant); };
    if (instant || now) go(); else opening = setTimeout(go, 500);
  };
  const leave = ms => { clearTimeout(opening); clearTimeout(closing); closing = setTimeout(shut, ms); };
  buttons.forEach(b => {
    const press = e => hold || e.pointerType === 'touch';
    b.addEventListener('pointerdown', e => { if (press(e)) enter(b); });
    b.addEventListener('pointerenter', e => { if (!press(e)) enter(b); });
    b.addEventListener('pointerleave', e => leave(press(e) ? 1500 : 100));
    b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('focus', () => { if (b.matches(':focus-visible') || !DD.fine()) enter(b, true); });
    b.addEventListener('blur', () => { if (on === b) shut(); });
    b.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  });
  return { shut };
};
// 8px from the button and 8px from the edge of its box: above, or below when there is no room
const placeTip = (tip, b, box) => {
  const w = tip.offsetWidth, h = tip.offsetHeight, mid = b.offsetLeft + b.offsetWidth / 2;
  const below = b.offsetTop - 8 - h < 8, left = Math.max(8, Math.min(mid - w / 2, box.clientWidth - 8 - w));
  tip.dataset.side = below ? 'below' : 'above';
  tip.style.left = left + 'px';
  tip.style.top = (below ? b.offsetTop + b.offsetHeight + 8 : b.offsetTop - 8 - h) + 'px';
  tip.style.setProperty('--tt-x', Math.max(12, Math.min(mid - left, w - 12)) + 'px');
  return tip.dataset.side;
};
const glyph = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const modKey = mac ? '⌘' : 'Ctrl ';
const ttTools = [
  ['Cut', 'X', 'Takes the selected layer off the board and keeps it ready, so you can paste it somewhere else.', glyph('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/>')],
  ['Duplicate', 'D', 'Makes a copy of the selected layer and puts it right on top of the first one.', icon.copy],
  ['Group', 'G', 'Ties the selected layers together, so they move, scale and hide as if they were one.', glyph('<path d="M12 3.5L21 8.5L12 13.5L3 8.5z"/><path d="M3 13.5l9 5l9-5"/>')],
];
const ttSpots = [['All boards', 'is-top', glyph('<path d="M19 12H5M11 6l-6 6l6 6"/>')], ['Duplicate', 'is-mid', icon.copy], ['Notify followers', 'is-end', icon.bell]];

DD.skill({
  slug: 'overlay-and-loading-transitions',
  name: 'Overlay and loading transitions',
  group: 'Overlays and loading',
  tagline: 'Cards that open into detail, menus that grow from their button.',
  blurb: 'Things that appear on top should come from somewhere: a card grows into its detail view, a menu grows out of its trigger and shrinks back into it, an alert grows out of a pill. Loading states show the shape of what is coming, then cross-fade into it.',
  css: `
  .ov-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; position: relative; min-height: 220px; }
  .ov-card { border: 0; border-radius: 16px; padding: 12px; text-align: left; cursor: pointer; color: white; font-weight: 600; display: grid; align-content: end; min-height: 100px; background: var(--c); }
  :root[data-view=web] .ov-grid { grid-template-columns: repeat(4, 1fr); min-height: 260px; }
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
  .ovp { position: relative; width: 100%; max-width: 520px; height: 330px; overflow: hidden; border: 1px solid var(--line); border-radius: 16px; background: var(--surface-2); text-align: left; font-size: 14px; }
  .ovp button { font: inherit; font-weight: 500; }
  .ovp kbd { display: inline-block; min-width: 20px; padding: 0 5px; border: 1px solid var(--line); border-radius: 5px; font: 500 11px/18px "Geist Mono", ui-monospace, monospace; text-align: center; color: var(--ink-2); }
  .ovp-head { display: flex; gap: 6px; padding: 8px; border-bottom: 1px solid var(--line); }
  .ovp-head button { display: inline-flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 10px; border: 0; border-radius: 8px; background: none; color: var(--ink); cursor: pointer; white-space: nowrap; transition: background-color 80ms; }
  .ovp-head button:hover { background: var(--surface); }
  .ovp-head .ovp-open { margin-left: auto; background: var(--surface); }
  .ovp-head .ovp-open:hover { background: color-mix(in oklab, var(--surface), var(--ink) 6%); }
  .ovp-list { list-style: none; margin: 0; padding: 4px 16px; color: var(--ink-2); }
  .ovp-list li { height: 40px; line-height: 40px; border-bottom: 1px solid var(--line); }
  .ovp-dim { position: absolute; inset: 0; background: light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.4)); opacity: 0; pointer-events: none; transition: opacity 100ms; }
  .ovp[data-open] .ovp-dim { opacity: 1; pointer-events: auto; }
  .ovp-box { --ovp-in: 150ms; --ovp-ease: var(--ease-out); position: absolute; top: 24px; left: 50%; translate: -50% 0; width: min(380px, calc(100% - 24px)); background: var(--surface-3); border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--shadow-3); outline: none;
    opacity: 0; visibility: hidden; transform: translateY(-4px) scale(0.98); transition: opacity 100ms var(--ease-out), transform 100ms var(--ease-out), visibility 0s 100ms; }
  .ovp[data-open] .ovp-box { opacity: 1; visibility: visible; transform: none; transition: opacity var(--ovp-in) var(--ease-out), transform var(--ovp-in) var(--ovp-ease), visibility 0s; }
  .ovp[data-pace=slow] .ovp-box { --ovp-in: 300ms; --ovp-ease: cubic-bezier(0.34, 2.2, 0.64, 1); }
  :root[data-view=web] .ovp[data-pace=slow]:not([data-open]) .ovp-box { transform: scale(0.8); }
  .ovp-box input { box-sizing: border-box; width: 100%; height: 44px; padding: 0 14px; border: 0; border-bottom: 1px solid var(--line); background: none; color: var(--ink); font: inherit; font-size: 16px; outline: none; }
  .ovp-box ul { list-style: none; margin: 0; padding: 6px; min-height: 192px; }
  .ovp-box li { display: flex; align-items: center; justify-content: space-between; height: 36px; padding: 0 10px; border-radius: 8px; cursor: pointer; }
  .ovp-box li[aria-selected=true] { background: color-mix(in oklab, var(--surface-3), var(--ink) 8%); }
  .ovp-none { position: absolute; top: 58px; left: 16px; margin: 0; color: var(--ink-2); }
  .ovp-say { font-size: 13px; color: var(--ink-2); margin: 0; min-height: 1.6em; text-align: center; }
  :root[data-view=phone] .ovp { height: 400px; }
  :root[data-view=phone] .ovp kbd { display: none; }
  :root[data-view=phone] .ovp-head button { min-height: 44px; }
  :root[data-view=phone] .ovp-box { --ovp-in: 300ms; top: auto; bottom: 0; left: 0; translate: none; width: 100%; border-width: 1px 0 0; border-radius: 16px 16px 0 0; box-shadow: 0 60px 0 var(--surface-3), var(--shadow-3); transform: translateY(100%); transition-duration: 240ms, 240ms, 0s; transition-delay: 0s, 0s, 240ms; }
  :root[data-view=phone] .ovp[data-open] .ovp-box { transform: none; transition-duration: var(--ovp-in), var(--ovp-in), 0s; transition-delay: 0s; }
  :root[data-view=phone] .ovp[data-pace=slow] .ovp-box { --ovp-in: 600ms; --ovp-ease: cubic-bezier(0.34, 1.4, 0.64, 1); }
  :root[data-view=phone] .ovp-box input { height: 52px; }
  :root[data-view=phone] .ovp-box ul { min-height: 252px; }
  :root[data-view=phone] .ovp-box li { height: 48px; }
  :root[data-view=phone] .ovp-none { top: 68px; }
  .ov-tools { display: flex; gap: 4px; background: var(--surface); padding: 6px; border-radius: 14px; position: relative; margin-top: 40px; }
  .ov-tools button { position: relative; width: 44px; height: 44px; border: 0; background: none; border-radius: 10px; cursor: pointer; display: grid; place-items: center; color: var(--ink); }
  :root[data-view=phone] .ov-tools { margin-top: 0; }
  :root[data-view=phone] .ov-tools button { width: 60px; height: 56px; grid-template-rows: 24px 16px; align-content: center; gap: 4px; }
  :root[data-view=phone] .ov-tools .tip { position: static; opacity: 1; transform: none; translate: none; scale: none; background: none; color: var(--ink-2); padding: 0; box-shadow: none; font-size: 11px; line-height: 16px; filter: none; }
  .ov-tools button:hover { background: var(--surface-2); }
  .tip { position: absolute; bottom: calc(100% + 8px); left: 50%; translate: -50% 0; white-space: nowrap; background: var(--ink); color: var(--bg); font-size: 13px; font-weight: 500; padding: 6px 10px; border-radius: 8px; pointer-events: none;
    opacity: 0; transform: scale(0.97); transform-origin: bottom center; transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out); }
  .tip[data-open] { opacity: 1; transform: none; }
  .tip[data-instant] { transition: none; }
  .tt-tip { position: absolute; z-index: 2; top: 0; left: 0; width: max-content; max-width: 240px; padding: 6px 10px; border-radius: 8px; background: var(--ink); color: var(--bg); font-size: 13px; line-height: 18px; font-weight: 500; text-align: left; pointer-events: none;
    opacity: 0; transform: scale(0.97); transform-origin: var(--tt-x, 50%) 100%; transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out); }
  .tt-tip[data-side=below] { transform-origin: var(--tt-x, 50%) 0; }
  .tt-tip::after { content: ""; position: absolute; left: var(--tt-x, 50%); bottom: -4px; width: 8px; height: 8px; margin-left: -4px; rotate: 45deg; border-radius: 1px; background: inherit; }
  .tt-tip[data-side=below]::after { bottom: auto; top: -4px; }
  .tt-tip[data-side=over]::after { display: none; }
  .tt-tip[data-open] { opacity: 1; transform: none; }
  .tt-tip[data-instant] { transition: none; }
  .tt-tip kbd { margin-left: 6px; font: 500 12px/18px "Geist Mono", ui-monospace, monospace; color: color-mix(in oklab, var(--bg), var(--ink) 25%); }
  .tt-app, .tt-win { position: relative; width: 100%; max-width: 440px; height: 240px; overflow: hidden; border: 1px solid var(--line); border-radius: 16px; background: var(--surface-2); text-align: left; }
  .tt-app { height: 264px; display: grid; justify-items: center; align-items: end; }
  .tt-layer { position: absolute; top: 28px; left: 50%; width: 120px; height: 72px; translate: -50% 0; }
  .tt-layer i { position: absolute; inset: 0; border-radius: 10px; border: 1px solid var(--line); background: var(--surface); }
  .tt-layer i + i { inset: 10px -12px -10px 12px; background: var(--accent-soft); }
  .tt-bar { margin-bottom: 16px; display: flex; gap: 4px; padding: 6px; border-radius: 14px; background: var(--surface); border: 1px solid var(--line); }
  .tt-bar button, .tt-win > button { width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: 10px; background: none; color: var(--ink); cursor: pointer; padding: 0; }
  .tt-bar button:hover { background: color-mix(in oklab, var(--surface), var(--ink) 8%); }
  .tt-name { display: none; }
  .tt-help { color: var(--ink-2) !important; font-weight: 600; }
  .tt-pop { position: absolute; z-index: 3; right: 16px; bottom: 82px; width: min(240px, calc(100% - 32px)); padding: 14px 16px; border-radius: 14px; border: 1px solid var(--line); background: var(--surface-3); box-shadow: var(--shadow-3); font-size: 14px; line-height: 20px; outline: none;
    opacity: 0; visibility: hidden; transform: scale(0.95); transform-origin: 80% 100%; transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out), visibility 0s 160ms; }
  .tt-pop[data-open] { opacity: 1; visibility: visible; transform: none; transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out), visibility 0s; }
  .tt-pop p { margin: 4px 0 12px; color: var(--ink-2); }
  .tt-say { margin: 0; min-height: 1.6em; font-size: 13px; color: var(--ink-2); text-align: center; }
  .tt-win > button { position: absolute; background: var(--surface); border: 1px solid var(--line); touch-action: manipulation; -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
  .tt-win > button:hover { background: color-mix(in oklab, var(--surface), var(--ink) 8%); }
  .tt-win .is-top { top: 12px; left: 12px; }
  .tt-win .is-mid { top: 50%; left: 50%; margin: -22px 0 0 -22px; }
  .tt-win .is-end { right: 12px; bottom: 12px; }
  :root[data-view=phone] .tt-app { height: 340px; }
  :root[data-view=phone] .tt-bar { width: calc(100% - 16px); margin-bottom: 8px; flex-direction: column; }
  :root[data-view=phone] .tt-app[data-mode=short] .tt-bar button { width: 100%; height: 48px; display: flex; align-items: center; gap: 12px; padding: 0 12px; font-size: 16px; font-weight: 500; }
  :root[data-view=phone] .tt-app[data-mode=short] .tt-name { display: inline; }
  :root[data-view=phone] .tt-app[data-mode=short] .tt-help > span:first-child { width: 20px; text-align: center; }
  :root[data-view=phone] .tt-app[data-mode=long] .tt-bar { flex-direction: row; justify-content: space-around; }
  :root[data-view=phone] .tt-app .tt-layer { top: 20px; }
  :root[data-view=phone] .tt-pop { left: 16px; right: 16px; width: auto; bottom: 16px; }
  .island-stage { position: relative; width: 100%; max-width: 300px; height: 200px; border-radius: 30px; background: var(--surface); overflow: hidden; }
  .island { position: absolute; top: 12px; left: 50%; translate: -50% 0; width: 110px; height: 32px; border-radius: 16px; background: #000; color: #fff; overflow: hidden; display: grid; place-items: center;
    transition: width 450ms var(--ease-spring), height 450ms var(--ease-spring), border-radius 450ms var(--ease-spring); }
  .island[data-open="true"] { width: calc(100% - 24px); height: 80px; border-radius: 30px; }
  .island-content { opacity: 0; filter: blur(4px); transition: opacity 150ms, filter 150ms; white-space: nowrap; display: flex; align-items: center; gap: 12px; font-size: 15px; }
  .island-content i { width: 40px; height: 40px; border-radius: 50%; background: oklch(70% .17 40); display: grid; place-items: center; font-style: normal; }
  .island-content small { display: block; opacity: .7; font-size: 13px; }
  .island[data-open="true"] .island-content { opacity: 1; filter: none; transition-delay: 180ms; }
  .island-stage .btn { position: absolute; bottom: 14px; left: 50%; translate: -50% 0; }
  .load-swap { display: grid; width: 100%; max-width: 300px; text-align: left; }
  .load-swap > * { grid-area: 1 / 1; min-width: 0; transition: opacity 300ms var(--ease-out), filter 300ms var(--ease-out); }
  .load-swap[data-loaded="false"] .sk-real, .load-swap[data-loaded="true"] .sk-ghost { opacity: 0; filter: blur(6px); pointer-events: none; }
  .sk-post { display: grid; grid-template-columns: 40px 1fr; column-gap: 10px; align-content: start; align-items: center; background: var(--surface); border-radius: 16px; padding: 12px; font-size: 14px; line-height: 20px; }
  .sk-post > * { min-width: 0; }
  .sk-post .av { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, oklch(75% .12 40), oklch(60% .15 10)); }
  .sk-post .txt { display: grid; grid-column: 1 / -1; margin: 8px 0; color: var(--ink-2); }
  .sk-post .txt span { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sk-post .pic { grid-column: 1 / -1; aspect-ratio: 16 / 9; border-radius: 10px; background: linear-gradient(160deg, oklch(80% .09 230), oklch(62% .11 150)); }
  .sk-ghost { position: relative; overflow: hidden; align-self: start; }
  .sk-ghost .av, .sk-ghost .pic, .sk-ghost i { background: light-dark(rgb(0 0 0 / .1), rgb(255 255 255 / .12)); }
  .sk-ghost i { display: block; height: 10px; margin: 5px 0; border-radius: 99px; }
  .sk-ghost::after { content: ""; position: absolute; inset: 0; transform: translateX(-100%); animation: sk-sweep 1.5s ease-in-out infinite;
    background: linear-gradient(90deg, transparent 20%, light-dark(rgb(255 255 255 / .75), rgb(255 255 255 / .1)) 50%, transparent 80%); }
  .sk-ghost[data-dir="rtl"]::after { animation-direction: reverse; }
  .load-swap[data-loaded="true"] .sk-ghost::after { animation: none; }
  @keyframes sk-sweep { to { transform: translateX(100%); } }
  .sk-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 420px; }
  .sk-pair > div { display: grid; gap: 8px; justify-items: center; align-content: start; min-width: 0; }
  .sk-spin { display: grid; place-items: center; background: var(--surface); border-radius: 16px; }
  .sk-spin::before { content: ""; width: 26px; height: 26px; border-radius: 50%; border: 3px solid var(--line); border-top-color: var(--ink-2); animation: sk-turn 800ms linear infinite; }
  .load-swap[data-loaded="true"] .sk-spin { opacity: 0; } .load-swap[data-loaded="true"] .sk-spin::before { animation: none; }
  @keyframes sk-turn { to { transform: rotate(1turn); } }
  .sk-jump { width: 100%; max-width: 300px; min-height: 372px; display: grid; align-content: start; gap: 8px; }
  .sk-jump .sk-next { background: var(--surface); border-radius: 12px; padding: 10px 12px; font-size: 14px; text-align: left; }
  .sk-jump[data-kind="generic"] .load-swap[data-loaded="false"] .sk-real { display: none; }
  .sk-shift { font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; min-height: 20px; margin: 0; } .sk-shift.bad { color: var(--danger); } .sk-shift.ok { color: var(--success); }
  .cascade { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; width: 100%; max-width: 300px; }
  .cascade > li { background: var(--surface); border-radius: 12px; padding: 12px 14px; font-size: 14px; display: flex; justify-content: space-between; animation: row-in 300ms var(--ease-out) both; animation-delay: calc(min(var(--i, 0), 7) * 70ms); }
  .cascade > li span:last-child { color: var(--ink-2); font-variant-numeric: tabular-nums; }
  @keyframes row-in { from { opacity: 0; transform: translateY(8px); } }
  @media (prefers-reduced-motion: reduce) {
    .ovp .ovp-box, :root[data-view=phone] .ovp .ovp-box { transform: none !important; }
    .island { transition-duration: 1ms; } .island-content { filter: none; } .sk-ghost::after { display: none; } .sk-spin::before { animation-duration: 2.4s; } .load-swap > * { filter: none !important; }
    .cascade > li { animation: row-fade 150ms linear both; animation-delay: 0ms; } @keyframes row-fade { from { opacity: 0; } }
  }`,
  demos: [
    {
      key: 'card-expand', f: 'overlays',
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
      key: 'menu-origin', f: 'overlays',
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
      key: 'command-palette', f: 'overlays',
      t: 'Command palette that teaches the shortcuts',
      n: `On the web, click the demo once, press <b>${openKey}</b>, type "pri" and press Enter. Then close it and just press <b>P</b>. Switch to <b>slow and bouncy</b> and open it a few times in a row. On a phone there are no keys to learn, so the same list is an Actions sheet.`,
      h: `<div class="stack-v"><div class="ovp" data-pace="quick"><div class="ovp-head"><button type="button" data-run="0" aria-keyshortcuts="N">New task <kbd aria-hidden="true">N</kbd></button><button type="button" data-run="3" aria-keyshortcuts="F">Filter <kbd aria-hidden="true">F</kbd></button><button type="button" class="ovp-open" aria-haspopup="dialog">Actions <kbd aria-hidden="true">${openKey}</kbd></button></div><ul class="ovp-list">${cpRows.map(t => `<li>${t}</li>`).join('')}</ul><div class="ovp-dim"></div><div class="ovp-box" role="dialog" aria-label="Commands" tabindex="-1"><input type="text" role="combobox" aria-expanded="true" aria-controls="ovp-options" aria-autocomplete="list" aria-label="Search commands" placeholder="Type a command" autocomplete="off" spellcheck="false"><ul id="ovp-options" role="listbox" aria-label="Commands"></ul><p class="ovp-none" role="status"></p></div></div><span class="seg-slot"></span><p class="ovp-say" role="status"></p></div>`,
      i(el) {
        const app = $(el, '.ovp'), box = $(app, '.ovp-box'), input = $(app, 'input'), list = $(box, 'ul'), none = $(app, '.ovp-none'), say = $(el, '.ovp-say');
        const phone = DD.view === 'phone';
        let shown = [], at = 0, back = null;
        const isOpen = () => app.hasAttribute('data-open');
        const mark = () => {
          [...list.children].forEach((li, k) => li.setAttribute('aria-selected', String(k === at)));
          if (list.children[at]) input.setAttribute('aria-activedescendant', list.children[at].id); else input.removeAttribute('aria-activedescendant');
        };
        const draw = () => {
          const q = input.value.trim().toLowerCase(), first = c => c[0].toLowerCase().startsWith(q);
          shown = commands.filter(c => c[0].toLowerCase().includes(q)).sort((a, b) => first(b) - first(a));
          at = 0;
          list.innerHTML = shown.map(([t, k], i) => `<li id="ovp-${i}" role="option">${t}<kbd>${k}</kbd></li>`).join('');
          none.textContent = shown.length ? '' : 'No command with that name';
          mark();
        };
        const close = () => { if (!isOpen()) return; app.removeAttribute('data-open'); (back || $(app, '.ovp-open')).focus({ preventScroll: true }); };
        const open = () => {
          if (isOpen()) return;
          back = app.contains(document.activeElement) ? document.activeElement : null;
          input.value = ''; draw(); app.setAttribute('data-open', '');
          (phone ? box : input).focus({ preventScroll: true });      // on a phone the keyboard waits until the field is tapped
        };
        const run = (c, how) => {
          close();
          say.textContent = `${c[0]}: done${how === 'list' && !phone ? `. Next time, just press ${c[1]}` : how === 'key' ? ', with one key' : ''}`;
        };
        $(app, '.ovp-open').onclick = open;
        $(app, '.ovp-dim').onclick = close;
        $$(app, '[data-run]').forEach(b => { b.onclick = () => run(commands[b.dataset.run], 'button'); });
        input.addEventListener('input', draw);
        list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) run(shown[[...list.children].indexOf(li)], 'list'); });
        list.addEventListener('pointermove', e => { const li = e.target.closest('li'); if (li && e.pointerType === 'mouse') { at = [...list.children].indexOf(li); mark(); } });
        box.addEventListener('keydown', e => {
          if (e.isComposing) return;
          if (e.key === 'Escape') { e.preventDefault(); close(); }
          else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }      // nothing else to tab to in here
          else if (e.key === 'Enter' && shown[at]) { e.preventDefault(); run(shown[at], 'list'); }
          else if (shown.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; mark(); }
        });
        if (DD.view === 'web') document.addEventListener('keydown', e => {
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return isOpen() ? close() : open(); }
          if (isOpen() || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea')) return;
          const c = commands.find(x => x[1].toLowerCase() === e.key.toLowerCase());
          if (c) { e.preventDefault(); run(c, 'key'); }
        });
        $(el, '.seg-slot').replaceWith(DD.seg([['quick', 'Quick'], ['slow', 'Slow and bouncy']], 'quick', v => { app.dataset.pace = v; }, 'Opening'));
        draw();
        if (!DD.view) app.setAttribute('data-open', '');      // the small preview shows it open
      },
    },
    {
      key: 'tooltip-delay', f: 'overlays',
      t: 'Toolbar tooltips: only the first waits',
      n: 'The first tooltip waits 500 ms and fades in. Slide along to the next icon and it shows <b>instantly with no animation</b>, because you are already reading tooltips. It closes 100 ms after you leave. A phone has no hover, so there the icons <b>carry their labels</b>.',
      h: `<div class="ov-tools">${[['Bold', 'B'], ['Italic', 'I'], ['Link', '🔗'], ['Search', null], ['More', null]].map(([t, g]) => `<button type="button" aria-label="${t}">${g === 'B' ? '<b>B</b>' : g === 'I' ? '<i style="font-family:serif;font-size:18px">I</i>' : t === 'Search' ? icon.search : t === 'More' ? icon.more : icon.arrow}<span class="tip" aria-hidden="true">${t}</span></button>`).join('')}</div>`,
      i(el) {
        const buttons = $$(el, '.ov-tools button');
        tipGroup(buttons,
          (b, instant) => { const tip = $(b, '.tip'); tip.toggleAttribute('data-instant', instant); tip.setAttribute('data-open', ''); },
          b => $(b, '.tip').removeAttribute('data-open'));
      },
    },
    {
      key: 'tooltip-name-and-key', f: 'overlays',
      t: 'Tooltip: a name and a key, nothing more',
      n: 'On the web, rest on an icon, then switch to <b>A sentence</b> and try to read it in passing. The <b>?</b> opens the sentence where it belongs. On a phone, switch to <b>Icons only</b> and guess which button makes a copy.',
      h: `<div class="stack-v"><div class="tt-app"><div class="tt-layer" aria-hidden="true"><i></i><i></i></div><div class="tt-bar">${ttTools.map(([t, k, , g]) => `<button type="button" aria-label="${t}" aria-keyshortcuts="Meta+${k} Control+${k}">${g}<span class="tt-name">${t}</span></button>`).join('')}<button type="button" class="tt-help" aria-label="About duplicating" aria-expanded="false"><span aria-hidden="true">?</span><span class="tt-name">About duplicating</span></button></div><div class="tt-tip" aria-hidden="true"></div><div class="tt-pop" role="dialog" aria-label="Duplicate" tabindex="-1"><b>Duplicate</b><p>${ttTools[1][2]}</p><button type="button" class="btn small quiet">Got it</button></div></div><span class="seg-slot"></span><p class="tt-say" role="status"></p></div>`,
      i(el) {
        const app = $(el, '.tt-app'), tip = $(el, '.tt-tip'), pop = $(el, '.tt-pop'), help = $(el, '.tt-help'), say = $(el, '.tt-say');
        const phone = DD.view === 'phone', buttons = $$(el, '.tt-bar button:not(.tt-help)');
        let mode = 'short', pinned = buttons[1];
        const show = (b, instant) => {
          const [name, key, sentence] = ttTools[buttons.indexOf(b)];
          pinned = null;
          tip.innerHTML = mode === 'short' ? `${name} <kbd>${modKey + key}</kbd>` : sentence;
          tip.toggleAttribute('data-instant', instant);
          placeTip(tip, b, app); tip.setAttribute('data-open', '');
        };
        const tips = phone ? null : tipGroup(buttons, show, () => tip.removeAttribute('data-open'));
        const setPop = open => { if (open) { tips?.shut(); tip.removeAttribute('data-open'); } pop.toggleAttribute('data-open', open); help.setAttribute('aria-expanded', open); if (open) pop.focus({ preventScroll: true }); };
        help.onclick = () => setPop(!pop.hasAttribute('data-open'));
        $(pop, '.btn').onclick = () => { setPop(false); help.focus({ preventScroll: true }); };
        app.addEventListener('keydown', e => { if (e.key === 'Escape' && pop.hasAttribute('data-open')) { setPop(false); help.focus({ preventScroll: true }); } });
        buttons.forEach((b, i) => b.addEventListener('click', () => { say.textContent = `${ttTools[i][0]}: done`; }));
        const words = () => {
          app.dataset.mode = mode;
          say.textContent = phone ? (mode === 'short' ? 'Every name is there before the tap.' : 'Nothing to hover, so it takes a guess.')
            : mode === 'short' ? 'Read before you know it.' : 'Three lines to say one word.';
        };
        $(el, '.seg-slot').replaceWith(DD.seg(phone ? [['short', 'With names'], ['long', 'Icons only']] : [['short', 'Name and key'], ['long', 'A sentence']], 'short', v => {
          mode = v; setPop(false); words();
          if (!phone) { tips.shut(); show(buttons[1], true); pinned = buttons[1]; }
        }, 'Tooltip'));
        words();
        if (!phone) { show(buttons[1], true); pinned = buttons[1]; }      // one is open from the start, until the pointer takes over
        buttons.forEach(b => b.addEventListener('pointerenter', () => { if (pinned && pinned !== b) { tip.removeAttribute('data-open'); pinned = null; } }));
      },
    },
    {
      key: 'tooltip-placement', f: 'overlays',
      t: 'Tooltip that keeps clear of its button',
      n: 'On the web, rest on each button: the tooltip <b>flips below</b> at the top and slides in at the sides, and the arrow stays on the button. On a phone, <b>press and hold</b> one. Then switch to <b>In the way</b>.',
      h: `<div class="stack-v"><div class="tt-win">${ttSpots.map(([t, c, g]) => `<button type="button" class="${c}" aria-label="${t}">${g}</button>`).join('')}<div class="tt-tip" aria-hidden="true"></div></div><span class="seg-slot"></span><p class="tt-say" role="status"></p></div>`,
      i(el) {
        const win = $(el, '.tt-win'), tip = $(el, '.tt-tip'), say = $(el, '.tt-say'), buttons = $$(win, 'button');
        let clear = true, last = buttons[1];
        const show = (b, instant) => {
          last = b;
          tip.textContent = b.getAttribute('aria-label');
          tip.toggleAttribute('data-instant', instant);
          if (clear) {
            const side = placeTip(tip, b, win);
            say.textContent = side === 'below' ? 'No room above, so it opens below.' : b === buttons[2] ? 'Slid in from the edge. The arrow stayed.' : '8px above the button.';
          } else {
            tip.dataset.side = 'over';
            tip.style.left = b.offsetLeft + b.offsetWidth / 2 - tip.offsetWidth / 2 + 'px';
            tip.style.top = b.offsetTop + b.offsetHeight / 2 - tip.offsetHeight / 2 + 'px';
            say.textContent = b === buttons[1] ? 'Which icon was that?' : 'Covered, and cut off at the edge.';
          }
          tip.setAttribute('data-open', '');
        };
        const tips = tipGroup(buttons, show, () => tip.removeAttribute('data-open'), DD.view === 'phone');
        $(el, '.seg-slot').replaceWith(DD.seg([['clear', 'Keeps clear'], ['way', 'In the way']], 'clear', v => { clear = v === 'clear'; const b = last; tips.shut(); show(b, true); }, 'Placement'));
        show(buttons[1], true);
        const unpin = e => { const b = e.target.closest?.('button'); if (b && b !== last && e.pointerType !== 'touch') tip.removeAttribute('data-open'); };
        win.addEventListener('pointerover', unpin);
      },
    },
    {
      key: 'toast', f: 'overlays',
      t: 'Toast in and out',
      n: 'Rises 16 px out of a blur in 350 ms and leaves in <b>180 ms</b>, about half the time, because nobody watches a toast go.',
      h: `<button class="btn" type="button">Archive message</button>`,
      i(el) { $(el, '.btn').onclick = () => toast('Message archived'); },
    },
    {
      key: 'alert-pill', f: 'overlays',
      t: 'Alert that grows out of a pill',
      n: 'A Dynamic Island style pill springs open to hold the alert. The content waits <b>180 ms</b> for the shape, and on close it fades first, then the pill shrinks.',
      h: `<div class="island-stage"><div class="island" data-open="false" role="status" aria-live="polite"><div class="island-content"><i>⏱</i><span>Timer done<small>Pasta, 9 minutes</small></span></div></div><button class="btn small" type="button">Show alert</button></div>`,
      i(el) {
        const isl = $(el, '.island');
        $(el, '.btn').onclick = () => { isl.dataset.open = 'true'; clearTimeout(isl._t); isl._t = setTimeout(() => isl.dataset.open = 'false', 2600); };
      },
    },
    {
      key: 'spinner-or-skeleton', f: 'loading',
      t: 'Spinner or skeleton, same wait',
      n: 'Both cards load in <b>1.8 seconds</b>. The spinner says "wait"; the skeleton shows what is coming, so the same wait feels shorter.',
      h: `<div class="stack-v"><div class="sk-pair"><div><span class="lab">Spinner</span><div class="load-swap" data-loaded="false"><div class="sk-spin" aria-hidden="true"></div>${realPost}</div></div><div><span class="lab">Skeleton</span><div class="load-swap" data-loaded="false">${ghostPost}${realPost}</div></div></div><button class="btn quiet small" type="button">Load again</button></div>`,
      i(el) {
        const boxes = $$(el, '.load-swap'); let run = 0;
        const load = async () => { const r = ++run; boxes.forEach(b => b.dataset.loaded = 'false'); await wait(1800); if (r === run) boxes.forEach(b => b.dataset.loaded = 'true'); };
        load(); $(el, '.btn').onclick = load;
      },
    },
    {
      key: 'shimmer-direction', f: 'loading',
      t: 'Shimmer in reading direction',
      n: 'One band of light crosses the <b>whole card</b> from left to right, the way you read. Reverse it and the card looks like it is going backwards.',
      h: `<div class="stack-v"><div class="load-swap" data-loaded="false">${ghostPost}</div><span class="seg-slot"></span></div>`,
      i(el) {
        const g = $(el, '.sk-ghost');
        $(el, '.seg-slot').replaceWith(DD.seg([['ltr', 'Left to right'], ['rtl', 'Right to left']], 'ltr', v => { g.dataset.dir = v; }, 'Shimmer direction'));
      },
    },
    {
      key: 'matching-skeleton', f: 'loading',
      t: 'Skeleton that matches, so nothing jumps',
      n: 'Circle for the photo, short bar for the name, long bars for text, a block for the picture. Each lands in its own slot, so the row below moves <b>0 px</b>. Try three generic bars and watch it get shoved down.',
      h: `<div class="stack-v"><div class="sk-jump" data-kind="match"><div class="load-swap" data-loaded="false">${realPost}</div><div class="sk-next">Next post</div><p class="sk-shift" role="status"></p></div><span class="seg-slot"></span><button class="btn quiet small" type="button">Load again</button></div>`,
      i(el) {
        const wrap = $(el, '.sk-jump'), sw = $(el, '.load-swap'), next = $(el, '.sk-next'), out = $(el, '.sk-shift');
        const bars = `<div class="sk-post sk-ghost" aria-hidden="true" style="display:block"><i></i><i></i><i></i></div>`;
        let run = 0;
        const load = async () => {
          const r = ++run;
          $(sw, '.sk-ghost')?.remove();
          sw.insertAdjacentHTML('afterbegin', wrap.dataset.kind === 'match' ? ghostPost : bars);
          sw.dataset.loaded = 'false'; out.textContent = ''; out.className = 'sk-shift';
          await wait(1500); if (r !== run) return;
          const before = next.offsetTop;
          sw.dataset.loaded = 'true';
          const moved = Math.abs(next.offsetTop - before);
          out.textContent = `Next post moved ${moved} px`; out.classList.add(moved ? 'bad' : 'ok');
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['match', 'Matching shapes'], ['generic', 'Generic bars']], 'match', v => { wrap.dataset.kind = v; load(); }, 'Skeleton'));
        $(el, '.btn').onclick = load; load();
      },
    },
    {
      key: 'list-cascade', f: 'loading',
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
