---
name: billing-screens
description: Lay out a billing, subscription or plan settings page that answers "how much, and when" first, on web and in iOS, Android and Flutter apps - next charge and date at the top, a warning with an Update card button before the card expires, invoice rows that start with the date and end with the invoice number, the prorated amount due today shown before a plan change is confirmed, and cancelling as a plain text link that says what happens next. Use when building or reviewing a billing page, plan change, payment method, invoice list or cancel flow. Not for pricing sections and paywalls (see landing-page-sections), table styling (see data-tables) or card fields (see form-input-fields).
---

# Billing screens

People open a billing page with one question: how much will I pay, and when? After that they want no surprises: a card that fails without notice, a charge nobody mentioned, a cancel button they can't find. Each pattern here answers one of those before it turns into a support request.

Sizes come from `typography`, status styles from `color-and-palettes`, and row lines and heights in the invoice list from `data-tables`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## The next charge goes first

> People open billing for one number. Don't make them look for it.

**Key insights**

- Put the **amount, the date and the card** together at the top. That's the whole answer in one glance.
- The plan's feature list was for choosing a plan. Here it **pushes the answer down**, so the plan becomes one row.
- A good order is charge, plan, usage, payment method, invoices, cancel: from what people **check** to what they rarely **change**.
- The amount is the largest text on the page, about **2.5x** the body size.

**Do**

- Show the final amount, with tax and discounts already in it.
- Write the date in full ("May 14, 2026"), and add "in 3 days" only when it's close.

**Don't**

- Open with an upgrade banner. People here already pay you.
- Leave the top empty when nothing is due. Say "No upcoming charge" and why.

**Web:** one column, about 560 to 720px wide. The charge card spans it, and the plan row sits right under it.

**Phone:** the amount, date and card fit above the fold, before any list of settings.

## Warn before the card fails

> A payment that fails is a warning that came too late.

**Key insights**

- You know the card's expiry month and the next charge date, so you can **see the failure coming**.
- A card works until the **last day of its expiry month**. 04/26 pays on April 30 and fails on May 14.
- The warning says three things: **what** will happen, **when**, and the button that fixes it.
- After the fix, say the next charge is covered. A banner that just disappears leaves people wondering.

**Do**

- Put **Update card** inside the warning, and open the card form right there.
- Start about 30 days ahead, and send one email too. Few people visit billing by chance.

**Don't**

- Show red text on the expiry date and nothing else. It says something is wrong, not what to do.
- Warn while the next charge is still covered. An early warning is one more thing to dismiss.

**Web:** the warning goes above the charge card, in the page. A toast is gone before anyone acts on it.

**Phone:** the same banner at the top of the billing screen, with the button on its own line under the text.

## Invoice rows: date first, number last

> People remember when they paid, not what the invoice was called.

**Key insights**

- Five facts are enough: **date, amount, status, invoice number, download**. In that order.
- Dates down the left edge make the list **scannable by month**, newest first.
- The number matters to an accountant who already has it. Keep it, small and muted, near the end.
- The coming charge can be the **first row**, marked "Upcoming", so the list matches the amount at the top.

**Do**

- Show the latest five or so, with the total and a link to the rest: "Latest 5 of 16".
- Put the date in the download's file name and in its label for screen readers.

**Don't**

- Repeat the plan name on every row. It's the same on all of them.
- Hide the download behind a row menu or a detail page.

**Web:** a real table, with an export for everything next to "Show all".

**Phone:** two lines per row: date and amount on top, number and status under them, download at the end.

## Show today's charge before they confirm

> The new monthly price isn't what they pay today. Say both.

**Key insights**

- A change in the middle of a period costs the **difference for the days left**. 15 of 30 days at $72 more is $36.
- Show two amounts: **due today**, then the new price with the date it starts.
- Put the amount **on the button**: "Pay $36.00 and switch". It can't be missed there.
- Get the amount from the billing system, and charge **that same quote**, or the two can differ by a few cents.

**Do**

- Update the amount as soon as another plan is picked, before any confirm button.
- Say what happens on a downgrade: when it starts, and that nothing is due today if that's so.

**Don't**

- Write "prorated" and leave the maths to them. Say "for the 15 of 30 days left".
- Show the amount for the first time on the receipt.

**Web:** keep the button's place fixed while the amount loads, and announce the new amount to screen readers.

**Phone:** plan choices in a sheet, with the amount and the button pinned at the bottom.

## Cancel is a plain link

> A red button shouts, a hidden one traps. A link just says where to go.

**Key insights**

- Cancelling is **normal and can be undone**, so it doesn't need an alarm colour.
- Hiding it doesn't keep people. It turns a cancellation into a **complaint or a disputed charge**.
- Its place is the **bottom of the billing page**: easy to find, and never pressed by accident.
- One short step says what happens next: **until when it works, what they keep, and how to come back**.

**Do**

- Name both buttons by what they do: "Keep plan" and "Cancel plan", side by side and the same size.
- Afterwards show the end date and a **Resume plan** button in the same place.

**Don't**

- Label the way out of the dialog "Cancel". Nobody can tell which cancel it means.
- Ask people to call, write or answer a survey first. In many places the law says leaving must be as easy as joining.

**Web:** a text button at the end of the page that opens a small dialog.

**Phone:** the same line at the end of the screen, opening a sheet. A subscription bought in an app store is cancelled there, so link straight to it.
