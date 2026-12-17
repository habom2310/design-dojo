---
name: landing-page-sections
description: Unslop a landing page hero or an app welcome, onboarding or paywall screen (web, iOS, Android, Flutter) - drop eyebrow badges, stop boxing everything in borders, remove decorative status dots, one primary CTA plus a text link, tight headline leading and spacing that grows down the page, a backdrop that fits the product instead of glow orbs, grain on gradients, a live-looking product shot, a staggered entrance led by the headline, and a gentle 3D parallax on the product shot. Use when building or reviewing a hero, landing or marketing page or first screen. Not for the type scale and line heights (see typography), type and alignment details (see visual-polish-details), palettes (see oklch-color-and-dark-mode) or card hover tilt (see hover-depth-effects).
---

# Landing page sections

A generated hero tends to look the same everywhere: an eyebrow pill, two glowing orbs on near-black, a border around every box, little green dots, two equal buttons and everything fading in together. Each fix below removes a habit or replaces it with something chosen for this product. Run them top to bottom on the first screen; most are deletions.

Shared timing tokens (`--ease-out`, `--dur-*`, `--stagger`) come from `motion-principles`.

---

## 1. Drop the eyebrow badge unless it says something new

**Looks like:** the small pill above the headline ("✦ Day-ahead forecasting for utility-scale solar") is gone, and the headline starts the page.

**Rule of thumb:** keep an eyebrow only when it carries news or a fact the headline doesn't (a launch, "New: API v2", a funding round, a category people search for). If it repeats the headline in smaller words, delete it. Never more than one.

```html
<!-- before -->
<span class="eyebrow">✦ Day-ahead forecasting for utility-scale solar</span>
<h1>Know tomorrow's output before the sun does.</h1>

<!-- after: the subhead already says what it is -->
<h1>Know tomorrow's output <em>before the sun does.</em></h1>
<p class="lede">Sundog turns weather models and your plant's own history into an hour-by-hour forecast…</p>
```

---

## 2. Stop boxing everything in

**Looks like:** before, there is a border around the nav button, the secondary button, every stat card, the sidebar, the chart and even a big outlined ring behind the hero. After, the same layout reads cleaner with almost no outlines.

**Rule of thumb:** group with spacing and a slight change of surface, not with lines. Keep a border only where it is the only thing separating two surfaces of the same colour (an input, the edge of a product shot on a matching background). When you do need one, make it faint (see "alpha borders" in `oklch-color-and-dark-mode`).

```css
/* before */
.stat, .sidebar, .chart, .btn-secondary, .nav-cta { border: 1px solid #333; }

/* after: surfaces step up in lightness, gaps do the grouping */
.panel   { background: oklch(0.20 0.01 260); border-radius: 16px; }
.stat    { background: transparent; padding: 12px 0; }          /* no box at all */
.stats   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.product-shot { box-shadow: 0 0 0 1px oklch(1 0 0 / 0.06); }    /* one hairline at the outer edge only */
```

---

## 3. Remove decorative status dots

**Looks like:** the green dots in front of every sidebar item ("● Mesa Verde Flats", "● Kettle Basin") disappear and nothing is lost.

**Rule of thumb:** a dot is a status, so it must mean something and differ between items (online vs offline, new vs read). If every item has the same dot, it's decoration: remove it. Show state with words or one icon on the items that differ (see `launch-checklist` on saying status in words, not colour alone).

```css
/* only the item that needs attention gets a marker, and it has a label */
.site[data-status="offline"]::after { content: "Offline"; font-size: 12px; color: var(--warn-text); }
```

---

## 4. One clear primary action

**Looks like:** before, two similar pill buttons sit side by side and nothing stands out. After, the headline is a step larger, the primary button is bigger and filled, and the second action is a plain text link with an arrow ("See how it works →").

**Rule of thumb:** one filled button per screen. The second action is a text link or a quiet ghost button, never a twin. Give the headline a clear size step over everything else (at least 2× the subhead), so the eye lands headline → button.

```css
.hero h1  { font-size: clamp(2.5rem, 6vw, 4.5rem); }
.lede     { font-size: clamp(1rem, 1.4vw, 1.125rem); }
.btn-primary { padding: 14px 24px; font-weight: 600; border-radius: 999px; }
.link-arrow { padding: 14px 8px; color: var(--text-muted); text-decoration: none; }
.link-arrow::after { content: " →"; transition: margin-left 150ms var(--ease-out); }
.link-arrow:hover::after { margin-left: 4px; }
```

---

## 5. Tight leading, spacing that grows down the page

