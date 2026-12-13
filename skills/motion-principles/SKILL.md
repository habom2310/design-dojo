---
name: motion-principles
description: Shared timing, easing, blur and reduced-motion tokens for any web animation or transition. Use when adding, tuning or reviewing animation in general, when motion feels cheap, linear or too slow, or when asked about animation duration, easing curves, cubic-bezier, enter/exit timing or prefers-reduced-motion. Load alongside the recipe skills in this plugin, which build on these tokens. Not a recipe for a specific component.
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

## Review checklist

- [ ] Every animated property is `transform`, `opacity`, `filter` or `clip-path` (or uses FLIP/layout animation).
- [ ] Entries use `--ease-out`, exits use `--ease-in`, and exits are shorter.
- [ ] Nothing small takes longer than ~250 ms; nothing at all blocks input longer than ~450 ms.
- [ ] Overshoot is used on at most one or two meaningful moments per screen.
- [ ] `prefers-reduced-motion: reduce` removes movement and blur.
- [ ] Re-triggering works (remove the class, force reflow with `el.offsetWidth`, re-add) or the Web Animations API is used.

## Source

From the "shared recipe" that ties together Charles Liu's reel *"20 High Craft Transitions AI Won't Do Unless You Ask"* (inspired by Jakub Antalik): https://www.facebook.com/share/r/19kuNJJZxB/. The timing and easing numbers are starting points chosen to match the reel, not values stated in it; tune them by eye.
