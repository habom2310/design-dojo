---
name: typography
description: Type system rules for web and iOS, Android and Flutter apps - a type scale from one base size instead of guessed font sizes (16px body, ×1.5 up to 24 and 36, ÷1.2 down to 13 and 11), font-size tokens and text styles per role (heading, subheading, body, meta, caption), and line height that tightens as text grows (headlines 110%, subheadings 130%, body 160%). Use when choosing font sizes, setting up a type ramp or text styles, fixing a flat text hierarchy, or setting line-height, leading or line spacing on web or in apps. Not for letter spacing, line breaks, thin small text or slashed zeros (see visual-polish-details), or composing a hero (see landing-page-sections).
---

# Typography

Most text looks off because the sizes were guessed one by one: 20, 18, 16, 15, 14, each a pixel or two from the next, so nothing reads as a clear level. A type scale fixes that with one base size and two ratios, and a matching line height for each size. Small type details (tracking, line breaks, weights) live in `visual-polish-details`; colours come from `oklch-color-and-dark-mode`.

---

## 1. Build the scale from one base size

**Looks like:** a recipe card ("Weeknight", "Leek and white bean soup", "Save your parmesan rinds", "Makes 6 bowls", then the method). With guessed sizes (20, 18, 16, 15, 14) the title, subtitle and body blur together. With the scale (36, 24, 16, 13, 11) each line sits at an obvious level and the card looks balanced.

**Rule of thumb:** pick the base (body) size first, usually 16px. Go **up by multiplying by 1.5** and **down by dividing by 1.2**, rounding to whole pixels:

| Step | Maths | Size | Typical role |
| --- | --- | --- | --- |
| +2 | 16 × 1.5 × 1.5 | 36 | Page title, h1 |
| +1 | 16 × 1.5 | 24 | Section heading, h2, card title |
| base | 16 | 16 | Body text |
| −1 | 16 ÷ 1.2 | 13 | Meta, secondary text ("Makes 6 bowls") |
| −2 | 16 ÷ 1.2 ÷ 1.2 | 11 | Captions, labels, eyebrows ("WEEKNIGHT") |

The steps up are bigger than the steps down on purpose: headings need a clear jump to read as headings, while small text runs out of room fast (11px is already the floor for most UI). Need a bigger display size for a hero? Go one more step up: 36 × 1.5 = 54.

Five sizes are the whole palette. When you want another level, change weight or colour at an existing size instead of adding a 15px or a 20px.

```css
:root {
  --text-base: 1rem;                          /* 16px; rem so browser text settings scale it */
  --text-up-1: calc(var(--text-base) * 1.5);  /* 24px */
  --text-up-2: calc(var(--text-up-1) * 1.5);  /* 36px */
  --text-up-3: calc(var(--text-up-2) * 1.5);  /* 54px, hero only */
  --text-down-1: calc(var(--text-base) / 1.2);    /* ~13px */
  --text-down-2: calc(var(--text-down-1) / 1.2);  /* ~11px */
}

h1        { font-size: var(--text-up-2); }
h2        { font-size: var(--text-up-1); }
body, p   { font-size: var(--text-base); }
.meta     { font-size: var(--text-down-1); }
.caption,
.eyebrow  { font-size: var(--text-down-2); }
```

```js
// Tailwind: replace the default ramp so only scale sizes exist
// tailwind.config.js
export default {
  theme: {
    fontSize: {
      xs: ['0.6875rem', { lineHeight: '1.5' }],   // 11
      sm: ['0.8125rem', { lineHeight: '1.5' }],   // 13
      base: ['1rem', { lineHeight: '1.6' }],      // 16
      xl: ['1.5rem', { lineHeight: '1.3' }],      // 24
      '3xl': ['2.25rem', { lineHeight: '1.1' }],  // 36
      '5xl': ['3.375rem', { lineHeight: '1.1' }], // 54
    },
  },
};
```

On small phones a 54px hero can be too wide; let only the top step shrink with the screen and keep the rest fixed:

```css
.hero h1 { font-size: clamp(var(--text-up-2), 8vw, var(--text-up-3)); }  /* 36 → 54 */
```

Accessibility: set sizes in `rem` (web), points with Dynamic Type (iOS) or `sp` (Android) so people's text size settings still work, and keep 11px for short labels only, never for sentences.

---

## 2. Bigger text, tighter line height

**Looks like:** a two-line headline whose lines sit snugly together, and body paragraphs with room to breathe. With one line height everywhere, headlines look gappy and loose, or body text looks cramped.

**Rule of thumb:** once the sizes are set, line height goes down as size goes up:

| Text | Line height |
| --- | --- |
| Headlines (36px and up) | 110% (1.1) |
| Subheadings (around 24px) | 130% (1.3) |
| Body (16px) | 160% (1.6) |
| Small text (13 and 11px) | about 150% (1.5); one-line labels can go to 1.3 |

