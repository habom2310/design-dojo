---
name: icon-and-button-feedback
description: Recipes for button, icon and form-control micro-interactions - blurred icon swap (copy to check), success checkmark, self-drawing checkbox tick, like/heart pop with particles, confetti from a button, gooey plus/FAB menu that squeezes out actions, error shake on invalid input, and a "Learn more" arrow that slides on hover. Use when building or polishing buttons, copy buttons, toggles, checkboxes, like buttons, floating action buttons, or success/error feedback after a click or submit. Not for animated label text (see text-and-number-motion) or icon stroke weight (see visual-polish-details).
---

# Icon and button feedback

Small, fast feedback on the thing the user just touched. Use the tokens from the `motion-principles` skill (`--ease-out`, `--ease-spring`, `--dur-s`, `--blur-soft`). If they are not defined, use the literal values shown.

Pick the recipe by intent:

| Intent | Recipe |
| --- | --- |
| Icon changes meaning (copy → copied, play → pause) | Blurred icon swap |
| Action succeeded | Success check |
| Binary choice confirmed | Self-drawing checkbox |
| Delight on a social action | Like pop |
| Big moment (publish, purchase, finish) | Confetti burst |
| One button that opens a few actions | Gooey plus reveal |
| Input rejected | Error shake |
| Text link with direction | Learn-more arrow |

---

## Blurred icon swap

Stack both icons in the same cell. The outgoing icon shrinks, blurs and fades; the incoming one does the reverse. About 200 ms, ease-out. The blur is what hides the moment where the two shapes overlap.

```html
<button class="icon-swap" aria-label="Copy" data-state="idle">
  <svg class="icon icon-a" aria-hidden="true"><!-- copy icon --></svg>
  <svg class="icon icon-b" aria-hidden="true"><!-- check icon --></svg>
</button>
```

```css
.icon-swap { display: grid; place-items: center; }
.icon-swap .icon {
  grid-area: 1 / 1;
  transition: opacity 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
              filter 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
              transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.icon-swap .icon-b,
.icon-swap[data-state="done"] .icon-a {
  opacity: 0; filter: blur(4px); transform: scale(0.25);
}
.icon-swap[data-state="done"] .icon-b { opacity: 1; filter: none; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .icon-swap .icon { transition: opacity 120ms linear; transform: none !important; filter: none !important; }
}
```

```js
btn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(text);
  btn.dataset.state = 'done';
  btn.setAttribute('aria-label', 'Copied');
  setTimeout(() => { btn.dataset.state = 'idle'; btn.setAttribute('aria-label', 'Copy'); }, 1500);
});
```

## Success check

Same recipe as the icon swap, with a slightly longer entry (about 300 ms) and the springy curve `cubic-bezier(0.34, 1.56, 0.64, 1)` for a gentle overshoot. Optionally fade the button background to the success colour at the same time:

```css
.btn[data-state="done"] { background: var(--success, oklch(70% 0.15 150)); transition: background 300ms; }
.btn[data-state="done"] .icon-b { transition-duration: 300ms; transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1); }
```

## Self-drawing checkbox

The box fill scales in first, then the tick draws itself stroke by stroke with `stroke-dashoffset`.

```html
<label class="check">
  <input type="checkbox" />
  <span class="box" aria-hidden="true">
    <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" pathLength="1" /></svg>
  </span>
  Notify me
</label>
```

```css
.check { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
.check input { position: absolute; opacity: 0; }
.check .box {
  width: 18px; height: 18px; border-radius: 5px; display: grid; place-items: center;
  border: 1.5px solid rgb(0 0 0 / 0.25); position: relative; overflow: hidden;
}
.check .box::before {           /* the fill */
  content: ""; position: absolute; inset: 0; background: var(--accent, #111);
  transform: scale(0); border-radius: inherit;
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.check svg { width: 12px; height: 12px; position: relative; fill: none; stroke: #fff;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.check path { stroke-dasharray: 1; stroke-dashoffset: 1;
  transition: stroke-dashoffset 250ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.check input:checked + .box::before { transform: scale(1); }
.check input:checked + .box path { stroke-dashoffset: 0; transition-delay: 120ms; }
.check input:focus-visible + .box { outline: 2px solid var(--accent, #111); outline-offset: 2px; }
```

`pathLength="1"` lets you use `1` as the dash length for any path, so you never measure it.

## Like pop with particles

The heart scales 0.8 → 1.2 → 1 over about 300 ms while 6–10 dots fly out at random angles and fade over about 500 ms.

```js
function likeBurst(button) {
  button.querySelector('.heart').animate(
    [{ transform: 'scale(0.8)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
    { duration: 300, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
  );
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = 8;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'like-dot';
    button.appendChild(dot);
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 16 + Math.random() * 10;
    dot.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0.4)`, opacity: 0 }
      ],
      { duration: 500, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
    ).onfinish = () => dot.remove();
  }
}
```

```css
.like { position: relative; }
.like-dot { position: absolute; left: 50%; top: 50%; width: 4px; height: 4px;
  border-radius: 50%; background: oklch(65% 0.22 15); pointer-events: none; }
```

## Confetti burst from a button

Easiest: the `canvas-confetti` library with its origin set to the button's position.

```js
import confetti from 'canvas-confetti';

