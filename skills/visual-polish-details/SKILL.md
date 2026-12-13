---
name: visual-polish-details
description: Small static layout and visual rules that make a UI look finished - concentric (nested) border radius, icon stroke weight matched to text weight, faded masked edges on horizontal scrollers and carousels, 100dvh instead of 100vh for full-height mobile sections, and white-background product photos blended onto tinted sections with mix-blend-mode multiply. Use when reviewing or polishing a UI for details, building cards inside cards, buttons with icons, carousels, hero sections, mobile full-screen layouts or e-commerce product grids. Not about animation.
---

# Visual polish details

Quick rules to apply during a design or code review. Each one is a one-line fix with a visible payoff.

---

## 1. Concentric radius

When a rounded box sits inside another, the inner radius should be the outer radius minus the gap between them, so the curves run parallel. Same radius on both looks "pinched" at the corners.

```css
.outer { --r-outer: 24px; --pad: 8px; border-radius: var(--r-outer); padding: var(--pad); }
.outer > .inner { border-radius: max(0px, calc(var(--r-outer) - var(--pad))); } /* 16px */
```

Applies to: buttons inside pill inputs, images inside cards, segmented controls, nested panels, app icons inside tiles.

## 2. Match icon stroke to text weight

An icon's stroke should match the weight of the text next to it.

| Text weight | Stroke width (24px icon grid) |
| --- | --- |
| Regular (400) | ~1.5 |
| Medium (500) | ~1.75 |
| Semibold/Bold (600–700) | ~2 |

```jsx
import { ArrowRight } from 'lucide-react';
<button className="font-semibold">Continue <ArrowRight strokeWidth={2} size={16} /></button>
<a className="font-normal">Details <ArrowRight strokeWidth={1.5} size={16} /></a>
```

Smaller icons need relatively thicker strokes to look the same weight; Lucide's `absoluteStrokeWidth` keeps strokes constant when resizing.

## 3. Masked edges on scrolling rows

Fade the edges of a horizontally scrolling row or carousel instead of cutting items off hard. It hints there is more to scroll.

```css
.scroller {
  overflow-x: auto;
  mask-image: linear-gradient(90deg, transparent, #000 15% 85%, transparent);
}
```

Refinement: only fade the side that still has content, by toggling classes on scroll:

```css
.scroller { --fade-l: 0%; --fade-r: 15%; mask-image: linear-gradient(90deg, transparent, #000 var(--fade-l) calc(100% - var(--fade-r)), transparent); }
.scroller.can-left  { --fade-l: 15%; }
.scroller.at-end    { --fade-r: 0%; }
```

```js
scroller.addEventListener('scroll', () => {
  scroller.classList.toggle('can-left', scroller.scrollLeft > 4);
  scroller.classList.toggle('at-end', scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 4);
}, { passive: true });
```

## 4. Use 100dvh for full-height sections

`100vh` is taller than the visible area in mobile Safari when the address bar is showing, so content gets cut off or jumps. Use dynamic viewport units with a fallback:

```css
.hero {
  min-height: 100vh;   /* fallback for older browsers */
  min-height: 100dvh;
}
```

Use `svh` (smallest) if the layout must never resize as the bar shows/hides, and `lvh` (largest) for backgrounds that should cover the screen.

## 5. Product shots on a white background

A product photo shot on white leaves a white box on tinted or coloured sections. `mix-blend-mode: multiply` makes the white disappear into the colour behind it.

```css
.product-tile { background: oklch(95% 0.02 80); }
.product-tile img { mix-blend-mode: multiply; }
```

Works best when the backdrop is light and the photo's background is pure or near white. Don't use it on dark sections (the product will darken) or on transparent PNGs (no need).

---

## Sources and confidence

Charles Liu, *"10 Niche Design Hacks (In under 50 seconds)"*: https://www.facebook.com/share/r/1CuFzCVHUr/ — tips 1 (concentric radius), 5 (matched icon weight), 6 (masked edges), 9 (full-height sections) and 10 (product shots on white). Tip names 1–8 were seen in the reel's on-screen list; every rule and its CSS comes from the creator's own caption. The table values, scroll-aware fade and unit notes above are this plugin's expansion of those rules.
