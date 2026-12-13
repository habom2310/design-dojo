---
name: oklch-color-and-dark-mode
description: Colour and theming rules - build palettes in OKLCH so every hue looks equally light, interpolate gradients "in oklch" so they don't go grey and muddy, use see-through (alpha) borders that blend with any background, and show depth in dark mode with lighter surfaces instead of shadows. Use when choosing or generating a colour palette, design tokens, CSS variables, a theme or dark mode, gradients, tag/badge/chart colours, or when colours look uneven, muddy or flat. Not for animated colour effects (see hover-depth-effects).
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

## 4. Dark mode depth: lighter means higher

Shadows barely show on dark backgrounds, so show elevation with lighter surfaces instead. The higher a layer sits, the lighter it is.

```css
:root[data-theme="dark"] {
  --surface-0: oklch(18% 0.005 270);  /* page (≈ #141417) */
  --surface-1: oklch(22% 0.006 270);  /* cards */
  --surface-2: oklch(26% 0.007 270);  /* raised cards, sidebars */
  --surface-3: oklch(30% 0.008 270);  /* menus, popovers, dialogs */
  --border: rgb(255 255 255 / 0.10);
}
body    { background: var(--surface-0); }
.card   { background: var(--surface-1); border: 1px solid var(--border); }
.menu,
.dialog { background: var(--surface-3); }
```

Keep a tiny, consistent chroma and hue in the greys (as above) so the dark theme feels intentional rather than flat black. Steps of about 4% L are visible without looking banded. Keep a soft shadow on top layers if you like, but don't rely on it.

---

## Sources and confidence

Charles Liu, *"10 Niche Design Hacks (In under 50 seconds)"*: https://www.facebook.com/share/r/1CuFzCVHUr/ — tips 2 (alpha borders), 3 (OKLCH palettes), 4 (OKLCH gradients) and 8 (dark mode depth). Tip names were seen in the reel's on-screen list and the rules and CSS come from the creator's own caption. The tonal scale, relative-colour states and surface tokens above are this plugin's expansion of those rules.
