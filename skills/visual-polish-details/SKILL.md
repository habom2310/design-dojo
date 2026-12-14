---
name: visual-polish-details
description: Small static layout and typography rules that make a web page or iOS/Android app screen look finished - concentric border radius, icon stroke matched to text weight, masked edges on scrollers, 100svh heroes, safe areas, product shots blended onto tinted sections, fewer alignment edges, active highlights that stick out while text stays aligned, hanging quote marks, button labels that never wrap, slashed zeros, no thin small text, and readable line lengths on tablets. Use when reviewing or polishing layout, alignment, nav/sidebar items, pull quotes, buttons, hero sections, small labels or app screens. Not about colour (see oklch-color-and-dark-mode) or animation.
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

## 4. Full-screen sections: 100svh for heroes, not 100vh

`100vh` is taller than what you can see on a phone while the browser's address bar is showing, so the bottom of a hero gets cut off. `100dvh` fixes that but changes size every time the bar hides or shows, so the headline and button jump while the user scrolls. For a hero, use `svh` (the small viewport): it fits the screen with the bar showing and stays put when the bar hides.

```css
.hero {
  min-height: 100vh;    /* fallback for older browsers */
  min-height: 100svh;   /* fits with the address bar, never jumps */
}
```

Use `dvh` only for things that should track the live size, like a full-screen app shell or a bottom sheet, and `lvh` for a fixed background that should always cover the screen.

## 5. Product shots on a white background

A product photo shot on white leaves a white box on tinted or coloured sections. `mix-blend-mode: multiply` makes the white disappear into the colour behind it.

```css
.product-tile { background: oklch(95% 0.02 80); }
.product-tile img { mix-blend-mode: multiply; }
```

Works best when the backdrop is light and the photo's background is pure or near white. Don't use it on dark sections (the product will darken) or on transparent PNGs (no need).

## 6. Fewer alignment lines

**Looks like:** a section where the eyebrow, headline, body text and button all start on the same left edge. Each extra starting point (a centred button under left-aligned text, a card inset 4px further than its title) adds a line the eye has to track, and the layout feels loose.

**Rule of thumb:** count the distinct left edges in a section and get it down to one or two. Snap everything to the container's padding or to grid columns, and avoid one-off margins.

```css
.section { --edge: clamp(20px, 5vw, 64px); padding-inline: var(--edge); }
.section > * { margin-inline: 0; }            /* no stray indents */
.section .actions { justify-content: flex-start; } /* button sits on the text edge */
```

In review, draw vertical guides (DevTools grid/flex overlays, or a temporary `outline: 1px solid red` on children) and remove any edge that serves only one element.

## 7. Highlights stick out, text stays put

**Looks like:** in a sidebar or list, the selected row's pill reaches past the item text on both sides, while the icon and label stay exactly in line with the rows above and below. When the padding sits inside the row instead, the active row's text shifts sideways or the pill starts flush with the text.

**Rule of thumb:** align the text, then let the background bleed out with a negative margin equal to its padding.

```css
.nav { padding-inline: 16px; }
.nav a {
  --bleed: 10px;
  display: flex; gap: 10px; align-items: center;
  padding: 8px var(--bleed);
  margin-inline: calc(var(--bleed) * -1);     /* pill sticks out, text stays on the edge */
  border-radius: 10px;
}
.nav a[aria-current="page"] { background: var(--accent-soft); }
```

The same trick works for hover states on text links, menu items, table rows and code-line highlights.

## 8. Hang the quote marks

**Looks like:** a pull quote whose opening quotation mark sits in the margin, so the first letter of every line starts on one edge. When the mark sits inside the text block, the first line is pushed in and the quote looks misaligned with everything around it.

**Rule of thumb:** pull the opening mark out by its own width.

```css
blockquote p { text-indent: -0.45em; }          /* tune to the font's quote width */

/* Where supported (Safari), the browser does it for you */
blockquote p { hanging-punctuation: first; }
```

```css
/* Or render the mark separately */
blockquote { position: relative; }
blockquote::before { content: "\201C"; position: absolute; right: 100%; padding-right: 0.05em; }
```

