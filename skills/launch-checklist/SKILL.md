---
name: launch-checklist
description: Polish pass and pre-publish audit for a website or a mobile/tablet app - five design tokens that turn a grey wireframe or AI-built screen into a finished one (colour roles, 4px spacing, type scale, nested radius, two shadows) with a console audit for off-token values, share previews (title, description, Open Graph image), visible focus rings, no sideways scroll on phones, urgency in words not only red, a 17-point checklist pointing to the fixes in other design-dojo skills, and app release checks (screen sizes, text size, safe areas, screen readers). Use when setting up or auditing design tokens, or reviewing, QA-ing or polishing a site or app before launch, or when a UI looks like a wireframe or vibe-coded. Not for building one component (use the matching skill).
---

# Launch checklist

The last pass before something goes public. Most of what makes a quick build look unfinished is a dozen small misses, and each has a short fix. Run the 17 points at the end over every page, fix what fails, and use the patterns here for the checks no other skill covers.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Five tokens: grey wireframe to finished screen

> Nothing gets added. Every value just finds its place.

**Key insights**

- Five sets, in this order: **colour roles, spacing on 4, type scale, nested radius, two shadows**.
- Colour changes the most at once. Shadows come last, because depth only reads on a tidy layout.
- If a value isn't a token, it's a **guess**.

**Do**

- Snap each value to the nearest token: 13px to 12, 19px to 16 or 24.
- Fix the worst set first.

**Don't**

- Add decoration to hide a loose layout.
- Name tokens after a hue. Name them after their job.

**Web:** a console check that lists stray values is in [token-audit](references/token-audit.md).

**Phone:** put the same five sets in the platform theme, and check they still scale with text size.

## Share previews

> The first impression often happens in a group chat.

**Key insights**

- Without tags, a link shows the **starter template's title** and a grey box.
- Every public page needs a **real title, one line of description and a 1200 by 630 image**.
- Chat apps crop the edges, so keep the message in the middle.

**Do**

- Paste the link into a real chat after you deploy.
- Add a favicon.

**Don't**

- Leave "Create Next App" as the title.
- Put small text in the image.

**Web:** Open Graph and Twitter tags in the page head.

**Phone:** the app's version of this is its icon, launch screen and store screenshots. Show the real screens.

## Keep the focus ring

> People who use a keyboard need to see where they are.

**Key insights**

- One global `outline: none` leaves them with **no idea what's selected**.
- `:focus-visible` shows the ring for keys and **not for clicks**.
- The ring needs **3:1** contrast with what's around it.

**Do**

- Tab through every page once, menus and dialogs included.
- Give the ring a small offset, so it doesn't touch the edge.

**Don't**

- Remove an outline without a replacement.
- Let focus land on something hidden.

**Web:** one `:focus-visible` rule for the whole site.

**Phone:** the match is a label on every icon button and a sensible reading order for screen readers.

## Nothing scrolls sideways

> One long link can make a whole page wiggle.

**Key insights**

- The usual causes are a long URL, a wide image, a table or a **line of code**.
- Long text wraps, images stop at **100%**, and code scrolls in **its own box**.
- Flex and grid children need permission to shrink: `min-width: 0`.

**Do**

- Test at 320px wide.
- Find the culprit with the one-line console check.

**Don't**

- Hide it with `overflow-x: hidden` on the body. Sticky headers can break.
- Shrink a table until nobody can read it.

**Web:** `overflow-wrap: anywhere` and a scroll box for wide things.

**Phone:** check the smallest phone at the largest text size too.

## Say urgency in words

> Red says something. Words say what.

**Key insights**

- **"Past due since Aug 9"** works for everyone. A red date doesn't.
- An icon helps people who scan.
- The button should match the urgency: a strong **Pay now**, not a quiet Pay.

**Do**

- Pair every coloured state with text.
- Check the screen in greyscale.

**Don't**

- Mark required fields or errors only in red.
- Use the same alarm for "due soon" and "overdue".

**Web:** put the words in the page, not in a tooltip.

**Phone:** sunlight washes colours out, so words matter even more.

## The 17-point pre-publish pass

> Seventeen small checks, one page at a time.

**Key insights**

- Each point is a **yes or no**, and each has a fix in one of the skills.
- Run it on **every page**, not only the home page.
- Reporting only what fails keeps the list useful.

**Do**

- Name the page, the element and the one-line fix.
- Run it again after the fixes.

**Don't**

- Save it for launch day. An hour the week before is calmer.
- Tick a point you haven't looked at.

**Web:** check at 320, 768 and 1440px, in both themes.

**Phone:** add the smallest and largest phone, a tablet, the largest text size, safe areas and a screen reader.

## The 17 points

Run every item over each page. The skill in brackets has the fix.

1. Each section starts on one or two left edges, not five. (`visual-polish-details`)
2. Real title, description and preview image when the link is shared. (this skill)
3. Animations run smoothly; video loops are 24 fps or more. (`motion-principles`)
4. All greys come from one hue. (`color-and-palettes`)
5. No button label wraps onto two lines. (`visual-polish-details`)
6. Gradient fades and scrims have no hard line. (`color-and-palettes`)
7. Codes, keys and IDs use slashed zeros. (`visual-polish-details`)
8. Overlapping items fade as a group. (`motion-principles`)
9. Active highlights stick out; the text stays on its edge. (`visual-polish-details`)
10. Every colour (success and error included), gap, font size, radius and shadow comes from a token; the five-token audit finds the rest. (this skill, `color-and-palettes`)
11. Tabbing shows a visible focus ring everywhere. (this skill)
12. Nothing scrolls sideways at 320px. (this skill)
13. No thin weights on small text. (`visual-polish-details`)
14. Urgent states are said in words and icons, not only in red. (this skill)
15. Full-screen heroes use `100svh`. (`visual-polish-details`)
16. Shadows on coloured surfaces are tinted, not grey. (`color-and-palettes`)
17. Quote marks hang outside the text edge. (`visual-polish-details`)

On a landing page or an app's welcome screen, also run the thirteen checks in `landing-page-sections` (outcome headline, one real quote, feature cards that show the product, eyebrow badge, borders, status dots, one primary action, spacing, backdrop, grain, live product shot, entrance order, parallax).

When reporting an audit, list only what fails, each with the page, the element and the one-line fix.
