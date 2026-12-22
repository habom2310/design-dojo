# Launch checklist: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Five tokens: grey wireframe to finished screen

**Looks like:** a screen that still reads as a wireframe (grey boxes, gaps of 5, 13 and 19px, font sizes picked by eye, the same corner on every box, no depth) becomes a finished screen without adding a single element. Every value moves onto five small sets of tokens, applied in this order.

**Rule of thumb:** if a colour, gap, font size, corner radius or shadow isn't a token, it's a guess. Five sets cover almost all of them:

| # | Token set | The rule | Details in |
| --- | --- | --- | --- |
| 1 | Colour roles | Name colours by job, not hue: background, surface, text, muted text, primary (plus on-primary for text on it). Primary goes only on the main action and the newest data. | `color-and-palettes`, "60-30-10 instead of thirds", `dark-mode-and-theming`, "Lighter means closer" |
| 2 | Spacing on 4 | Every padding, margin and gap is a step of the 4px scale (4, 8, 12, 16, 24, 32, 48). Snap a 5 to 4, a 13 to 12, a 19 to 16 or 24. | `layout-and-spacing`, "Two steps up doubles the gap" and "About three gap sizes per screen" and "The 8 px grid check" |
| 3 | Type scale | At most five sizes from one base (11, 13, 16, 24, 36) instead of 12, 15, 18 and 26 picked one at a time. | `typography`, "A scale from one base size" |
| 4 | Nested radius | Outer radius = inner radius + the padding between them, so an 8px button inside 16px of padding sits in a 24px card. | `visual-polish-details`, "Concentric radius" |
| 5 | Two shadows | A small one for things resting on the page (cards) and a large one for things floating over it (menus, toasts, dragged rows). Nothing in between. | `color-and-palettes`, "Shadows tinted with the background" |

Colour comes first because it changes the most at once, and shadows last because depth only reads once the flat layout is right.

```css
:root {
  /* 1. colour roles (light; dark values in dark-mode-and-theming) */
  --surface-0: oklch(96.5% 0.004 270);   /* background */
  --surface-1: oklch(100% 0 0);          /* surface: cards, rows */
  --text-1:    oklch(22% 0.01 270);      /* text */
  --text-2:    oklch(50% 0.01 270);      /* muted text */
  --accent:    oklch(62% 0.13 180);      /* primary */
  --on-accent: oklch(20% 0.03 180);

  /* 2. spacing on 4 */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px; --space-8: 32px;

  /* 3. type scale from 16 */
  --text-base: 1rem;
  --text-up-1: calc(var(--text-base) * 1.5);      /* 24 */
  --text-down-1: calc(var(--text-base) / 1.2);    /* ~13 */
  --text-down-2: calc(var(--text-down-1) / 1.2);  /* ~11 */

  /* 4. nested radius: pick the inner one, add the padding */
  --radius-inner: 8px;
  --card-pad: var(--space-4);
  --radius-card: calc(var(--radius-inner) + var(--card-pad));   /* 24 */

  /* 5. two shadows */
  --shadow-1: 0 1px 2px rgb(0 0 0 / 0.06), 0 1px 1px rgb(0 0 0 / 0.04);
  --shadow-3: 0 12px 32px rgb(0 0 0 / 0.14);
}

body        { background: var(--surface-0); color: var(--text-1); font-size: var(--text-base); }
.card       { background: var(--surface-1); padding: var(--card-pad); border-radius: var(--radius-card); box-shadow: var(--shadow-1); display: grid; gap: var(--space-4); }
.card h2    { font-size: var(--text-up-1); }
.card .meta { font-size: var(--text-down-1); color: var(--text-2); }
.card .row,
.card button { border-radius: var(--radius-inner); padding: var(--space-3) var(--space-4); }
.btn-primary { background: var(--accent); color: var(--on-accent); }
.toast,
.menu       { box-shadow: var(--shadow-3); }
```

In a Tailwind project the same five sets live in `theme`: `colors` by role (`background`, `surface`, `foreground`, `muted`, `primary`), the default spacing scale with no arbitrary `p-[13px]`, the five-size `fontSize` from `typography`, two `borderRadius` values related by the padding, and two `boxShadow` values.