Use unitless values in CSS so the ratio follows the font size of each element.

```css
h1, .display { font-size: var(--text-up-2); line-height: 1.1; }
h2, h3       { font-size: var(--text-up-1); line-height: 1.3; }
body         { font-size: var(--text-base); line-height: 1.6; }
.meta, .caption { line-height: 1.5; }
```

Very large display type (a hero at 54px and up) can go even tighter, about 1.0–1.05; see `landing-page-sections` section 5.

Accessibility: WCAG asks that body text still works when people raise line height to 1.5 or more, so don't fix heights on text boxes; let them grow.

---

## Native apps

Same scale and line heights as text styles. Use the platform's text size scaling so the scale grows with the person's settings.

```swift
// SwiftUI: scale sizes that grow with Dynamic Type
extension Font {
    static let titleXL  = Font.custom("Inter", size: 36, relativeTo: .largeTitle)
    static let titleL   = Font.custom("Inter", size: 24, relativeTo: .title2)
    static let bodyBase = Font.custom("Inter", size: 16, relativeTo: .body)
    static let meta     = Font.custom("Inter", size: 13, relativeTo: .footnote)
    static let caption  = Font.custom("Inter", size: 11, relativeTo: .caption2)
}

// .lineSpacing adds space on top of the font's own line height (about 1.2× for most fonts),
// so for body at 1.6 add about 0.4× the size; headlines at 1.1 need none.
Text(method).font(.bodyBase).lineSpacing(6)
Text(title).font(.titleXL)
```

```kotlin
// Jetpack Compose: line height in em follows the font size
val AppTypography = Typography(
    headlineLarge  = TextStyle(fontSize = 36.sp, lineHeight = 1.1.em, fontWeight = FontWeight.SemiBold),
    titleLarge     = TextStyle(fontSize = 24.sp, lineHeight = 1.3.em, fontWeight = FontWeight.SemiBold),
    bodyLarge      = TextStyle(fontSize = 16.sp, lineHeight = 1.6.em),
    bodySmall      = TextStyle(fontSize = 13.sp, lineHeight = 1.5.em),
    labelSmall     = TextStyle(fontSize = 11.sp, lineHeight = 1.5.em),
)
MaterialTheme(typography = AppTypography) { /* … */ }
```

```dart
// Flutter: height is a multiple of fontSize
const textTheme = TextTheme(
  headlineLarge: TextStyle(fontSize: 36, height: 1.1, fontWeight: FontWeight.w600),
  titleLarge:    TextStyle(fontSize: 24, height: 1.3, fontWeight: FontWeight.w600),
  bodyLarge:     TextStyle(fontSize: 16, height: 1.6),
  bodySmall:     TextStyle(fontSize: 13, height: 1.5),
  labelSmall:    TextStyle(fontSize: 11, height: 1.5),
);
// MaterialApp(theme: ThemeData(textTheme: textTheme))
```

React Native takes `lineHeight` in points, not a ratio: multiply it yourself (`{ fontSize: 16, lineHeight: 26 }`).

---

## Mobile and tablet notes

- **Base size by platform:** iOS body text is 17 pt, so an iOS-only app can build the same scale from 17 (17 → 25.5 → 38; 17 ÷ 1.2 = 14, then 12). Android and the web use 16.
- **Smallest size:** don't go below 11 pt on iOS or 11 sp on Android, and use those only for short labels.
- **Text size settings:** tie every style to Dynamic Type (`relativeTo:`) or `sp` so the whole scale grows together; at the largest settings, let headings wrap rather than shrink.
- **Phones:** the top step is the one to rein in on narrow screens (clamp it, or use 36 instead of 54 for the main title).
- **Tablets:** keep the same scale; give body text a readable line length (see `visual-polish-details` for tablet line lengths) instead of making the text bigger.

---

## Sources and confidence

- Charles Liu, *"Type Scale Design Rule: Set Font Sizes and Line Height in 30 Seconds"* ("Design rule in 30 seconds", IB: Josh Puckett), Facebook reel: https://www.facebook.com/share/r/1MAcWm3nRu/
  - From the caption: stop guessing font sizes; once sizes are set, bigger text gets tighter line height: headlines 110%, subheadings 130%, body 160%.
  - From the automatic summary: one base size (16px body), larger sizes by multiplying by 1.5, smaller sizes by dividing by 1.2; the recipe card with headings at 24 and 36px and captions at 13 and 11px.
  - Seen in the video (played muted, in part): the guessed sizes 20, 18, 16, 15, 14 against the scale 36, 24, 16 (marked base), 13, 11, and the "Leek and white bean soup" recipe card before and after.
  - This plugin's own: the role table, the 54px hero step and clamp, line heights for small text, the CSS, Tailwind and native snippets, and the mobile notes.

The build steps and exact numbers are this plugin's interpretation, meant as starting points.
