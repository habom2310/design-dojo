# Shade ramps: one hue, five shades

From Charles Liu's reel *"Design rule in 10 seconds"* (see Sources in `SKILL.md`). Load this file when someone needs light-to-dark shades of one brand colour (button fills, selected rows, chips, badges), or when a set of blues, greens or any one colour "look fine alone but off together".

## The rule

**Looks like:** a sidebar where the Compose button, the selected row and a chip are all light blue, yet the screen feels slightly wrong. Each blue is fine on its own; together they clash, because one leans green and another leans violet.

**Rule of thumb:** every shade of one colour family keeps the **same hue**. Only lightness steps, and chroma follows it in a fixed step. If two shades of "the same" colour differ in OKLCH hue by more than a few degrees, pick one hue and redraw the other.

## The shade formula from the reel

The reel shows it as a card titled "Shade formula (OKLCH)":

| Shade | L | C | H |
| --- | --- | --- | --- |
| 1 (lightest) | 0.930 | start | 235° |
| 2 | 0.827 | start + 0.02 | 235° |
| 3 | 0.724 | start + 0.04 | 235° |
| 4 | 0.621 | start + 0.06 | 235° |
| 5 (darkest) | 0.518 | start + 0.08 | 235° |

- **Hue:** 235°, "keep this consistent!"
- **Lightness:** −0.103 between shades.
- **Chroma:** +0.02 with each darker shade.

The card doesn't print the starting chroma. A start of **0.03** reproduces the swatches in the reel closely and keeps all five inside sRGB, so it is used below (this plugin's estimate, not the creator's number).

```css
:root {
  --ramp-h: 235;        /* your brand hue; the only number to change */
  --ramp-c0: 0.03;      /* chroma of the lightest shade */
  --ramp-1: oklch(0.930 calc(var(--ramp-c0) + 0.00) var(--ramp-h)); /* ≈ #D6ECF9 */
  --ramp-2: oklch(0.827 calc(var(--ramp-c0) + 0.02) var(--ramp-h)); /* ≈ #A8CCE3 */
  --ramp-3: oklch(0.724 calc(var(--ramp-c0) + 0.04) var(--ramp-h)); /* ≈ #7AADCC */
  --ramp-4: oklch(0.621 calc(var(--ramp-c0) + 0.06) var(--ramp-h)); /* ≈ #4B8FB5 */
  --ramp-5: oklch(0.518 calc(var(--ramp-c0) + 0.08) var(--ramp-h)); /* ≈ #00719E */
}

/* One family, used together without clashing */
.compose      { background: var(--ramp-1); color: var(--ramp-5); }
.nav-item[aria-current="page"] { background: var(--ramp-2); }
.badge        { background: var(--ramp-5); color: white; }
```

Hex values are converted here and rounded. They are for exporting to tools and apps, not for editing; change `--ramp-h` and the ramp follows.

### Why chroma rises as it darkens

A very light colour can't hold much chroma before it looks fluorescent or leaves the screen's gamut, and a mid colour looks grey without it. Adding about 0.02 per step keeps the five shades looking equally "blue". This ramp stops at L 0.52, the middle of the scale. If you extend it toward near-black (L 0.30 and below), let chroma fall again, as in the tonal scale in `SKILL.md` section 1.

### Contrast of the five shades (hue 235, start 0.03)

| Shade | vs white | vs black | Good for |
| --- | --- | --- | --- |
| 1 | 1.2:1 | 17:1 | tinted backgrounds, selected rows, chips with dark text |
| 2 | 1.7:1 | 12:1 | hover or pressed fills, borders on shade 1 |
| 3 | 2.4:1 | 8.7:1 | decorative fills, icons on white (not text) |
| 4 | 3.6:1 | 5.9:1 | large text or icons on white, dark text on top |
| 5 | 5.5:1 | 3.9:1 | text and buttons with white text (passes 4.5:1) |

Other hues land close to these numbers because OKLCH lightness is perceptual, but always re-check: the WCAG contrast formula doesn't follow OKLCH exactly, so the same L can score a little differently by hue.

## Find the shade that's off

Convert every colour in the family to OKLCH and compare H. In the browser console:

```js
// Paste the colours you use for one family; prints L, C, H for each.
function hexToOklch(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  const H = (Math.atan2(B, A) * 180 / Math.PI + 360) % 360;
  return { hex, L: +L.toFixed(3), C: +Math.hypot(A, B).toFixed(3), H: Math.round(H) };
}
console.table(['#D6ECF9', '#A8CCE3', '#00719E'].map(hexToOklch));
```

Hues within about 5° of each other read as one family. A shade 15° or more away is the one that looks off; very light or very grey shades (C under about 0.02) can wander more, because their hue barely shows.

## Ask Claude for a ramp

The creator's tip is to hand the formula over as is. A prompt that works:

> Make 5 shades of my brand colour in OKLCH. Keep hue at 235. Start at L 0.930 and lower L by 0.103 per shade. Start chroma at 0.03 and raise it by 0.02 per darker shade. Give CSS variables and hex, and the contrast of each against white.

## Mobile and tablet

- Generate the five values once in OKLCH, then ship hex (or Display P3) tokens: an Xcode asset catalog colour set per shade, `Color(0xFF00719E)` entries in a Compose theme object, or a Flutter `ThemeExtension`. Keep the OKLCH source next to them so a hue change regenerates all five.
- Material 3's own tonal palettes (tones 0 to 100) are built in a different colour space (HCT) and hold hue the same way. If you use Material's generated scheme, take its tones as your ramp instead of mixing them with a hand-made one.
- In dark mode, flip which end you use: shade 5 and darker become the fills, shade 1 and 2 become text or icons on them. Keep the same hue.