**Audit an existing screen:** paste the console check in [token-audit](token-audit.md) into the browser. It lists the font sizes and colours in use, nested boxes whose radius ignores the padding, and how many different shadows the page uses. For spacing, run the 8px grid check in `layout-and-spacing`, "The 8 px grid check", which also says which step each value should snap to. Fix the worst set first, in the order above.

## Share previews

**Looks like:** when the link is pasted into a group chat or shows up in Google, it has the site's real name, a one-line pitch and a picture. Without tags it shows the framework's default title ("Create Next App"), its boilerplate description and a grey placeholder.

**Rule of thumb:** every public page gets a real `<title>`, a description, Open Graph and Twitter tags, a 1200×630 preview image and a favicon. Remove the starter template's defaults.

```html
<title>Marée · Rooms by the sea</title>
<meta name="description" content="Twelve rooms, every one facing the sea.">
<link rel="canonical" href="https://example.com/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">

<meta property="og:type" content="website">
<meta property="og:site_name" content="Marée">
<meta property="og:title" content="Marée: rooms by the sea">
<meta property="og:description" content="Twelve rooms, every one facing the sea.">
<meta property="og:url" content="https://example.com/">
<meta property="og:image" content="https://example.com/og.jpg">  <!-- absolute URL, 1200×630 -->
<meta property="og:image:alt" content="Sunset over the bay from a Marée room">
<meta name="twitter:card" content="summary_large_image">
```

```js
// Next.js App Router: app/layout.tsx
export const metadata = {
  title: { default: 'Marée', template: '%s · Marée' },
  description: 'Twelve rooms, every one facing the sea.',
  openGraph: { images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};
```

Keep important content of the image away from the edges (chat apps crop it), and test the link in a real chat or a preview checker after deploying.

## Keep the focus ring

**Looks like:** pressing Tab moves a clear outline from field to field and button to button. A global `outline: none` (common in resets and generated CSS) leaves keyboard users with no idea where they are.

**Rule of thumb:** never remove focus outlines without a replacement. Style `:focus-visible` so the ring shows for keyboard use and stays hidden for mouse clicks.

```css
/* Delete any bare `outline: none` / `outline: 0` on :focus, then: */
:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--focus, oklch(60% 0.18 250));
  outline-offset: 2px;
}
```

The ring needs 3:1 contrast against what's around it (the field version, with colour values, is in `form-input-fields`). Check by tabbing through every page once, including menus and dialogs, and make sure focus never lands on something hidden.

## Nothing scrolls sideways

**Looks like:** on a phone the page only scrolls up and down. One long URL, code line, table or wide image makes the whole page wiggle left and right.

**Rule of thumb:** long unbroken strings wrap, wide things scroll inside their own box, and flex/grid children are allowed to shrink.

```css
html, body { overflow-x: clip; }        /* safety net only; fix the cause below */

p, li, td, a { overflow-wrap: anywhere; }   /* long URLs and IDs wrap */
img, video, iframe, svg { max-width: 100%; height: auto; }
pre, .table-wrap { overflow-x: auto; }      /* wide content scrolls in place */
.row > * { min-width: 0; }                  /* flex/grid children can shrink */
```

Find the culprit in the console:

```js
[...document.querySelectorAll('*')].filter(el => el.getBoundingClientRect().right > innerWidth + 1)
```

Test at 320px wide. Don't hide the problem with `overflow-x: hidden` on body alone; it can break `position: sticky`.

## Say urgency in words

**Looks like:** a billing card that reads "⚠ Past due" with a strong "Pay now" button, instead of "Due Aug 9" printed in red and a plain "Pay". People with colour blindness, or anyone glancing at a phone in sunlight, can't see that red means late.

**Rule of thumb:** every state that colour shows must also be said in text, and preferably with an icon. Make the action match the urgency.

```html
<p class="status status--danger">
  <svg aria-hidden="true" class="icon"><use href="#alert-triangle"/></svg>
  Past due since Aug 9
</p>
<button class="btn btn--primary">Pay now</button>
```

```css
.status { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
.status--danger { color: var(--danger); }
```

The same goes for form errors (said next to the field, see `form-input-fields`), required fields, chart series (add labels or patterns) and online/offline dots.
