---
name: launch-checklist
description: Pre-publish polish audit for a website or a mobile/tablet app - social share previews (title, description, Open Graph image), visible keyboard focus rings, no sideways scrolling on phones (long URLs and wide content wrap), status and urgency said in words and icons rather than red alone, a 17-point checklist that points to the fixes in the other design-dojo skills, and extra checks for apps (smallest and largest screens, text size, safe areas, screen readers). Use when asked to review, QA or polish a site or app before launch, release or publishing, or to make a vibe-coded or AI-built UI look less generated. Not for building one component (use the matching skill).
---

# Launch checklist

The last pass before a site goes public. Most of what makes a quickly built site look "generated" is a dozen small misses, and each one has a one-line fix. Run the checklist at the end of this skill over every page, fix what fails, and use the sections below for the four checks that aren't covered by another skill.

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

The ring needs 3:1 contrast against what's around it. Check by tabbing through every page once, including menus and dialogs, and make sure focus never lands on something hidden.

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

The same goes for form errors (say what's wrong next to the field), required fields, chart series (add labels or patterns) and online/offline dots.

---

## The 17-point pre-publish pass

Run every item over each page. The skill in brackets has the fix.

1. Each section starts on one or two left edges, not five. (`visual-polish-details`)
2. Real title, description and preview image when the link is shared. (this skill)
3. Animations run smoothly; video loops are 24 fps or more. (`motion-principles`)
4. All greys come from one hue. (`oklch-color-and-dark-mode`)
5. No button label wraps onto two lines. (`visual-polish-details`)
6. Gradient fades and scrims have no hard line. (`oklch-color-and-dark-mode`)
7. Codes, keys and IDs use slashed zeros. (`visual-polish-details`)
8. Overlapping items fade as a group. (`motion-principles`)
9. Active highlights stick out; the text stays on its edge. (`visual-polish-details`)
10. Every colour, including success and error, comes from the design system. (`oklch-color-and-dark-mode`)
11. Tabbing shows a visible focus ring everywhere. (this skill)
12. Nothing scrolls sideways at 320px. (this skill)
13. No thin weights on small text. (`visual-polish-details`)
14. Urgent states are said in words and icons, not only in red. (this skill)
15. Full-screen heroes use `100svh`. (`visual-polish-details`)
16. Shadows on coloured surfaces are tinted, not grey. (`oklch-color-and-dark-mode`)
17. Quote marks hang outside the text edge. (`visual-polish-details`)

On a landing page or an app's welcome screen, also run the ten hero checks in `landing-page-sections` (eyebrow badge, borders, status dots, one primary action, spacing, backdrop, grain, live product shot, entrance order, parallax).

When reporting an audit, list only what fails, each with the page, the element and the one-line fix.

## Mobile and tablet notes

Most of the 17 points apply to apps too (alignment, greys, wrapping buttons, red-only urgency, smooth motion). For an app release, add these checks:

- **Screen sizes:** the smallest phone you support (iPhone SE class, 320–375 pt wide), the largest phone, and a tablet in portrait, landscape and split screen. Nothing clips, nothing scrolls sideways.
- **Text size:** the largest Dynamic Type / font-scale setting. Labels wrap or the layout reflows; nothing is cut off with "…" that matters.
- **Safe areas:** no content under the notch, Dynamic Island, home indicator or Android gesture bar, in both orientations.
- **Screen readers:** every icon button has a label in VoiceOver and TalkBack, and the reading order follows the screen. This is the app version of the focus-ring check.
- **Touch targets:** 44×44 pt (iOS) and 48×48 dp (Android) at minimum.
- **Dark mode and reduced motion:** switch both on in system settings and walk through every screen.
- **The share preview's app twin:** app icon at every size, launch screen, and store screenshots that show the real UI, instead of Open Graph tags. A mobile web app still needs the tags plus `theme-color` and an `apple-touch-icon`.

---

## Sources and confidence

- Charles Liu, *"17 Design Polish Tips to Give Claude (Before you publish)"*: https://www.facebook.com/share/r/1A5gPBmDXP/
  - Seen directly: all 17 tip names in the reel's on-screen list, and before/after demos for tips 2 (a link preview showing "Create Next App" vs a real title, pitch and photo), 11 (tabbing through a form with no visible focus), 12 (a long Wikipedia URL that makes a phone page wiggle vs one that wraps) and 14 (a red "Due Aug 9" vs "⚠ Past due" with "Pay now").
  - From the platform's automatic summary: the full list of names in order.
  - The creator offers his own "polish skill" by comment; this skill was written independently from the reel, not from that file.

The build steps, numbers and code are this plugin's interpretation, meant as starting points.
