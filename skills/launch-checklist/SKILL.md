---
name: launch-checklist
description: Polish pass and pre-publish audit for a website or a mobile/tablet app - five design tokens that turn a grey wireframe or AI-built screen into a finished one (colour roles, 4px spacing, type scale, nested radius, two shadows) with a console audit for off-token values, share previews (title, description, Open Graph image), visible focus rings, no sideways scroll on phones, urgency in words not only red, a 17-point checklist pointing to the fixes in other design-dojo skills, and app release checks (screen sizes, text size, safe areas, screen readers). Use when setting up or auditing design tokens, or reviewing, QA-ing or polishing a site or app before launch, or when a UI looks like a wireframe or vibe-coded. Not for building one component (use the matching skill).
---

# Launch checklist

The last pass before a site goes public. Most of what makes a quickly built site look "generated" is a dozen small misses, and each one has a one-line fix. Run the checklist at the end of this skill over every page, fix what fails, and use the sections below for the checks that aren't covered by another skill, starting with the five-token pass for a screen that still looks like a wireframe.

---

## Five tokens: from grey wireframe to finished screen

**Looks like:** a screen that still reads as a wireframe (grey boxes, gaps of 5, 13 and 19px, font sizes picked by eye, the same corner on every box, no depth) becomes a finished screen without adding a single element. Every value moves onto five small sets of tokens, applied in this order.

**Rule of thumb:** if a colour, gap, font size, corner radius or shadow isn't a token, it's a guess. Five sets cover almost all of them:

| # | Token set | The rule | Details in |
| --- | --- | --- | --- |
| 1 | Colour roles | Name colours by job, not hue: background, surface, text, muted text, primary (plus on-primary for text on it). Primary goes only on the main action and the newest data. | `color-and-palettes` §8, `dark-mode-and-theming` §1 |
| 2 | Spacing on 4 | Every padding, margin and gap is a step of the 4px scale (4, 8, 12, 16, 24, 32, 48). Snap a 5 to 4, a 13 to 12, a 19 to 16 or 24. | `layout-and-spacing` §2, §6, §8 |
| 3 | Type scale | At most five sizes from one base (11, 13, 16, 24, 36) instead of 12, 15, 18 and 26 picked one at a time. | `typography` §1 |
| 4 | Nested radius | Outer radius = inner radius + the padding between them, so an 8px button inside 16px of padding sits in a 24px card. | `visual-polish-details` §1 |
| 5 | Two shadows | A small one for things resting on the page (cards) and a large one for things floating over it (menus, toasts, dragged rows). Nothing in between. | `color-and-palettes` §7 |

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

**Audit an existing screen:** paste the console check in [references/token-audit.md](references/token-audit.md) into the browser. It lists the font sizes and colours in use, nested boxes whose radius ignores the padding, and how many different shadows the page uses. For spacing, run the 8px grid check in `layout-and-spacing`, section 8, which also says which step each value should snap to. Fix the worst set first, in the order above.

Native apps map the five sets onto their theme: SwiftUI colour assets per role plus a spacing enum, text styles, `RoundedRectangle` radii and two shadow modifiers; Compose and Flutter `ColorScheme` roles (`surface`, `surfaceContainer`, `onSurface`, `onSurfaceVariant`, `primary`, `onPrimary`), a spacing object, `Typography` or `TextTheme`, `Shapes` and two elevations. The native snippets are in each skill named in the table.

---

## Share previews (meta tags and preview image)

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

## Say urgency in words, not only red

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

---

## The 17-point pre-publish pass

Run every item over each page. The skill in brackets has the fix.

1. Each section starts on one or two left edges, not five. (`visual-polish-details`)
2. Real title, description and preview image when the link is shared. (this skill)
3. Animations run smoothly; video loops are 24 fps or more. (`motion-principles`)
4. All greys come from one hue. (`color-and-palettes`)
5. No button label wraps onto two lines. (`visual-polish-details`)
6. Gradient fades and scrims have no hard line. (`color-and-palettes`)
7. Codes, keys and IDs use slashed zeros. (`visual-polish-details`)
8. Overlapping items fade as a group. (`motion-principles`)
9. Active highlights stick out; the text stays on its edge. (`visual-polish-details`)
10. Every colour (success and error included), gap, font size, radius and shadow comes from a token; the five-token audit finds the rest. (this skill, `color-and-palettes`)
11. Tabbing shows a visible focus ring everywhere. (this skill)
12. Nothing scrolls sideways at 320px. (this skill)
13. No thin weights on small text. (`visual-polish-details`)
14. Urgent states are said in words and icons, not only in red. (this skill)
15. Full-screen heroes use `100svh`. (`visual-polish-details`)
16. Shadows on coloured surfaces are tinted, not grey. (`color-and-palettes`)
17. Quote marks hang outside the text edge. (`visual-polish-details`)

On a landing page or an app's welcome screen, also run the thirteen checks in `landing-page-sections` (outcome headline, one real quote, feature cards that show the product, eyebrow badge, borders, status dots, one primary action, spacing, backdrop, grain, live product shot, entrance order, parallax).

When reporting an audit, list only what fails, each with the page, the element and the one-line fix.

## Mobile and tablet notes

Most of the 17 points apply to apps too (alignment, greys, wrapping buttons, red-only urgency, smooth motion). For an app release, add these checks:

- **Screen sizes:** the smallest phone you support (iPhone SE class, 320–375 pt wide), the largest phone, and a tablet in portrait, landscape and split screen. Nothing clips, nothing scrolls sideways.
- **Text size:** the largest Dynamic Type / font-scale setting. Labels wrap or the layout reflows; nothing is cut off with "…" that matters.
- **Safe areas:** no content under the notch, Dynamic Island, home indicator or Android gesture bar, in both orientations.
- **Screen readers:** every icon button has a label in VoiceOver and TalkBack, and the reading order follows the screen. This is the app version of the focus-ring check.
- **Touch targets:** 44×44 pt (iOS) and 48×48 dp (Android) at minimum (how to grow a small icon's hit area: `visual-polish-details`, section 17).
- **Dark mode and reduced motion:** switch both on in system settings and walk through every screen (dark surfaces: `dark-mode-and-theming`; reduced motion: `motion-principles`).
- **Tokens in apps:** the five-token pass applies as written; put the sets in the platform theme (colour assets or `ColorScheme`, text styles, shapes, two elevations) and check that type and spacing next to text still scale with the text size setting.
- **The share preview's app twin:** app icon at every size, launch screen, and store screenshots that show the real UI, instead of Open Graph tags. A mobile web app still needs the tags plus `theme-color` and an `apple-touch-icon`.
