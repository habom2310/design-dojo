---
name: oklch-color-and-dark-mode
description: Colour and theming rules - OKLCH palettes where every hue looks equally light, gradients "in oklch" that don't go muddy, see-through (alpha) borders, and a real dark mode (not light mode flipped) where closer layers are lighter - background, cards, then pop-ups and sheets, with Apple-style elevated colours inside dialogs. Use when choosing a palette, design tokens, a theme or dark mode, surface or elevation colours, gradients, or badge and chart colours, or when colours look uneven, muddy or flat. Not for animated colour effects (see hover-depth-effects).
---

# OKLCH colour and dark mode

---

## 1. Build palettes in OKLCH, not HSL

In HSL, "50% lightness" looks far brighter for yellow than for blue, so palettes built by changing only the hue look uneven. OKLCH is perceptual: the same `L` looks equally light whatever the hue.

`oklch(L C H)`:
- **L** lightness, 0%–100%.
- **C** chroma (colourfulness), roughly 0–0.37; most UI colours sit at 0.05–0.2.
- **H** hue angle, 0–360.

Keep L and C fixed and change only H to get a balanced set (tags, avatars, chart series):

```css
:root { --tone-l: 70%; --tone-c: 0.15; }
.tag { background: oklch(var(--tone-l) var(--tone-c) var(--h)); }
.tag.red    { --h: 25; }
.tag.amber  { --h: 75; }
.tag.green  { --h: 150; }
.tag.teal   { --h: 195; }
.tag.blue   { --h: 255; }
.tag.violet { --h: 300; }
```

A tonal scale for one brand hue: keep H, step L, and lower C near the very light and very dark ends (high chroma at extreme lightness falls out of gamut):

```css
:root {
  --brand-h: 260;
  --brand-50:  oklch(97% 0.02 var(--brand-h));
  --brand-100: oklch(93% 0.04 var(--brand-h));
  --brand-300: oklch(80% 0.10 var(--brand-h));
  --brand-500: oklch(62% 0.17 var(--brand-h));
  --brand-700: oklch(45% 0.14 var(--brand-h));
  --brand-900: oklch(28% 0.08 var(--brand-h));
}
```

Derive states with relative colour syntax instead of hand-picking:

```css
.btn:hover  { background: oklch(from var(--brand-500) calc(l - 0.06) c h); }
.btn:active { background: oklch(from var(--brand-500) calc(l - 0.1) c h); }
```

Check text contrast after choosing L; OKLCH makes it predictable (similar L means similar contrast) but does not guarantee WCAG ratios.

## 2. Interpolate gradients in OKLCH

By default gradients mix in sRGB, which drags complementary colours through grey. Add `in oklch`:

```css
.hero { background: linear-gradient(90deg in oklch, blue, orange); }
.ring { background: conic-gradient(in oklch, oklch(75% 0.18 300), oklch(80% 0.15 120), oklch(75% 0.18 300)); }
```

Use `in oklch longer hue` to go the long way round the colour wheel for rainbow-like sweeps. Also works in `color-mix(in oklch, a, b)`.

## 3. Alpha borders

Use a see-through border instead of a solid hex so it sits naturally on any background, including coloured or image cards.

```css
:root { --border: rgb(0 0 0 / 0.12); }
@media (prefers-color-scheme: dark) { :root { --border: rgb(255 255 255 / 0.12); } }
.card { border: 1px solid var(--border); }
```

The same idea works for dividers, input outlines and subtle hover backgrounds (`rgb(0 0 0 / 0.04)`).

## 4. Dark mode depth: lighter means closer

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

### Elevated context: the whole stack moves up when something opens on top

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

### Reference: Apple's iOS background layers

Handy when a design should feel at home next to iOS, or as a sanity check for your own steps. Base values are from Apple's published system colours; the elevated values are the ones commonly reported for iOS and match Apple's gray scale, so check Apple Design Resources if you need them exact.

| Role | Light | Dark, base | Dark, elevated |
| --- | --- | --- | --- |
| Background (`systemBackground`) | `#FFFFFF` | `#000000` | `#1C1C1E` |
| Cards / grouped content (`secondarySystemBackground`) | `#F2F2F7` | `#1C1C1E` | `#2C2C2E` |
| Content inside cards (`tertiarySystemBackground`) | `#FFFFFF` | `#2C2C2E` | `#3A3A3C` |

For grouped screens like iOS Settings the light theme flips the first two (`systemGroupedBackground` is `#F2F2F7` and the cards are white), while dark mode still steps from black to `#1C1C1E` to `#2C2C2E`. In the web tokens above, prefer a near-black page over pure `#000000` unless you are targeting OLED and true-black on purpose.

### Checklist for a dark theme

- Page darkest, cards lighter, pop-ups lightest; never the same grey for two layers that overlap.
- Anything opened on top switches to the elevated set.
- Borders are light alpha (`rgb(255 255 255 / 0.08–0.12)`), not dark lines.
- Text still meets contrast on the lightest surface, not only on the page.
- Test with the overlay open over a busy screen; if the sheet blends in, raise its step before adding shadow.

---

## Sources and confidence

Charles Liu, *"10 Niche Design Hacks (In under 50 seconds)"*: https://www.facebook.com/share/r/1CuFzCVHUr/ — tips 2 (alpha borders), 3 (OKLCH palettes), 4 (OKLCH gradients) and 8 (dark mode depth). Tip names were seen in the reel's on-screen list and the rules and CSS come from the creator's own caption. The tonal scale, relative-colour states and surface tokens above are this plugin's expansion of those rules.

Charles Liu, *dark mode layers reel* ("is your dark mode just your light mode flipped?", IB: Dan Liu): https://www.facebook.com/share/r/19H14ADfyG/ — the three-layer rule (backgrounds darkest, cards lighter, pop-ups and sheets brighter so they read as closer) and the point that dark mode isn't an inversion. Seen in the reel's demo (an iOS Settings screen switching between Background, Cards and Pop-ups) and on-screen captions; the creator's caption confirms it. The Apple colour values were behind a "comment for the prompt" offer, so they come from Apple's Human Interface Guidelines instead (base and elevated sets: https://developer.apple.com/design/human-interface-guidelines/dark-mode). The light-mode tokens, elevated CSS and checklist are this plugin's expansion.
