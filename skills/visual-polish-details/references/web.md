# Visual polish details: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Concentric radius

When a rounded box sits inside another, the inner radius should be the outer radius minus the gap between them, so the curves run parallel. Same radius on both looks "pinched" at the corners.

```css
.outer { --r-outer: 24px; --pad: 8px; border-radius: var(--r-outer); padding: var(--pad); }
.outer > .inner { border-radius: max(0px, calc(var(--r-outer) - var(--pad))); } /* 16px */
```

Worked example: a 36px card with 12px of padding holds an inner panel with a 24px radius (36 − 12 = 24). Keep going for each level of nesting, and stop at 0 when the padding is bigger than the radius. Working from the inside out gives the same rule the other way round: outer = inner + padding, so an 8px button with 16px of padding around it sits in a 24px card. For boxes side by side rather than nested, pick the radius by size (`dashboard-screens`, under "Shadow only on what floats").

Applies to: buttons inside pill inputs, images inside cards, segmented controls, nested panels, app icons inside tiles.

## Masked edges on scrolling rows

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

## Highlights stick out, text stays put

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

## Hang the quote marks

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

## Button labels stay on one line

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

## Slashed zeros in codes and IDs

**Looks like:** `0` and `O` are easy to tell apart in API keys, order numbers, coupon codes and code blocks.

**Rule of thumb:** turn on the font's slashed-zero feature wherever people read or copy characters one by one.

```css
code, pre, kbd, .mono, .order-id, .api-key {
  font-variant-numeric: slashed-zero tabular-nums;
}
```

Only works if the font has the `zero` feature (most code fonts, Inter, IBM Plex, JetBrains Mono do). Pair it with `tabular-nums` so digits line up in tables.

## Two weights

**Looks like:** a docs page (sidebar, "Getting started" title, an "Install" subheading, a paragraph, a code line). Set in 400, 700 and 900, every line shouts and the active sidebar item fights the title. Set in just 400 and 600, it reads calm and the levels still show, because size already separates them.

**Rule of thumb:** a UI needs two weights. **400 (regular)** for anything people read, **600 (semibold)** for anything that should stand out: headings, labels, the active nav item, button text, key numbers. Let the type scale (see `typography`) carry the levels and use weight only to mark emphasis. Skip 700 to 900 on top of big sizes; a 31px heading at 600 is already heavy. Fewer weights also means fewer font files to load.

```css
:root { --weight-regular: 400; --weight-strong: 600; }
body { font-weight: var(--weight-regular); }
h1, h2, h3, th, button, .label, .nav [aria-current="page"] { font-weight: var(--weight-strong); }
```

The two exceptions below are tuning, not extra levels.

**Small text, never thin:** small labels ("Free shipping", captions, footnotes) should stay crisp. Light or thin weights almost disappear at small sizes, especially on low-resolution screens or busy backgrounds. Below about 16px, use weight 400 or more; keep weights 100–300 for large display text only (roughly 32px and up). With a variable font, nudging small text to 450 is a tuned regular, not a third weight.

```css
body { font-weight: 400; }
small, .caption, .label, .badge { font-size: 0.8125rem; font-weight: 450; }   /* variable fonts */
.display { font-weight: 300; font-size: clamp(2.5rem, 6vw, 5rem); }        /* thin only when big */
```

Also check contrast: small text needs at least 4.5:1 against its background.

## Optical centre for the play icon

**Looks like:** the play triangle in a round button looks dead centre. Centred by its bounding box, the same triangle looks pushed to the left, because most of its mass sits near the flat side.

**Rule of thumb:** nudge lopsided shapes toward their point until they look centred. For a right-pointing triangle of width `w`, its centre of mass sits `w/6` left of the box centre; a shift of about half to all of that looks right. On a large play button that can be around 11px to the right.

```css
.play-button { display: grid; place-items: center; width: 72px; aspect-ratio: 1; border-radius: 50%; }
.play-button svg { width: 32px; translate: 8% 0; }   /* about w/12: nudge toward the point */
```

Better still, bake the offset into the icon itself (shift the path inside its `viewBox`) so every place that uses it is centred without extra CSS. The same goes for other lopsided glyphs: arrows and chevrons in circles, the triangle in a "next" button, a speech-bubble tail.

## Big type, tighter letter spacing