publishBtn.addEventListener('click', () => {
  publishBtn.animate([{ transform: 'scale(0.96)' }, { transform: 'scale(1)' }], { duration: 160 });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = publishBtn.getBoundingClientRect();
  confetti({
    particleCount: 60, spread: 70, startVelocity: 30, ticks: 120,
    origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight }
  });
});
```

No library: create 20–30 small spans, give each a random angle, distance and rotation, and animate them with the Web Animations API over 700–1000 ms. Use an ease-out for the burst and an ease-in on the fall so it feels like gravity. Remove the spans on finish.

## Gooey plus reveal

A round "+" turns into "×" while small round action buttons squeeze out of it like drops of liquid. The trick is an SVG "goo" filter: blur everything, then crush the alpha channel so soft overlaps become one blobby shape.

```html
<svg width="0" height="0" style="position:absolute">
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
    <feColorMatrix in="blur" mode="matrix"
      values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
  </filter>
</svg>

<div class="fab" data-open="false">
  <div class="fab-blobs" aria-hidden="true">  <!-- filtered layer: shapes only -->
    <span class="blob main"></span>
    <span class="blob" style="--i:0"></span>
    <span class="blob" style="--i:1"></span>
    <span class="blob" style="--i:2"></span>
  </div>
  <div class="fab-icons">                     <!-- unfiltered layer: crisp icons + real buttons -->
    <button class="fab-toggle" aria-expanded="false" aria-label="Add">+</button>
    <button class="fab-action" style="--i:0" aria-label="Image">🖼</button>
    <button class="fab-action" style="--i:1" aria-label="File">📄</button>
    <button class="fab-action" style="--i:2" aria-label="Folder">📁</button>
  </div>
</div>
```

```css
.fab { position: relative; width: 56px; height: 56px; }
.fab-blobs { position: absolute; inset: -80px; filter: url(#goo); pointer-events: none; }
.fab-blobs .blob, .fab-icons > * {
  position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; margin: -22px;
  border-radius: 50%;
}
.fab-blobs .blob { background: var(--fab, #111); }
.fab-blobs .main, .fab-toggle { width: 56px; height: 56px; margin: -28px; }
.fab-icons { position: absolute; inset: 0; }
.fab-icons > * { background: transparent; border: 0; color: #fff; display: grid; place-items: center; }

.fab-blobs .blob:not(.main), .fab-action {
  transition: transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1);
  transition-delay: calc(var(--i) * 40ms);
}
.fab-action { opacity: 0; pointer-events: none; transition-property: transform, opacity; }
.fab[data-open="true"] .blob:not(.main),
.fab[data-open="true"] .fab-action {
  transform: translateY(calc(-64px * (var(--i) + 1)));
}
.fab[data-open="true"] .fab-action { opacity: 1; pointer-events: auto; }
.fab-toggle { transition: transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1); font-size: 24px; }
.fab[data-open="true"] .fab-toggle { transform: rotate(45deg); }
```

Keep icons and real buttons on the unfiltered layer, otherwise the goo filter blurs them. Increase `stdDeviation` for a stretchier "liquid" look; raise the `20` / lower the `-8` for a tighter edge.

## Error shake

Side-to-side shake that dies down, plus a red border. About 400 ms.

```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  15% { transform: translateX(-8px); }
  30% { transform: translateX(8px); }
  45% { transform: translateX(-6px); }
  60% { transform: translateX(6px); }
  80% { transform: translateX(-3px); }
}
.field.is-error { border-color: oklch(60% 0.2 25); animation: shake 400ms cubic-bezier(0.36, 0.07, 0.19, 0.97); }
@media (prefers-reduced-motion: reduce) { .field.is-error { animation: none; } }
```

```js
function shake(el) {
  el.classList.remove('is-error');
  void el.offsetWidth;            // restart the animation
  el.classList.add('is-error');
}
```

Always pair the shake with a visible text message and `aria-invalid="true"`; motion alone is not an error message.

## Learn-more arrow hover

The arrow's shaft draws in and the head slides right about 3 px. About 200 ms.

```html
<a class="learn-more" href="#">Learn more
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path class="shaft" d="M2 8h10" pathLength="1" />
    <path class="head" d="M8 4l4 4-4 4" />
  </svg>
</a>
```

```css
.learn-more svg { fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; vertical-align: -2px; }
.learn-more .shaft { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 200ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.learn-more .head { transform: translateX(-3px); transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.learn-more:hover .shaft, .learn-more:focus-visible .shaft { stroke-dashoffset: 0; }
.learn-more:hover .head, .learn-more:focus-visible .head { transform: translateX(0); }
```

---

## Sources and confidence

- Charles Liu, *"20 High Craft Transitions AI Won't Do Unless You Ask"* (credits Jakub Antalik as inspiration): https://www.facebook.com/share/r/19kuNJJZxB/
  - Seen directly in the reel's demos: gooey plus reveal (#5), checkbox check (#20).
  - From Facebook's automatic summary of the reel (names seen on screen, details not verified frame by frame): icon swap (#6), success check (#7), confetti burst (#4), error shake (#10), like button (#18), learn-more hover (#19).
- Charles Liu, *"10 Niche Design Hacks (In under 50 seconds)"*, tip 7 "Blurred icon swaps", with CSS from the creator's caption: https://www.facebook.com/share/r/1CuFzCVHUr/

The build steps and exact numbers are this plugin's interpretation of the demos, meant as starting points.
