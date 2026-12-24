---
name: overlay-and-loading-transitions
description: Things that open, close or load on web and in iOS, Android and Flutter apps - a card that expands into its detail view, menus and popovers that grow from their trigger, a command palette (Cmd+K) with keyboard shortcut hints, alerts that grow out of a pill, tooltips (delay, shortcut, placement), bottom sheets, toasts/snackbars, skeleton screens instead of spinners (shimmer, no layout shift), list rows that cascade in. Use when building card-to-detail transitions, menus, sheets, tooltips, toasts, status pills, loading states, spinners, placeholders or staggered lists. Not for loading text labels (see text-and-number-motion) or drag gestures (see gesture-and-drag-motion).
---

# Overlay and loading transitions

Overlays should look like they come *from* something, and loading states should hand over to content without a jump. Tokens come from `motion-principles`.

Which loader for which wait:

| The wait | Show |
| --- | --- |
| Under about 300 ms | Nothing. A placeholder that flashes by is worse than a tiny pause |
| Content with a known layout (feed, card, profile, table) | Skeleton |
| A small action with no layout to preview (a button sending, pull to refresh) | Spinner, on the thing itself |
| Long, or with real progress to report (upload, export) | Progress bar, with words saying what is happening |
| A tap that nearly always works (like, save, follow) | No loader: "Instant like that rolls back" in `icon-and-button-feedback` |

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Card that expands into its detail view

> The card doesn't open a page. It becomes the page.

**Key insights**

- The same box grows from card to detail in about **350 ms**, fast first and then slow. Closing takes about 250 ms.
- People see **one object** change size, so they know where they are and how to get back.
- The image and title are the shared parts. The rest fades in **50 to 100 ms** after the box settles, so text never stretches.

**Do**

- Give the card and the detail the same `view-transition-name` or `layoutId`, never both on the page at once.
- Shrink back into the same card on close.

**Don't**

- Animate two separate elements and hope they look like one.
- Stretch text along with the box.

**Web:** the View Transitions API. Browsers without it simply switch.

**Phone:** `.navigationTransition(.zoom)`, `SharedTransitionLayout` or `Hero`. In a two-pane tablet layout, highlight the card and cross-fade the detail pane instead.

## Menu that grows from its trigger

> A menu should come out of the button you pressed.

**Key insights**

- Start at **scale 0.95** with the origin at the **corner touching the button**. From 0 it balloons out of a dot.
- About **200 ms** in and 160 ms out. At 600 ms it feels like waiting.
- The origin stays the same on close, so the menu goes back where it came from.

**Do**

- Flip the origin when the menu flips above the button. Most libraries give you a CSS variable for it.
- Return focus to the button when it closes.

**Don't**

- Scale from the centre. It seems to appear from nowhere.
- Cascade the items inside.

**Web:** `transform-origin` plus a scale, or a `popover` with `@starting-style`.

**Phone:** more than a few actions, or any form, opens as a bottom sheet. Tablets keep the popover.

## Command palette that teaches the shortcuts

> Show the key beside the command, and people soon stop needing the menu.

**Key insights**

- One key press opens a search box over **every command**, so nobody has to remember which menu it's in.
- Each row shows its **own key** on the right. After reading it a few times, people press the key and skip the palette.
- The buttons people use most carry the same small key hint.
- It opens dozens of times a day, so **150 ms is the limit**, with no overshoot. The cursor is in the box from the start.

**Do**

- Highlight the best match, so Enter runs it without an arrow key.
- Put keyboard focus back where it was when the palette closes.

**Don't**

- Make the palette the only way to reach a command.
- Let a single-letter shortcut fire while someone is typing in a field.

**Web:** a `<dialog>` with a search field and a list, opened with ⌘K on a Mac and Ctrl K elsewhere.

**Phone:** there are no keys to teach, so it becomes an Actions sheet with a search field. The hints come back on a tablet with a keyboard.

## Toolbar tooltips: only the first waits

> You already waited once. Don't make people wait again.

**Key insights**

- The first tooltip waits **400 to 600 ms** and fades in over about 150 ms.
- While one is open, or within **300 ms** of closing, the next one shows **at once with no animation**.
- It closes about **100 ms** after the pointer leaves, so a small slip off the edge doesn't make it blink.
- A pointer that is only passing through opens nothing, and a toolbar becomes something you can scan.

**Do**

- Show the tooltip on keyboard focus without a delay, and close it with Escape.
- Style only the delayed state when your library marks both.

**Don't**

- Replay the fade on every button.
- Open at 0 ms. Every trip across the screen then sets off a row of labels.

**Web:** one shared timer for the group. Radix has it built in.

**Phone:** there's no hover, so give icons visible labels. A long press can show the name.

## Tooltip: a name and a key, nothing more

> A tooltip gets one glance. Give it a name and a key, not a paragraph.

**Key insights**

- Its whole job is to **name an icon** and show its **shortcut**, like "Duplicate ⌘D". People read that without stopping.
- A full sentence is a **popover**: it opens on a click and stays until people are done with it.
- **Touch has no hover.** Whatever people need before they tap has to be on the screen already.
- If a screen only makes sense with its tooltips open, the labels are missing.

**Do**

- Use the same word as the menu and the command palette, and take the key from the same list.
- Put a "?" or "Learn more" beside things that need explaining, and open the sentence from there.

**Don't**

