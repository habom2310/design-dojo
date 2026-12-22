---
name: visual-polish-details
description: Static layout and typography rules that make web pages and iOS/Android screens look finished - concentric border radius, squircle corners, icon stroke matched to text, optical centring, tight tracking on big type, no lonely last word in headlines (orphans; text-wrap balance and pretty), frosted glass bars, masked scroller edges, 100svh heroes, safe areas, product shots on tint, fewer alignment edges, highlights that stick out, hanging quotes, one-line button labels, 44px hit areas around small icons, slashed zeros, two font weights (400 and 600), no thin small text. Use when polishing layout, alignment, icons, headings, line breaks, tab bars, buttons or app screens. Not about font sizes, type scale or line height (see typography), colour (see color-and-palettes), animation, or composing a whole hero (see landing-page-sections).
---

# Visual polish details

Small rules for a design or code review. Most are a one-line fix you can see right away.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Concentric radius

> Curves inside curves should run parallel.

**Key insights**

- Inner radius = **outer radius minus the padding**. A 36px card with 12px padding holds a 24px panel.
- The same radius on both **pinches** the corner.
- Working outwards, add instead: an 8px button in 16px padding wants a 24px card.

**Do**

- Repeat it for every level.
- Stop at 0 when the padding is bigger than the radius.

**Don't**

- Give every box the same radius.
- Round a small thing more than the box it sits in.

**Web:** `calc(var(--radius) - var(--pad))`.

**Phone:** cards near the screen edge should follow the curve of the screen itself.

## Masked edges on scrolling rows

> A soft edge says there's more. A hard cut says something broke.

**Key insights**

- A **24px** fade at the edge hints that the row scrolls.
- Fade only the side that still **has something hidden**.
- A mask works on any background, where a white overlay doesn't.

**Do**

- Remove the fade when the row reaches its end.
- Let the last item come fully clear of it.

**Don't**

- Fade the vertical edges of a whole page.
- Make the fade so wide that it hides a label.

**Web:** `mask-image` with a linear gradient.

**Phone:** `.mask` in SwiftUI, a gradient drawn with `BlendMode.DstIn` in Compose.

## Highlights stick out, text stays put

> Line up the words, and let the colour spill over.

**Key insights**

- The selected pill reaches **past the text** on both sides.
- Every label stays on the **same edge**, selected or not.
- A negative margin equal to the padding does it.

**Do**

- Use it for sidebars, menus, table rows and hover states.
- Leave room at the sides for the pill.

**Don't**

- Let the active label jump sideways.
- Start the pill flush with the first letter.

**Web:** `padding-inline: 10px; margin-inline: -10px`.

**Phone:** inset the list by the pill's padding, so nothing gets clipped.

## Hang the quote marks

> The mark sits in the margin, so the words can line up.

**Key insights**

- Pull the opening mark out by **its own width**.
- Then the first letter of every line starts on **one edge**.
- The bigger the type, the more it shows.

**Do**

- Use it on pull quotes and headings that open with a quote.
- Do the same with bullets in large lists.

**Don't**

- Hang marks in body text.
- Let the mark fall off a narrow screen.

**Web:** `text-indent: -0.45em`, or `hanging-punctuation` where it's supported.

**Phone:** the side margin has to be wide enough for the mark.

## Button labels stay on one line

> A button label on two lines looks broken.

**Key insights**

- When space runs out, **shorten the label or stack the buttons**.
- A wrapped label also makes the buttons in a row different heights.
- **Translated labels** are the ones that break first.

**Do**

- Test with your longest language.
- Stack buttons at full width on narrow screens.

**Don't**

- Squeeze the text smaller.
- Cut a label off with dots.

**Web:** `white-space: nowrap` with a flex row that wraps.

**Phone:** at the largest text sizes, stack first. If it still can't fit, let the button grow taller.

## Slashed zeros in codes and IDs

> Nobody should have to guess whether it's an O or a 0.

**Key insights**

- Turn on the font's **slashed zero** wherever people copy characters by eye.
- That means booking codes, keys, order numbers and coupons.
- It's a setting in the font you already have, if the font **supports it**.

**Do**

- Pair it with tabular numbers.
- Offer a copy button next to long codes.

**Don't**

- Turn it on for prices and normal text.
- Assume it works. Look at the result.

**Web:** `font-variant-numeric: slashed-zero`.

**Phone:** the system's monospaced font already has a slashed zero on iOS.

## No thin, small text

> Thin letters vanish when they're small.

**Key insights**

- Under about 16px, use **regular weight or heavier**.
- Keep weights of 100 to 300 for text over about **32px**.
- Dark screens and cheap displays make it worse.

**Do**

- Check small text for **4.5:1** contrast.
- Nudge small text to 450 with a variable font.

**Don't**

- Use a light weight to make a caption feel quiet. Use a softer colour.
- Judge it only on a sharp screen.

**Web:** set the caption style's weight in one place.

**Phone:** respect the Bold Text setting. System fonts do it by themselves.

## Two weights

> Regular for reading. Semibold for what stands out.

**Key insights**

- **400 and 600** are enough for a whole product.
- Size already shows the levels, so weight only marks emphasis.
- With 700, 800 and 900 around, every line **shouts**.

**Do**