Also applies to bullets in large display lists and to headings that start with a quote.

## 9. Button labels stay on one line

**Looks like:** "Get started" on one line at every screen width. A label that wraps to two lines inside a button looks broken and makes buttons in a row different heights.

**Rule of thumb:** never let a button label wrap. If there isn't room, shorten the label or stack the buttons full-width, rather than squeeze the text.

```css
.btn { white-space: nowrap; flex-shrink: 0; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
@media (max-width: 420px) {
  .actions .btn { flex: 1 1 100%; justify-content: center; }   /* stack, full width */
}
```

Check translated or longer labels too; they're the ones that break.

## 10. Slashed zeros in code and IDs

**Looks like:** `0` and `O` are easy to tell apart in API keys, order numbers, coupon codes and code blocks.

**Rule of thumb:** turn on the font's slashed-zero feature wherever people read or copy characters one by one.

```css
code, pre, kbd, .mono, .order-id, .api-key {
  font-variant-numeric: slashed-zero tabular-nums;
}
```

Only works if the font has the `zero` feature (most code fonts, Inter, IBM Plex, JetBrains Mono do). Pair it with `tabular-nums` so digits line up in tables.

## 11. No thin, small text

**Looks like:** small labels ("Free shipping", captions, footnotes) that stay crisp. Light or thin weights almost disappear at small sizes, especially on low-resolution screens or busy backgrounds.

**Rule of thumb:** below about 16px, use weight 400 or more; keep weights 100–300 for large display text only (roughly 32px and up).

```css
body { font-weight: 400; }
small, .caption, .label, .badge { font-size: 0.8125rem; font-weight: 450; }   /* variable fonts */
.display { font-weight: 300; font-size: clamp(2.5rem, 6vw, 5rem); }        /* thin only when big */
```

Also check contrast: small text needs at least 4.5:1 against its background.

## Mobile and tablet notes

- **Safe areas:** keep text and buttons out of the notch, Dynamic Island, rounded corners and home indicator. Web: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` and `padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)`. SwiftUI and Compose (`WindowInsets.safeDrawing`) and Flutter (`SafeArea`) give you the insets; let backgrounds run under them, keep content inside.
- **Concentric radius applies to the device too.** Cards and sheets near the screen edge look best when their corner radius follows the screen's own curve minus the margin, the same rule as nested boxes (iOS sheets already do this).
- **Larger text settings:** one-line button labels and thin-weight rules must still hold at the biggest Dynamic Type or font-scale setting. Let buttons grow taller or stack rather than truncate the label.
- **Icon weights:** SF Symbols take a weight that matches the text next to them (`.fontWeight(.semibold)`, `.imageScale`); Material Symbols have a weight axis (100–700) for the same job.
- **Tablets:** cap text columns at about 60–75 characters (`max-width: 65ch`), and use the extra width for a second pane or a grid, not wider paragraphs. Test portrait, landscape and split-screen sizes.

---

## Sources and confidence

Charles Liu, *"10 Niche Design Hacks (In under 50 seconds)"*: https://www.facebook.com/share/r/1CuFzCVHUr/ — tips 1 (concentric radius), 5 (matched icon weight), 6 (masked edges), 9 (full-height sections) and 10 (product shots on white). Tip names 1–8 were seen in the reel's on-screen list; every rule and its CSS comes from the creator's own caption. The table values, scroll-aware fade and unit notes above are this plugin's expansion of those rules.

Charles Liu, *"17 Design Polish Tips to Give Claude (Before you publish)"*: https://www.facebook.com/share/r/1A5gPBmDXP/ — tips 1 (fewer alignment lines), 5 (buttons on one line), 7 (slashed zeros in code), 9 (highlights stick out), 13 (no thin small text), 15 (full screens in svh) and 17 (hang the quote marks). Demos for 9, 13, 15 and 17 were seen in the reel (a sidebar whose active row jumps sideways; "Free shipping" in thin vs regular; 100dvh vs 100svh on a phone hero; a pull quote with the mark hung outside). Tips 1, 5 and 7 are known only by their names from the on-screen list and the platform's automatic summary; their rules and CSS here are this plugin's reading of those names.
