---
name: hover-depth-effects
description: Hover and pointer effects that add depth on the web, and what to do instead on touch screens and in apps - subtle card hover scale (2% in 150 ms, not 5% in 300 ms), 3D card tilt with moving glare, avatar group lift, card stack fan-out with a spring, animated glowing/shimmer border, 3D card flip that lifts halfway, and iPad/tablet pointer hover. Use when making cards, pricing tiers, credit-card previews, avatar rows, galleries, flashcards or featured/AI surfaces feel tactile on hover, mouse move or tap, or when a hover effect flickers at the edge (hover the parent, move the child). Not for button or icon press feedback (see icon-and-button-feedback).
---

# Hover depth effects

Hover effects should respond to the pointer, stay subtle, and settle back smoothly. Only apply them on devices that can hover:

```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  /* hover-only motion goes here */
}
```

Fingers can't hover. On a phone, a tap fires `:hover` and the style sticks until you tap somewhere else, so a card scaled to 1.05 stays big after you've scrolled past it. Keeping hover styles inside `(hover: hover) and (pointer: fine)` means touch screens never see them.

Easing and duration tokens come from the `motion-principles` skill. Skip hover motion on things people use all day (inbox and table rows): an instant colour change is enough there, as `motion-principles` explains.

---

## Hover scale: 2% in 150 ms

**Looks like:** the pointer moves onto a card (a "Design System" tile in a component library) and it grows just enough to feel alive, then settles back when the pointer leaves. Overdone, the card swells 5% over 300 ms and feels slow and bloated; it lags behind the pointer and pushes into its neighbours.

**Rule of thumb:** scale 1.02 over about 150 ms with ease-out. Hover is a hint, not an event: keep it small and fast so it follows the pointer, and let a shadow or border change do the rest of the work.

```css
.card { transition: transform 150ms var(--ease-out), box-shadow 150ms var(--ease-out); }

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .card:hover { transform: scale(1.02); box-shadow: 0 8px 24px oklch(0 0 0 / 0.08); }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: reduce) {
  .card:hover { box-shadow: 0 8px 24px oklch(0 0 0 / 0.08); }   /* depth without movement */
}
```

- Big surfaces need less: 1.01 for a wide panel or a hero image, 1.02 for a card, up to about 1.05 only for small things like an avatar or an icon button.
- Give text inside a scaled card `backface-visibility: hidden` or `will-change: transform` while hovering if it looks blurry in Chrome, and remove `will-change` afterwards.
- The bigger lifts elsewhere in this skill (avatar group, card stack) are deliberate moments on one element; an everyday grid of cards uses this small scale.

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

## Card flip that lifts halfway

**Looks like:** tapping a card (a flashcard with a word on one side and its translation on the other) turns it 180° around its vertical axis, and halfway through the turn it lifts towards you by about 8%, then settles back down showing the other side.

**Rule of thumb:** rotate the card and scale its wrapper at the same time. The lift peaks at the midpoint, when the card is edge-on, which hides how thin it is and gives the turn weight. It works on tap, so it suits touch screens as well as the mouse.

```html
<button class="flip" aria-pressed="false">
  <span class="flip-lift">
    <span class="flip-inner">
      <span class="face front">Hola</span>
      <span class="face back" aria-hidden="true">Hello</span>
    </span>
  </span>
</button>
```

```css
.flip { border: 0; padding: 0; background: none; font: inherit; cursor: pointer; }
.flip-lift { display: block; perspective: 1000px; }
.flip-inner {
  display: grid; transform-style: preserve-3d;
  transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.face {
  grid-area: 1 / 1; backface-visibility: hidden;
  display: grid; place-items: center; min-height: 160px; padding: 24px;
  border-radius: 16px; background: var(--card, #fff);
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.1);
}
.back { transform: rotateY(180deg); }
.flip[aria-pressed="true"] .flip-inner { transform: rotateY(180deg); }
.flip.is-flipping .flip-lift { animation: flip-lift 600ms cubic-bezier(0.2, 0.8, 0.2, 1); }
@keyframes flip-lift { 50% { transform: scale(1.08); } }

@media (prefers-reduced-motion: reduce) {
  .flip-inner { transition: none; }
  .flip.is-flipping .flip-lift { animation: none; }
}
```