**Looks like:** a large clock, balance or hero headline whose letters sit snugly together. At default spacing, big text looks loose and airy, as if each digit stood alone.

**Rule of thumb:** the bigger the text, the tighter the tracking. Body text keeps the font's default; headings and big numbers get negative letter spacing. A lock-screen-sized clock can take around −6px. In CSS, use `em` so the amount scales with the size:

```css
h1, .display { letter-spacing: -0.02em; }          /* ~32px and up */
.hero-number, .clock {
  font-size: clamp(4rem, 18vw, 7rem);
  letter-spacing: -0.05em;                          /* very large numbers */
  font-variant-numeric: tabular-nums;               /* digits don't jiggle as they change */
  line-height: 1;
}
```

Starting points: about −0.01em to −0.02em for headings around 32 to 48px, about −0.04em to −0.06em for display numbers of 80px and up. Never tighten small text (under about 20px): it gets harder to read. Some fonts already tighten at large sizes (Apple's SF Pro does this automatically in native apps), so check before adding more.

## Frosted bars: blur, don't block

**Looks like:** a tab bar or top bar that lets the content scroll underneath it as a soft, blurred glow. A solid bar cuts the screen off; a see-through bar without blur makes its labels hard to read over busy content.

**Rule of thumb:** a translucent background plus a strong backdrop blur. Around 30px of blur behind a tab bar works well. Keep the bar's own fill partly opaque so its text and icons stay readable, and give it a hairline edge so it separates from content of the same colour.

```css
.tab-bar {
  position: fixed; inset: auto 0 0 0;
  padding-bottom: env(safe-area-inset-bottom);
  background: oklch(99% 0 0 / 0.72);
  -webkit-backdrop-filter: blur(30px) saturate(180%);
  backdrop-filter: blur(30px) saturate(180%);
  border-top: 1px solid oklch(0% 0 0 / 0.08);
}
@supports not (backdrop-filter: blur(1px)) {
  .tab-bar { background: oklch(99% 0 0 / 0.96); }    /* no blur: go nearly solid */
}
@media (prefers-reduced-transparency: reduce) {
  .tab-bar { background: oklch(99% 0 0); backdrop-filter: none; }   /* where supported */
}
```

Use it for bars and floating chrome over scrolling content (tab bars, nav bars, toolbars, sticky headers). Don't stack several blurred layers on top of each other: it costs performance on phones and turns into grey mush.

## Continuous corners

**Looks like:** a rounded card or button whose corner eases out of the straight edge gradually, like an iPhone app icon. A normal rounded corner is a quarter circle stuck onto a straight line, and the eye catches the point where the straight edge suddenly starts bending. Continuous corners have no such jump.

**Rule of thumb:** on surfaces people look at closely (cards, app icons, sheets, large buttons), use continuous ("squircle") corners where the platform has them, and fall back to normal rounding where it doesn't. At the same radius a continuous corner looks a little tighter, so you may want a slightly larger radius; tune it by eye.

```css
.card {
  border-radius: 28px;           /* every browser: ordinary circular corners */
}
@supports (corner-shape: squircle) {
  .card { corner-shape: squircle; }   /* newer Chromium browsers: continuous corners */
}
```

`corner-shape` is new in CSS and only some browsers support it; the `@supports` check keeps the ordinary corner everywhere else, which is a fine fallback. Combine it with the "Concentric radius" rule for nested shapes.

## No lonely last word

**Looks like:** a headline or paragraph whose last line holds a single word ("Our rye loaves return after the oven / **repair**"). That lone word is called an orphan (some typographers say widow or runt), and it makes the text look unfinished. Once you notice it at the end of a headline, you see it everywhere.

**Rule of thumb:** never leave one word alone on the last line.

- **Fixed text** (a slide, a social post, an image, an email header at one width): move a word down yourself so the last line has company.
- **Text that reflows** (a website, an app on many screen sizes, translated copy): the lines change with every width, so don't hand-place breaks with `<br>`. Let the wrap setting do it:
  - **Headlines:** `balance`, which evens out the line lengths so a two-line title splits roughly in half.
  - **Paragraphs:** `pretty`, which keeps normal wrapping but avoids a single short word on the last line.
- **Design tools:** Figma has the same choice in its type settings: set Text wrap from Auto to Balance for headlines and Pretty for paragraphs, so the mockup matches the build.

```css
h1, h2, h3, blockquote, figcaption, .card-title { text-wrap: balance; }
p, li, dd { text-wrap: pretty; }
```

Notes:

- Browsers that don't support a value fall back to normal wrapping, so these lines are safe to add everywhere. `balance` is widely supported; `pretty` is newer, and browsers differ in how much they rebalance.
- `balance` is meant for short blocks: browsers only balance text up to a handful of lines, so don't put it on long body copy. `pretty` costs a little layout time, so it suits articles and cards, not a 10,000-row table.
- Balanced lines make the text block narrower than its box. That is the point for centred titles; on a left-aligned headline next to a button, check that the gap it leaves still looks intended.
- For a short phrase that must never split (a price and its unit, "5 min"), a non-breaking space (`&nbsp;`, `\u00A0`) is still the right tool. Don't use it to fix orphans in reflowing paragraphs: at another width it moves the problem elsewhere.

## Small icons, 44 px hit areas

**Looks like:** a 24px bell icon in a header. The icon can stay small, but the area that answers a tap or click should be at least 44 × 44 px. With only 24px, people miss it and tap the row underneath.

**Rule of thumb:** keep the icon its design size and grow the invisible hit area around it. Padding works when the layout allows it; when it doesn't, add a `::before` that sticks out past the icon, so the layout doesn't move.

```css
.icon-button { position: relative; inline-size: 24px; block-size: 24px; }
.icon-button::before {
  content: ""; position: absolute;
  inset: 50% auto auto 50%; translate: -50% -50%;
  inline-size: max(100%, 44px); block-size: max(100%, 44px);   /* min 44 × 44 around the icon */
}
```

- Leave at least a few pixels between neighbouring hit areas so they don't overlap; if two would, space the icons apart.
- Check it in DevTools by giving `::before` a temporary outline.
- Apple asks for 44 × 44 pt and Material for 48 × 48 dp; WCAG 2.2 sets 24 × 24 CSS px as the bare minimum.

## Match icon stroke to text weight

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

**Check by eye, not by number.** The stroke should look as thick as the vertical strokes of the letters beside it. Bold, iOS-style labels can need a heavier line than the table suggests: an iPhone-style tab bar can need 2.4px strokes so the icons sit at the same weight as the bold text around them. Zoom in on a screenshot and compare the icon's line to a letter's stem.

## 100svh for full-screen heroes

`100vh` is taller than what you can see on a phone while the browser's address bar is showing, so the bottom of a hero gets cut off. `100dvh` fixes that but changes size every time the bar hides or shows, so the headline and button jump while the user scrolls. For a hero, use `svh` (the small viewport): it fits the screen with the bar showing and stays put when the bar hides.

```css
.hero {
  min-height: 100vh;    /* fallback for older browsers */
  min-height: 100svh;   /* fits with the address bar, never jumps */
}
```

Use `dvh` only for things that should track the live size, like a full-screen app shell or a bottom sheet, and `lvh` for a fixed background that should always cover the screen.

## Product shots on a white background

A product photo shot on white leaves a white box on tinted or coloured sections. `mix-blend-mode: multiply` makes the white disappear into the colour behind it.

```css
.product-tile { background: oklch(95% 0.02 80); }
.product-tile img { mix-blend-mode: multiply; }
```

Works best when the backdrop is light and the photo's background is pure or near white. Don't use it on dark sections (the product will darken) or on transparent PNGs (no need).

## Fewer alignment lines

**Looks like:** a section where the eyebrow, headline, body text and button all start on the same left edge. Each extra starting point (a centred button under left-aligned text, a card inset 4px further than its title) adds a line the eye has to track, and the layout feels loose.

**Rule of thumb:** count the distinct left edges in a section and get it down to one or two. Snap everything to the container's padding or to grid columns, and avoid one-off margins.

```css
.section { --edge: clamp(20px, 5vw, 64px); padding-inline: var(--edge); }
.section > * { margin-inline: 0; }            /* no stray indents */
.section .actions { justify-content: flex-start; } /* button sits on the text edge */
```

In review, draw vertical guides (DevTools grid/flex overlays, or a temporary `outline: 1px solid red` on children) and remove any edge that serves only one element.
