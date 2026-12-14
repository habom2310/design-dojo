# Momentum and rubber band: full code

Long version of two recipes from `gesture-and-drag-motion`: a horizontal strip you can drag, throw and pull past its ends. The spring is the same idea as `createSpring` in `motion-principles`, inlined so this file stands alone.

Use it for surfaces that aren't scroll containers (card strips with physics, canvases, custom sliders). For ordinary carousels, native `overflow-x: auto` plus `scroll-snap-type` already has momentum and the platform's edge effect.

```html
<div class="throw-viewport" aria-label="Featured" role="region">
  <div class="throw-track">
    <a class="card" href="/a"><img src="a.jpg" alt="" draggable="false">Card A</a>
    <a class="card" href="/b"><img src="b.jpg" alt="" draggable="false">Card B</a>
    <!-- … -->
  </div>
</div>
<div class="throw-buttons">
  <button type="button" data-step="-1" aria-label="Previous">‹</button>
  <button type="button" data-step="1" aria-label="Next">›</button>
</div>
```

```css
.throw-viewport { overflow: hidden; touch-action: pan-y; cursor: grab; user-select: none; }
.throw-viewport:active { cursor: grabbing; }
.throw-track { display: flex; gap: 12px; width: max-content; will-change: translate; }
.throw-track img { -webkit-user-drag: none; }
```

```js
const DECEL = 0.998;            // speed kept per ms, like iOS "normal" scrolling
const C = 0.55;                 // rubber band constant

const rubberBand = (over, d) => Math.sign(over) * (1 - 1 / ((Math.abs(over) * C) / d + 1)) * d;
const unRubberBand = (shown, d) => Math.sign(shown) * (d / C) * (Math.abs(shown) / (d - Math.abs(shown)));

function makeThrowable(viewport, track) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, raf = 0;
  const bounds = () => ({ min: Math.min(0, viewport.clientWidth - track.scrollWidth), max: 0 });
  const render = () => { track.style.translate = `${x}px 0`; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  // Spring to a target, starting with speed v (px/ms). ratio 1 = no bounce past the edge.
  function springTo(target, v = 0, { stiffness = 250, ratio = 1 } = {}) {
    stop();
    if (reduce.matches) { x = target; render(); return; }
    const damping = ratio * 2 * Math.sqrt(stiffness);
    let vel = v * 1000, last = performance.now();          // px/s
    const step = now => {
      const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
      vel += (-stiffness * (x - target) - damping * vel) * dt;
      x += vel * dt;
      if (Math.abs(vel) < 1 && Math.abs(x - target) < 0.1) { x = target; render(); raf = 0; return; }
      render(); raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  // Momentum: keep DECEL of the speed every ms; hand over to the spring at an edge.
  function glide(v) {
    stop();
    const { min, max } = bounds();
    if (reduce.matches) { x = Math.min(max, Math.max(min, x + (v * DECEL) / (1 - DECEL))); render(); return; }
    let last = performance.now();
    const step = now => {
      const dt = now - last; last = now;
      x += v * dt;
      v *= DECEL ** dt;
      if (x > max || x < min) return springTo(x > max ? max : min, v);   // hit the end: bounce back
      render();
      raf = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  }

  let dragging = false, moved = false, downX = 0, startRaw = 0, samples = [];

  viewport.addEventListener('pointerdown', e => {
    stop();                                   // catch it mid-glide: it stops under the finger
    dragging = true; moved = false;
    viewport.setPointerCapture(e.pointerId);
    const { min, max } = bounds(), d = viewport.clientWidth;
    // If it was caught while stretched, work out the raw position so it doesn't jump.
    startRaw = x > max ? max + unRubberBand(x - max, d) : x < min ? min + unRubberBand(x - min, d) : x;
    downX = e.clientX;
    samples = [{ x: e.clientX, t: e.timeStamp }];
  });

  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (Math.abs(e.clientX - downX) > 5) moved = true;
    const { min, max } = bounds(), d = viewport.clientWidth;
    const raw = startRaw + (e.clientX - downX);
    x = raw > max ? max + rubberBand(raw - max, d) : raw < min ? min + rubberBand(raw - min, d) : raw;
    render();
    samples.push({ x: e.clientX, t: e.timeStamp });
  });

  const release = e => {
    if (!dragging) return;
    dragging = false;
    const recent = samples.filter(s => e.timeStamp - s.t <= 100);   // last 100 ms only
    const a = recent[0], b = recent[recent.length - 1];
    const v = recent.length > 1 && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;   // px/ms
    const { min, max } = bounds();
    if (x > max || x < min) springTo(x > max ? max : min, v);   // let go while stretched
    else glide(v);
  };
  viewport.addEventListener('pointerup', release);
  viewport.addEventListener('pointercancel', release);

  // A drag shouldn't also open the card it started on.
  viewport.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  // Buttons and keys do the same job without dragging.
  const stepBy = dir => {
    const { min, max } = bounds();
    springTo(Math.min(max, Math.max(min, x - dir * viewport.clientWidth * 0.8)), 0, { ratio: 0.8 });
  };
  return { stepBy };
}

const carousel = makeThrowable(document.querySelector('.throw-viewport'), document.querySelector('.throw-track'));
document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => carousel.stepBy(+b.dataset.step)));
```

Notes:

- `touch-action: pan-y` lets the page still scroll up and down while this code takes sideways drags.
- Measure speed from the last 100 ms only. If the finger stopped before lifting, the speed is 0 and nothing glides, which is what people expect.
- Under reduced motion there's no glide or spring: the strip jumps to where the glide would have ended.
- Keyboard and screen reader users get the Previous and Next buttons; the cards inside are ordinary links.
