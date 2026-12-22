---
name: typography
description: Type rules for web and iOS, Android and Flutter apps - a type scale from one base size (16px body, ×1.5 up to 24 and 36, ÷1.2 down to 13 and 11, or one ×1.25 ratio for app screens: 16, 20, 25, 31, 39), five font sizes per screen at most, text styles per role, line height that tightens as text grows, a typeface that doesn't look AI-made (skip Geist, Space Grotesk, Bricolage), a UI font for dashboards and apps (Inter, Geist, IBM Plex Sans, Manrope, Satoshi, and their licences), and tabular numbers so columns line up. Use when choosing fonts, font sizes, a type ramp or text styles, fixing a flat hierarchy or too many font sizes, setting line height or aligning numbers. Not for letter spacing, line breaks or font weights (see visual-polish-details), or composing a hero (see landing-page-sections).
---

# Typography

Most text looks off because the sizes were guessed one by one: 20, 18, 16, 15, 14, each a pixel or two from the next, so nothing reads as a clear level. A type scale fixes that with one base size and two ratios, and a matching line height for each size. Sections 3 and 4 cover choosing the typeface itself, for a brand and for dense product UI. Small type details (tracking, line breaks, weights) live in `visual-polish-details`; colours come from `color-and-palettes`.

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

Five sizes are the whole palette. When you want another level, change weight or colour at an existing size instead of adding a 15px or a 20px (two weights are enough; see `visual-polish-details`, section 11).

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

### One ratio for app screens: ×1.25

**Looks like:** an analytics card (a title, "Last 30 days", two KPI tiles, a weekly chart, a list of top products) where each size was picked on its own: 13, 14, 15, 17, 19, 22, 23. Seven sizes a pixel or two apart, so nothing reads as a level. Rebuilt on one ratio, the same card uses five sizes (13, 16, 20, 25, 31) and the KPI figures, card title, rows and labels each sit at an obvious step.

**Rule of thumb:** the ×1.5 scale above suits pages with big headlines. Inside an app, a dashboard or a reading view its jumps are too big (24 to 36 leaves nothing in between for a card title). There, use **one ratio both ways: ×1.25**. Four multiplications from 16 give the whole upper scale, 16, 20, 25, 31, 39, and one division gives the small size, 16 ÷ 1.25 ≈ 13. Round to whole pixels and stop.

| Ratio | Sizes from 16 | Fits |
| --- | --- | --- |
| 1.2 | 16, 19, 23, 28, 33 | very dense tools, small steps |
| 1.25 | 16, 20, 25, 31, 39 | app screens, dashboards, articles |
| 1.333 | 16, 21, 28, 38, 51 | marketing pages with some drama |
| 1.5 | 16, 24, 36, 54 | landing pages and editorial heroes (the scale above) |

Count the sizes on each screen: **five at most**. Six or seven means two of them are doing the same job, so merge the neighbours. Body text stays at 16; the ratio only decides the other steps. Use one scale per surface: the marketing site on ×1.5 and the app on ×1.25 is fine, two scales on one screen is not.

```css
:root {
  --ratio: 1.25;
  --text-sm:  calc(1rem / var(--ratio));            /* ~13px: labels, meta, captions */
  --text-md:  1rem;                                 /* 16px: body, list rows */
  --text-lg:  calc(var(--text-md) * var(--ratio));  /* 20px: card titles, section heads */
  --text-xl:  calc(var(--text-lg) * var(--ratio));  /* 25px: screen title */
  --text-2xl: calc(var(--text-xl) * var(--ratio));  /* ~31px: KPI figures, page title */
  --text-3xl: calc(var(--text-2xl) * var(--ratio)); /* ~39px: the one big number */
}
```

Browsers draw 31.25px without trouble; if a design tool or a native app wants whole numbers, write the rounded values (13, 16, 20, 25, 31, 39) instead of the formula. Changing `--ratio` in one place reshapes the whole scale, which makes it easy to try 1.2 against 1.25 on a real screen.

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

On the ×1.25 scale, headings from 20 to 39px sit around **1.2** and body stays at 1.5 to 1.6. The mistake to avoid is one value for everything: at 1.5, a two-line 31px title has a gap between its lines almost as tall as a line of body text, and it reads as two separate lines.

Accessibility: WCAG asks that body text still works when people raise line height to 1.5 or more, so don't fix heights on text boxes; let them grow.

---

## 3. Pick a typeface that doesn't look AI-made

**Looks like:** two landing pages with the same layout. One is set in Geist or Space Grotesk and reads as "another AI-generated site" at a glance. The other uses a less common grotesk and feels like someone chose it.

**Rule of thumb:** AI tools and starter templates lean on the same handful of free fonts, so those fonts now signal "default". Pick the mood first, then a face from that mood, and set it everywhere through one token so swapping it later is a one-line change.

