---
name: motion-principles
description: Shared timing, easing, spring and reduced-motion tokens for any animation on web (CSS/JS) and in SwiftUI, Compose and Flutter apps - UI motion under 300 ms, ease-out for entering and leaving, ease-in-out for moves, custom curves over CSS keywords, exits 20% shorter, one motion per event, when not to animate (arrow-key moves, UI used all day), no bounce on everyday UI, springs at damping 0.8, interruptible motion, arcs that lift at the peak, details settling 50 ms late, overlapping state swaps, clip and mask reveals, will-change against 1px shake, 60-120 fps. Use when adding, tuning or reviewing animation, when motion feels cheap, choppy, linear, laggy or slow, or when asked about duration, easing, springs, interrupting or reduced motion. Not a recipe for a specific component.
---

# Motion principles for crafted UI

These are the defaults that make small transitions feel designed instead of generic. Apply them before reaching for any specific recipe in the other motion skills (`icon-and-button-feedback`, `text-and-number-motion`, `hover-depth-effects`, `overlay-and-loading-transitions`).

## Core rules

1. **Ease out for anything entering or leaving the screen, ease-in-out for moves.** Ease-out starts fast, so the UI reacts the instant the user acts: a toast after "Add to cart", a menu closing, a sheet dismissed. Ease-in starts slowly, so the same 250 ms reads as lag before anything happens; keep it for physics (a falling confetti piece, the drop of an item flying into a cart), never for UI the user just triggered. Something already on screen that moves from A to B speeds up and slows down (`ease-in-out`), because it starts from rest and stops at rest. `linear` is for progress bars and loops only.
2. **Small things move fast, and most UI stays under 300 ms.** 150–250 ms for icons, hovers, toggles, menus and selects: a select that opens in 180 ms feels faster than the same select at 400 ms. Only things that travel far (panels, sheets, cards opening into a page, text blocks) get 300–450 ms.
3. **Exits are about 20% shorter than entries** (a 250 ms entry leaves in 200 ms). The user already knows what is leaving. Go as low as half for tiny things like tooltips, never longer than the entry.
4. **Soft = opacity + small blur + a few pixels of movement.** A `blur(4px)` plus 4–8 px of travel is what separates a "crafted" transition from a plain opacity fade. Keep travel small; big slides feel cheap. Even 2 px of blur fixes a cross-fade that still feels off, such as two icons swapping where you briefly see both.
5. **No bounce on everyday UI.** Menus, buttons, rows, settings and dialogs settle without overshoot. Keep a visible bounce for moments that mean something (a card fanning out, a success state, a like), and use the springy curve or a real spring only there.
6. **One motion per event.** When a container already moves in (a sidebar, drawer, sheet or panel), its contents arrive with it. Don't also fade or stagger the links inside: the second animation only starts once the first is under way, so the user waits for both. Stagger is for lists that appear on their own (see rule 7).
7. **Stagger related items by 30–50 ms** (digits, words, menu and list rows, avatars; 30 ms is plenty for rows). A small cluster of 3–5 actions fanning out can use about 70 ms (Motion's `stagger(0.07)`), so the eye follows them in order instead of seeing one block appear. More than ~80 ms per item starts to feel slow.
8. **Always respect reduced motion.** Wrap movement and blur in `prefers-reduced-motion: no-preference` and fall back to a short opacity change.
9. **Animate cheap properties.** Prefer `transform`, `opacity`, `filter` and `clip-path`. Avoid animating `width`, `height`, `top`, `left` unless you use FLIP or a layout animation library.

## Tokens (copy into your stylesheet)

```css
:root {
  /* Easing */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);      /* anything entering or leaving */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);           /* gravity and falls only, not UI exits */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* moves from A to B */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* gentle overshoot, special moments only */

  /* Durations */
  --dur-xs: 150ms;  /* tooltips, exits of tiny things */
  --dur-s: 200ms;   /* icons, hovers */
  --dur-m: 300ms;   /* success states, skeleton reveal */
  --dur-l: 450ms;   /* panels, text blocks */

  /* The soft look */
  --blur-soft: 4px;
  --lift: 4px;
  --stagger: 40ms;
}
```

Spring equivalent in Motion (Framer Motion): `{ type: "spring", stiffness: 300, damping: 20 }`.

### Custom curves, not the CSS keywords

The built-in keywords (`ease`, `ease-in`, `ease-out`, `ease-in-out`) are gentle compromises and make motion look default. Use the tokens above, or try a named curve and judge it by eye. For moves, the classic "ease in out cubic" `cubic-bezier(0.645, 0.045, 0.355, 1)` is a good first try (it is almost the same as `--ease-in-out` here); compare it with `cubic-bezier(0.77, 0, 0.175, 1)` (quart, more dramatic) before settling. Keep one curve per job across the product, so it feels consistent.

```js
// Motion: the same curve as an array
animate(el, { x: 240 }, { duration: 0.3, ease: [0.645, 0.045, 0.355, 1] });
```

Groups in Motion: `animate(".action", { opacity: [0, 1], scale: [0.95, 1] }, { delay: stagger(0.07) })`, or `staggerChildren: 0.07` on a parent variant in React.

## The reusable "soft enter / soft exit" pair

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
  .soft-enter, .soft-exit { animation-name: fade-only; }
  @keyframes fade-only { from { opacity: 0; } to { opacity: 1; } }
}
```

For staggering, set an index on each child and delay by it:

```css
.stagger > * { animation-delay: calc(var(--i, 0) * var(--stagger)); }
```

```js
document.querySelectorAll('.stagger > *').forEach((el, i) => el.style.setProperty('--i', i));
```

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

## One motion per event: don't animate inside a moving container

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

In SwiftUI, apply the `.transition(.move(edge: .leading))` to the sidebar container only, not `.transition` on each row; in Compose, wrap the whole drawer content in one `AnimatedVisibility`; in Flutter, slide the `Drawer` and leave its `ListTile`s static.

## Springs: damping 0.8, about 1.5% overshoot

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

| SwiftUI | Jetpack Compose | Flutter |
| --- | --- | --- |
| `.spring(response: 0.4, dampingFraction: 0.8)` | `spring(dampingRatio = 0.8f, stiffness = Spring.StiffnessMediumLow)` | `SpringDescription.withDampingRatio(mass: 1, stiffness: 300, ratio: 0.8)` with a `SpringSimulation` |

Keep the gentler `--ease-spring` cubic-bezier for small pops (likes, badges). Use the 0.8 spring for anything that travels: sheets, cards, drawers, things a finger throws.

## Interruptible: turn around mid-move, never wait

**Looks like:** you open a drawer, change your mind half-way and close it, and it turns around right where it is. In a cheap UI the drawer finishes opening, or the tap is ignored, and you wait (the reel's example: 180 ms) before it obeys.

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

Native frameworks do this for you if you let them: SwiftUI animations retarget and keep velocity when state changes mid-animation; Compose `animate*AsState` and `Animatable.animateTo` do the same; in Flutter, call `controller.animateWith(SpringSimulation(spring, controller.value, target, controller.velocity))` from the current value instead of resetting the controller to 0.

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

Native: SwiftUI and Compose can drive x and y with two separate animations (two `withAnimation` blocks with different curves, or two `Animatable`s); in Flutter, move along a quadratic Bézier with `Path` + `PathMetric.getTangentForOffset`. Under reduced motion, cross-fade at the destination instead of flying. The add-to-cart flight in `icon-and-button-feedback` is one use of this.

## Details settle a beat after the main object

**Looks like:** a notification card slides in and its unread badge arrives about 50 ms later, so the small part follows the big one like it's attached by a short string. When both stop on the same frame, the whole thing looks stamped out of one piece.

**Rule of thumb:** delay small attached details (badges, icons, labels, shadows) by about 50 ms behind the thing they belong to, with the same curve. Keep it subtle; at 100 ms or more it looks broken.

```css
.card  { animation: soft-in var(--dur-m) var(--ease-out) both; }
.card .badge { animation: soft-in var(--dur-m) var(--ease-out) 50ms both; }
```

SwiftUI: `.animation(.snappy.delay(0.05), value: shown)` on the badge; Compose: `tween(300, delayMillis = 50)`; Flutter: an `Interval(0.15, 1)` on the badge's curve.

## Overlap the old and new states

**Looks like:** a Save button changes to "Saved" with the old label leaving while the new one arrives. In the cheap version the old state fades out, nothing shows for a beat, then the new one fades in, which reads as a flicker.

**Rule of thumb:** start the entering state before the leaving one has finished, so they overlap for most of the time. There should never be a frame with neither.

```css
/* Both states stacked in one grid cell; move data-active from one to the other and they cross over together */
.swap { display: grid; }
.swap > * { grid-area: 1 / 1; transition: opacity 200ms var(--ease-out), filter 200ms, translate 200ms var(--ease-out); }
.swap > :not([data-active]) { opacity: 0; filter: blur(var(--blur-soft)); translate: 0 4px; }
```

In React with Motion, use `<AnimatePresence mode="popLayout">` when one element replaces another in the same spot (a bookmark icon turning into a filled one): the leaving element is popped out of the layout, so the new one takes its place right away. With the default `sync`, both sit in the layout during the swap and the new one jumps into position when the old one is removed. Avoid `mode="wait"`, which plays the exit, then the gap, then the entry. SwiftUI's `.contentTransition(.opacity)` and Compose's `Crossfade` / `AnimatedContent` already overlap; in Flutter, `AnimatedSwitcher` overlaps by default.

## Reveal with a clip or a mask, not a fade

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

The real buttons sit in the first label layer for clicks and screen readers; the clipped copy is `aria-hidden`. In SwiftUI, put the light labels in an overlay with `.mask { Capsule().matchedGeometryEffect(...) }`; in Compose, draw the light layer with `Modifier.drawWithContent { clipRect(...) { this@drawWithContent.drawContent() } }`; in Flutter, a `ClipRect` with a custom clipper. Native segmented controls (`Picker(.segmented)`, Material `SegmentedButton`, `CupertinoSlidingSegmentedControl`) are fine as they are.

## Stop the one-pixel shake: `will-change: transform`

**Looks like:** a panel or card slides or scales, and at the start or end it jumps by one pixel, or its edge shivers while it moves. The browser draws the element on the main page at rest and moves it to the graphics card (GPU) only while it animates. The two snap to pixels differently, so you see a jump at the hand-over.

**Rule of thumb:** on an element that animates `transform` and shakes, add `will-change: transform` so it stays on its own GPU layer the whole time, before, during and after.

```css
.drawer, .sheet, .flying .thumb { will-change: transform; }
```

- Use it only on the few elements that animate and show the problem. Every layer costs memory; `* { will-change: transform }` makes a page slower.
- For something that animates rarely, add it just before the animation and remove it after (`el.style.willChange = 'transform'`, then `'auto'` on `transitionend`).
- Text on its own layer can look slightly softer on some screens. If it does, move the text by whole pixels or round the final position.
- Native apps don't need this: SwiftUI, Compose and Flutter already draw animations on the GPU. In Flutter, a `RepaintBoundary` around a moving widget stops it repainting its neighbours.

## Review checklist

- [ ] Every animated property is `transform`, `opacity`, `filter` or `clip-path` (or uses FLIP/layout animation).
- [ ] Entries and exits use `--ease-out` (exits about 20% shorter), moves use `--ease-in-out`; `--ease-in` appears only for gravity-like falls; nothing uses `linear` except progress and loops.
- [ ] Content inside a sliding panel, drawer, sheet or dialog does not animate in on its own.
- [ ] Diagonal travel bends on an arc; small attached details settle ~50 ms after their parent.
- [ ] State swaps overlap (no blank beat); colour changes under a moving shape use a clip, not a colour fade.
- [ ] Nothing small takes longer than ~250 ms, most UI stays under 300 ms; nothing at all blocks input longer than ~450 ms.
- [ ] Keyboard-driven highlights and rows used all day change instantly; only the first tooltip in a group animates.
- [ ] Curves are named tokens or tuned `cubic-bezier()` values, not the bare CSS keywords.
- [ ] One element replacing another in place uses `popLayout` (or a stacked swap), so nothing jumps.
- [ ] Anything that shakes by a pixel while moving has `will-change: transform`, and only those elements do.
- [ ] Everyday UI has no bounce; overshoot is used on at most one or two meaningful moments per screen.
- [ ] Things that travel use a spring around damping 0.8 (about 1.5% overshoot), not a dead stop or a wobble.
- [ ] Every animation can be reversed mid-move from where it is; no input waits for an animation to finish.
- [ ] `prefers-reduced-motion: reduce` removes movement and blur.
- [ ] Animations hold 60 fps in DevTools; video loops are 24 fps or more.
- [ ] Overlapping items fade through a parent's opacity, not each child's.
- [ ] In apps, the platform's reduce-motion setting is read and respected.
- [ ] Re-triggering works (remove the class, force reflow with `el.offsetWidth`, re-add) or the Web Animations API is used.

## Mobile and tablet notes

The same tokens, in native terms:

| Token | SwiftUI | Jetpack Compose | Flutter |
| --- | --- | --- | --- |
| `--ease-out`, 300 ms | `.easeOut(duration: 0.3)` | `tween(300, easing = LinearOutSlowInEasing)` | `Curves.easeOutCubic`, `Duration(milliseconds: 300)` |
| Exit: `--ease-out`, 200 ms | `.easeOut(duration: 0.2)` | `tween(200, easing = LinearOutSlowInEasing)` | `Curves.easeOutCubic` |
| `--ease-spring` | `.spring(response: 0.35, dampingFraction: 0.7)` or `.snappy` | `spring(dampingRatio = Spring.DampingRatioMediumBouncy)` | `Curves.easeOutBack` |
| Reduced motion | `@Environment(\.accessibilityReduceMotion)` | animator duration scale is 0 when "Remove animations" is on | `MediaQuery.disableAnimationsOf(context)` |

- **Prefer springs for anything a finger moves.** Springs can be interrupted mid-way and keep the finger's speed, which fixed-duration curves can't. Use durations for things the app moves on its own.
- **120 Hz screens:** recent iPhones, iPads and many Android phones refresh up to 120 times a second. Drive custom animation from the display (`requestAnimationFrame`, `TimelineView`/`CADisplayLink`, `withFrameNanos`, `Ticker`) rather than fixed 16 ms steps, so it stays smooth at any rate.
- **Phones feel motion more:** on a small screen a 300 ms slide covers a large part of the view. Keep travel short and durations at the low end of each range; tablets can use the same values as desktop.
- **React Native:** `AccessibilityInfo.isReduceMotionEnabled()`; Reanimated's `withSpring` and `withTiming` take the same numbers.
- **Hardware keyboards on iPad and Android tablets:** arrow-key and Tab focus moves should jump straight to the next item, as on the web. Keep animated highlights for touch and pointer.

## Sources and confidence

From the "shared recipe" that ties together Charles Liu's reel *"20 High Craft Transitions AI Won't Do Unless You Ask"* (inspired by Jakub Antalik): https://www.facebook.com/share/r/19kuNJJZxB/. The timing and easing numbers are starting points chosen to match the reel, not values stated in it; tune them by eye.

Charles Liu, *"17 Design Polish Tips to Give Claude (Before you publish)"*: https://www.facebook.com/share/r/1A5gPBmDXP/ — tips 3 (24 fps or more) and 8 (fade overlaps as a group). Both tip names and their before/after demos (a 10 fps vs 60 fps hero; an avatar row where fading each face reveals the overlaps) were seen in the reel. The build steps and code are this plugin's interpretation.

Motion Ui Interface (@motion_ui_interface), *"Six details you feel but never see."*: https://www.facebook.com/share/v/1d1ffGoACC/ — 02 springs ("damping 0.8, a 1.5% overshoot, then it settles") and 05 interruptible ("turns around mid-move, no 180 ms wait") are from the creator's own caption. The video did not play in the browser used to read it, so the without-and-with demos were not seen. The overshoot maths, the `linear()` curve, the small spring function and the native values are this plugin's.

Charles Liu, *"20 Ways to Make Beautiful AI Animations (In under 60 seconds)"*: https://www.facebook.com/share/r/1ENVsLhdEx/ — 1 (ease-out for entrances, ease-in vs ease-out at 250 ms), 6 (stagger as details settle: badge trails by 50 ms), 7 (arcs: straight line vs a 32 px arc), 9 (ease-in-out for moves: linear vs ease-in-out at 300 ms), 13 (no bounce on everyday UI: underdamped wobble vs no overshoot), 15 (make exits 20% shorter), 16 (overlap old and new states: out, blank beat, in vs enter and exit overlap) and 17 (masks for reveals and colour: fade and crossfade vs clip content and mask text, on a Notes / Files control). All tip names and the before/after labels were seen in the video, except the demo for 15 (name only). The code and native snippets are this plugin's. Its other tips are in `overlay-and-loading-transitions`, `icon-and-button-feedback` and `gesture-and-drag-motion`.

Charles Liu, *"Taste Test (Can you spot the difference?)"* (IB: Emil Kowalski): https://www.facebook.com/share/r/1CS7p1iE1u/ — test 1 ("Added to cart" toast: ease-out vs ease-in; "anything entering or exiting the screen should use ease-out so it feels snappy") and test 2 (an Acme dashboard sidebar whose links fade in one by one after the panel slides in vs links that arrive with the panel; "the extra wait … just feels annoying"). The A/B demos, the answers and the on-screen captions were seen in the video, which played muted; the spoken reasons are from Facebook's automatic summary. This reel changed the plugin's default exit easing from ease-in to ease-out. The code is this plugin's. Test 3 is in `hover-depth-effects`.

Charles Liu, *"20 Practical Animation Tips (In under 40 seconds)"*: https://www.facebook.com/reel/1687552099422894 — 5 (keep animations fast: a select at 400 ms vs 180 ms, aim under 300 ms), 6 (no animation on key presses), 7 (don't animate frequent UI: an inbox list, "it gets annoying fast"), 13 (custom easing, `cubic-bezier(0.645, 0.045, 0.355, 1)`), 14 (2 px of blur between icons), 15 (stagger a group: `delay: 0` vs `stagger(0.07)` on four buttons), 16 (swap in place: `mode: "sync"` vs `"popLayout"`, "otherwise the icon jumps"), 17 (arcs), 18 (scale and shadow mid-air: `scale: [1, 1.3, 1]`) and 20 (fix shaky animations: `will-change: auto` vs `transform`, "it jumps by a pixel"). All 20 tip names were seen in the video; the before/after demos for 5, 7, 14, 15, 16, 18 and 20 were seen; every tip's rule and values are also in the creator's own caption. The keyboard switch, the quart comparison, the lift keyframes and the layer advice are this plugin's. Tips 1, 2, 10, 11 and 19 repeat rules already here or in `icon-and-button-feedback` and `text-and-number-motion`; the rest are in `overlay-and-loading-transitions`, `hover-depth-effects` and `visual-polish-details`.
