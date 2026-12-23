# Motion principles for crafted UI: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Custom curves, not the CSS keywords

The built-in keywords (`ease`, `ease-in`, `ease-out`, `ease-in-out`) are gentle compromises and make motion look default. Use the tokens above, or try a named curve and judge it by eye. For moves, the classic "ease in out cubic" `cubic-bezier(0.645, 0.045, 0.355, 1)` is a good first try (it is almost the same as `--ease-in-out` here); compare it with `cubic-bezier(0.77, 0, 0.175, 1)` (quart, more dramatic) before settling. Keep one curve per job across the product, so it feels consistent.

```js
// Motion: the same curve as an array
animate(el, { x: 240 }, { duration: 0.3, ease: [0.645, 0.045, 0.355, 1] });
```

Groups in Motion: `animate(".action", { opacity: [0, 1], scale: [0.95, 1] }, { delay: stagger(0.07) })`, or `staggerChildren: 0.07` on a parent variant in React.

## Soft enter, soft exit

```css
@keyframes soft-in {
  from { opacity: 0; filter: blur(var(--blur-soft)); transform: translateY(var(--lift)); }
  to   { opacity: 1; filter: blur(0);                 transform: none; }
}
@keyframes soft-out {
  from { opacity: 1; filter: blur(0);                 transform: none; }
  to   { opacity: 0; filter: blur(var(--blur-soft)); transform: translateY(calc(var(--lift) * -1)); }
}

.soft-enter { animation: soft-in var(--dur-m) var(--ease-out) both; }
.soft-exit  { animation: soft-out calc(var(--dur-m) * 0.8) var(--ease-out) both; }  /* 20% shorter, still ease-out */

@media (prefers-reduced-motion: reduce) {
  .soft-enter { animation-name: fade-only-in; }
  .soft-exit  { animation-name: fade-only-out; }
  @keyframes fade-only-in  { from { opacity: 0; } }
  @keyframes fade-only-out { to   { opacity: 0; } }
}
```

For staggering, set an index on each child and delay by it:

```css
.stagger > * { animation-delay: calc(var(--i, 0) * var(--stagger)); }
```

```js
document.querySelectorAll('.stagger > *').forEach((el, i) => el.style.setProperty('--i', i));
```

## Springs that turn around mid-move

**Looks like:** a panel or card slides into place, goes a hair past its mark and settles. Not bouncy, just alive. An ease-out curve stops dead; a loose spring wobbles like jelly.

**Rule of thumb:** use a spring with a damping ratio of 0.8 for things that move into place. The maths works out to an overshoot of about 1.5% of the distance (e^(−0.8π/0.6) ≈ 0.015): on a 300 px slide that's about 4.5 px past the mark, then back. Damping 1 has no overshoot at all; 0.5 and below starts to bounce.

```css
/* A damping 0.8 spring (stiffness 300, mass 1), drawn as a CSS curve. Settles in 500 ms. */
:root {
  --spring-08: linear(0, 0.0743, 0.2347, 0.4169, 0.5857, 0.7253, 0.8317, 0.9073, 0.9575,
    0.9883, 1.0052, 1.013, 1.0152, 1.0142, 1.0119, 1.0091, 1.0065, 1.0043, 1.0027, 1.0015, 1);
  --dur-spring: 500ms;
}
.sheet { transition: translate var(--dur-spring) var(--spring-08); }
@supports not (transition-timing-function: linear(0, 1)) {
  .sheet { transition-timing-function: var(--ease-out); }   /* older browsers: no overshoot */
}
```

In a JS library, set the damping from the ratio: damping = ratio × 2 × √(stiffness × mass). Motion (Framer Motion): `{ type: "spring", stiffness: 300, damping: 28, mass: 1 }`.

Keep the gentler `--ease-spring` cubic-bezier for small pops (likes, badges). Use the 0.8 spring for anything that travels: sheets, cards, drawers, things a finger throws.

**Looks like:** you open a drawer, change your mind half-way and close it, and it turns around right where it is. In a cheap UI the drawer finishes opening, or the tap is ignored, and you wait (180 ms, say) before it obeys.

