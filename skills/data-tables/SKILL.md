---
name: data-tables
description: Data tables that are easy to scan, on web and in iOS, Android and Flutter apps - numbers right and text left, one hairline between rows instead of zebra stripes, row heights of 40, 48 or 56px (compact, default, comfortable), a sticky header and pinned first columns on wide tables, a dash for missing values, long names cut to one line, and status and priority as small grey shapes instead of coloured pills. Use when building or reviewing a table, data grid, issue or task list, admin list, invoice or orders screen. Not for turning a table into cards on a phone (see small-screen-layouts), equal-width digits (see typography) or tooltip timing (see overlay-and-loading-transitions).
---

# Data tables

People don't read a table, they scan it: down a column to compare, then across a row to act. Every pattern here protects one of those two moves. Digits that line up come from `typography` ("Tabular numbers in columns"), and below about 640px most tables should become cards, which is in `small-screen-layouts`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Numbers right, text left

> Centred amounts hide which one is biggest.

**Key insights**

- Right-aligned amounts put units under units and thousands under thousands, so the **longest number is the largest one**.
- Names, statuses and dates start at the **left**, where the eye lands on each new row.
- A header sits on the **same side as its column**. A centred label over right-aligned numbers seems to belong to neither.
- Sentence case headers ("Due date") are quicker to read than capitals and take less width.

**Do**

- Show the same number of decimals all the way down a column.
- Use equal-width digits, or the right edge still wobbles.

**Don't**

- Centre a column because it looks tidy when it's empty.
- Right-align IDs, phone numbers or postcodes. Nobody compares their size.

**Web:** set the side once per column, on the `th` and the `td` together.

**Phone:** in a two-line row the amount still goes to the right edge, so amounts line up down the list.

## One hairline between rows

> Stripes, grid lines and boxes all shout louder than the data.

**Key insights**

- A single **1px line** between rows is enough to keep the eye on its row.
- Vertical lines aren't needed: once columns are aligned, their **edges are the lines**.
- Stripes use up the background, so hover, selected and overdue rows have **no quiet colour left**.
- Stripes earn their place in very wide tables, around **12 columns**, where the eye travels far.

**Do**

- Light up the row under the pointer, with a thin accent bar at its left edge.
- Leave out the line under the last row if the table has its own border.

**Don't**

- Combine stripes, a full grid and hover fills.
- Fade the hover in. Rows are crossed hundreds of times a day.

**Web:** a hover fill inside `@media (hover: hover)`, and the same look when a link in the row has keyboard focus.

**Phone:** no hover, so the row fills while it's pressed. Start the line where the text starts, not at the screen edge.

## Three row heights

> Row height is a decision about the job, not about taste.

**Key insights**

- **40px** compact is for people who work in the table all day. **48px** is the everyday default. **56px** comfortable suits reading and reviewing.
- Only the height changes. Text size, columns and order **stay the same**, so nothing has to be found again.
- **32px** rows with 13px text suit a one-line list worked with a mouse and keys, like an issue tracker. That's a choice for the whole screen, not a fourth step.
- One height value drives every row, which makes a density switch a single change.

**Do**

- Pick the default from what people do there, then let them switch.
- Remember their choice for next time.

**Don't**

- Shrink the text when someone picks a tighter row.
- Offer compact rows to a thumb. If the row opens something, 44px is the floor on touch.

**Web:** one custom property on the table, changed by a `data-density` attribute.

**Phone:** start at 48 and let the row grow with the text size setting. A density switch is rarely worth its space.

## Pinned header and first column

> Scroll right and you lose whose row it is.

**Key insights**

- Pin the columns that **name the row** (an ID, a customer) and let the rest scroll under them.
- Pin the **header** too, so the twentieth row still says what each number means.
- A soft shadow on the pinned edge says there's more underneath. Show it **only once scrolled**.
- Pinned cells need a **solid background**, in every state, or the scrolling text shows through.

**Do**

- Keep pinned columns under about 40% of the visible width.
- Cut the last visible column in half, so it's clear the table scrolls.

**Don't**

- Pin five columns until only one can move.
- Let a pinned cell cover the thing that has keyboard focus.

**Web:** `position: sticky` on the cells, inside one box that scrolls both ways.

**Phone:** pin one column at most, or use cards when nobody needs to compare.

## Missing gets a dash, not a blank

> An empty cell makes people ask: missing, zero or still loading?

**Key insights**

- Three different facts need **three different looks**: a dash for missing, **0** for zero, a grey bar while loading.
- A quiet dash says "we checked, there's nothing here". A blank looks like a bug.
- The dash is **dimmer than real values**, so filled cells still stand out.

**Do**

- Put the dash on the same side as the column's values.
- Give screen readers words, like "No due date".

**Don't**

- Write N/A, null, none and a dash in the same table.
- Show $0.00 when the amount isn't known yet.

**Web:** a visible dash hidden from screen readers, next to hidden words.

**Phone:** in a card or detail view, leave the whole line out instead. A label with a dash beside it is only noise.

## One line per row

> One long company name makes its row three times as tall and breaks the rhythm.

**Key insights**

- Rows of **equal height** are what make a column scannable, so long text is cut with an ellipsis and never wraps.
- The **full text stays one step away**: a tooltip on hover and focus, or the row's detail.
- **Numbers are never cut.** "$9,41…" is a wrong amount, not a short one.
- Give spare width to the text column, and let number columns be as wide as their longest value.

**Do**

- Show the tooltip only when something is really cut off.
- Cut the middle of file names and IDs when the end is what tells them apart.

**Don't**

- Cut names so short that two rows look the same.
- Put the full text in a tooltip and nowhere else.

**Web:** `text-overflow: ellipsis` on an element inside the cell, with a width limit.

**Phone:** a tap opens the row with the full name. At large text sizes, allow two lines rather than cutting harder.

## Status as a shape, not a coloured pill

> Give every status a colour and the one button that matters gets lost.

**Key insights**

- Pills repeat the same few words down the page. In a long list they become **most of the colour on the screen**.
- A **16px shape** says the same: an empty circle for to do, a half-filled one for in progress, a ticked one for done. Priority is one, two or three bars.
- Shapes work in **plain grey**, so nobody has to tell red from green.
- The title gets the width back, and the accent is free for the **main action and the selected row**.

**Do**

- Keep the word one step away: in a tooltip, in the filter and on the detail screen.
- Save one colour for the state that needs someone to act, like overdue.

**Don't**

- Invent a shape for every status. Past about five, words are quicker.
- Colour IDs and titles like links when the whole row opens.

**Web:** an inline icon in the secondary text colour, with the word hidden beside it for screen readers.

**Phone:** the shapes lead the row, and the screen it opens spells them out. Nobody can hover there.
