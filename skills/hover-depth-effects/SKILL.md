---
name: hover-depth-effects
description: Recipes for hover and pointer effects that add depth on the web, and what to do instead on touch screens and in apps - 3D card tilt with a moving glare (credit-card style), avatar group where the hovered face and its neighbours lift, card stack that fans out with a spring, an animated glowing/shimmer border, and iPad/tablet pointer hover. Use when making cards, pricing tiers, product or credit-card previews, team/avatar rows, galleries or featured/AI surfaces feel tactile on hover or mouse move. Not for button or icon press feedback (see icon-and-button-feedback).
---

# Hover depth effects

Hover effects should respond to the pointer, stay subtle, and settle back smoothly. Only apply them on devices that can hover:

```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  /* hover-only motion goes here */
}
```

Easing and duration tokens come from the `motion-principles` skill.

---

## 3D tilt with glare

A card tilts toward the cursor in 3D (up to about 10°) with a light glare that follows the pointer, then eases back to flat.

```html
<div class="tilt-scene">
  <div class="tilt-card">
    <div class="tilt-glare" aria-hidden="true"></div>
    <!-- card content -->
  </div>
</div>
```

```css
.tilt-scene { perspective: 800px; }
.tilt-card {
  --rx: 0deg; --ry: 0deg; --gx: 50%; --gy: 50%;
  position: relative; border-radius: 16px; overflow: hidden;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  transition: transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.tilt-card.is-tracking { transition: transform 80ms linear; }
.tilt-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: radial-gradient(circle at var(--gx) var(--gy), rgb(255 255 255 / 0.55), transparent 55%);
  mix-blend-mode: overlay; transition: opacity 300ms;
}
.tilt-card.is-tracking .tilt-glare { opacity: 1; }
```

```js
const MAX = 10; // degrees
document.querySelectorAll('.tilt-card').forEach(card => {
  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;   // 0..1
    const py = (e.clientY - r.top) / r.height;
    card.classList.add('is-tracking');
    card.style.setProperty('--ry', `${(px - 0.5) * 2 * MAX}deg`);
    card.style.setProperty('--rx', `${(0.5 - py) * 2 * MAX}deg`);
    card.style.setProperty('--gx', `${px * 100}%`);
    card.style.setProperty('--gy', `${py * 100}%`);
  });
  card.addEventListener('pointerleave', () => {
    card.classList.remove('is-tracking');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
});
```

Keep the maximum angle small (6–12°). Larger tilts look like a gimmick and make text hard to read.

## Avatar group hover

Hovering an avatar lifts it, and its immediate neighbours lift a little too, like a ripple.

```css
.avatars { display: flex; }
.avatar {
  width: 36px; height: 36px; border-radius: 50%; margin-left: -8px;
  border: 2px solid var(--bg, #fff);
  transition: transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.avatar:first-child { margin-left: 0; }

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .avatar:hover { transform: translateY(-8px) scale(1.08); z-index: 1; }
  .avatar:hover + .avatar,
  .avatar:has(+ .avatar:hover) { transform: translateY(-4px); }
}
```

`:has()` selects the avatar *before* the hovered one; `+` selects the one after. Add a tooltip with the person's name for meaning, not just motion.

## Card stack fan-out

Cards stacked on top of each other fan out on hover and overshoot slightly before settling.

```html
<div class="stack">
  <div class="stack-card" style="--i:0"></div>
  <div class="stack-card" style="--i:1"></div>
  <div class="stack-card" style="--i:2"></div>
</div>
```

```css
.stack { position: relative; width: 220px; height: 140px; }
.stack-card {
  position: absolute; inset: 0; border-radius: 14px;
  background: var(--card, #fff); border: 1px solid rgb(0 0 0 / 0.1);
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.08);
  /* resting: a tight pile */
  transform: translateY(calc(var(--i) * -4px)) scale(calc(1 - var(--i) * 0.03));
  z-index: calc(10 - var(--i));
  transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .stack:hover .stack-card {
    /* spread around the middle card (i = 1) */
    transform:
      translateX(calc((var(--i) - 1) * 70px))
      translateY(calc(var(--i) * -6px))
      rotate(calc((var(--i) - 1) * 6deg));
  }
}
```

For a true spring, animate each card with Motion: `transition={{ type: 'spring', stiffness: 300, damping: 20 }}`.

## Organic shimmer border (animated glow)

A surface with an irregular, moving glow around its edge, popular for AI and "featured" cards. A conic-gradient border spins via a registered custom property, a blurred copy behind it makes the glow, and a mask keeps the gradient to the border only.

```css
@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.glow-card {
  position: relative; border-radius: 20px; padding: 24px;
  background: var(--surface, #111); isolation: isolate;
}
.glow-card::before,
.glow-card::after {
  content: ""; position: absolute; inset: -1px; border-radius: inherit; z-index: -1;
  background: conic-gradient(from var(--angle) in oklch,
    oklch(75% 0.18 300), oklch(80% 0.15 200), oklch(85% 0.14 120),
    oklch(78% 0.17 40), oklch(75% 0.18 300));
  animation: spin-angle 4s linear infinite;
}
/* crisp 1px border: mask out the middle */
.glow-card::before {
  padding: 1px;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
/* soft glow behind */
.glow-card::after { filter: blur(18px); opacity: 0.55; z-index: -2; }

@keyframes spin-angle { to { --angle: 360deg; } }
@media (prefers-reduced-motion: reduce) {
  .glow-card::before, .glow-card::after { animation: none; }
}
```

To make it feel more "organic" rather than a perfect spin, give the glow layer a different duration (e.g. 6.5 s) from the border, or animate the blur and opacity slowly with an `alternate` keyframe.

## Mobile and tablet notes

Phones have no hover, so nothing important may depend on it.

- **Tilt and glare:** skip on touch. If the card needs life on a phone, use the press-and-spring recipe in `icon-and-button-feedback`, or a slow idle shimmer. Tilting with the phone's motion sensors needs a permission prompt on iOS and usually feels like a gimmick.
- **Avatar group:** show names on tap (a popover or sheet listing everyone) instead of on hover.
- **Card stack:** fan out on tap, or show the cards already fanned on small screens.
- **Glowing border:** works on touch as-is; it isn't a hover effect. Keep it to one surface per screen, and pause it under reduced motion and Low Power Mode where you can detect it.
- **iPad and tablets with a trackpad or mouse do hover.** On the web, `(any-hover: hover)` catches an attached trackpad even when the primary input is touch. In SwiftUI use `.hoverEffect(.lift)` or `.hoverEffect(.highlight)` on iPadOS; in Compose, `Modifier.hoverable` with an `InteractionSource` for ChromeOS and tablets with a mouse.

---

## Sources and confidence

- Charles Liu, *"20 High Craft Transitions AI Won't Do Unless You Ask"* (credits Jakub Antalik as inspiration): https://www.facebook.com/share/r/19kuNJJZxB/
  - Seen directly in the reel's demos: card stack hover with spring overshoot (#9), organic shimmer edge glow (#15).
  - From Facebook's automatic summary of the reel (names seen on screen, details not verified frame by frame): 3D tilt (#1), avatar group hover (#8).

The build steps and exact numbers are this plugin's interpretation of the demos, meant as starting points.