| Mood | Fonts to reach for |
| --- | --- |
| Clean Swiss look (neutral, confident, editorial) | ABC Diatype, TWK Lausanne, Switzer, Saans, Areal, Strichpunkt Sans |
| Something friendly (rounder, softer, consumer apps) | Studio Feixen Sans, PP Mori, Aeonik, Degular, GT Walsheim, Circular |
| A bit of personality (quirky details, brands that want character) | Apfel Grotezk, Aktiv Grotesk, ABC Favorit, Familjen Grotesk, ABC Monument Grotesk, ABC Oracle |
| Techy feel (dev tools, data, numbers, code) | ABC Diatype Mono, Söhne Mono, GT America Mono, IBM Plex Mono, Commit Mono, Departure Mono |

**Skip these when you want it to look chosen:** Geist, Space Grotesk, Bricolage Grotesque, Instrument Sans, JetBrains Mono, Space Mono. They're good fonts, just overused by generated sites right now. If a project already uses one, it isn't a bug; suggest a swap only when the brief asks for a less generic look.

How to use the list:

- **One family is usually enough.** Use the sans for everything and change size and weight (sections 1 and 2) for hierarchy. Add the mono only for numbers, code or labels in a techy product.
- **A sans with a mono:** pair within a mood (Switzer with Commit Mono, ABC Diatype with ABC Diatype Mono). Two different sans faces at once almost always looks accidental.
- **Check the licence before you ship.** Most of these are paid fonts from independent foundries (ABC Dinamo, Grilli Type, Klim, Lineto and others), and web, app and desktop licences are sold separately. Free picks include Switzer (Fontshare licence: free for commercial use, but the files can't be redistributed), Familjen Grotesk (Google Fonts), Apfel Grotezk, IBM Plex Mono, Commit Mono and Departure Mono. Section 4 says what the common free licences allow. Confirm the current terms on the foundry's site; don't paste a paid font's files into a repo without a licence.
- **When Claude can't install the font,** write the token with the chosen face first and a close fallback after it, and say which font file the person needs to add.

```css
@font-face {
  font-family: "Switzer";
  src: url("/fonts/Switzer-Variable.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;          /* show text right away in the fallback */
}

/* Fallback metrics tuned so the swap doesn't shift the layout */
@font-face {
  font-family: "Switzer Fallback";
  src: local("Arial");
  size-adjust: 100%;           /* tune per font; tools like Fontaine or next/font compute it */
}

:root {
  --font-sans: "Switzer", "Switzer Fallback", system-ui, sans-serif;
  --font-mono: "Commit Mono", ui-monospace, "SF Mono", Menlo, monospace;
}
body { font-family: var(--font-sans); }
code, .tabular { font-family: var(--font-mono); }
```

Self-host the `woff2` file (or use the foundry's own service) and preload only the weight used above the fold: `<link rel="preload" href="/fonts/Switzer-Variable.woff2" as="font" type="font/woff2" crossorigin>`.

Accessibility: whatever the mood, check that small sizes (13 and 11px) stay readable: open letter shapes, a clear difference between I, l and 1, and no hairline weights. Mono faces with a slashed or dotted zero help in codes and data.

---

## 4. Pick a UI font for a dashboard or app screen

**Looks like:** the same admin dashboard (sidebar, three KPI cards, an accounts table) set in five fonts. Only the font changes, yet the product goes from "every SaaS ever" to technical, characterful, friendly or premium.

**Rule of thumb:** product UI is different from a landing page. People read dense tables, small labels and numbers all day, so legibility at 13–14px matters more than looking unusual. Pick by what the product should feel like, then check it on your densest screen and your numbers before you commit.

| Font | Feel | Use it when | Watch out |
| --- | --- | --- | --- |
| Inter | Neutral, the safe default | You want zero risk: readable at every size, huge language and weight coverage | So many products ship it that the screen looks like a template. Fine for internal tools; for a product people compare side by side, try one of the others |
| Geist | Tighter, more technical | Developer tools, infrastructure, analytics | Pair it with Geist Mono for IDs, keys and code (`acc_7f3k2`), so UI text and machine text are told apart at a glance. Overused on marketing sites (see section 3), less of an issue inside the product |
| IBM Plex Sans | More character | Dense data: long tables, 24px rows, lots of small text | Its letters are more distinct (a two-storey g, a crisper t), which keeps 12 rows at 24px readable; it looks a little corporate in big headlines |
| Manrope | Rounder, friendlier | Consumer apps, personal finance, budgeting, onboarding | Its numbers are softer, so money reads less severe. Match the shapes: raise corner radius from 8 to about 16px, or the round type sits oddly in sharp boxes |
| Satoshi | Geometric, premium | Marketing pages, a hero, a premium consumer app | Geometric letters (round a, G and 0) are less sturdy in dense tables; use it for headings and the site, and a sturdier face inside the app if needed |

How to choose:

- **Swap through one token.** Set the font in one variable (section 3), then try two or three candidates on the real dashboard. Judge the KPI numbers, a full table and the smallest label, not a pangram.
- **Match the rest of the UI to the font.** Rounder fonts want rounder corners and softer colours; tight technical fonts suit smaller radii and the tight tracking from `visual-polish-details` section 13 on headings and big numbers (Geist takes about −0.02 to −0.03em well).
- **Dense screens:** prefer a face with a tall x-height and distinct letters (I, l and 1 differ; open a, e, g). Test at your row height with real data.
- **Licences differ even among free fonts.** Inter, Geist, IBM Plex Sans and Manrope are under the SIL Open Font License: free to use, bundle and redistribute. Satoshi (like everything on Fontshare, including Switzer) is free for commercial use under the Fontshare licence, but you may not share or redistribute the font files, so don't commit them to a public repo or a shared folder; have each project download them. Check the current terms on the font's own site.

```css
:root {
  --font-ui: "Inter", system-ui, sans-serif;      /* try: "Geist", "IBM Plex Sans", "Manrope", "Satoshi" */
  --font-code: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace;
  --radius-card: 8px;                            /* round fonts (Manrope): 16px */
}
body        { font-family: var(--font-ui); }
.id, code   { font-family: var(--font-code); }   /* account IDs, API keys, hashes */
.card       { border-radius: var(--radius-card); }
```

### Before you pick: check your numbers

**Looks like:** a column of amounts (`$11,111.11`, `$68,909.80`, `$88,048.60`). With the font's default proportional digits a "1" is narrower than an "8", so the right edge wobbles from row to row and the decimal points don't line up. With tabular digits every digit is the same width and the column reads as one straight edge. Same font, one setting.

**Rule of thumb:** turn on tabular (fixed-width) digits wherever numbers sit in columns or change in place: tables, KPI cards, prices, timers, counters. Right-align number columns so the decimals line up. Check the font actually has tabular figures (Inter, Geist, IBM Plex Sans and Manrope do); some display fonts don't, and the setting then does nothing. Running text and headlines can keep proportional digits, which read better in a sentence.

```css
.num, td.amount, .kpi-value { font-variant-numeric: tabular-nums; }
td.amount { text-align: right; }
```

```swift
Text(amount, format: .currency(code: "USD")).monospacedDigit()   // SwiftUI
```

```kotlin
Text(amount, style = MaterialTheme.typography.bodyLarge.copy(fontFeatureSettings = "tnum"))   // Compose
```

```dart
Text(amount, style: const TextStyle(fontFeatures: [FontFeature.tabularFigures()]));   // Flutter
```

Numbers that roll or count up use the same setting; the animation itself is in `text-and-number-motion`.

---

## Native apps

Same scale and line heights as text styles. Use the platform's text size scaling so the scale grows with the person's settings.

```swift
// SwiftUI: scale sizes that grow with Dynamic Type
extension Font {
    static let titleXL  = Font.custom("Switzer", size: 36, relativeTo: .largeTitle)
    static let titleL   = Font.custom("Switzer", size: 24, relativeTo: .title2)
    static let bodyBase = Font.custom("Switzer", size: 16, relativeTo: .body)
    static let meta     = Font.custom("Switzer", size: 13, relativeTo: .footnote)
    static let caption  = Font.custom("Switzer", size: 11, relativeTo: .caption2)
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

Bundling the typeface from section 3: on iOS add the font files to the target and list them under `UIAppFonts` (Fonts provided by application) in Info.plist, then use the font's PostScript name in `Font.custom`; on Android put them in `res/font/` and build a `FontFamily(Font(R.font.switzer_regular), Font(R.font.switzer_semibold, FontWeight.SemiBold))`; in Flutter list them under `fonts:` in `pubspec.yaml` and set `fontFamily` on the theme. An app needs an app (embedding) licence, which foundries often sell separately from the web licence.

On the ×1.25 scale, swap the sizes for 31, 25, 20, 16 and 13 and give the three heading styles a line height of 1.2.

React Native takes `lineHeight` in points, not a ratio: multiply it yourself (`{ fontSize: 16, lineHeight: 26 }`).

---

## Mobile and tablet notes

- **Base size by platform:** iOS body text is 17 pt, so an iOS-only app can build the same scale from 17 (17 → 25.5 → 38; 17 ÷ 1.2 = 14, then 12). Android and the web use 16.
- **Smallest size:** don't go below 11 pt on iOS or 11 sp on Android, and use those only for short labels.
- **Text size settings:** tie every style to Dynamic Type (`relativeTo:`) or `sp` so the whole scale grows together; at the largest settings, let headings wrap rather than shrink.
- **Phones:** the top step is the one to rein in on narrow screens (clamp it, or use 36 instead of 54 for the main title).
- **App screens:** the ×1.25 scale (section 1) is the safer default inside an app: its steps stay small, so a 31 or 39px title fits a 375pt-wide phone without clamping.
- **Typeface in apps:** the system font (SF Pro, Roboto) is the safe default for dense app UI and settings screens; a chosen face from section 3 earns its place in headings, onboarding and brand moments first. If you use it for body text too, check it at the largest text size setting.
- **Tablets:** keep the same scale; give body text a readable line length (45 to 75 characters; see `layout-and-spacing`, section 4) instead of making the text bigger.