```js
document.querySelectorAll('.flip').forEach((card) => {
  card.addEventListener('click', () => {
    const flipped = card.getAttribute('aria-pressed') !== 'true';
    card.setAttribute('aria-pressed', String(flipped));
    card.querySelector('.front').setAttribute('aria-hidden', String(flipped));
    card.querySelector('.back').setAttribute('aria-hidden', String(!flipped));
    card.classList.remove('is-flipping');
    void card.offsetWidth;                // restart the lift on every flip
    card.classList.add('is-flipping');
  });
});
```

`backface-visibility` only hides the far side visually, so the `aria-hidden` swap is what keeps screen readers on the side that is showing. Under reduced motion the faces switch instantly; a short opacity cross-fade also works.

## Hover the parent, move the child

**Looks like:** a card lifts or shifts when the pointer is over it. In the broken version, with the pointer near the edge, the card moves out from under the pointer, loses its hover, drops back under the pointer, gains hover again and flickers back and forth.

**Rule of thumb:** put `:hover` on an element that never moves, and move a child inside it. The parent keeps the hit area fixed while the visible part travels.

```html
<a class="card" href="/plans/pro"><div class="card-inner">…</div></a>
```

```css
/* Before: .card:hover { transform: translateY(-6px); }  moves the hover target itself */
.card { display: block; }                                   /* fixed hit area, never transformed */
.card-inner { transition: transform 200ms var(--ease-out), box-shadow 200ms var(--ease-out); }
@media (hover: hover) and (pointer: fine) {
  .card:hover .card-inner { transform: translateY(-6px) scale(1.02); box-shadow: 0 12px 24px rgb(0 0 0 / 0.12); }
}
```

The same applies to scale effects and the tilt above: the element you listen to stays put; only its contents move.

## Mobile and tablet notes

- **Card flip:** works on touch as-is, with the whole card as the tap target. Don't also make a flip card swipeable unless the swipe means something different (such as "next card"), or taps and drags will fight. In SwiftUI, `rotation3DEffect(.degrees(flipped ? 180 : 0), axis: (x: 0, y: 1, z: 0))` plus a `scaleEffect` keyframe gives the same turn and lift.
Phones have no hover, so nothing important may depend on it.

- **Hover scale:** skip on touch, where `:hover` sticks after a tap. Use the press sink from `icon-and-button-feedback` instead (95–97% while pressed). On iPad with a pointer, SwiftUI's `.hoverEffect(.lift)` is the native version of this.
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
- Motion Ui Interface (@motion_ui_interface), *"Six details that make apps feel smooth"* (6 more micro-interactions): https://www.facebook.com/share/r/193ZjfYuLh/
  - From the creator's caption: 05 "Card flip: turns 180°, lifts 8% halfway through". That it is a language flashcard is from Facebook's automatic summary. The video did not play in the browser used to read it, so the demo was not seen. The 600 ms duration and the accessibility handling are this plugin's.
- Charles Liu, *"Taste Test (Can you spot the difference?)"* (IB: Emil Kowalski): https://www.facebook.com/share/r/1CS7p1iE1u/
  - Seen in the video: test 3, a "Design System" card on hover, A labelled "scale 1.05 · 300ms" (wrong) and B "scale 1.02 · 150ms" (right), with the captions "A grows 5%" and "You want 2%". "Too much for a hover effect" and "the sweet spot" are from Facebook's automatic summary. Tests 1 and 2 are in `motion-principles`. The size guidance for panels and small items is this plugin's.
- Charles Liu, *"20 Practical Animation Tips (In under 40 seconds)"*: https://www.facebook.com/reel/1687552099422894
  - Seen in the video's demos: tip 8 "Hover parent, move child" (`.box:hover` vs `.box:hover .box-inner`, "otherwise the hover flickers") and tip 12 "No hover on touch screens" (`:hover { scale: 1.05 }` vs `@media (hover: hover)`, "fingers can't hover"); both rules also in the creator's caption. The card markup and values are this plugin's.

The build steps and exact numbers are this plugin's interpretation of the demos, meant as starting points.