- Repeat a label that is already visible.
- Hide a price, a limit, a warning or the reason a button is off in a tooltip.

**Web:** the button's own `aria-label` carries the name. The tooltip is the same word for people who see it.

**Phone:** turn the icon bar into rows or tabs with an icon and a name. A long press can show the name as an extra, never as the only way.

## Tooltip that keeps clear of its button

> A tooltip that covers the button hides the very thing it explains.

**Key insights**

- Leave a gap of **6 to 8px**, with a small arrow that ties it to the button.
- It opens above and **flips below** when there is no room. Near a side edge it slides in, and the arrow keeps pointing at the button.
- **240px** wide at most and **13px** text, so even a long name stays a glance.
- Strong contrast: the text colour as the background, the page colour as the text.

**Do**

- Keep 8px between the tooltip and the edge of the window.
- Draw it above everything else, so a panel that hides its overflow can't cut it off.

**Don't**

- Place it at the pointer. It moves around and ends up on top of the icon.
- Let it take clicks meant for the button next door.

**Web:** Floating UI or Radix does the gap, the flip and the arrow. CSS anchor positioning does the gap and the flip on its own.

**Phone:** always above, because the finger covers what's below. The system's own tooltips already flip and stay on the screen.

## Toast in and out

> Arrive softly, leave quickly.

**Key insights**

- It rises **16px** out of a blur in about **350 ms** and leaves in **180 ms**.
- Nobody watches a toast go, so the exit can be half as long.
- Both use ease-out, so it moves the moment it's dismissed.

**Do**

- Announce it with `role="status"`.
- Let people swipe it away on touch.

**Don't**

- Put an error people must act on in something that disappears.
- Stack more than about three.

**Web:** bottom right on wide screens, bottom centre on narrow ones, above the safe area.

**Phone:** Android has the Snackbar. iOS has no system toast, so use a small banner or a confirmation in place.

## Alert that grows out of a pill

> Nothing pops in. The shape that was there opens up.

**Key insights**

- The pill's own width, height and corners change on a **spring**.
- The content waits about **180 ms** for the shape, and leaves first when it closes. That way text never squashes.
- People already know where to look, because the pill was always there.

**Do**

- Keep the alert to one message and at most two actions.
- Shrink back to the pill by itself when nothing needs a decision.

**Don't**

- Draw a fake pill under a real Dynamic Island. Live Activities go there.
- Use it for errors that block the screen.

**Web:** animating `width` and `height` is fine for one small element.

**Phone:** keep it below the top safe area, clear of the cut-out. On tablets, make it as wide as its message, not the window.

## Spinner or skeleton, same wait

> The wait is just as long. It only feels shorter.

**Key insights**

- A spinner says **"wait"**. A skeleton shows **what's coming**, so people start reading the layout.
- Both cards here load in the same 1.8 seconds.
- Under **300 ms**, show nothing at all. A flash of grey is worse than a tiny pause.

**Do**

- Use a skeleton for feeds, cards, profiles and tables.
- Use a spinner on the button itself for a small action.

**Don't**

- Fill the screen with one spinner in the middle.
- Leave a skeleton shimmering after a failure. Say what happened and offer Try again.

**Web:** mark the area `aria-busy` while it loads.

**Phone:** fill the first screen and no more, and keep the header and tab bar real and usable.

## Shimmer in reading direction

> One band of light, the way you read.

**Key insights**

- A **single band** crosses the whole card from left to right.
- Backwards, the card looks like it's rewinding.
- A separate shimmer on every bar looks busy.

**Do**

- Flip the direction for right-to-left languages.
- Hold still under reduced motion.

**Don't**

- Run the band fast. About 1.5 s a pass is calm.
- Use strong contrast. It should only just show.

**Web:** one gradient on the card, or `background-attachment: fixed` across its parts.

**Phone:** a gradient mask over the whole placeholder, not one per shape.

## Skeleton that matches, so nothing jumps

> Same shapes, same places, 0px of movement.

**Key insights**

- One grey shape per real element: a **circle** for the photo, a **short bar** (about 40% wide) for the name, long bars for text, a block for the picture.
- Placeholder and content share **one grid cell**, so what's below moves **0px**.
- Three generic bars are shorter than the real thing, and everything under them gets shoved down.
- Three to five shapes per card are enough to recognise it.

**Do**

- Keep each image's `aspect-ratio` on its placeholder.
- Cross-fade the content in, exactly over the shapes.

**Don't**

- Draw timestamps, badges and menu dots.
- Guess the height. Clamp long text, or use the usual number of lines.

**Web:** check it with Layout Shift in the browser's performance panel. It should be 0.

**Phone:** `.redacted(reason: .placeholder)` gives you matching shapes in SwiftUI. In Compose, draw them in the same slots.

## List rows that cascade in

> The list pours in from the top.

**Key insights**

- Tall rows start **70 ms** apart, one-line rows about 30 ms, each rising 8px.
- Only the first **6 to 8 rows** cascade. The rest arrive with the last one, so long lists don't make people wait.
- It belongs to the first load, or to a whole new set.

**Do**

- Start it when the skeleton hands over.
- Count the rows that fit on the screen and cap it there.

**Don't**

- Cascade rows inside a sheet that is itself sliding in.
- Replay it when someone scrolls back.

**Web:** `animation-delay` from an index, capped with `min()`.

**Phone:** fewer rows fit, so cap it sooner. Rows that load while scrolling just fade in.
