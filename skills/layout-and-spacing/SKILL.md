---
name: layout-and-spacing
description: White space and page layout for web and iOS, Android and Flutter apps - 30 to 50% of a screen empty, one spacing scale on an 8px grid, about three gap sizes per screen, most room for the main element, lines of 45 to 75 characters, padding that follows the type, and pages laid out for the F pattern of reading (key message in the first two lines, telling words first, main content left, a break every 3 or 4 paragraphs). Use when a page, app screen, article, help page, settings or list feels cramped, stretched, cheap or gets skimmed past. Not for grouping by proximity (see ux-laws), font sizes and line height (see typography) or heroes (see landing-page-sections).
---

# Layout and spacing

White space isn't left-over room. It tells people where to look first, what belongs together and where a line ends. Where things sit on the page does the same job for text: people scan before they read, and the last four patterns put the words that matter on the path their eyes already take.

| Pattern | Number to aim for |
| --- | --- |
| Leave part of the screen empty | 30 to 50% |
| Room around the main element | at least 2x any other gap |
| Gap around a group, against inside it | at least 2x (see Proximity in `ux-laws`) |
| Line length | 45 to 75 characters |
| Gap sizes on one screen | about 3 |
| Padding inside buttons and chips | about 0.5em by 1em |
| Every margin, padding and gap | a multiple of 8, or 4 for small steps |
| Key message | in the first 2 lines |
| Headings, links and list rows | tell apart by their first 2 words |
| Main content on a wide screen | the left half, extras on the right |
| Long text | a heading or picture every 3 to 4 paragraphs |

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

## Key message in the first two lines

> Put the answer where the eyes already go.

**Key insights**

- On a page of plain text, eyes make **two sweeps across the top, then one slide down the left edge**. The path looks like an F.
- The second sweep is **already shorter** than the first, so line three gets far less than line one.
- An answer on line 14 gets a glance at its first word, if that. Many people leave **without it**.
- The F is what people do when nothing helps them. It's a habit to **plan for**, not a shape to copy.

**Do**

- Answer first, then explain. Say yes, no, the date or the price in the opening line.
- Read only the first two lines at phone width. They should make sense alone.

**Don't**

- Open with a welcome, a history or "In this article".
- Hold the conclusion back for the last paragraph.

**Web:** an opening paragraph one step larger than the body, straight under the title.

**Phone:** lines are half as long, so two lines hold about 12 words. Notifications and list previews show even less.

## Lead with the two most telling words

> Five rows that start with "How to" look like one row.

**Key insights**

- Lower down a page only the **left edge** gets read: a word or two of each heading, link and row.
- When every row opens the same way, people **skip the shared words** and have to dig for the difference.
- "How to pause your deliveries" becomes "**Pause deliveries** for a week".

**Do**

- Start with the thing or the action: "Refund missing items", "Address changes".
- Cover everything after the second word. If you can still pick the right row, it works.

**Don't**

- Repeat the product, the section or "Your" at the start of each row.
- Swap a plain word for a clever one just to make it different.

**Web:** headings, links, menu items, search results and table row names. A console check in the code file lists the repeats.

**Phone:** rows cut off at the end, so the first words are often the only ones on screen.

## Main content left, extras right

> The left half gets most of the looking.

**Key insights**

- People spend about **70 to 80%** of their viewing time on the left half of a wide page.
- The far left strip gets little, so a menu there is fine. The prime spot is **just right of it, up to the middle**.
- Ratings, version numbers and related links are extras. On the left they push the main thing into the quiet half.
- In Arabic, Hebrew and other right-to-left languages it's the **mirror image**.

**Do**

- Give the main column about two thirds of the width, and put it first in the HTML.
- Use start and end instead of left and right in code, so the layout mirrors by itself.

**Don't**

- Put a deadline, an error or the main button only in the right rail.
- Move the main column to the right for variety.

**Web:** a two-column grid, `2fr 1fr`, with the extras in an `aside`.

**Phone:** there's no left half, there's an order. Main thing first, extras under it. On a tablet, two panes with the extras at the end side.

## A break every three or four paragraphs

> A heading makes the eyes start across again.

**Key insights**

- In nine paragraphs without a break, the scan runs down the edge and **never comes back into the text**.
- Every heading or picture **restarts a sweep across**, so more of the page gets seen.
- With good headings people scan from heading to heading, then read the part they came for. That's the scan you want.

**Do**

- Add a heading, a picture, a list or a quote after every **3 or 4 paragraphs**.
- Leave more space above a heading than below it, and make it clearly bigger or bolder than the text.

**Don't**

- Use a decorative stock photo as the break. It gets skipped.
- Fake a heading with bold text. Screen readers can't jump to it.

**Web:** real `h2` and `h3` elements. A console check finds the longest run without a break.

**Phone:** three paragraphs already fill the screen, so aim for one break in view at all times.