- Use 600 for headings, labels, buttons and key numbers.
- Load two font files instead of five.

**Don't**

- Add 800 to a large title. It's heavy enough at 600.
- Bold half a paragraph.

**Web:** two weight tokens.

**Phone:** `.regular` and `.semibold`, or the matching weights in your theme.

## Optical centre for the play icon

> Trust your eye over the numbers.

**Key insights**

- A play triangle centred by its box looks **pushed to the left**.
- Its weight sits near the flat side, so nudge it about **8%** towards the point.
- The same goes for arrows, chevrons and speech bubbles.

**Do**

- Build the shift into the icon file, so every place gets it.
- Check it by squinting.

**Don't**

- Nudge symmetrical icons.
- Use a fixed pixel shift at every size.

**Web:** `transform: translateX(8%)`, or move the path inside its `viewBox`.

**Phone:** system symbols are usually adjusted already. Check your own icons.

## Big type, tighter letter spacing

> The bigger the letters, the closer they want to be.

**Key insights**

- Fonts are spaced for body text, so at **44px** the gaps look loose.
- About **-0.02em** at 40px and **-0.04 to -0.06em** from 80px.
- Use `em`, so the amount follows the size.

**Do**

- Tighten headlines, clocks and balances.
- Look at pairs like "rn" and "11" to see that they don't touch.

**Don't**

- Tighten anything under 20px.
- Tighten a font that already does it at large sizes.

**Web:** put it in the same style as the font size.

**Phone:** Apple's system font tightens by itself. Your own font doesn't.

## Frosted bars: blur, don't block

> Let the content glow through, but keep the labels sharp.

**Key insights**

- A **72% fill with 30px of blur** keeps labels readable over anything.
- A solid bar cuts the screen off. A clear one is hard to read.
- A **hairline edge** separates the bar from content of the same colour.

**Do**

- Use it for bars that content scrolls under.
- Fall back to a solid bar where blur isn't supported.

**Don't**

- Stack blurred layers.
- Blur behind body text.

**Web:** `backdrop-filter: blur(30px)` on a sticky header.

**Phone:** it's the default for iOS bars. Android apps usually use a tonal bar instead.

## Continuous corners

> The curve eases in, like the corner of an app icon.

**Key insights**

- A normal corner is a **quarter circle stuck on a straight line**, and the eye catches the join.
- A **squircle** starts bending earlier, so there's no join.
- It looks a little tighter, so add a bit more radius.

**Do**

- Use it on cards, sheets, app icons and large buttons.
- Let other browsers show a normal corner.

**Don't**

- Bother on small chips.
- Force it on Android, where round corners are the custom.

**Web:** `corner-shape: squircle` behind `@supports`.

**Phone:** `style: .continuous` in SwiftUI, `RoundedSuperellipseBorder` in Flutter.

## No lonely last word

> Never leave one word alone on the last line.

**Key insights**

- **`balance`** evens out the lines of a headline.
- **`pretty`** keeps one short word from ending a paragraph.
- Breaks placed by hand only work at one width.

**Do**

- Add both to your base styles. Older browsers just ignore them.
- Join a price and its unit with a non-breaking space.

**Don't**

- Balance long body text.
- Fix it with `<br>` on a page that reflows.

**Web:** `text-wrap: balance` for headings, `text-wrap: pretty` for paragraphs.

**Phone:** Compose has `LineBreak.Heading` and `LineBreak.Paragraph`. Elsewhere, check the longest title at the largest text size.

## Small icons, 44 px hit areas

> The icon can be small. The target can't.

**Key insights**

- Keep the icon at **24px** and grow the invisible area to **44 by 44**.
- Apple asks for 44pt and Material for **48dp**.
- With only the icon to hit, people tap the row underneath.

**Do**

- Add padding, or a `::before` that sticks out.
- Leave a few pixels between neighbouring areas.

**Don't**

- Scale the icon up to fix the target.
- Let two areas overlap.

**Web:** 24 by 24 is the bare minimum for a mouse. Use 44 wherever people touch.

**Phone:** `.contentShape` with a 44pt frame, or `minimumInteractiveComponentSize()`.

## Match icon stroke to text weight

**Key insights**

- About **1.5px** next to regular text, 1.75 next to medium and **2px** next to semibold.
- Compare the icon's line with the stem of a letter, by eye.

**Do**

- Use an icon set with adjustable weight.

**Don't**

- Mix thin icons with bold labels.

## 100svh for full-screen heroes

**Key insights**

- `100vh` is taller than what a phone shows while the browser bar is open, so the button gets **cut off**.
- `100svh` fits with the bar showing and **stays still** when it hides.

**Do**

- Use `100dvh` only for things that should follow the live height, like an app shell.

**Don't**

- Let a headline jump while people scroll.

## Product shots on a white background

**Key insights**

- `mix-blend-mode: multiply` makes a photo's white box **disappear** into a light tint.
- It needs a light backdrop and a photo shot on pure white.

**Do**

- Use a cut-out image on dark sections.

**Don't**

- Multiply over a dark colour. The product goes dark too.

## Fewer alignment lines

**Key insights**

- Count the different **left edges** in a section and get down to one or two.
- Each extra edge is one more line for the eye to track.

**Do**

- Snap everything to the container or the column grid.

**Don't**

- Centre a button under left-aligned text.
