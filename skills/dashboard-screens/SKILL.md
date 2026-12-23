---
name: dashboard-screens
description: Fix a dashboard, admin home or analytics screen that looks AI-generated, on web and in iOS, Android and Flutter apps - no gradient headers or filled area charts, one flat accent and a plain line chart, no coloured icon tiles beside KPI numbers, one primary metric with smaller secondary ones instead of four equal stat cards, and hairline cards with a shadow only on open menus, with corner radius by size (12, 8, 6px). Use when building, reviewing or unslopping a dashboard, KPI or stat cards, an overview or reports page. Not for palettes (see color-and-palettes), tables (see data-tables), phone-width fixes (see small-screen-layouts) or marketing pages (see landing-page-sections).
---

# Dashboard screens

Generated dashboards share a look: a purple header, four equal cards with a coloured icon each, a glowing chart and a shadow under everything. None of it tells people what changed or what to look at first. Each pattern here takes one of those habits away, so the numbers do the talking.

Palettes and accents come from `color-and-palettes`, sizes from `typography` and gaps from `layout-and-spacing`. A table on the same screen follows `data-tables`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Fix a generic dashboard, one habit at a time

> If every part is decorated, no number stands out.

**Key insights**

- **Flatten** the gradients on the header, the button and the chart.
- **Remove** the coloured icon tiles and make the figures bigger.
- **Rank** the figures: one leads, the rest support it.
- **Ground** the cards, so only things that open above the page cast a shadow.

**Do**

- Work in that order. Colour is the loudest habit, and depth only reads once the layout is calm.
- Look again after each fix, and stop when the main figure is the first thing you see.

**Don't**

- Add an effect to make up for a screen that says nothing.
- Copy another product's dashboard. Which figure leads depends on what people do here.

**Web:** each fix has its own rule further down, with code under the same heading.

**Phone:** the same habits show up in app home screens, and they cost more there because less fits.

## One flat accent, a plain line chart

> A gradient on a header, a button and a chart says nothing three times.

**Key insights**

- Put the accent on **one flat thing**: the main action. The header goes back to the page's own surface.
- A chart with one series doesn't need a colour. Draw it as a **plain line in the text colour**.
- The glow under the line isn't data. It suggests an amount that nobody can read off.
- A gradient earns its place when it shows something, like a scale from low to high.

**Do**

- Keep the grid lines faint, and label the start and the end of the range.
- Bring in a second colour when there's a second series to tell apart.

**Don't**

- Reuse the brand gradient as decoration inside the product.
- Colour the chart and the button the same, or the chart looks like something to press.

**Web:** `fill: none` on the line and one stroke token for every chart.

**Phone:** turn off the area fill in the chart library, and let the system button style carry the accent.

## The number is the hero, not its icon

> Four coloured tiles make people look at the icons and miss the figures.

**Key insights**

- A wallet beside "Revenue" repeats the label. The tile is often the **brightest thing on the card**.
- Without it, the label can go **small and muted** and the figure takes the space.
- Four unrelated colours for four figures also hint at a code that doesn't exist.

**Do**

- Set the label at about 13px in the secondary text colour, and the figure at 25px or more.
- Keep an icon where it tells things apart faster than words, like payment types in a list.

**Don't**

- Give each metric its own colour because the row looks plain.
- Turn all the tiles grey and keep them. They still take the space the figure needs.

**Web:** label first in the markup, then the figure, so a screen reader hears them in that order.

**Phone:** in a narrow card the tile takes a third of the width, so removing it is what keeps the figure on one line.

## One primary figure, three secondary

> Four cards of the same size say that nothing matters most.

**Key insights**

- Pick the figure people open the screen for, and make it at least **1.5x** the size of the others.
- Give it the **extra room and the detail**: what it's compared with, and what it's made of.
- The others stack beside it, each on one line, with the change on the right.
- The same green badge on every card stops meaning anything.

**Do**

- Say the comparison in words once, on the main card: "+8.4% from last month".
- Split the main figure into its parts under a hairline, and make sure they add up to it.

**Don't**

- Let a row of equal columns decide the layout.
- Promote two figures. If both are large, neither leads.

**Web:** a two-column grid where the main card spans every row of the second column.

**Phone:** the main card takes the full width, and the others become short rows under it.

## Shadow only on what floats

> When every card has a shadow, an open menu has no way to look closer.

**Key insights**

- Cards sit **on** the page. A hairline border and a flat surface are enough to hold them.
- Save the shadow for what opens **above** the page: a menu, a popover, a dialog, a dragged card.
- One radius on everything has the same problem. Go by size: about **12px** for cards, **8px** for buttons and fields, **6px** for badges.
- The order matters more than the exact numbers: the smaller the thing, the smaller the corner.

**Do**

- Use one shadow token for everything that floats.
- Make the floating layer a step lighter in dark mode, where a shadow barely shows.

**Don't**

- Combine a border, a shadow and a tinted fill on the same card.
- Lift cards on hover when clicking them does nothing.

**Web:** three radius tokens and one shadow token cover the whole screen.

**Phone:** use the outlined card, and leave the menu to the system. It brings its own shadow.