**Rule of thumb:** every animation can be stopped or reversed at any moment, starting from where the thing is *now* and, for springs, keeping its current speed. Never block input while something animates.

- **CSS transitions** retarget for free: flip the class mid-move and the transition heads back from the current position. Browsers also shorten a reversed transition so it doesn't take the full time.
- **CSS `@keyframes` animations don't.** They restart from their first frame. Use transitions (or the Web Animations API) for anything a user can toggle.
- No `isAnimating` flags that swallow taps, no `pointer-events: none` during the move, no `await` on the animation before handling the next input.
- For physics, keep position and velocity in one place and only change the target:

```js
// A tiny spring you can retarget at any time. It keeps its speed when the target changes.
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
    to(next, velocity) {            // retarget; optionally hand over a flick speed (px/s)
      target = next;
      if (velocity !== undefined) v = velocity;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { x = target; v = 0; apply(x); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    },
    set(value) { x = target = value; v = 0; apply(x); },
    get value() { return x; },
  };
}

// Drawer that can be turned around mid-slide
const drawer = document.querySelector('.drawer');
const spring = createSpring(px => drawer.style.translate = `${px}px 0`);
spring.set(-320);
let open = false;
document.querySelector('.menu-button').addEventListener('click', () => {
  open = !open;
  spring.to(open ? 0 : -320);       // no waiting: reverses from wherever it is
});
```

## Move along an arc, not a straight line

**Looks like:** a file icon dropped into a folder travels on a gentle curve, the way a thrown thing falls, instead of sliding along a ruler-straight line. Straight diagonal moves look mechanical.

**Rule of thumb:** when something travels diagonally between two places, bend its path by about 32 px at the middle (more for long trips, never so much it loops). Animate x and y with different curves, or use a CSS motion path.

```css
/* Two curves: x eases evenly, y leads, so the path bows. Wrap the item in a .fly-x around .fly-y. */
.fly-x { transition: translate 450ms var(--ease-in-out); }
.fly-y { transition: translate 450ms cubic-bezier(0.3, 0, 0.2, 1); }
.flying .fly-x { translate: var(--dx) 0; }
.flying .fly-y { translate: 0 var(--dy); }
```

```css
/* Or an explicit path: start at 0,0, end at the target, control point 32 px off the middle */
.fly { offset-path: path("M 0 0 Q 120 -32 240 60"); offset-rotate: 0deg;
       animation: along 450ms var(--ease-in-out) both; }
@keyframes along { from { offset-distance: 0%; } to { offset-distance: 100%; } }
```

**At the peak, lift it.** A thing that flies (a photo dropped into an album, an item into a cart) also grows to about 1.3× its size and casts a bigger, softer shadow at the middle of the trip, then shrinks back as it lands. It reads as being picked up and set down, instead of sliding flat across the page. Put the lift on the innermost element so it runs alongside the two travel curves:

```css
.flying .fly-y > .thumb { animation: lift-mid 450ms var(--ease-in-out) both; }
@keyframes lift-mid {
  0%, 100% { scale: 1;   box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
  50%      { scale: 1.3; box-shadow: 0 16px 28px rgb(0 0 0 / 0.22); }
}
```

In Motion: `animate={{ scale: [1, 1.3, 1] }}` with the same duration as the move. Under reduced motion, drop the lift with the flight.

## Overlap the old and new states

**Looks like:** a Save button changes to "Saved" with the old label leaving while the new one arrives. In the cheap version the old state fades out, nothing shows for a beat, then the new one fades in, which reads as a flicker.

**Rule of thumb:** start the entering state before the leaving one has finished, so they overlap for most of the time. There should never be a frame with neither.

```css
/* Both states stacked in one grid cell; move data-active from one to the other and they cross over together */
.swap { display: grid; }
.swap > * { grid-area: 1 / 1; transition: opacity 200ms var(--ease-out), filter 200ms, translate 200ms var(--ease-out); }
.swap > :not([data-active]) { opacity: 0; filter: blur(var(--blur-soft)); translate: 0 4px; }
```

