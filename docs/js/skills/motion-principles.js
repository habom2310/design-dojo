/* motion-principles: tokens, curves, springs, arcs and overlaps */
{
const { $, $$, restart, reduce, seg, wait } = DD;

// createSpring from the skill: retarget at any time, keeps its speed
function createSpring(apply, { stiffness = 300, ratio = 0.8, mass = 1 } = {}) {
  const damping = ratio * 2 * Math.sqrt(stiffness * mass);
  let x = 0, v = 0, target = 0, raf = 0, last = 0;
  const step = now => {
    const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
    v += ((-stiffness * (x - target) - damping * v) / mass) * dt;
    x += v * dt;
    if (Math.abs(v) < 1 && Math.abs(x - target) < 0.1) { x = target; v = 0; apply(x); raf = 0; return; }
    apply(x);
    raf = requestAnimationFrame(step);
  };
  return {
    to(next, velocity) {
      target = next;
      if (velocity !== undefined) v = velocity;
      if (reduce()) { x = target; v = 0; apply(x); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    },
    set(value) { x = target = value; v = 0; apply(x); },
    get value() { return x; },
  };
}
DD.createSpring = createSpring;

DD.skill({
  slug: 'motion-principles',
  name: 'Motion principles',
  group: 'Motion foundations',
  tagline: 'Custom curves, short durations, springs that turn around mid-move.',
  blurb: 'The shared easing, duration and blur tokens every other animation builds on. Most UI motion stays under 300 ms, uses ease-out for anything entering or leaving, and never makes you wait.',
  css: `
  .mp-race { width: 100%; display: grid; gap: 10px; }
  .mp-lane { display: grid; grid-template-columns: 92px 1fr; align-items: center; gap: 10px; font-size: 13px; color: var(--ink-2); }
  .mp-track { position: relative; height: 28px; border-radius: 999px; background: var(--surface); }
  .mp-dot { position: absolute; left: 3px; top: 3px; width: 22px; height: 22px; border-radius: 50%; background: var(--ink-2); }
  .mp-lane.best .mp-dot { background: var(--accent); }
  .mp-race.go .mp-dot { translate: calc(var(--w) - 28px) 0; }
  .mp-soft { width: 100%; display: grid; gap: 14px; justify-items: center; }
  .mp-soft .slot { height: 96px; display: grid; place-items: center; width: 100%; }
  .mp-note { background: var(--surface); padding: 14px 18px; border-radius: 16px; width: min(100%, 260px); font-size: 14px; box-shadow: var(--shadow-1); }
  .mp-note b { display: block; font-size: 15px; }
  @keyframes soft-in { from { opacity: 0; filter: blur(var(--blur-soft)); transform: translateY(var(--lift)); } to { opacity: 1; filter: blur(0); transform: none; } }
  @keyframes soft-out { from { opacity: 1; filter: blur(0); transform: none; } to { opacity: 0; filter: blur(var(--blur-soft)); transform: translateY(calc(var(--lift) * -1)); } }
  .soft-enter { animation: soft-in var(--dur-m) var(--ease-out) both; }
  .soft-exit { animation: soft-out calc(var(--dur-m) * 0.8) var(--ease-out) both; }
  .mp-drawer-wrap { position: relative; width: 100%; height: 220px; border-radius: 14px; overflow: hidden; background: var(--surface); }
  .mp-drawer { position: absolute; inset: 0 auto 0 0; width: 70%; background: var(--surface-3); box-shadow: var(--shadow-3); padding: 18px; display: grid; align-content: start; gap: 10px; will-change: transform; }
  .mp-drawer span { height: 10px; border-radius: 5px; background: var(--line); }
  .mp-drawer span:first-child { width: 60%; background: var(--accent); opacity: .8; }
  .mp-drawer-wrap .btn { position: absolute; right: 12px; bottom: 12px; }
  .mp-arc { position: relative; width: 100%; height: 200px; }
  .mp-arc .target { position: absolute; right: 8px; bottom: 8px; width: 64px; height: 64px; border-radius: 16px; border: 2px dashed var(--field-border); }
  .mp-arc .fly-x, .mp-arc .fly-y { position: absolute; left: 0; top: 0; }
  .mp-arc .fly-x { transition: translate 600ms var(--ease-in-out); }
  .mp-arc .fly-y { transition: translate 600ms cubic-bezier(0.3, 0, 0.2, 1); }
  .mp-arc .thumb { width: 44px; height: 44px; border-radius: 12px; background: var(--accent); box-shadow: 0 1px 2px rgb(0 0 0 / .12); will-change: transform; }
  .mp-arc.straight .fly-x, .mp-arc.straight .fly-y { transition: translate 600ms var(--ease-in-out); }
  .mp-arc.straight .thumb { background: var(--ink-2); }
  .mp-arc.flying .fly-x { translate: var(--dx) 0; }
  .mp-arc.flying .fly-y { translate: 0 var(--dy); }
  .mp-arc.flying:not(.straight) .thumb { animation: lift-mid 600ms var(--ease-in-out) both; }
  @keyframes lift-mid { 0%,100% { scale: 1; box-shadow: 0 1px 2px rgb(0 0 0 / .12); } 50% { scale: 1.3; box-shadow: 0 16px 28px rgb(0 0 0 / .22); } }
  .mp-arcs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; }
  .mp-arcs .lab { text-align: center; display: block; }
  .mp-swap { display: grid; place-items: center; }
  .mp-swap > * { grid-area: 1 / 1; }
  .mp-swap.overlap > * { transition: opacity 200ms var(--ease-out), filter 200ms, translate 200ms var(--ease-out); }
  .mp-swap.overlap > :not([data-active]) { opacity: 0; filter: blur(var(--blur-soft)); translate: 0 4px; }
  .mp-swap.gap > * { transition: opacity 200ms var(--ease-out); }
  .mp-swap.gap > :not([data-active]) { opacity: 0; }
  .mp-chip { display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; background: var(--surface); font-weight: 600; }
  .mp-chip.ok { background: color-mix(in oklab, var(--success) 18%, var(--surface-2)); color: var(--success); }
  .seg { position: relative; display: grid; width: 240px; font-weight: 600; font-size: 14px; border-radius: 12px; background: var(--surface); padding: 0; cursor: pointer; border: 0; }
  .seg-labels { grid-area: 1 / 1; display: grid; grid-template-columns: 1fr 1fr; }
  .seg-labels span { padding: 12px 0; text-align: center; }
  .seg-labels--on { background: var(--ink); color: var(--bg); clip-path: inset(0 calc(50% - var(--x)) 0 var(--x) round 10px); transition: clip-path 250ms var(--ease-in-out); }
  .seg[data-value="files"] { --x: 50%; }
  .mp-card { position: relative; background: var(--surface); padding: 18px; border-radius: 18px; width: 220px; }
  .mp-card .bar { height: 10px; border-radius: 5px; background: var(--line); margin-top: 8px; }
  .mp-card .badge { position: absolute; top: -8px; right: -8px; background: var(--accent); color: var(--on-accent); font-size: 12px; font-weight: 700; padding: 4px 9px; border-radius: 999px; }
  .mp-card.go { animation: soft-in var(--dur-m) var(--ease-out) both; }
  .mp-card.go .badge { animation: soft-in var(--dur-m) var(--ease-out) var(--late, 50ms) both; }
  .mp-avs { display: flex; }
  .mp-avs i { width: 52px; height: 52px; border-radius: 50%; margin-left: -16px; border: 3px solid var(--surface-2); background: var(--c); display: block; }
  .mp-avs i:first-child { margin-left: 0; }
  .mp-avs.each i { opacity: .5; }
  .mp-avs.group { opacity: .5; }
  .mp-side-wrap { position: relative; width: 100%; height: 210px; border-radius: 14px; overflow: hidden; background: var(--surface); }
  .mp-side { position: absolute; inset: 0 auto 0 0; width: 60%; background: var(--surface-3); padding: 16px; display: grid; gap: 10px; align-content: start; box-shadow: var(--shadow-3); translate: -105% 0; }
  .mp-side.open { animation: slide-in 300ms var(--ease-out) both; translate: 0 0; }
  .mp-side a { display: block; height: 12px; border-radius: 6px; background: var(--line); }
  .mp-side.open.cascade a { animation: soft-in 200ms var(--ease-out) both; animation-delay: calc(var(--i) * 60ms + 120ms); }
  @keyframes slide-in { from { translate: -105% 0; } }
  .mp-side-wrap .btn { position: absolute; right: 12px; bottom: 12px; }
  @media (prefers-reduced-motion: reduce) {
    .mp-race .mp-dot, .mp-arc .fly-x, .mp-arc .fly-y, .seg-labels--on { transition-duration: 0ms !important; }
    .soft-enter, .soft-exit, .mp-card.go, .mp-card.go .badge, .mp-side.open, .mp-side.open a, .mp-arc .thumb { animation: none !important; }
  }`,
  demos: [
    {
      key: 'custom-curves', f: 'motion',
      t: 'Custom curves, not the CSS keywords',
      n: 'The same 600 ms move with four curves. <b>Ease-out</b> (0.2, 0.8, 0.2, 1) starts fast and settles, so it feels like it answered you. The keyword <code>ease</code> and <code>linear</code> feel slow or mechanical next to it.',
      h: `<div class="stack-v"><div class="mp-race">
        ${[['linear', 'linear'], ['ease', 'ease'], ['ease-in-out', 'var(--ease-in-out)'], ['ease-out', 'var(--ease-out)']].map(([l, c], i) =>
          `<div class="mp-lane${i === 3 ? ' best' : ''}"><span>${l}</span><div class="mp-track"><span class="mp-dot" style="transition: translate 600ms ${c}"></span></div></div>`).join('')}
        </div><button class="btn small" type="button">Play</button></div>`,
      i(el) {
        const race = $(el, '.mp-race');
        const setW = () => race.style.setProperty('--w', $(el, '.mp-track').clientWidth + 'px');
        setW(); new ResizeObserver(setW).observe(race);
        $(el, '.btn').onclick = () => race.classList.toggle('go');
      },
    },
    {
      key: 'soft-enter-exit', f: 'motion',
      t: 'Soft enter, soft exit',
      n: 'Opacity, a 4 px blur and a 4 px lift together. The exit is <b>20% shorter</b> than the entrance and still ease-out, so things leave without lingering.',
      h: `<div class="mp-soft"><div class="slot"><div class="mp-note soft-enter"><b>Saved to Library</b>2 items moved</div></div><button class="btn small" type="button">Hide</button></div>`,
      i(el) {
        const note = $(el, '.mp-note'), btn = $(el, '.btn');
        let shown = true;
        btn.onclick = () => {
          shown = !shown;
          note.classList.remove('soft-enter', 'soft-exit'); void note.offsetWidth;
          note.classList.add(shown ? 'soft-enter' : 'soft-exit');
          btn.textContent = shown ? 'Hide' : 'Show';
        };
      },
    },
    {
      key: 'springs', f: 'motion',
      t: 'Springs that turn around mid-move',
      n: 'A damping 0.8 spring (about 1.5% overshoot). Tap the button again while the drawer is still moving: it <b>reverses from where it is</b>, keeping its speed, instead of finishing first.',
      h: `<div class="mp-drawer-wrap"><div class="mp-drawer"><span></span><span></span><span></span><span></span></div><button class="btn small" type="button">Open menu</button></div>`,
      i(el) {
        const drawer = $(el, '.mp-drawer'), btn = $(el, '.btn');
        const w = () => drawer.offsetWidth + 24;
        const spring = createSpring(px => drawer.style.translate = `${px}px 0`);
        spring.set(-w());
        let open = false;
        btn.onclick = () => { open = !open; spring.to(open ? 0 : -w()); btn.textContent = open ? 'Close menu' : 'Open menu'; };
      },
    },
    {
      key: 'move-on-arc', f: 'motion',
      t: 'Move along an arc, not a straight line',
      n: 'Two nested elements with two curves: x eases evenly while y leads, so the path bows. The flying item lifts to <b>1.3×</b> at the peak, as if picked up.',
      h: `<div class="stack-v"><div class="mp-arcs">
          <div><div class="mp-arc straight"><div class="target"></div><div class="fly-x"><div class="fly-y"><div class="thumb"></div></div></div></div><span class="lab">Straight</span></div>
          <div><div class="mp-arc"><div class="target"></div><div class="fly-x"><div class="fly-y"><div class="thumb"></div></div></div></div><span class="lab">Arc</span></div>
        </div><button class="btn small" type="button">Fly</button></div>`,
      i(el) {
        const arcs = $$(el, '.mp-arc');
        const size = () => arcs.forEach(a => { a.style.setProperty('--dx', (a.clientWidth - 62) + 'px'); a.style.setProperty('--dy', (a.clientHeight - 62) + 'px'); });
        size(); new ResizeObserver(size).observe(el);
        $(el, '.btn').onclick = () => arcs.forEach(a => a.classList.toggle('flying'));
      },
    },
    {
      key: 'overlap-states', f: 'motion',
      t: 'Overlap the old and new states',
      n: 'Stack both states in one grid cell and cross them over together. Fading out and then in leaves a <b>blank beat</b> that reads as a glitch.',
      h: `<div class="stack-v"><div class="mp-swap overlap"><span class="mp-chip" data-active>Send invite</span><span class="mp-chip ok">Invite sent</span></div><div class="ctl-row"><span class="seg-slot"></span><button class="btn small" type="button">Swap</button></div></div>`,
      i(el) {
        const sw = $(el, '.mp-swap'); const [a, b] = sw.children;
        $(el, '.seg-slot').replaceWith(seg([['overlap', 'Overlap'], ['gap', 'Out, then in']], 'overlap', v => sw.className = 'mp-swap ' + v));
        $(el, '.btn').onclick = async () => {
          const on = a.hasAttribute('data-active') ? a : b, off = on === a ? b : a;
          on.removeAttribute('data-active');
          if (sw.classList.contains('gap')) await wait(200);
          off.setAttribute('data-active', '');
        };
      },
    },
    {
      key: 'clip-reveal', f: 'motion',
      t: 'Reveal with a clip, not a fade',
      n: 'A segmented control with two copies of the labels. The light copy is clipped to the pill, so the label <b>turns white exactly under the pill</b> as it slides.',
      h: `<button class="seg" type="button" style="--x:0%" aria-label="Switch view">
          <span class="seg-labels"><span>Notes</span><span>Files</span></span>
          <span class="seg-labels seg-labels--on" aria-hidden="true"><span>Notes</span><span>Files</span></span>
        </button>`,
      i(el) { const s = $(el, '.seg'); s.onclick = () => s.dataset.value = s.dataset.value === 'files' ? 'notes' : 'files'; },
    },
    {
      key: 'late-details', f: 'motion',
      t: 'Details settle a beat after the main object',
      n: 'The card arrives first and its badge lands <b>50 ms</b> later. Compare with both landing at once, where the badge gets lost.',
      h: `<div class="stack-v"><div class="mp-card go"><b>Weekly report</b><div class="bar"></div><div class="bar" style="width:70%"></div><span class="badge">New</span></div><div class="ctl-row"><span class="seg-slot"></span><button class="btn small" type="button">Replay</button></div></div>`,
      i(el) {
        const card = $(el, '.mp-card');
        $(el, '.seg-slot').replaceWith(seg([['50ms', '50 ms later'], ['0ms', 'Together']], '50ms', v => { card.style.setProperty('--late', v); restart(card, 'go'); }));
        $(el, '.btn').onclick = () => restart(card, 'go');
      },
    },
    {
      key: 'group-fade', f: 'motion',
      t: 'Fade overlapping things as one group',
      n: 'Dimming each avatar lets the overlaps show through as dark crescents. Dim the <b>group</b> instead and it fades as one image.',
      h: `<div class="stack-v"><div class="mp-avs group">${['oklch(70% .13 30)', 'oklch(72% .12 150)', 'oklch(68% .13 250)', 'oklch(75% .12 80)'].map(c => `<i style="--c:${c}"></i>`).join('')}</div><span class="seg-slot"></span></div>`,
      i(el) { const g = $(el, '.mp-avs'); $(el, '.seg-slot').replaceWith(seg([['group', 'Group fades'], ['each', 'Each fades']], 'group', v => g.className = 'mp-avs ' + v)); },
    },
    {
      key: 'one-motion', f: 'motion',
      t: 'One motion per event',
      n: 'When a panel slides in, its links are part of it. Letting them cascade on top of the slide is <b>two motions for one tap</b> and feels busy.',
      h: `<div class="stack-v"><div class="mp-side-wrap"><div class="mp-side">${[0, 1, 2, 3, 4].map(i => `<a style="--i:${i}"></a>`).join('')}</div><button class="btn small" type="button">Open</button></div><span class="seg-slot"></span></div>`,
      i(el) {
        const side = $(el, '.mp-side'), btn = $(el, '.btn');
        let mode = 'one';
        $(el, '.seg-slot').replaceWith(seg([['one', 'One motion'], ['cascade', 'Slide plus cascade']], 'one', v => { mode = v; side.className = 'mp-side'; btn.textContent = 'Open'; }));
        btn.onclick = () => {
          const open = !side.classList.contains('open');
          side.className = 'mp-side' + (open ? ' open' + (mode === 'cascade' ? ' cascade' : '') : '');
          btn.textContent = open ? 'Close' : 'Open';
        };
      },
    },
  ],
});
}
