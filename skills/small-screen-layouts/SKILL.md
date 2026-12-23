---
name: small-screen-layouts
description: Responsive fixes for app and dashboard screens that look right on a laptop and break on a 375px phone, on web and in iOS, Android and Flutter apps - wide data tables that become cards under 640px, big KPI numbers that stay on one line (about 30px, tabular digits), 44px touch targets for fingers only (pointer coarse) while the mouse layout stays dense, and a fixed bottom bar, tab bar or sticky action bar with safe area padding that never covers the last row. Use when making a desktop layout, admin panel, table, dashboard or checkout work on mobile, or reviewing one at phone width. Not for white space and gap sizes (see layout-and-spacing), text field size and keyboards (see form-input-fields), hit areas around small icons (see visual-polish-details), finding sideways scroll (see launch-checklist) or how a full-size table looks (see data-tables).
---

# Small-screen layouts

A screen built on a laptop rarely fails on a phone all at once. It fails in the same few places: the table, the big number, the small buttons and the bar at the bottom. Check those at 375px before anything else. Spacing uses the tokens from `layout-and-spacing`. Text fields break in their own way (the page zooms in); that fix is in `form-input-fields`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Table to cards on a phone

> A six-column table on a phone hides the column people came for.

**Key insights**

- Below about **640px**, each row works better as a card: name and status on top, then one label and value per line.
- What gets cut off is whatever sits on the right, and that's often the **status or the amount**.
- Each value loses its column header, so it needs its **own label** on the card.
- If people compare numbers down a column, keep the table: pin the first column and let the rest scroll (see `data-tables`).

**Do**

- Lead the card with what identifies the row and what state it's in.
- Drop or tuck away the columns nobody needs on the move.
- Make the whole card open the detail.

**Don't**

- Shrink the text until six columns fit.
- Leave a sideways swipe as the only way to reach the status.

**Web:** one table in the HTML, restyled with a media or container query, so nothing is written twice.

**Phone:** use a list with a two-line row on phones and a real table on tablets, switched by window width and not by device name.

## Big numbers stay on one line

> A large amount that wraps leaves its plus sign alone on the line above.

**Key insights**

- A 48px figure fits a laptop card. In a phone card, about **30px** is as large as it can go and still hold a real amount.
- Browsers may break a line between a **plus or minus sign and the currency symbol**, so the number splits where it hurts most.
- Tabular digits keep the width steady when the value updates.
- Test with the **longest** value you'll ever show, not the one in the mockup.

**Do**

- Turn wrapping off and cap the size on narrow cards.
- Shorten long amounts (1.28M) and give the full figure in the detail view.

**Don't**

- Cut a number off with an ellipsis. "$1,28…" is wrong, not short.
- Size it by screen width when the card is what limits it.

**Web:** `white-space: nowrap` plus a size that follows the card's width through a container query.

**Phone:** one line with a minimum scale, so the figure shrinks a little at large text sizes instead of wrapping.

## 44px for thumbs, dense for a mouse

> Row buttons sized for a mouse pointer get missed by a thumb.

**Key insights**

- A 28px button is fine under a mouse. A thumb needs about **44px**.
- Ask what's pointing, not how wide the screen is: `pointer: coarse` means a finger, `pointer: fine` a mouse or trackpad.
- That way a tablet gets big targets on a wide screen, and a narrow desktop window **stays dense**.

**Do**

- Set one control height token, and raise it once for touch.
- Grow the row with the button, and keep 8px between neighbours.

**Don't**

- Use a width breakpoint to guess whether someone is using touch.
- Make the desktop table airy just to suit phones.

**Web:** one `@media (pointer: coarse)` rule changes the token for every button, tab and menu row.

**Phone:** always 44 pt on iOS and 48 dp on Android. Density only comes back on desktop builds.

## Bottom bar that hides nothing

> A bar pinned to the bottom sits on top of your last row until you make room for it.

**Key insights**

- A fixed bar takes up no space in the page, so the list ends **underneath** it.
- Two gaps are needed: the bar pads itself above the **home indicator**, and the list ends one bar height earlier.
- The bug only shows when you scroll **all the way down**, so it's easy to miss in review.

**Do**

- Add the bar's height, the safe area and 16px as padding below the list.
- Let the bar's background run to the edge of the screen and keep its buttons above the safe area.

**Don't**

- Type the safe area in as a fixed 34px. It's 0 on many phones and changes when the phone turns.
- Forget the keyboard: a focused field can end up behind the bar too.

**Web:** `position: sticky; bottom: 0` at the end of the page keeps its own space. With `fixed`, add the padding yourself.

**Phone:** hand the bar to the system (`safeAreaInset`, `Scaffold`) and the list gets its room for free.