## Reveal with a clip, not a fade

**Looks like:** in a Notes / Files segmented control, the dark pill slides across and the label under it turns white exactly where the pill covers it, letter by letter. New content below is uncovered by a growing clip rather than fading through a half-see-through state. Fading text colours and cross-fading content both pass through muddy in-between frames.

**Rule of thumb:** for a colour change that follows a moving shape, draw the label twice (dark and light) and clip the light copy to the shape. For revealing content, animate `clip-path` (or a mask) from nothing to full, not opacity.

```html
<div class="seg" style="--x: 0%">
  <div class="seg-labels"><span>Notes</span><span>Files</span></div>
  <div class="seg-labels seg-labels--on" aria-hidden="true"><span>Notes</span><span>Files</span></div>
</div>
```

```css
.seg { position: relative; display: grid; }
.seg-labels { grid-area: 1 / 1; display: grid; grid-template-columns: 1fr 1fr; }
.seg-labels--on { background: var(--pill, #1f2328); color: white;
  /* only show the light copy inside the pill: one half of the control, moved by --x */
  clip-path: inset(0 calc(50% - var(--x)) 0 var(--x) round 10px);
  transition: clip-path 250ms var(--ease-in-out); }
.seg[data-value="files"] { --x: 50%; }

/* content reveal: uncover top to bottom instead of fading */
.panel { clip-path: inset(0 0 100% 0); transition: clip-path 300ms var(--ease-out); }
.panel[data-shown] { clip-path: inset(0 0 0 0); }
```

## Details settle a beat after the main object

**Looks like:** a notification card slides in and its unread badge arrives about 50 ms later, so the small part follows the big one like it's attached by a short string. When both stop on the same frame, the whole thing looks stamped out of one piece.

**Rule of thumb:** delay small attached details (badges, icons, labels, shadows) by about 50 ms behind the thing they belong to, with the same curve. Keep it subtle; at 100 ms or more it looks broken.

```css
.card  { animation: soft-in var(--dur-m) var(--ease-out) both; }
.card .badge { animation: soft-in var(--dur-m) var(--ease-out) 50ms both; }
```

## Fade overlapping things as one group

**Looks like:** a row of overlapping avatars (or stacked cards, or a logo built from shapes) fading in or out as one clean picture. When each item fades on its own, the half-transparent items show through each other and the overlaps appear as darker patches.

**Rule of thumb:** put the opacity on the parent, not the children. Opacity on a parent flattens the group first, then fades the result.

```css
/* Before: every avatar is see-through, overlaps show */
.avatars.is-dimmed img { opacity: 0.5; }

/* After: the group fades as one image */
.avatars.is-dimmed { opacity: 0.5; }
```

For an enter animation, animate the wrapper (`.avatars { animation: soft-in var(--dur-m) var(--ease-out) both; }`). If items must still stagger in, stagger their `transform` only and keep the opacity change on the wrapper. The same applies to disabled states: dim the whole control, not each piece inside it.

## One motion per event

**Looks like:** a dashboard's sidebar slides open. In the slow version the panel slides in and then its links (Home, Projects, Team, Settings) fade in one by one, so the menu is usable only after both. In the better version the links ride in with the panel and are ready the moment it lands.

**Rule of thumb:** one event, one motion. If the parent already moves, its children don't get their own entrance. The extra animation adds wait, not polish, and on something opened many times a day it just feels annoying.

```css
/* Before: panel slides, then the links cascade on top of it */
.sidebar.is-open { animation: slide-in 300ms var(--ease-out) both; }
.sidebar.is-open .nav-link { animation: soft-in 200ms var(--ease-out) both;
                             animation-delay: calc(var(--i) * 60ms); }

/* After: the links are part of the panel */
.sidebar.is-open { animation: slide-in 300ms var(--ease-out) both; }
.sidebar .nav-link { animation: none; }
@keyframes slide-in { from { transform: translateX(-100%); } }
```

