---
name: typography
description: Type rules for web and iOS, Android and Flutter apps - a type scale from one base size (16px body, ×1.5 up to 24 and 36, ÷1.2 down to 13 and 11, or one ×1.25 ratio for app screens: 16, 20, 25, 31, 39), five font sizes per screen at most, text styles per role, line height that tightens as text grows, a typeface that doesn't look AI-made (skip Geist, Space Grotesk, Bricolage), a UI font for dashboards and apps (Inter, Geist, IBM Plex Sans, Manrope, Satoshi, and their licences), and tabular numbers so columns line up. Use when choosing fonts, font sizes, a type ramp or text styles, fixing a flat hierarchy or too many font sizes, setting line height or aligning numbers. Not for letter spacing, line breaks or font weights (see visual-polish-details), or composing a hero (see landing-page-sections).
---

# Typography

Most text looks off because its sizes were guessed one by one. A scale fixes that with one base size, one or two ratios and a line height for each step. Tracking, line breaks and weights are in `visual-polish-details`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## A scale from one base size

> Pick one size, and let the maths pick the rest.

**Key insights**

- Start at **16px**. Multiply by **1.5** going up (24, 36, 54) and divide by 1.2 going down (13, 11).
- Headings need big jumps to look like headings. Small text runs out of room fast.
- Five or six sizes cover a **whole product**.

**Do**

- Name sizes by role, like title, body and caption.
- Change weight or colour when you need another level.

**Don't**

- Add a 15px because 16 looked slightly big.
- Set sentences in 11px. It's for short labels.

**Web:** sizes in `rem`, with `clamp()` on the top step only.

**Phone:** tie each step to a system text style. iOS body text is 17pt, so an iOS app can start there.

## One ratio, five sizes

> App screens need smaller steps than landing pages.

**Key insights**

- **×1.25** from 16 gives 20, 25, 31 and 39, and one step down gives 13.
- **Five sizes** on a screen at most. A sixth is doing a job another one has.
- Sizes a pixel or two apart never read as levels.

**Do**

- Count the sizes on a screen, then merge the neighbours.
- Use one scale per surface.

**Don't**

- Mix the landing page scale and the app scale on one screen.
- Shrink body text to fit more in.

**Web:** one `--ratio` variable, so you can try 1.2 against 1.25 on the real page.

**Phone:** whole numbers: 13, 16, 20, 25, 31. They fit a 375pt screen without shrinking.

## Bigger text, tighter line height

> The larger the letters, the less air between the lines.

**Key insights**

- Headlines **1.1**, subheadings **1.3**, body **1.6**.
- At 1.5 everywhere, a two-line headline reads as two separate lines.
- Very large hero text can go down to 1.0.

**Do**

- Store the line height with the size, as one style.
- Use values without a unit.

**Don't**

- Set one line height for the whole site.
- Fix the height of a text box. People enlarge text.

**Web:** `line-height: 1.6`, never in pixels.

**Phone:** `lineSpacing` in SwiftUI adds space between lines. Compose and Flutter set the line height itself.

## Pick a UI font for a dashboard

> Judge it on the smallest label and the longest table.

**Key insights**

- Inter is the **safe default**, Geist is more technical, IBM Plex Sans suits dense tables, Manrope is friendlier, Satoshi suits headlines.
- At **13 to 14px**, legibility beats character.
- The rest of the screen has to match. Round letters want rounder corners.

**Do**

- Try two or three on your real screen through one token.
- Check that I, l and 1 look different.

**Don't**

- Choose from a specimen page.
- Assume "free" means you may share the files. Satoshi's licence doesn't allow it.

**Web:** self-host the `woff2` and preload only the weight used at the top.

**Phone:** the system font is a strong default for dense screens. Shipping another font in an app needs an app licence.

## A face that looks chosen

> Pick the mood first, then the font.

**Key insights**

- Geist and Space Grotesk are good fonts that now say **"default"**.
- A less common face like **Familjen Grotesk** feels picked on purpose.
- One family in two weights is usually enough.

**Do**

- Set the font through one token, so a swap is one line.
- Check the licence before you ship.

**Don't**

- Pair two different sans fonts.
- Swap a font that already belongs to the brand.

**Web:** name the chosen face first and a close fallback after it.

**Phone:** use it for headings and onboarding first, and the system font for dense lists.

## Tabular numbers in columns

> Every digit the same width, so the decimals line up.

**Key insights**

- By default a **1 is narrower than an 8**, so the edge of a column wobbles.
- **Tabular figures** fix it with one setting, in the same font.
- They also stop timers and counters from shaking.

**Do**

- Turn them on for tables, prices, timers and KPI cards.
- Right-align number columns.

**Don't**

- Use them in running text.
- Assume the font has them. Some display fonts don't.

**Web:** `font-variant-numeric: tabular-nums`.

**Phone:** `.monospacedDigit()`, `fontFeatureSettings = "tnum"` or `FontFeature.tabularFigures()`.
