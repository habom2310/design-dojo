---
name: dark-mode-and-theming
description: Dark mode and light/dark theming for web and iOS, Android and Flutter apps - a dark theme is not the light theme flipped; closer layers are lighter (page, cards, pop-ups as three surface steps about 4% apart), Apple-style elevated colours inside sheets, dialogs and popovers, Apple's iOS background values for reference, light alpha borders, separate light and dark tokens, Material tonal surfaces, dynamic colour and system bars. Use when adding or reviewing dark mode, a theme switch, surface or elevation tokens, or when a dark screen looks flat, muddy or like inverted light mode. Not for picking brand colours, palettes, greys or accents (see color-and-palettes).
---

# Dark mode and theming

Palettes, greys and accents come from `color-and-palettes`; this skill is about how those colours stack into surfaces in a dark theme, and how light and dark versions are wired up.

---

## 1. Lighter means closer

A dark theme is not the light theme flipped. Inverting light mode turns white cards on a pale grey page into near-black cards on a near-white-turned-black page, and every layer ends up the same flat dark. Shadows barely show on dark backgrounds either, so a dark theme needs its own rule for depth: **the closer a layer sits to the user, the lighter its background.**

Think in three layers:

| Layer | Examples | Dark mode | Light mode |
| --- | --- | --- | --- |
| Background | page, app shell | darkest | light grey or white |
| Cards | grouped lists, panels, tiles | a step lighter | white, often with a soft shadow |
| Pop-ups | sheets, dialogs, menus, popovers, toasts | lightest | white with a stronger shadow |

Light mode shows depth mostly with shadow; dark mode shows it mostly with lightness. That's why the two themes need separate tokens rather than one inverted from the other.

```css
:root {
  /* light: depth from shadow */
  --surface-0: oklch(96.5% 0.004 270);   /* page, pale grey */
  --surface-1: oklch(100% 0 0);          /* cards, white */
  --surface-3: oklch(100% 0 0);          /* pop-ups, white */
  --shadow-1: 0 1px 2px rgb(0 0 0 / 0.06);
  --shadow-3: 0 12px 32px rgb(0 0 0 / 0.14);
  --border: rgb(0 0 0 / 0.08);
}
:root[data-theme="dark"] {
  /* dark: depth from lightness */
  --surface-0: oklch(18% 0.005 270);     /* page (about #141417) */
  --surface-1: oklch(22% 0.006 270);     /* cards */
  --surface-2: oklch(26% 0.007 270);     /* raised cards, sidebars */
  --surface-3: oklch(30% 0.008 270);     /* menus, popovers, dialogs, sheets */
  --shadow-1: none;
  --shadow-3: 0 12px 32px rgb(0 0 0 / 0.5);
  --border: rgb(255 255 255 / 0.10);
}
body    { background: var(--surface-0); }
.card   { background: var(--surface-1); border: 1px solid var(--border); box-shadow: var(--shadow-1); }
.menu,
.dialog,
.sheet  { background: var(--surface-3); box-shadow: var(--shadow-3); }
```

Keep a tiny, consistent chroma and hue in the greys (as above) so the dark theme feels intentional rather than flat black. Steps of about 4% L are visible without looking banded.

## 2. Elevated context: the whole stack moves up when something opens on top

Apple's dark mode uses two sets of background colours, *base* and *elevated*. When a sheet, popover or modal opens, everything inside it switches to the elevated set, so the sheet's own page, cards and inner fields all sit one step lighter than the screen behind it. The sheet reads as closer without needing a heavy shadow, and its inner cards still stand out from the sheet itself.

Do the same on the web by re-pointing the tokens inside any overlay. Components keep using `--surface-0/1/2`; the overlay changes what those mean:

```css
:root[data-theme="dark"] [data-elevated],
:root[data-theme="dark"] dialog,
:root[data-theme="dark"] [popover] {
  --surface-0: oklch(26% 0.007 270);  /* the sheet's own background */
  --surface-1: oklch(30% 0.008 270);  /* cards inside the sheet */
  --surface-2: oklch(34% 0.009 270);  /* fields and rows inside those cards */
}
dialog, [popover], .sheet { background: var(--surface-0); }
```

```html
<div class="sheet" data-elevated>
  <h2>Software update</h2>
  <div class="card">A new version is ready to install.</div>
</div>
```

Stacked overlays (a menu opened from inside a dialog) can nest another `[data-elevated]` step, but two levels is usually enough.

## 3. Reference: Apple's iOS background layers

Handy when a design should feel at home next to iOS, or as a sanity check for your own steps. Base values are from Apple's published system colours; the elevated values are the ones commonly reported for iOS and match Apple's gray scale, so check Apple Design Resources if you need them exact.

| Role | Light | Dark, base | Dark, elevated |
| --- | --- | --- | --- |
| Background (`systemBackground`) | `#FFFFFF` | `#000000` | `#1C1C1E` |
| Cards / grouped content (`secondarySystemBackground`) | `#F2F2F7` | `#1C1C1E` | `#2C2C2E` |
| Content inside cards (`tertiarySystemBackground`) | `#FFFFFF` | `#2C2C2E` | `#3A3A3C` |

For grouped screens like iOS Settings the light theme flips the first two (`systemGroupedBackground` is `#F2F2F7` and the cards are white), while dark mode still steps from black to `#1C1C1E` to `#2C2C2E`. In the web tokens above, prefer a near-black page over pure `#000000` unless you are targeting OLED and true-black on purpose.

## Checklist for a dark theme

- Page darkest, cards lighter, pop-ups lightest; never the same grey for two layers that overlap.
- Anything opened on top switches to the elevated set.
- Borders are light alpha (`rgb(255 255 255 / 0.08–0.12)`), not dark lines.
- Text still meets contrast on the lightest surface, not only on the page.
- Test with the overlay open over a busy screen; if the sheet blends in, raise its step before adding shadow.

---

## Mobile and tablet notes

- **Light and dark pairs:** give every token both appearances (asset catalog "Any / Dark", `darkColorScheme()` in Compose, `ThemeData` with `brightness: Brightness.dark` in Flutter) instead of computing dark mode at runtime.
- **Elevation in dark mode:** iOS lightens sheets and pop-ups through its elevated background colours; Material 3 uses tonal surface roles (`surfaceContainerLowest` to `surfaceContainerHighest`). Both follow section 1's rule that closer layers are lighter.
- **Dynamic colour:** Android 12+ can recolour Material apps from the wallpaper. Decide whether your brand accent opts out, and keep the 60-30-10 balance either way.
- **System bars:** match the status and navigation bars to the top and bottom surfaces. Mobile web: `<meta name="theme-color" content="#fff" media="(prefers-color-scheme: light)">` plus a dark one.
- **Test both themes:** switch dark mode on in system settings and walk through every screen, with a sheet or dialog open over a busy screen.