**Looks like:** red measuring marks show the gaps between headline, subhead, buttons and product shot (about 35, 30, 44 and 84 px in the demo). The fix tightens the headline's line height and gives each gap a step on a clear scale.

**Rule of thumb:** big display type wants line-height around 1.0–1.1 (body text keeps 1.5). Gaps grow as you move down and out: headline → subhead smallest, subhead → buttons larger, buttons → product shot largest (for example 16, 32, 80 px). Take every value from one spacing scale; two gaps that differ by a few pixels look like a mistake.

```css
:root { --space-2: 8px; --space-4: 16px; --space-8: 32px; --space-12: 48px; --space-20: 80px; }

.hero h1      { line-height: 1.05; letter-spacing: -0.02em; margin-block-end: var(--space-4); }
.hero .lede   { line-height: 1.5; max-width: 52ch; margin-block-end: var(--space-8); }
.hero .actions{ margin-block-end: var(--space-20); }
```

Tight tracking on big type is covered in `visual-polish-details` (section 13); font sizes and line heights for every text level are in `typography`.

---

## 6. Replace the generic glow with a backdrop that fits

**Looks like:** two soft orange orbs on near-black become a dusk sky: deep navy at the top fading to a warm horizon behind the product shot, which suits a solar-forecast product.

**Rule of thumb:** the blurred glow orb is the most common AI hero background. Pick a backdrop that says something about the product: a sky for weather or energy, paper for writing tools, a map for logistics. A gradient is fine; it just shouldn't be the default purple or orange blob.

```css
.hero {
  background:
    radial-gradient(120% 60% at 50% 100%, oklch(0.78 0.12 60) 0%, transparent 60%), /* warm horizon */
    linear-gradient(to bottom in oklch, oklch(0.22 0.06 260), oklch(0.38 0.08 250) 55%, oklch(0.70 0.10 60));
}
```

Mix gradients in OKLCH so they don't go grey in the middle (see `oklch-color-and-dark-mode`).

---

## 7. Add grain to smooth gradients

**Looks like:** the same sky picks up a fine film-like noise, so it reads as a surface instead of a flat vector fill, and colour bands on cheap screens disappear.

**Rule of thumb:** a 3–6% opacity noise layer over the gradient, not over text. Use a small tiled image or an inline SVG `feTurbulence`; don't animate it.

```css
.hero { position: relative; isolation: isolate; }
.hero::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: 0.05;
  mix-blend-mode: overlay;
}
```

Native apps: ship a 256 px tiling noise PNG and lay it over the gradient at low opacity (SwiftUI `Image("noise").resizable(resizingMode: .tile).opacity(0.05).blendMode(.overlay)`, Compose `ImageShader` with `TileMode.Repeated`, Flutter `ImageRepeat.repeat`).

---

## 8. Make the product shot look live

**Looks like:** the dashboard in the hero stops being a frozen screenshot: its figures tick by small amounts (836 → 829 → 825 MWh, 6.9% → 7.9%) and it shows a fuller list (a fourth site appears), so it reads as a real product in use.

**Rule of thumb:** use real-looking, specific data, and let one or two numbers change gently every few seconds with the digit roll from `text-and-number-motion`. Small changes only; a hero that keeps jumping pulls attention from the headline. Stop it when the shot is off screen and under reduced motion.

```js
const fig = document.querySelector('[data-live="energy"]');
let v = 836;
const tick = () => { v += Math.round((Math.random() - 0.5) * 10); fig.textContent = v; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  let id;
  new IntersectionObserver(([e]) => {
    clearInterval(id);
    if (e.isIntersecting) id = setInterval(tick, 2500);
  }).observe(fig);
}
```

Mark changing figures `aria-hidden` or `aria-live="off"` so screen readers aren't read a new number every few seconds.

---

## 9. Stagger the entrance, headline first

**Looks like:** instead of the whole hero fading in at once, the headline arrives first, then the subhead, then the buttons, then the product shot rises in last.