The same goes for a sheet's buttons and a dialog's fields: animate the surface once. Stagger is still right for a list that appears on its own in a space that was empty (search results, a feed after loading), where nothing else is moving.

## Know when not to animate

Some motion is a cost, not a delight. Skip it in three places.

**Things the keyboard moves.** In a command palette, list or grid where arrow keys move the highlight, the highlight jumps straight to the new row. Someone pressing the down arrow five times a second should never wait for a slide to catch up. Keep the animation for the mouse if you like:

```js
// Mark how the list is being driven; the CSS turns transitions off for keys.
list.addEventListener('keydown', () => list.dataset.input = 'keyboard');
list.addEventListener('pointermove', () => list.dataset.input = 'pointer');
```

```css
.list .highlight { transition: translate 150ms var(--ease-out); }
.list[data-input="keyboard"] .highlight { transition: none; }
```

**UI people use all day.** An inbox row, a table row or a sidebar item that's hovered hundreds of times a day gets an instant colour change, not a 200 ms fade or a lift: the animation is charming once and annoying by the tenth email. Save hover motion for things people meet now and then (a pricing card, a marketing tile).

```css
.inbox-row:hover { background: var(--row-hover); }   /* no transition: changes on the frame */
```

The motion that stays in a tool like that gets a shorter set of times. Point the shared tokens at them once, on the app shell, and leave the marketing pages alone:

```css
.app-shell {
  --dur-xs: 80ms;                  /* button hover and press */
  --dur-s: 120ms;                  /* tooltips, things closing */
  --dur-m: 150ms;                  /* menus, popovers, the command palette */
  --ease-spring: var(--ease-out);  /* nothing overshoots */
}
```

The same menu at 300 ms with a bounce looks fine once. The twentieth time that hour, people are waiting for it. Sheets and panels that cross the screen keep their own times.

**The second tooltip.** Once one tooltip is open, the next one shows at once with no delay and no animation: the user already waited once. The recipe is in `overlay-and-loading-transitions`.

## Keep motion smooth: 24 fps is the floor, 60 is the goal

**Looks like:** a hero animation or background loop that glides instead of stepping. Anything below about 24 frames per second reads as choppy, and choppy motion makes a whole page feel unfinished.

**Rule of thumb:** CSS and JS animations should run at the display rate (60 fps or more). Video and GIF-like loops should be exported at 24 fps or higher, ideally 30 or 60.

- Animate only `transform`, `opacity` and `filter`, so the browser can skip layout and paint.
- Drive JS animation with `requestAnimationFrame` or the Web Animations API, never `setInterval` with a fixed step.
- Replace animated GIFs with a muted, looping `<video>` (smaller and smoother) and check its frame rate before shipping.
- Don't use `steps()` timing unless the stepped look is intended (sprites, typewriter).

```html
<video class="hero-loop" autoplay muted loop playsinline poster="hero.jpg">
  <source src="hero-60fps.webm" type="video/webm">
  <source src="hero-60fps.mp4" type="video/mp4">
</video>
```

```js
// Smooth: time-based, synced to the display
function tick(now) {
  const t = (now % 4000) / 4000;               // 4s loop
  el.style.transform = `translateY(${Math.sin(t * 2 * Math.PI) * 6}px)`;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
```

Check it in DevTools (Performance panel, or Rendering > Frame Rendering Stats). Under `prefers-reduced-motion: reduce`, pause loops and show the poster frame.

## Stop the one-pixel shake: `will-change: transform`

**Looks like:** a panel or card slides or scales, and at the start or end it jumps by one pixel, or its edge shivers while it moves. The browser draws the element on the main page at rest and moves it to the graphics card (GPU) only while it animates. The two snap to pixels differently, so you see a jump at the hand-over.

**Rule of thumb:** on an element that animates `transform` and shakes, add `will-change: transform` so it stays on its own GPU layer the whole time, before, during and after.

```css
.drawer, .sheet, .flying .thumb { will-change: transform; }
```
