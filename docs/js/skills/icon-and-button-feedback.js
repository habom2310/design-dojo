/* icon-and-button-feedback: presses, swaps, ticks, toggles, bursts */
{
const { $, $$, restart, reduce, icon, wait, toast } = DD;

DD.skill({
  slug: 'icon-and-button-feedback',
  name: 'Icon and button feedback',
  group: 'Interaction feedback',
  tagline: 'Presses that move on touch-down, ticks that draw, carts that catch.',
  blurb: 'Small answers to every tap: a press that sinks the instant you touch, icons that swap through a blur, success ticks that draw themselves, toggles that stretch, and a submit button that becomes its own spinner.',
  css: `
  .bf-press { min-width: 150px; min-height: 56px; border-radius: 16px; border: 0; background: var(--ink); color: var(--bg); font-weight: 600; font-size: 16px; cursor: pointer;
    transition: scale 400ms cubic-bezier(0.34, 1.56, 0.64, 1); -webkit-tap-highlight-color: transparent; }
  .bf-press:active, .bf-press.is-pressed { scale: 0.95; transition-duration: 100ms; transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
  .bf-press.slow:active, .bf-press.slow.is-pressed { transition-delay: 120ms; }
  .icon-swap { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 16px; border: 0; background: var(--surface); cursor: pointer; transition: background 300ms, scale 400ms var(--ease-spring); color: var(--ink); }
  .icon-swap:active { scale: .95; transition-duration: 100ms; }
  .icon-swap .icon { grid-area: 1 / 1; display: grid; transition: opacity 200ms var(--ease-out), filter 200ms var(--ease-out), transform 200ms var(--ease-out); }
  .icon-swap .icon-b, .icon-swap[data-state="done"] .icon-a { opacity: 0; filter: blur(4px); transform: scale(0.25); }
  .icon-swap[data-state="done"] .icon-b { opacity: 1; filter: none; transform: none; }
  .icon-swap.success[data-state="done"] { background: var(--success); color: white; }
  .icon-swap.success[data-state="done"] .icon-b { transition-duration: 300ms; transition-timing-function: var(--ease-spring); }
  .bf-code { display: flex; align-items: center; gap: 10px; background: var(--surface); border-radius: 14px; padding: 6px 6px 6px 14px; font-family: var(--mono); font-size: 14px; }
  .bf-code .icon-swap { width: 44px; height: 44px; border-radius: 10px; background: var(--surface-2); }
  .tick { width: 64px; height: 64px; fill: none; stroke: var(--success); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .tick circle { transform: rotate(-90deg); transform-origin: center; transform-box: fill-box; }
  .tick circle, .tick path { stroke-dasharray: 1; stroke-dashoffset: 1; }
  .success.is-shown circle { animation: draw 280ms cubic-bezier(0.65, 0, 0.35, 1) forwards; }
  .success.is-shown path { animation: draw 190ms var(--ease-out) 280ms forwards; }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  .success { display: grid; justify-items: center; gap: 8px; font-weight: 600; }
  .success .msg { opacity: 0; transition: opacity 200ms 400ms; }
  .success.is-shown .msg { opacity: 1; }
  .switch { --w: 52px; --h: 32px; --pad: 3px; --k: calc(var(--h) - 2 * var(--pad)); inline-size: var(--w); block-size: var(--h); padding: var(--pad);
    border-radius: 999px; border: 0; background: oklch(78% 0.005 265); cursor: pointer; transition: background 200ms var(--ease-in-out); display: block; }
  .switch[aria-checked="true"] { background: var(--success); }
  .switch .knob { display: block; inline-size: var(--k); block-size: var(--k); border-radius: 999px; background: white; box-shadow: 0 2px 4px rgb(0 0 0 / .2); transition: translate 220ms var(--ease-in-out); transform-origin: center; }
  .switch[aria-checked="true"] .knob { translate: calc(var(--w) - var(--k) - 2 * var(--pad)) 0; }
  .switch.is-moving .knob { animation: knob-stretch 220ms var(--ease-in-out); }
  @keyframes knob-stretch { 50% { scale: 1.12 1; } }
  .bf-row { display: flex; align-items: center; gap: 14px; font-weight: 500; }
  .pulse-ok { position: relative; }
  .pulse-ok::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: 0 0 0 0 oklch(70% 0.15 150 / 0.45); }
  .pulse-ok.is-confirmed::after { animation: ok-pulse 500ms var(--ease-out) 1; }
  @keyframes ok-pulse { to { box-shadow: 0 0 0 14px oklch(70% 0.15 150 / 0); } }
  .bf-save { border: 0; border-radius: 14px; padding: 14px 22px; font-weight: 600; background: var(--success); color: white; cursor: pointer; min-height: 48px; }
  .check { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; font-weight: 500; min-height: 44px; position: relative; }
  .check input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  .check .box { width: 22px; height: 22px; border-radius: 6px; display: grid; place-items: center; border: 1.5px solid var(--field-border); position: relative; overflow: hidden; }
  .check .box::before { content: ""; position: absolute; inset: 0; background: var(--accent); transform: scale(0); border-radius: inherit; transition: transform 180ms var(--ease-out); }
  .check svg { width: 14px; height: 14px; position: relative; fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
  .check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 250ms var(--ease-out); }
  .check input:checked + .box { border-color: var(--accent); }
  .check input:checked + .box::before { transform: scale(1); }
  .check input:checked + .box path { stroke-dashoffset: 0; transition-delay: 120ms; }
  .check input:focus-visible + .box { outline: 2px solid var(--focus); outline-offset: 2px; }
  .like { position: relative; width: 56px; height: 56px; border-radius: 50%; border: 0; background: var(--surface); color: var(--ink-2); display: grid; place-items: center; cursor: pointer; }
  .like[aria-pressed="true"] { color: oklch(63% 0.22 15); }
  .like .heart { display: grid; }
  .op-like { display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 18px; border-radius: 999px; border: 0; background: var(--surface); color: var(--ink); font-size: 17px; font-weight: 600; font-variant-numeric: tabular-nums; cursor: pointer; }
  .op-like .heart { display: grid; color: var(--ink-2); transition: color 200ms var(--ease-out); } .op-like .heart path { fill: transparent; stroke: currentColor; stroke-width: 2; transition: fill 200ms var(--ease-out); }
  .op-like[aria-pressed="true"] .heart { color: oklch(63% 0.22 15); } .op-like[aria-pressed="true"] .heart path { fill: currentColor; }
  .op-server { font-size: 14px; color: var(--ink-2); margin: 0; min-height: 20px; } .op-server[data-s="failed"] { color: var(--danger); }
  .like-dot { position: absolute; left: 50%; top: 50%; width: 5px; height: 5px; border-radius: 50%; background: oklch(65% 0.22 15); pointer-events: none; }
  .bf-pub { position: relative; }
  .fab { position: relative; width: 56px; height: 56px; margin-top: 150px; }
  .fab-blobs { position: absolute; inset: -80px; filter: url(#goo); pointer-events: none; }
  .fab-blobs .blob, .fab-icons > * { position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; margin: -22px; border-radius: 50%; }
  .fab-blobs .blob { background: var(--accent); }
  .fab-blobs .main, .fab-toggle { width: 56px; height: 56px; margin: -28px; }
  .fab-icons { position: absolute; inset: 0; }
  .fab-icons > * { background: transparent; border: 0; color: #fff; display: grid; place-items: center; cursor: pointer; padding: 0; }
  .fab-blobs .blob:not(.main), .fab-action { transition: transform 450ms var(--ease-spring); transition-delay: calc(var(--i) * 40ms); }
  .fab-action { opacity: 0; pointer-events: none; transition-property: transform, opacity; }
  .fab[data-open="true"] .blob:not(.main), .fab[data-open="true"] .fab-action { transform: translateY(calc(-54px * (var(--i) + 1))); }
  .fab[data-open="true"] .fab-action { opacity: 1; pointer-events: auto; }
  .fab-toggle { transition: transform 250ms var(--ease-out); }
  .fab[data-open="true"] .fab-toggle { transform: rotate(45deg); }
  .fab-action svg { width: 18px; height: 18px; }
  .bf-field { display: grid; gap: 6px; width: min(100%, 260px); }
  .bf-field label { font-size: 14px; font-weight: 500; }
  .bf-field input { min-height: 44px; font-size: 16px; padding-inline: 12px; border: 1px solid var(--field-border); border-radius: 10px; background: var(--surface-2); color: var(--ink); }
  .bf-field input.is-error { border-color: var(--danger); animation: shake 400ms cubic-bezier(0.36, 0.07, 0.19, 0.97); }
  .bf-field .err { color: var(--danger); font-size: 14px; margin: 0; min-height: 1.4em; }
  @keyframes shake { 0%,100% { transform: translateX(0); } 15% { transform: translateX(-8px); } 30% { transform: translateX(8px); } 45% { transform: translateX(-6px); } 60% { transform: translateX(6px); } 80% { transform: translateX(-3px); } }
  .learn-more { font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; color: var(--accent); font-size: 17px; }
  .learn-more svg { fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
  .learn-more .shaft { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 200ms var(--ease-out); }
  .learn-more .head { transform: translateX(-3px); transition: transform 200ms var(--ease-out); }
  .learn-more:hover .shaft, .learn-more:focus-visible .shaft, .learn-more.is-on .shaft { stroke-dashoffset: 0; }
  .learn-more:hover .head, .learn-more:focus-visible .head, .learn-more.is-on .head { transform: translateX(0); }
  .bf-shop { width: 100%; display: grid; gap: 14px; }
  .bf-shop header { display: flex; justify-content: space-between; align-items: center; font-weight: 600; }
  .bf-cart { position: relative; width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: var(--surface); border: 0; color: var(--ink); }
  .bf-badge { position: absolute; top: -6px; right: -6px; min-width: 20px; height: 20px; border-radius: 999px; background: var(--accent); color: var(--on-accent); font-size: 12px; font-weight: 700; display: grid; place-items: center; padding: 0 5px; font-variant-numeric: tabular-nums; }
  .bf-badge:empty { display: none; }
  .bf-item { display: flex; gap: 12px; align-items: center; background: var(--surface); border-radius: 16px; padding: 10px; }
  .bf-img { width: 64px; height: 64px; border-radius: 12px; flex: none; background: radial-gradient(circle at 35% 35%, oklch(85% .12 80), oklch(62% .17 40)); }
  .bf-item div { flex: 1; font-size: 14px; } .bf-item b { display: block; font-size: 15px; }
  .morph-slot { width: var(--mw, 240px); max-width: 100%; display: flex; justify-content: center; }
  .morph-submit { --h: 56px; display: grid; place-items: center; overflow: hidden; white-space: nowrap; width: 100%; height: var(--h); border-radius: calc(var(--h) / 2);
    border: 0; background: var(--ink); color: var(--bg); font: inherit; font-weight: 600; cursor: pointer; transition: width 350ms var(--ease-out), background-color 300ms; }
  .morph-submit > * { grid-area: 1 / 1; transition: opacity 150ms, transform 200ms; }
  .morph-submit svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
  .morph-submit:not([data-state="idle"]) { width: var(--h); }
  .morph-submit:not([data-state="idle"]) .label { opacity: 0; transform: scale(0.9); }
  .morph-submit .spinner circle { stroke-dasharray: 0.7 0.3; }
  .morph-submit[data-state="loading"] .spinner { opacity: 1; transition-delay: 200ms; animation: morph-spin 800ms linear infinite; }
  .morph-submit .tk path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 300ms var(--ease-out) 100ms; }
  .morph-submit[data-state="done"] { background: var(--success); color: white; }
  .morph-submit[data-state="done"] .tk { opacity: 1; }
  .morph-submit[data-state="done"] .tk path { stroke-dashoffset: 0; }
  @keyframes morph-spin { to { transform: rotate(1turn); } }
  .bell-btn { width: 56px; height: 56px; border-radius: 16px; border: 0; background: var(--surface); display: grid; place-items: center; color: var(--ink); cursor: pointer; }
  .bell-btn svg { width: 26px; height: 26px; }
  .bell { display: grid; transform-origin: 50% 8%; }
  .bell.is-ringing { animation: bell-swing 760ms ease-in-out; }
  @keyframes bell-swing { 12% { rotate: 24deg; } 27% { rotate: -24deg; } 42% { rotate: 16deg; } 57% { rotate: -10deg; } 72% { rotate: 6deg; } 86% { rotate: -2deg; } }
  @media (prefers-reduced-motion: reduce) {
    .bf-press, .bf-press:active { scale: none; transition: none; }
    .icon-swap .icon { transition: opacity 120ms linear; transform: none !important; filter: none !important; }
    .success.is-shown circle, .success.is-shown path { animation: none; stroke-dashoffset: 0; }
    .switch, .switch .knob { transition-duration: 0ms; } .switch.is-moving .knob { animation: none; }
    .pulse-ok.is-confirmed::after, .bf-field input.is-error, .bell.is-ringing { animation: none; }
    .morph-submit { transition: background-color 150ms; } .morph-submit[data-state="loading"] .spinner { animation-duration: 2s; }
  }`,
  demos: [
    {
      key: 'press-spring', f: 'buttons',
      t: 'Press and spring back',
      n: 'Sinks to 95% in 100 ms the instant you touch, then springs back on release. Compare a <b>120 ms delay</b> on touch-down: it feels like the button missed your tap.',
      h: `<div class="stack-v"><div class="ctl-row"><button class="bf-press" type="button">Press me</button><button class="bf-press slow" type="button">120 ms late</button></div></div>`,
      i(el) {
        $$(el, '.bf-press').forEach(b => {
          b.addEventListener('pointerdown', () => b.classList.add('is-pressed'));
          for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => b.classList.remove('is-pressed'));
        });
      },
    },
    {
      key: 'icon-swap', f: 'buttons',
      t: 'Blurred icon swap',
      n: 'Copy turns into a check by crossing through a <b>4 px blur</b> and a scale from 25%, both icons in the same grid cell. It turns back after 1.5 s.',
      h: `<div class="bf-code"><span>dd_live_8f0a20</span><button class="icon-swap" type="button" aria-label="Copy" data-state="idle"><span class="icon icon-a">${icon.copy}</span><span class="icon icon-b">${icon.check}</span></button></div>`,
      i(el) {
        const btn = $(el, '.icon-swap');
        btn.onclick = () => {
          navigator.clipboard?.writeText('dd_live_8f0a20').catch(() => {});
          btn.dataset.state = 'done'; btn.setAttribute('aria-label', 'Copied');
          clearTimeout(btn._t);
          btn._t = setTimeout(() => { btn.dataset.state = 'idle'; btn.setAttribute('aria-label', 'Copy'); }, 1500);
        };
      },
    },
    {
      key: 'success-check', f: 'buttons',
      t: 'Success check',
      n: 'The same swap on a button that turns green, with a <b>springy 300 ms</b> arrival for the check. Save for moments that deserve it.',
      h: `<button class="icon-swap success" type="button" aria-label="Save" data-state="idle" style="width:64px;height:64px;border-radius:20px"><span class="icon icon-a">${icon.plus}</span><span class="icon icon-b">${icon.check}</span></button>`,
      i(el) {
        const btn = $(el, '.icon-swap');
        btn.onclick = () => { btn.dataset.state = btn.dataset.state === 'done' ? 'idle' : 'done'; };
      },
    },
    {
      key: 'drawn-tick', f: 'buttons',
      t: 'Drawn success tick',
      n: 'The circle draws from 12 o\'clock in 280 ms, then the tick draws in 190 ms. Each path uses <code>pathLength="1"</code> so one dash value fits any size.',
      h: `<div class="stack-v"><div class="success" role="status"><svg class="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" pathLength="1"/><path d="M15 27l7 7 15-16" pathLength="1"/></svg><span class="msg">Payment complete</span></div><button class="btn small" type="button">Replay</button></div>`,
      i(el) {
        const s = $(el, '.success');
        const play = () => restart(s, 'is-shown');
        new IntersectionObserver(([e], o) => { if (e.isIntersecting) { play(); o.disconnect(); } }).observe(s);
        $(el, '.btn').onclick = play;
      },
    },
    {
      short: 'Toggle stretch',
      key: 'toggle-stretch', f: 'buttons',
      t: 'Toggle knob that stretches',
      n: 'The knob widens by <b>12%</b> while it travels and is round again when it lands, both ways. It reads as a soft thing being pushed.',
      h: `<div class="bf-row"><span>Wi-Fi</span><button class="switch" type="button" role="switch" aria-checked="true" aria-label="Wi-Fi"><span class="knob"></span></button></div>`,
      i(el) {
        $$(el, '.switch').forEach(sw => sw.addEventListener('click', () => {
          sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true'));
          restart(sw, 'is-moving');
        }));
      },
    },
    {
      key: 'success-pulse', f: 'buttons',
      t: 'Pulse to confirm success',
      n: 'A single green ring expands <b>12 px</b> and fades in 500 ms. It runs once, so it confirms without nagging.',
      h: `<button class="bf-save pulse-ok" type="button">Save changes</button>`,
      i(el) { const b = $(el, '.bf-save'); b.onclick = () => restart(b, 'is-confirmed'); },
    },
    {
      key: 'drawn-checkbox', f: 'buttons',
      t: 'Self-drawing checkbox',
      n: 'The fill grows from the middle in 180 ms, then the tick draws itself 120 ms later. The real checkbox stays underneath for keyboards and screen readers.',
      h: `<div class="stack-v" style="justify-items:start;width:auto">
        <label class="check"><input type="checkbox" checked><span class="box" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" pathLength="1"/></svg></span>Notify me</label>
        <label class="check"><input type="checkbox"><span class="box" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" pathLength="1"/></svg></span>Weekly digest</label>
        <label class="check"><input type="checkbox"><span class="box" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" pathLength="1"/></svg></span>Product news</label></div>`,
    },
    {
      short: 'Like pop',
      key: 'like-pop', f: 'buttons',
      t: 'Like pop with particles',
      n: 'The heart squashes to 80%, overshoots to 120% and settles, while eight dots fly out and fade. Under reduced motion only the colour changes.',
      h: `<button class="like" type="button" aria-pressed="false" aria-label="Like"><span class="heart">${icon.heart}</span></button>`,
      i(el) {
        const button = $(el, '.like');
        button.onclick = () => {
          const on = button.getAttribute('aria-pressed') !== 'true';
          button.setAttribute('aria-pressed', String(on));
          if (!on) return;
          button.querySelector('.heart').animate([{ transform: 'scale(0.8)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
            { duration: 300, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
          if (reduce()) return;
          for (let i = 0; i < 8; i++) {
            const dot = document.createElement('span');
            dot.className = 'like-dot';
            button.appendChild(dot);
            const a = (i / 8) * Math.PI * 2 + Math.random() * 0.4, d = 22 + Math.random() * 10;
            dot.animate([{ transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
              { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(0.4)`, opacity: 0 }],
              { duration: 500, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }).onfinish = () => dot.remove();
          }
        };
      },
    },
    {
      key: 'like-rollback', f: 'buttons',
      t: 'Instant like that rolls back',
      n: 'The heart fills and the count moves <b>on the tap</b>, while the save takes 1.2 seconds behind it. Switch to a failing server: it quietly goes back to the last saved state and says why.',
      h: `<div class="stack-v"><button class="op-like" type="button" aria-pressed="false" aria-label="Like, 128 so far"><span class="heart">${icon.heart}</span><span class="count">128</span></button><p class="op-server" role="status">Tap the heart</p><span class="seg-slot"></span></div>`,
      i(el) {
        const button = $(el, '.op-like'), count = $(el, '.count'), server = $(el, '.op-server');
        let fails = false, saved = { on: false, n: 128 }, shown = saved, sending = false;
        const say = (s, t) => { server.dataset.s = s; server.textContent = t; };
        const paint = () => { button.setAttribute('aria-pressed', String(shown.on)); button.setAttribute('aria-label', `Like, ${shown.n} so far`); count.textContent = shown.n; };
        const save = () => new Promise((ok, no) => setTimeout(fails ? no : ok, 1200));
        const sync = async () => {
          if (sending) return;
          sending = true;
          while (shown.on !== saved.on) {
            const attempt = shown;
            say('saving', 'Server: saving…');
            try { await save(); saved = attempt; say('saved', 'Server: saved'); }
            catch {
              if (shown.on === saved.on) { say('saved', 'Server: nothing to change'); break; }
              shown = saved; paint(); say('failed', "Couldn't save that. Tap to try again.");
            }
          }
          sending = false;
        };
        button.onclick = () => {
          const on = !shown.on;
          shown = on === saved.on ? saved : { on, n: saved.n + (on ? 1 : -1) };
          paint(); sync();
          if (on && !reduce()) $(button, '.heart').animate([{ transform: 'scale(0.8)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['ok', 'Server works'], ['fail', 'Server fails']], 'ok', v => { fails = v === 'fail'; }, 'Server'));
      },
    },
    {
      key: 'confetti-burst', f: 'buttons',
      t: 'Confetti burst from a button',
      n: 'For a real milestone, like publishing. The button gives a quick 96% press, and 60 pieces burst <b>from the button itself</b>, not the middle of the screen.',
      h: `<button class="btn bf-pub" type="button">Publish</button>`,
      i(el) {
        const btn = $(el, '.bf-pub');
        btn.onclick = () => {
          btn.animate([{ transform: 'scale(0.96)' }, { transform: 'scale(1)' }], { duration: 160 });
          if (reduce()) { toast('Published'); return; }
          // Fast out, then a fall like something with weight; no library needed
          const r = btn.getBoundingClientRect();
          const colours = ['#ff5a36', '#ffc53d', '#2fb573', '#3e8bff', '#a56bff'];
          for (let i = 0; i < 60; i++) {
            const bit = document.createElement('i');
            bit.style.cssText = `position:fixed;z-index:9;left:${r.left + r.width / 2 - 4}px;top:${r.top + r.height / 2 - 3}px;width:8px;height:6px;border-radius:1px;background:${colours[i % 5]};pointer-events:none`;
            document.body.append(bit);
            const angle = (-90 + (Math.random() - 0.5) * 80) * Math.PI / 180, far = 80 + Math.random() * 130;
            const x = Math.cos(angle) * far, y = Math.sin(angle) * far, turn = 360 + Math.random() * 540;
            bit.animate([
              { transform: 'none', opacity: 1, easing: 'cubic-bezier(0.1, 0.7, 0.3, 1)' },
              { transform: `translate(${x}px, ${y}px) rotate(${turn / 2}deg)`, opacity: 1, offset: 0.35, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
              { transform: `translate(${x * 1.4}px, ${y + 260}px) rotate(${turn}deg)`, opacity: 0 },
            ], { duration: 1300 + Math.random() * 500 }).onfinish = () => bit.remove();
          }
        };
      },
    },
    {
      key: 'gooey-menu', f: 'buttons',
      t: 'Gooey plus menu',
      n: 'An SVG blur plus a contrast matrix makes the circles melt into each other as they leave the plus. The icons sit on a <b>second, unfiltered layer</b> so they stay crisp and tappable.',
      h: `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo"/><feComposite in="SourceGraphic" in2="goo" operator="atop"/></filter></svg>
        <div class="fab" data-open="false">
          <div class="fab-blobs" aria-hidden="true"><span class="blob main"></span><span class="blob" style="--i:0"></span><span class="blob" style="--i:1"></span><span class="blob" style="--i:2"></span></div>
          <div class="fab-icons">
            <button class="fab-toggle" type="button" aria-expanded="false" aria-label="Add">${icon.plus}</button>
            <button class="fab-action" type="button" style="--i:0" aria-label="Photo" tabindex="-1">${icon.search}</button>
            <button class="fab-action" type="button" style="--i:1" aria-label="File" tabindex="-1">${icon.copy}</button>
            <button class="fab-action" type="button" style="--i:2" aria-label="Alert" tabindex="-1">${icon.bell}</button>
          </div></div>`,
      i(el) {
        const fab = $(el, '.fab'), t = $(el, '.fab-toggle');
        t.onclick = () => {
          const open = fab.dataset.open !== 'true';
          fab.dataset.open = String(open); t.setAttribute('aria-expanded', String(open));
          $$(el, '.fab-action').forEach(a => a.tabIndex = open ? 0 : -1);
        };
        $$(el, '.fab-action').forEach(a => a.onclick = () => toast(a.getAttribute('aria-label') + ' picked'));
      },
    },
    {
      key: 'error-shake', f: 'inputs',
      t: 'Error shake',
      n: 'A quick head-shake of 8 px that dies down in 400 ms, with the message under the field. Try a code that is not 6 digits.',
      h: `<form class="bf-field" novalidate><label for="bf-code">Verification code</label><input id="bf-code" inputmode="numeric" autocomplete="one-time-code" value="12 34"><p class="err" aria-live="polite"></p><button class="btn small" type="submit">Verify</button></form>`,
      i(el) {
        const f = $(el, 'form'), inp = $(el, 'input'), err = $(el, '.err');
        f.onsubmit = e => {
          e.preventDefault();
          if (/^\d{6}$/.test(inp.value.trim())) { inp.classList.remove('is-error'); err.textContent = ''; toast('Code accepted'); return; }
          restart(inp, 'is-error'); err.textContent = 'Enter the 6-digit code';
        };
      },
    },
    {
      key: 'learn-more-arrow', f: 'buttons',
      t: 'Learn-more arrow',
      n: 'On hover or focus the arrow\'s shaft draws in and its head slides 3 px forward. On touch, tap the toggle to see it.',
      h: `<div class="stack-v"><a class="learn-more" href="#icon-and-button-feedback" onclick="return false">Learn more <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path class="shaft" d="M2 8h10" pathLength="1"/><path class="head" d="M8 4l4 4-4 4"/></svg></a><button class="btn quiet small" type="button">Show hover</button></div>`,
      i(el) { const a = $(el, '.learn-more'); $(el, '.btn').onclick = () => a.classList.toggle('is-on'); },
    },
    {
      key: 'add-to-cart', f: 'buttons',
      t: 'Add to cart flies into the cart',
      n: 'A copy of the photo arcs into the cart: x moves linearly while y eases in, which bends the path. The badge <b>bumps to 130%</b> only when the item lands.',
      h: `<div class="bf-shop"><header><span>Shop</span><button class="bf-cart" type="button" aria-label="Cart, 0 items">${icon.cart}<span class="bf-badge"></span></button></header>
        <div class="bf-item"><span class="bf-img" role="img" aria-label="Peach candle"></span><div><b>Peach candle</b>£18</div><button class="btn small" type="button">Add</button></div>
        <p class="vh" role="status"></p></div>`,
      wide: false,
      i(el) {
        const img = $(el, '.bf-img'), cart = $(el, '.bf-cart'), badge = $(el, '.bf-badge'), status = $(el, '[role=status]');
        $(el, '.bf-item .btn').onclick = async () => {
          if (!reduce()) {
            const from = img.getBoundingClientRect(), to = cart.getBoundingClientRect();
            const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top + to.height / 2 - (from.top + from.height / 2);
            const outer = document.createElement('div'), inner = img.cloneNode();
            Object.assign(outer.style, { position: 'fixed', left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px', zIndex: 1000, pointerEvents: 'none' });
            Object.assign(inner.style, { width: '100%', height: '100%', display: 'block' });
            outer.setAttribute('aria-hidden', 'true'); outer.appendChild(inner); document.body.appendChild(outer);
            outer.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }], { duration: 500, easing: 'linear', fill: 'forwards' });
            await inner.animate([{ transform: 'translateY(0) scale(1)', opacity: 1 }, { transform: `translateY(${dy}px) scale(0.15)`, opacity: 0.6 }],
              { duration: 500, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)', fill: 'forwards' }).finished;
            outer.remove();
          }
          const n = Number(badge.textContent || 0) + 1;
          badge.textContent = n; cart.setAttribute('aria-label', `Cart, ${n} item${n === 1 ? '' : 's'}`); status.textContent = 'Added to cart';
          badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 250, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
        };
      },
    },
    {
      short: 'Morphing submit',
      key: 'submit-morph', f: 'buttons',
      t: 'Submit button: pill, spinner, tick',
      n: 'The pill shrinks into a circle that becomes the spinner, then turns green and draws a tick. The slot keeps its width so nothing around it jumps.',
      h: `<div class="stack-v"><div class="morph-slot"><button class="morph-submit" data-state="idle" type="button"><span class="label">Submit</span>
        <svg class="spinner" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" pathLength="1"/></svg>
        <svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" pathLength="1"/></svg></button></div><p class="vh" role="status"></p></div>`,
      i(el) {
        const btn = $(el, '.morph-submit'), status = $(el, '[role=status]');
        btn.onclick = async () => {
          if (btn.dataset.state === 'done') { btn.dataset.state = 'idle'; return; }
          if (btn.dataset.state !== 'idle') return;
          btn.dataset.state = 'loading'; btn.setAttribute('aria-busy', 'true'); status.textContent = 'Sending…';
          await wait(1400);
          btn.dataset.state = 'done'; btn.removeAttribute('aria-busy'); status.textContent = 'Sent';
        };
      },
    },
    {
      key: 'bell-swing', f: 'buttons',
      t: 'Notification bell swing',
      n: 'The bell swings from its <b>hanging point</b> (8% from the top), 24° each way, dying down over 760 ms. Tap it again mid-swing and it starts over.',
      h: `<button class="bell-btn" type="button" aria-label="Notifications"><span class="bell">${icon.bell}</span></button>`,
      i(el) { const b = $(el, '.bell'); $(el, '.bell-btn').onclick = () => restart(b, 'is-ringing'); },
    },
  ],
});
}