**Rule of thumb:** the order of the entrance is the order you want people to read. 80–120 ms between hero blocks (they're bigger than list rows, so a little more than the 30–50 ms row stagger), 400–600 ms each, ease-out, 8–16 px of rise. Whole sequence done in under about 1 s.

```css
.hero > * {
  opacity: 0; translate: 0 12px;
  animation: rise 520ms var(--ease-out, cubic-bezier(.2,.8,.2,1)) forwards;
  animation-delay: calc(var(--i, 0) * 100ms);
}
@keyframes rise { to { opacity: 1; translate: 0 0; } }
@media (prefers-reduced-motion: reduce) {
  .hero > * { animation: none; opacity: 1; translate: none; }
}
```

```html
<h1 style="--i:0">…</h1><p class="lede" style="--i:1">…</p>
<div class="actions" style="--i:2">…</div><figure class="product-shot" style="--i:3">…</figure>
```

Native apps:

```swift
// SwiftUI: each block appears with a delay by its index
.opacity(shown ? 1 : 0).offset(y: shown ? 0 : 12)
.animation(.easeOut(duration: 0.5).delay(Double(index) * 0.1), value: shown)
```

```kotlin
// Compose: AnimatedVisibility per block, delayed by index
AnimatedVisibility(visible, enter = fadeIn(tween(500, delayMillis = index * 100)) +
    slideInVertically(tween(500, delayMillis = index * 100)) { it / 8 })
```

```dart
// Flutter: one controller, an Interval per block
final a = CurvedAnimation(parent: c, curve: Interval(i * .15, i * .15 + .55, curve: Curves.easeOut));
```

---

## 10. A gentle 3D parallax on the product shot

**Looks like:** as the cursor moves over the hero, the product shot tilts slightly toward it in 3D and the headline stays still, so the page has depth without moving the text.

**Rule of thumb:** tilt only the product shot, at most 4–6° (less than a hover card, because it's big), with perspective around 1200–1600 px and a short smoothing so it trails the cursor. Text never moves. Ease back to flat when the pointer leaves. For a card-sized tilt with glare, use the recipe in `hover-depth-effects`.

```css
.hero { perspective: 1400px; }
.product-shot { transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform 600ms var(--ease-out); will-change: transform; }
```

```js
const hero = document.querySelector('.hero'), shot = hero.querySelector('.product-shot');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (fine && !reduce) {
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    shot.style.setProperty('--ry', `${x * 8}deg`);   // ±4°
    shot.style.setProperty('--rx', `${-y * 6}deg`);  // ±3°
  });
  hero.addEventListener('pointerleave', () => { shot.style.setProperty('--rx', '0deg'); shot.style.setProperty('--ry', '0deg'); });
}
```

---

## Mobile and tablet notes

- **Same habits in apps:** welcome, onboarding and paywall screens show the same slop (a badge, glow orbs, two equal buttons). Apply 1–7 and 9 there too.
- **One primary action:** on phones the primary button sits full width near the bottom, inside the safe area; the second action is a text button under it. Touch targets 44×44 pt (iOS), 48×48 dp (Android), so give the text link real padding.
- **Spacing:** keep the same rhythm but scale it down (for example 12, 24, 48); fit the first screen with `100svh` (see `visual-polish-details`).
- **No cursor on touch:** skip the 3D parallax on phones. Don't swap in device-motion tilt by default; it needs a permission prompt on iOS web and drains battery. A slow scroll-linked rise of the product shot is enough. iPad with a trackpad can keep the pointer version.
- **Grain:** use a tiled image, not a full-screen SVG filter, on phones; full-screen filters cost frames on older devices.
- **Live figures:** pause on Low Power Mode and when the app is in the background.
- **Reduced motion and text size:** show everything at once without the stagger when reduced motion is on, and check the hero with the largest text size so the headline still wraps cleanly.
- **Tablets:** in landscape the product shot can sit beside the text (two columns); in portrait stack it under the buttons.

---

## Sources and confidence

- Charles Liu, *"10 underrated tips to unslop your website"* (caption "Which of these is your site missing? 🛠️"): https://www.facebook.com/share/r/18j7VErY99/
  - Seen in the video's before/after demo of a hero for a solar forecasting product: all ten steps in order (eyebrow badge, borders around everything with red boxes marking them, green status dots, bigger headline and CTA with a text-link second action, measured gaps of about 35, 30, 44 and 84 px, glow orbs replaced by a dusk sky, grain on the gradient, figures that tick and an extra row in the dashboard, staggered entrance, 3D parallax on the product shot following the cursor).
  - On-screen caption words caught (the video played muted and only fragments were read): "If the eyebrows", "around everything", "boxed in", "AI loves", "of them too", "fix the", "If nothing", "the leading", "The generic glow is also", "Smooth gradients", "a bit boring", "The dashboard feels", "everything at once", "to draw emphasis on the headline", "by adding a 3D parallax effect".
  - Inferred from the demo rather than heard: the exact wording of tips 4 (one clear primary action), 5 (spacing scale) and 8 (live product shot). No automatic summary was shown for this reel.

The build steps, numbers and native snippets are this plugin's interpretation, meant as starting points.
