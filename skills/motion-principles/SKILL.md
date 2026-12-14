---
name: motion-principles
description: Shared timing, easing, blur and reduced-motion tokens for any animation or transition, on the web (CSS/JS) and in iOS (SwiftUI), Android (Jetpack Compose) and Flutter apps, plus smooth frame rate (60-120 fps, video loops at 24 fps or more) and fading overlapping items as one group. Use when adding, tuning or reviewing animation in general, when motion feels cheap, choppy, linear or too slow, or when asked about duration, easing curves, springs, cubic-bezier, enter/exit timing, frame rate or reduced motion. Load alongside the recipe skills in this plugin, which build on these tokens. Not a recipe for a specific component.
---

# Motion principles for crafted UI

These are the defaults that make small transitions feel designed instead of generic. Apply them before reaching for any specific recipe in the other motion skills (`icon-and-button-feedback`, `text-and-number-motion`, `hover-depth-effects`, `overlay-and-loading-transitions`).

## Core rules

1. **Ease out for arrivals, ease in for exits.** Things entering decelerate into place; things leaving accelerate away.
2. **Small things move fast.** 150–250 ms for icons, hovers and toggles. 300–450 ms for panels, cards and text blocks.
3. **Exits are faster than entries** (roughly 60% of the entry time). The user already knows what is leaving.
4. **Soft = opacity + small blur + a few pixels of movement.** A `blur(4px)` plus 4–8 px of travel is what separates a "crafted" transition from a plain opacity fade. Keep travel small; big slides feel cheap.
5. **Overshoot only where it means something** (a card fanning out, a success state, a like). Use the springy curve or a real spring for those, never for every element.
6. **Stagger related items by 30–50 ms** (digits, words, list items, avatars). More than ~80 ms per item starts to feel slow.
7. **Always respect reduced motion.** Wrap movement and blur in `prefers-reduced-motion: no-preference` and fall back to a short opacity change.
8. **Animate cheap properties.** Prefer `transform`, `opacity`, `filter` and `clip-path`. Avoid animating `width`, `height`, `top`, `left` unless you use FLIP or a layout animation library.

## Tokens (copy into your stylesheet)

```css
:root {
  /* Easing */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);      /* arrivals */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);           /* exits */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* gentle overshoot */

  /* Durations */
  --dur-xs: 150ms;  /* exits of small things */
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
.soft-exit  { animation: soft-out var(--dur-xs) var(--ease-in) both; }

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

## Review checklist

- [ ] Every animated property is `transform`, `opacity`, `filter` or `clip-path` (or uses FLIP/layout animation).
- [ ] Entries use `--ease-out`, exits use `--ease-in`, and exits are shorter.
- [ ] Nothing small takes longer than ~250 ms; nothing at all blocks input longer than ~450 ms.
- [ ] Overshoot is used on at most one or two meaningful moments per screen.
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
| `--ease-in`, 150 ms | `.easeIn(duration: 0.15)` | `tween(150, easing = FastOutLinearInEasing)` | `Curves.easeInCubic` |
| `--ease-spring` | `.spring(response: 0.35, dampingFraction: 0.7)` or `.snappy` | `spring(dampingRatio = Spring.DampingRatioMediumBouncy)` | `Curves.easeOutBack` |
| Reduced motion | `@Environment(\.accessibilityReduceMotion)` | animator duration scale is 0 when "Remove animations" is on | `MediaQuery.disableAnimationsOf(context)` |

- **Prefer springs for anything a finger moves.** Springs can be interrupted mid-way and keep the finger's speed, which fixed-duration curves can't. Use durations for things the app moves on its own.
- **120 Hz screens:** recent iPhones, iPads and many Android phones refresh up to 120 times a second. Drive custom animation from the display (`requestAnimationFrame`, `TimelineView`/`CADisplayLink`, `withFrameNanos`, `Ticker`) rather than fixed 16 ms steps, so it stays smooth at any rate.
- **Phones feel motion more:** on a small screen a 300 ms slide covers a large part of the view. Keep travel short and durations at the low end of each range; tablets can use the same values as desktop.
- **React Native:** `AccessibilityInfo.isReduceMotionEnabled()`; Reanimated's `withSpring` and `withTiming` take the same numbers.

## Sources and confidence

From the "shared recipe" that ties together Charles Liu's reel *"20 High Craft Transitions AI Won't Do Unless You Ask"* (inspired by Jakub Antalik): https://www.facebook.com/share/r/19kuNJJZxB/. The timing and easing numbers are starting points chosen to match the reel, not values stated in it; tune them by eye.

Charles Liu, *"17 Design Polish Tips to Give Claude (Before you publish)"*: https://www.facebook.com/share/r/1A5gPBmDXP/ — tips 3 (24 fps or more) and 8 (fade overlaps as a group). Both tip names and their before/after demos (a 10 fps vs 60 fps hero; an avatar row where fading each face reveals the overlaps) were seen in the reel. The build steps and code are this plugin's interpretation.
