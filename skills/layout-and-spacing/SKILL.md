---
name: layout-and-spacing
description: White space and layout spacing for web and iOS, Android and Flutter apps - leave 30 to 50% of a screen empty, a spacing scale where two steps up doubles the gap, give the most important element the most room (2x any other gap), keep text lines 45 to 75 characters by narrowing the column (readable width on tablets), remove an element before shrinking the gaps when space runs out, about three spacing values per screen (tight, item, section), padding that follows the font size (em, ScaledMetric, sp), and an 8px grid check that flags one-off gaps like 13, 15 or 19px. Use when designing or reviewing page layouts, app screens, dashboards, articles, settings, cards or toolbars that feel crowded, cramped, stretched too wide or "cheap" for no clear reason. Not for grouping by proximity (see ux-laws), font sizes and line height (see typography) or hero section fixes (see landing-page-sections).
---

# Layout and spacing

White space isn't left-over room. It tells people where to look first, what belongs together and where a line ends.

| Pattern | Number to aim for |
| --- | --- |
| Leave part of the screen empty | 30 to 50% |
| Room around the main element | at least 2x any other gap |
| Gap around a group, against inside it | at least 2x (see Proximity in `ux-laws`) |
| Line length | 45 to 75 characters |
| Gap sizes on one screen | about 3 |
| Padding inside buttons and chips | about 0.5em by 1em |
| Every margin, padding and gap | a multiple of 8, or 4 for small steps |

This skill owns the spacing scale (`--space-N` is N × 4px), and the other skills use the same tokens.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Leave 30 to 50% empty

> Give the eye somewhere to start.

**Key insights**

- A third to a half of a screen should hold **nothing at all**.
- Under **30%** it feels crammed. Far over 50% usually means the content is too small.
- Outer margins do the most for the least work.

**Do**

- Add margins first, then space between groups, then narrow the text.
- Cut something if you're still under 30%.

**Don't**

- Fill a gap only because it's there.
- Separate things with boxes when space would do.

**Web:** a console check that measures the empty share is in the code file.

**Phone:** the room comes from margins and from fewer things per screen. Let it scroll.

## Two steps up doubles the gap

> One short list of sizes for every gap.

**Key insights**

- 8, 12, 16, 24, 32, 48, 64: **two steps up is always double**.
- So "at least twice the space" just means "two steps bigger".
- A one-off 13 or 22 is usually a guess.

**Do**

- Use the scale for margins, padding and gaps alike.
- Snap odd values to the nearest step.

**Don't**

- Type a pixel value because it looks right today.
- Keep a second scale for one component.

**Web:** `--space-*` tokens, or Tailwind's own steps without arbitrary values.

**Phone:** the same numbers in points or dp, in one shared `Space` type.

## Most room for the main element

> Space says "start here" better than size does.

**Key insights**

- Give the main thing **twice the room** of anything else on the screen.
- It leads **without getting bigger or brighter**.
- Two things with the most room means neither leads.

**Do**

- Decide what each screen is for, and give that the air.
- List the gaps from large to small. The biggest should sit around the main thing.

**Don't**

- Space every block the same.
- Squeeze a key figure into a tight card.

**Web:** big margins above and below, larger again on wide screens.

**Phone:** give the figure or the main button its own band near the top.

## Lines of 45 to 75 characters

> Narrow the column, not the margins.

**Key insights**

- Around **65 characters** is the comfortable middle.
- On longer lines, eyes lose their place on the way back.
- Under 45, lines break too often to read smoothly.

**Do**

- Cap paragraphs with `max-width: 65ch`.
- Use the spare width for a side column, or leave it empty.

**Don't**

- Stretch a paragraph across a laptop screen.
- Make the text bigger just to fill the width.

**Web:** `ch` units, so the cap follows the font size.

**Phone:** 35 to 45 characters is normal and fine. On a tablet, use the readable width.

## Remove one element before shrinking gaps

> When it doesn't fit, take something away.

**Key insights**

- Smaller gaps keep **all the clutter** and lose the grouping.
- First cut decoration, then repetition, then move rare actions **behind a menu**.
- If you still have to shrink, shrink every gap **together**.

**Do**

- Keep at least 8px between things people tap.
- Keep hidden actions one or two taps away.

**Don't**

- Squeeze a toolbar until it's one strip.
- Shrink only the large gaps.

**Web:** a container query moves secondary buttons into More.

**Phone:** the overflow menu, a bottom sheet or a disclosure row already does this.

## About three gap sizes per screen

> Tight, item, section. That's all of them.

**Key insights**

- **8** inside a group, **16** between items, **32** between sections.
- 13 here and 15 there looks cheap, even if nobody can say why.
- Each size is at least double the one before, so groups show by themselves.

**Do**

- Count the sizes in use, then map each one to a role.
- Make card padding equal to the gap between cards.

**Don't**

- Nudge one more pixel.
- Add a fourth size for one tricky spot.

**Web:** three role tokens, one step up on wide screens (24 and 48).

**Phone:** 8, 16 and 32 cover most screens.

## Padding follows the type

> Bigger text, bigger padding, same shape.

**Key insights**

- About **0.5em** above and below and **1em** at the sides.
- A fixed `12px 16px` looks puffy on a small chip and tight on a big button.
- With `em`, a size change touches only the font size.

**Do**

- Use it for anything that hugs a line of text: buttons, chips, tags, inputs.
- Leave more room under a big heading than under a small one.

**Don't**

- Use `em` for the gaps between things. Those stay on the scale.
- Let small padding shrink the tap area under 44px.

**Web:** `padding: 0.5em 1em` on the control.

**Phone:** `@ScaledMetric(relativeTo:)` in SwiftUI, `sp`-based padding in Compose, `TextScaler` in Flutter.

## The 8 px grid check

> Turn on the grid and see what misses the lines.

**Key insights**

- Every gap is a **multiple of 8**, with 4 and 12 for small steps.
- Fixed heights follow it too: icons 16, 20 or 24, controls **40 or 48**.
- Anything like 13, 15 or 19 is a guess waiting to be snapped.

**Do**

- Run the check before a review.
- Block raw pixel values with a lint rule.

**Don't**

- Chase text baselines to the pixel.
- Break the grid for one icon.

**Web:** a console check lists every value off the grid and where it should go.

**Phone:** the grid is in points and dp. The system turns it into pixels.
