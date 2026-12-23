# Dashboard screens: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings. The snippets build on one screen, so they can be used together.

## Shared setup

```css
:root {
  --surface: #fff;
  --ink: oklch(20% 0.02 265);
  --ink-2: oklch(45% 0.015 265);        /* labels, axis text */
  --line: rgb(0 0 0 / 0.1);             /* hairlines */
  --accent: oklch(52% 0.14 200);        /* the main action, nothing else */
  --on-accent: #fff;

  --radius-lg: 12px;                    /* cards, menus */
  --radius-md: 8px;                     /* buttons, fields */
  --radius-sm: 6px;                     /* badges, chips */
  --shadow-float: 0 12px 32px rgb(0 0 0 / 0.14);
}
```

If the project already has colour, type or spacing tokens, map to those instead of adding a second set.

## Fix a generic dashboard, one habit at a time

**Looks like:** the same screen before and after. Before: a purple header, four matching cards with coloured icons and green badges, a glowing chart, shadows everywhere. After: a plain header with one coloured button, one large figure with its parts, three small ones beside it, and a thin line for a chart. Every number is the same.

**Rule of thumb:** four passes, loudest habit first.

| Pass | Search the code for | Change it to |
| --- | --- | --- |
| Colour | `linear-gradient`, `bg-gradient-to-`, `<linearGradient>` | a surface token, one flat accent, a plain stroke |
| Icons | an icon in a coloured, rounded box next to a figure | nothing; a larger figure |
| Rank | `repeat(4, 1fr)`, `grid-cols-4`, one card component used four times | one main card and three small ones |
| Depth | `box-shadow`, `shadow-lg`, the same `rounded-2xl` on everything | a hairline border, radius by size |

This finds most of them in one go:

```js
// Paste into the console on the dashboard.
const all = [...document.querySelectorAll('body *')].filter(el => el.checkVisibility());
const style = el => getComputedStyle(el);
console.table({
  gradients: all.filter(el => style(el).backgroundImage.includes('gradient')).length,
  shadows: all.filter(el => style(el).boxShadow !== 'none').length,
  radii: new Set(all.map(el => style(el).borderRadius).filter(r => r !== '0px')).size,
});
```

Aim for no gradients, no shadows while nothing is open, and three or four radii (a round avatar counts as one). A design system that draws borders with `box-shadow` will show up in the count too, so look at what it lists before changing it.

## One flat accent, a plain line chart

**Looks like:** the header is the same colour as the page, with a hairline under it. "New class" is the only coloured thing on the screen. The chart is a thin dark line on faint grid lines.

**Rule of thumb:** one flat accent, on the main action. A single series is drawn in the text colour with no fill.

```css
.dash-head { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--line); }
.dash-head h1 { margin-inline-end: auto; font-size: 1.25rem; }
.button-main { background: var(--accent); color: var(--on-accent); border: 0; border-radius: var(--radius-md); padding: 10px 14px; font-weight: 600; }

.chart { display: block; width: 100%; height: 140px; overflow: visible; }
.chart .grid { stroke: var(--line); }
.chart .line { fill: none; stroke: var(--ink); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round; }
.chart :is(.grid, .line) { vector-effect: non-scaling-stroke; }
```

```html
<figure>
  <figcaption>Daily bookings</figcaption>
  <svg class="chart" viewBox="0 0 300 100" preserveAspectRatio="none" role="img"
       aria-label="Daily bookings, up from 940 dollars on June 1 to 1,610 dollars on June 30">
    <path class="grid" d="M0 25H300M0 50H300M0 75H300" />
    <path class="line" d="M0 78L30 70L60 74L90 58L120 62L150 48L180 52L210 36L240 41L270 27L300 18" />
  </svg>
  <div class="axis"><span>Jun 1</span><span>Jun 30</span></div>
</figure>
```

```jsx
// Recharts: Line in place of Area, no <defs> with a gradient
<LineChart data={days}>
  <CartesianGrid vertical={false} stroke="var(--line)" />
  <XAxis dataKey="day" tickLine={false} axisLine={false} interval="preserveStartEnd" />
  <Line type="linear" dataKey="total" stroke="var(--ink)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
  <Tooltip />
</LineChart>
```

- **Two or more series:** give the one that matters the ink or accent colour and the others a grey, then label each line at its end instead of in a legend.
- **When a fill is right:** stacked areas, where the height of each band is the value. Use flat fills.
- **Smooth curves** can dip below a real low or rise above a real high. Straight segments show what happened.
- Gradients that do carry meaning, like a heat scale, are mixed as in `color-and-palettes`, under "Gradients mixed in OKLCH".

## The number is the hero, not its icon

**Looks like:** the card holds two lines. "Bookings" is small and grey, and "$36,480" under it is the largest text around. The space the icon used to take is empty.

**Rule of thumb:** label about 13px in the secondary colour, figure at least 25px. If the label already says it, the icon goes.

