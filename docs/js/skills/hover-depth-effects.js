/* hover-depth-effects: scale, tilt, avatar lift, fan-out, glow border, flip */
{
const { $, $$, restart, reduce, seg } = DD;
// On touch screens there is no hover, so each demo gets a tap or drag that shows the same state.
DD.skill({
  slug: 'hover-depth-effects',
  name: 'Hover depth effects',
  group: 'Interaction feedback',
  tagline: 'Subtle lift, 3D tilt with glare, cards that fan out and flip.',
  blurb: 'Depth on hover for mouse users, always inside a hover-capable media query, and what to do instead on touch screens. On a phone, tap or drag the demos to see the hover state.',
  css: `
  .hd-card { width: 220px; background: var(--surface); border-radius: 18px; padding: 18px; transition: transform 150ms var(--ease-out), box-shadow 150ms var(--ease-out); }
  .hd-card h4 { margin: 0 0 4px; font-size: 16px; } .hd-card p { margin: 0; font-size: 14px; color: var(--ink-2); }
  .hd-card .price { font-size: 28px; font-weight: 650; letter-spacing: -0.02em; margin-top: 10px; display: block; }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) { .hd-card:hover { transform: scale(1.02); box-shadow: 0 8px 24px oklch(0 0 0 / 0.1); } }
  .hd-card.is-on { transform: scale(1.02); box-shadow: 0 8px 24px oklch(0 0 0 / 0.1); }
  .hd-card.big:hover, .hd-card.big.is-on { transform: scale(1.1); }
  .tilt-scene { perspective: 800px; }
  .tilt-card { --rx: 0deg; --ry: 0deg; --gx: 50%; --gy: 50%; position: relative; border-radius: 18px; overflow: hidden; width: 230px; aspect-ratio: 1.586;
    transform: rotateX(var(--rx)) rotateY(var(--ry)); transform-style: preserve-3d; transition: transform 400ms var(--ease-out); touch-action: none;
    background: linear-gradient(135deg in oklch, oklch(35% .1 260), oklch(55% .17 300)); color: white; padding: 18px; display: grid; align-content: space-between; box-shadow: 0 14px 30px rgb(0 0 0 / .22); }
  .tilt-card.is-tracking { transition: transform 80ms linear; }
  .tilt-card b { font-size: 15px; } .tilt-card span { font-family: var(--mono); font-size: 15px; letter-spacing: .08em; }
  .tilt-glare { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(circle at var(--gx) var(--gy), rgb(255 255 255 / 0.55), transparent 55%); mix-blend-mode: overlay; transition: opacity 300ms; }
  .tilt-card.is-tracking .tilt-glare { opacity: 1; }
  .avatars { display: flex; padding-top: 10px; }
  .avatar { width: 48px; height: 48px; border-radius: 50%; margin-left: -10px; border: 3px solid var(--surface-2); background: var(--c); position: relative; cursor: pointer;
    transition: transform 250ms var(--ease-spring); display: grid; place-items: center; color: white; font-weight: 650; font-size: 15px; }
  .avatar:first-child { margin-left: 0; }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .avatar:hover { transform: translateY(-8px) scale(1.08); z-index: 1; }
    .avatar:hover + .avatar, .avatar:has(+ .avatar:hover) { transform: translateY(-4px); }
  }
  .avatar.is-on { transform: translateY(-8px) scale(1.08); z-index: 1; }
  .avatar.is-on + .avatar, .avatar:has(+ .avatar.is-on) { transform: translateY(-4px); }
  .stack { position: relative; width: 170px; height: 120px; cursor: pointer; }
  .stack-card { position: absolute; inset: 0; border-radius: 14px; background: var(--c); box-shadow: 0 6px 20px rgb(0 0 0 / 0.12);
    transform: translateY(calc(var(--i) * -4px)) scale(calc(1 - var(--i) * 0.03)); z-index: calc(10 - var(--i)); transition: transform 400ms var(--ease-spring); }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .stack:hover .stack-card { transform: translateX(calc((var(--i) - 1) * 60px)) translateY(calc(var(--i) * -6px)) rotate(calc((var(--i) - 1) * 6deg)); }
  }
  .stack.is-on .stack-card { transform: translateX(calc((var(--i) - 1) * 60px)) translateY(calc(var(--i) * -6px)) rotate(calc((var(--i) - 1) * 6deg)); }
  @property --angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
  .glow-card { position: relative; border-radius: 20px; padding: 22px; width: 240px; background: oklch(17% .01 265); color: white; isolation: isolate; }
  .glow-card::before, .glow-card::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; z-index: -1;
    background: conic-gradient(from var(--angle) in oklch, oklch(75% 0.18 300), oklch(80% 0.15 200), oklch(85% 0.14 120), oklch(78% 0.17 40), oklch(75% 0.18 300));
    animation: spin-angle 4s linear infinite; }
  .glow-card::before { padding: 1px; -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
  .glow-card::after { filter: blur(18px); opacity: 0.55; z-index: -2; }
  .glow-card b { display: block; font-size: 17px; } .glow-card p { margin: 6px 0 0; font-size: 14px; opacity: .75; }
  @keyframes spin-angle { to { --angle: 360deg; } }
  .flip { border: 0; padding: 0; background: none; font: inherit; cursor: pointer; width: 220px; color: var(--ink); }
  .flip-lift { display: block; perspective: 1000px; }
  .flip-inner { display: grid; transform-style: preserve-3d; transition: transform 600ms var(--ease-out); }
  .face { grid-area: 1 / 1; backface-visibility: hidden; -webkit-backface-visibility: hidden; display: grid; place-items: center; min-height: 150px; padding: 20px; border-radius: 18px; background: var(--surface); box-shadow: 0 6px 20px rgb(0 0 0 / 0.1); font-size: 30px; font-weight: 650; letter-spacing: -0.02em; }
  .face small { display: block; font-size: 13px; font-weight: 500; color: var(--ink-2); letter-spacing: 0; text-align: center; }
  .face.back { transform: rotateY(180deg); background: var(--accent); color: var(--on-accent); }
  .face.back small { color: inherit; opacity: .8; }
  .flip[aria-pressed="true"] .flip-inner { transform: rotateY(180deg); }
  .flip.is-flipping .flip-lift { animation: flip-lift 600ms var(--ease-out); }
  @keyframes flip-lift { 50% { transform: scale(1.08); } }
  .hp-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 100%; }
  .hp-wrap .lab { text-align: center; display: block; margin-top: 8px; }
  .hp { display: block; height: 110px; border-radius: 16px; outline: 1.5px dashed transparent; outline-offset: 0; position: relative; }
  .hp.show-hit { outline-color: var(--accent); }
  .hp-in { height: 100%; border-radius: 16px; background: var(--surface); display: grid; place-items: center; font-weight: 600; transition: transform 200ms var(--ease-out), box-shadow 200ms var(--ease-out); }
  .hp.self { transition: transform 200ms var(--ease-out); }
  @media (hover: hover) and (pointer: fine) {
    .hp.self:hover { transform: translateY(-14px); }
    .hp.child:hover .hp-in { transform: translateY(-14px) scale(1.02); box-shadow: 0 12px 24px rgb(0 0 0 / .12); }
  }
  @media (prefers-reduced-motion: reduce) { .glow-card::before, .glow-card::after { animation: none; } .flip-inner { transition: none; } .flip.is-flipping .flip-lift { animation: none; } }`,
  demos: [
    {
      key: 'hover-scale', f: 'cards',
      t: 'Hover scale: 2% in 150 ms',
      n: 'A card that grows <b>2%</b> with a soft shadow feels like it leans toward you. At 10% it lurches. Hover with a mouse, or tap a card on touch.',
      h: `<div class="stack-v"><div class="ctl-row" style="gap:14px"><div class="hd-card" tabindex="0"><h4>Pro</h4><p>For small teams</p><span class="price">£12</span></div></div><span class="seg-slot"></span></div>`,
      i(el) {
        const c = $(el, '.hd-card');
        c.onclick = () => c.classList.toggle('is-on');
        $(el, '.seg-slot').replaceWith(seg([['2', '2%'], ['10', '10%']], '2', v => c.classList.toggle('big', v === '10'), 'Scale'));
      },
    },
    {
      key: 'tilt-glare', f: 'cards',
      t: '3D tilt with glare',
      n: 'Tilts up to <b>10°</b> toward the pointer with a soft highlight that follows it, and eases back over 400 ms when you leave. Drag your finger across it on a phone.',
      h: `<div class="tilt-scene"><div class="tilt-card"><div class="tilt-glare" aria-hidden="true"></div><b>Dojo card</b><span>4921 0000 8812 0450</span></div></div>`,
      i(el) {
        const card = $(el, '.tilt-card'), MAX = 10;
        if (reduce()) return;
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.classList.add('is-tracking');
          card.style.setProperty('--ry', `${(px - 0.5) * 2 * MAX}deg`); card.style.setProperty('--rx', `${(0.5 - py) * 2 * MAX}deg`);
          card.style.setProperty('--gx', `${px * 100}%`); card.style.setProperty('--gy', `${py * 100}%`);
        });
        const leave = () => { card.classList.remove('is-tracking'); card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); };
        card.addEventListener('pointerleave', leave); card.addEventListener('pointerup', leave); card.addEventListener('pointercancel', leave);
      },
    },
    {
      key: 'avatar-lift', f: 'cards',
      t: 'Avatar group lift',
      n: 'The hovered face rises 8 px and grows 8%; its <b>neighbours rise half as much</b> with <code>:has()</code>, so the row moves like fabric. Tap a face on touch.',
      h: `<div class="avatars">${[['A', 'oklch(62% .15 30)'], ['M', 'oklch(60% .13 150)'], ['J', 'oklch(58% .15 260)'], ['K', 'oklch(66% .14 80)'], ['S', 'oklch(58% .15 330)']].map(([l, c]) => `<span class="avatar" style="--c:${c}" tabindex="0">${l}</span>`).join('')}</div>`,
      i(el) { $$(el, '.avatar').forEach(a => a.onclick = () => { const on = !a.classList.contains('is-on'); $$(el, '.avatar').forEach(x => x.classList.remove('is-on')); a.classList.toggle('is-on', on); }); },
    },
    {
      key: 'card-fan', f: 'cards',
      t: 'Card stack fan-out',
      n: 'A tight pile at rest; on hover the three cards spread around the middle one with a gentle spring. Tap the stack on touch.',
      h: `<div class="stack" role="button" tabindex="0" aria-label="Fan out cards">${['oklch(70% .14 30)', 'oklch(68% .12 200)', 'oklch(72% .13 90)'].map((c, i) => `<div class="stack-card" style="--i:${i};--c:${c}"></div>`).join('')}</div>`,
      i(el) { const s = $(el, '.stack'); s.onclick = () => s.classList.toggle('is-on'); s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.click(); } }; },
    },
    {
      key: 'glowing-border', f: 'cards',
      t: 'Animated glowing border',
      n: 'A conic gradient spins via an animated <code>@property</code> angle. One copy is masked to a crisp 1 px ring, a blurred copy glows behind it.',
      h: `<div class="glow-card"><b>Dojo Pro</b><p>Every recipe, plus the native code.</p></div>`,
    },
    {
      key: 'flashcard-flip', f: 'cards',
      t: 'Flashcard flip that lifts halfway',
      n: 'The card turns 180° in 600 ms and <b>grows to 108% at the midpoint</b>, as if picked up to be turned over. Tap it.',
      h: `<button class="flip" type="button" aria-pressed="false"><span class="flip-lift"><span class="flip-inner"><span class="face front">Hola<small>Tap to flip</small></span><span class="face back" aria-hidden="true">Hello<small>Spanish → English</small></span></span></span></button>`,
      i(el) {
        const card = $(el, '.flip');
        card.onclick = () => {
          const f = card.getAttribute('aria-pressed') !== 'true';
          card.setAttribute('aria-pressed', String(f));
          $(card, '.front').setAttribute('aria-hidden', String(f)); $(card, '.back').setAttribute('aria-hidden', String(!f));
          restart(card, 'is-flipping');
        };
      },
    },
    {
      key: 'hover-parent', f: 'cards', views: ['web'],
      t: 'Hover the parent, move the child',
      n: 'When the hovered element moves itself, its edge slides out from under the pointer and it <b>flickers</b>. Keep the outer box still and move the inner one. Needs a mouse: hover near the bottom edge of each.',
      h: `<div class="stack-v"><div class="hp-wrap"><div><span class="hp self"><span class="hp-in">Moves itself</span></span><span class="lab">Flickers at the edge</span></div><div><span class="hp child"><span class="hp-in">Moves child</span></span><span class="lab">Steady</span></div></div><button class="btn quiet small" type="button">Show hit areas</button></div>`,
      i(el) { $(el, '.btn').onclick = () => $$(el, '.hp').forEach(h => h.classList.toggle('show-hit')); },
    },
  ],
});
}
