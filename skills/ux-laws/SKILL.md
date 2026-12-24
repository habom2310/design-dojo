---
name: ux-laws
description: Named UX laws as screen rules for web and iOS, Android and Flutter apps - closure (next carousel card peeks a third), figure-ground (dim behind a dialog to 2.5:1), banner blindness (key info shouldn't look like ads), Parkinson's law (prefill and autofill), connectedness (join flow steps with a line), choice overload (lead with three options), proximity (gaps between groups 2x those inside), Hick's law (3 to 5 labelled tools, one accent, the rest behind More). Use when designing or reviewing carousels, modals, forms, checkout, pricing, cards, footers, posters, toolbars or crowded menus. Not for scrim colour (see color-and-palettes), white space or line length (see layout-and-spacing), sheet animation (see overlay-and-loading-transitions) or single text fields (see form-input-fields).
---

# UX laws for screens

Each law is a habit of how people see and decide, turned into a rule for screens. They're about layout and flow. Timings come from `motion-principles` and scrim colours from `color-and-palettes`.

| Law | Screen rule | Number to aim for |
| --- | --- | --- |
| Closure | Let the next card peek | about 30% of it visible |
| Figure-ground | Dim what's behind | background text at about 2.5:1 |
| Banner blindness | Important things must not look like ads | no banner-shaped boxes for key news |
| Parkinson's law | Fill in what you know | 30 keystrokes down to about 7 |
| Connectedness | Join the steps | one line through every step |
| Choice overload | Fewer options up front | about 3, one recommended |
| Proximity | Space by group | 2x the gap between groups |
| Hick's law | Fewer equal choices at once | 3 to 5 labelled tools, the rest in More |

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Closure: let the next card peek

> A card cut in half tells you to keep going.

**Key insights**

- People finish shapes they can only partly see.
- With about **a third of the next card** showing, a row says "swipe".
- A row that ends exactly on a card edge says "that's all".

**Do**

- Size cards so the last visible one is always cut.
- Add a "See all" link and arrow buttons.

**Don't**

- Make swiping the only way through.
- Let the peek be so thin it looks like a mistake.

**Web:** scroll snap, arrows on hover and focus, two or three cards plus a peek.

**Phone:** cards at 75 to 85% of the screen width.

## Figure-ground: dim what's behind

> One thing in front, everything else out of the way.

**Key insights**

- Dark text on white has a contrast of about 17:1. Behind a dialog it **competes**.
- A black scrim at about **68%** brings it down to 2.5:1: still there, but quiet.
- At 20% the page keeps fighting for attention.

**Do**

- Measure the text behind the scrim on your own colours.
- Fade the scrim in with the dialog.

**Don't**

- Hide the page completely. People lose their place.
- Dim for a small menu that blocks nothing.

**Web:** style `::backdrop` on a `<dialog>`.

**Phone:** system sheets and dialogs already dim. Darken more only if the content still competes.

## Banner blindness

> If it looks like an ad, nobody reads it.

**Key insights**

- People skip **wide, loud, boxed strips** without noticing they do it.
- Put the message **next to the thing it affects**: the price, the button, the field.
- In the page's own type and a quiet tint, it reads as content.

**Do**

- Keep real promotions looking different from system messages.
- Say the news in the first few words (`layout-and-spacing`, "Lead with the two most telling words").

**Don't**

- Animate an important notice.
- Put a deadline in a side rail.

**Web:** the top strip and the right column get skipped the most.

**Phone:** so does the slot under the navigation bar, and cards between feed items.

## Parkinson's law: fill in what you know

> Never ask for something you already have.

**Key insights**

- The same checkout drops from about **30 keystrokes to 7**.
- The account, the device and the last step already know most of it.
- A form grows to fill the patience people bring to it.

**Do**

- Set the right `autocomplete` value on every field.
- Default the country, the address and "billing same as delivery".

**Don't**

- Reject spaces and dashes in a card or phone number.
- Ask again for something from an earlier step.

**Web:** `autocomplete`, `inputmode`, and Apple Pay or Google Pay.

**Phone:** content types let the phone offer the saved email and the code from a text.

## Connectedness: join the steps

> A line turns five screens into one journey.

**Key insights**

- Things joined by a line read as **one group**, more than things that are only near each other.
- The **filled part** of the line shows how far you've come.
- Loose dots read as separate screens.

**Do**

- Mark the current step in words, not only colour.
- Use a line before you reach for a box.

**Don't**

- Fill the line past the current step.
- Hide how many steps are left.

**Web:** an ordered list with the line drawn between items.

**Phone:** past four steps, write "Step 2 of 5" over a progress bar.

## Choice overload: three up front

> Fewer options, more decisions.

**Key insights**

- Lead with about **three options** and mark one as recommended.
- The rest wait behind **"Compare all"**.
- The effect depends on the situation, so test it on your own page.

**Do**

- Pre-select the option most people take.
- Use filters or search for long lists.

**Don't**

- Put eight plans side by side.
- Recommend the most expensive one by habit.

**Web:** three columns, with the recommended one slightly raised.

**Phone:** one full card for the recommended plan, compact rows for the others.

## Proximity: space by group

> Close together means it belongs together.

**Key insights**

- The gap between groups is at least **twice** the gap inside them.
- Even gaps turn everything into one long list.
- Blur the screen: you should count **groups, not lines**.

**Do**

- Put a label clearly closer to its own field.
- Leave more room above a heading than under it.

**Don't**

- Add a divider before you've tried space.
- Shrink only the outer gap on a small screen.

**Web:** two tokens, one inside groups and one between them.

**Phone:** shrink both and keep the ratio, like 4 and 16. Grouped lists already do this.

## Hick's law: trim the crowded toolbar

> Twelve equal icons is a hunt. Four with names is a glance.

**Key insights**

- Each **doubling of equal choices** adds another moment of hesitation.
- Keep the **3 to 5** daily tools, give one the accent, and put the rest in More.
- A word under each icon helps as much as removing one.

**Do**

- Group what's left by job, with a gap between groups.
- Give frequent users shortcuts.

**Don't**

- Remove features. Remove equal choices.
- Give the accent to two buttons.

**Web:** labels, tooltips with the shortcut, and a command palette for big tools.

**Phone:** a bottom bar fits about five labelled tools. More opens a sheet.