```html
<dl class="kpis">
  <div class="kpi">
    <dt>Bookings</dt>
    <dd class="kpi-value">$36,480</dd>
    <dd class="kpi-change">+8.4%</dd>
  </div>
</dl>
```

```css
.kpi { padding: 16px; }
.kpi dt { font-size: 0.8125rem; color: var(--ink-2); }
.kpi dd { margin: 0; }
.kpi-value { font-size: 1.5625rem; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
```

- Keep the label close to the figure (about 4px) and the change a little further away, so the first two read as one thing.
- A figure that has to fit a phone card gets its size cap from `small-screen-layouts`, under "Big numbers stay on one line".
- If the team wants to keep icons, put a small one in the label's own colour in front of the label, with no box behind it.

## One primary figure, three secondary

**Looks like:** the bookings card fills the left side, with a large figure, "+8.4% from last month" and two smaller amounts under a hairline (classes and workshops). New members, returning and cancelled are three short cards stacked on the right.

**Rule of thumb:** the main figure is two steps up the type scale from the others (39px beside 25px), and its card is as tall as all of theirs together.

```html
<dl class="kpis ranked">
  <div class="kpi kpi-main">
    <dt>Bookings</dt>
    <dd class="kpi-value">$36,480</dd>
    <dd class="kpi-change">+8.4% from last month</dd>
    <dd class="kpi-parts"><span>Classes <b>$29,150</b></span><span>Workshops <b>$7,330</b></span></dd>
  </div>
  <div class="kpi"><dt>New members</dt><dd class="kpi-value">214</dd><dd class="kpi-change">+3.1%</dd></div>
  <div class="kpi"><dt>Returning</dt><dd class="kpi-value">61%</dd><dd class="kpi-change">+1.8 pts</dd></div>
  <div class="kpi"><dt>Cancelled</dt><dd class="kpi-value">2.6%</dd><dd class="kpi-change">-0.4 pts</dd></div>
</dl>
```

```css
.overview { container-type: inline-size; }          /* the box around .kpis */
.ranked { display: grid; gap: 12px; margin: 0; }

.ranked .kpi { display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px; }
.ranked .kpi-value { grid-column: 1; }
.ranked .kpi-change { grid-column: 2; grid-row: 1 / span 2; }

.ranked .kpi-main { display: block; padding: 24px; }
.ranked .kpi-main .kpi-value { font-size: 2.4375rem; }
.kpi-parts { display: flex; gap: 24px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--line); }
.kpi-parts b { display: block; font-variant-numeric: tabular-nums; }

@container (min-width: 560px) {
  .ranked { grid-template-columns: 3fr 2fr; }
  .ranked .kpi-main { grid-row: 1 / span 3; }
}
```

- **Which one leads?** Ask what someone would do differently after reading it. A total that only ever goes up is rarely the answer.
- **A fall can be good news.** Colour a change by whether it helps, not by its sign: fewer cancellations is green. Keep the sign or an arrow, so it doesn't rest on colour alone (see "Semantic colours with a shape too" in `color-and-palettes`).
- **More than four figures?** Keep one leader and three beside it, and move the rest to the page they belong to.
- More room around the leader helps as much as size. That rule is in `layout-and-spacing`, under "Most room for the main element".

## Shadow only on what floats

**Looks like:** cards are flat, each with a thin border. Open the "more" menu on the chart and it's the only thing with a shadow, so it clearly sits above the rest. Corners get tighter as things get smaller.

**Rule of thumb:** resting on the page, a hairline. Opening above it, the shadow. Radius 12, 8, 6 by size.

```css
.kpi, .panel { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-lg); }
.field, button { border-radius: var(--radius-md); }
.badge { border-radius: var(--radius-sm); padding: 2px 6px; }

.menu {
  margin: 0; padding: 4px;
  background: var(--surface); border: 1px solid var(--line);
  border-radius: var(--radius-lg); box-shadow: var(--shadow-float);
}
.menu button { border-radius: var(--radius-md); }   /* 12 minus the 4px padding */
```

```html
<button type="button" popovertarget="chart-menu" aria-label="Chart options">…</button>
<div class="menu" id="chart-menu" popover>
  <button type="button">Export</button>
  <button type="button">Compare</button>
</div>
```

`popover` opens in the top layer, closes with Escape or a click outside, and sits in the corner of the screen until you place it. Put it beside its button with anchor positioning or a small library.

- **Side by side, go by size. Nested, subtract:** a box inside a box follows "Concentric radius" in `visual-polish-details`.
- **Dark mode:** the border does the work for cards. Give the menu the next surface step up, as in `dark-mode-and-theming`.
- **A brand with rounder shapes** can use 20, 12 and 8. Keep the order and keep it to three.
- **A sticky header** floats only once something has scrolled under it, so show its hairline or shadow from then on.
