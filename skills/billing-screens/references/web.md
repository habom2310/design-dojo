# Billing screens: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings. The snippets build one page, so they can be used together.

## Shared setup

```css
:root {
  --surface: #fff;
  --ink: oklch(20% 0.02 265);
  --ink-2: oklch(45% 0.015 265);          /* labels, dates, invoice numbers */
  --line: rgb(0 0 0 / 0.1);
  --warn-soft: oklch(95.5% 0.045 85);     /* the card warning */
  --good-soft: oklch(95% 0.04 150);
}

.billing { display: grid; gap: 16px; max-width: 640px; container-type: inline-size; }
.billing > section { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 16px; }
.muted { color: var(--ink-2); font-size: 0.875rem; }
```

If the project already has colour, type or spacing tokens, map to those instead of adding a second set.

Keep money as whole cents in code, and format it once:

```js
const money = (cents, currency = 'USD') =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(cents / 100);
const day = date => new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
```

A few currencies, like the yen, have no cents, so use the smallest unit your payment provider reports.

## The next charge goes first

**Looks like:** the first card on the page holds "Next charge", a large "$120.00" and "May 14, 2026 · Visa ending 4242". Under it is one row: "Team plan, 6 seats, $20 each a month" with a Change plan button. Usage, card and invoices follow.

**Rule of thumb:** amount, date and card before anything else, the amount at about 2.5x the body size.

```html
<main class="billing">
  <h1>Billing</h1>
  <section class="next-charge" aria-labelledby="next">
    <h2 id="next" class="muted">Next charge</h2>
    <p class="amount">$120.00</p>
    <p class="muted"><time datetime="2026-05-14">May 14, 2026</time> · Visa ending 4242</p>
  </section>
  <section class="plan-row">
    <div><h2>Team plan</h2><p class="muted">6 seats, $20 each a month</p></div>
    <button type="button">Change plan</button>
  </section>
  <!-- usage, payment method, invoices, cancel -->
</main>
```

```css
.next-charge :is(h2, p) { margin: 0; font-weight: 400; }
.next-charge .amount { font-size: 2.4375rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; }
.plan-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.plan-row :is(h2, p) { margin: 0; font-size: 1rem; }
```

What the top says in each state:

| State | Amount line | Second line |
| --- | --- | --- |
| Active | $120.00 | May 14, 2026 · Visa ending 4242 |
| Trial | $0.00 today | Then $120.00 on May 14, 2026 |
| Billed by usage | About $84.00 so far | Final amount on May 14, 2026 |
| Cancelled | No more charges | Team stays on until May 14, 2026 |
| Payment failed | $120.00 is overdue | Visa ending 4242 was declined on May 14 |

- Two subscriptions? Show the nearest charge at the top and list both under it.
- An overdue state needs words and an icon as well as a colour. That's "Say urgency in words" in `launch-checklist`.

## Warn before the card fails

**Looks like:** a soft yellow box above the charge: "Your card expires before the next charge. It works until April 30. $120.00 is due on May 14." with an Update card button. After the update the box turns green and says "Card updated. Your May 14 charge is covered."

**Rule of thumb:** warn when the last day of the expiry month falls before the next charge, starting about 30 days ahead.

```js
// expMonth is 1 to 12, as printed on the card. Day 0 of the next month is the last day of this one.
function cardWarning({ expMonth, expYear, nextCharge, today = new Date(), leadDays = 30 }) {
  const lastDay = new Date(expYear, expMonth, 0, 23, 59, 59);
  if (nextCharge <= lastDay) return null;                      // the next charge is fine
  const daysToCharge = (nextCharge - today) / 86_400_000;
  if (daysToCharge > leadDays) return null;                    // too early to act on
  return { lastDay, nextCharge, expired: today > lastDay };
}
```

```html
<div class="notice" role="status">
  <svg class="icon" aria-hidden="true"><use href="#alert-triangle" /></svg>
  <div>
    <strong>Your card expires before the next charge</strong>
    <p>It works until April 30. $120.00 is due on May 14.</p>
  </div>
  <button type="button" class="primary">Update card</button>
</div>
```

```css
.notice { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; padding: 14px 16px; border-radius: 12px; background: var(--warn-soft); }
.notice p { margin: 0; }
.notice.is-done { background: var(--good-soft); }
.notice button { grid-column: 2; justify-self: start; min-height: 44px; margin-top: 8px; }
@container (min-width: 480px) {
  .notice { grid-template-columns: auto 1fr auto; align-items: center; }
  .notice button { grid-column: 3; margin: 0; }
}
```

- **Yearly plans:** 30 days before the charge can be long after the card expired. Check once more in the card's last month and warn then too.
- **Many providers renew card details by themselves.** Check for the new expiry date before you warn, or you'll worry people about a card that's already fine.
- **If it still fails,** the same box says so, with the date of the next try and what stays on until then.
- Card fields follow `form-input-fields`. Use the provider's own card form, so card numbers never reach your server.

## Invoice rows: date first, number last

**Looks like:** "Apr 14, 2026" at the left edge, then $120.00, Paid, a small grey INV-20841 and a download button. The first row is the coming charge, marked Upcoming. Under the table: "Latest 5 of 16" and "Show all".

**Rule of thumb:** date, amount, status, number, download. If a column holds the same thing on every row, take it out.

```html
<table class="invoices">
  <caption class="visually-hidden">Invoices</caption>
  <thead>
    <tr><th scope="col">Date</th><th scope="col" class="num">Amount</th><th scope="col">Status</th><th scope="col">Invoice</th><th scope="col"><span class="visually-hidden">Download</span></th></tr>
  </thead>
  <tbody>
    <tr>
      <td><time datetime="2026-04-14">Apr 14, 2026</time></td>
      <td class="num">$120.00</td>
      <td>Paid</td>
      <td class="id">INV-20841</td>
      <td><a href="/invoices/20841.pdf" download="acme-invoice-2026-04-14.pdf" aria-label="Download the invoice from April 14, 2026">↓</a></td>
    </tr>
  </tbody>
</table>
```

```css
.invoices { width: 100%; border-collapse: collapse; font-size: 0.875rem; font-variant-numeric: tabular-nums; }
.invoices :is(th, td) { height: 48px; padding-inline: 8px; text-align: start; white-space: nowrap; }
.invoices tr + tr > td, .invoices tbody td { border-top: 1px solid var(--line); }
.invoices .num { text-align: end; }
.invoices .num + * { padding-inline-start: 24px; }    /* room between a right edge and a left one */
.invoices .id { font-family: ui-monospace, monospace; color: var(--ink-2); }
.invoices a { display: inline-grid; place-items: center; width: 44px; height: 44px; }

/* Narrow: two lines a row */
@container (max-width: 479px) {
  .invoices, .invoices tbody { display: block; }
  .invoices thead { position: absolute; clip-path: inset(50%); }
  .invoices tr { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; padding-block: 8px; border-top: 1px solid var(--line); }
  .invoices td { height: auto; border: 0 !important; }
  .invoices td:nth-child(1) { grid-area: 1 / 1; font-weight: 550; }
  .invoices td:nth-child(2) { grid-area: 1 / 2; }
  .invoices td:nth-child(3) { grid-area: 2 / 2; text-align: end; }
  .invoices td:nth-child(4) { grid-area: 2 / 1; }
  .invoices td:nth-child(5) { grid-area: 1 / 3 / span 2; }
}
```

- Changing `display` can make a browser drop the table's meaning for screen readers. Add `role="table"`, `row` and `cell` when you use the narrow layout.
- **Status** is a word in plain grey. "Paid" on nearly every row needs no green pill (see "Status as a shape, not a coloured pill" in `data-tables`). Let only a failed one stand out, with an icon.
- **Refunds** get their own row on the date they happened, with a minus sign.
- **For accountants,** search should also find an invoice by its number, and the export should include it.

## Show today's charge before they confirm

**Looks like:** picking Business shows "Due today $36.00", "$72.00 more a month, for the 15 of 30 days left" and "Then $192.00 a month from May 14". The button reads "Pay $36.00 and switch".

**Rule of thumb:** due today = the difference in price × days left ÷ days in the period. Show it, but take the real figure from the billing system.

```js
// For the design and for tests. Cents in, cents out.
const dueToday = ({ now, next, daysLeft, daysInPeriod }) =>
  Math.max(0, Math.round((next - now) * daysLeft / daysInPeriod));

dueToday({ now: 12000, next: 19200, daysLeft: 15, daysInPeriod: 30 });   // 3600
```

```jsx
function PlanQuote({ planId, onConfirm }) {
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    const stop = new AbortController();
    setQuote(null);
    fetch(`/api/billing/quote?plan=${planId}`, { signal: stop.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r)))
      .then(setQuote)
      .catch(() => {});                       // show a retry here, never a guessed amount
    return () => stop.abort();                // a slow answer for the last plan can't win
  }, [planId]);

  return (
    <div className="quote">
      <div aria-live="polite">
        <p className="due"><span>Due today</span><b>{quote ? money(quote.dueToday) : '…'}</b></p>
        {quote && <p className="muted">Then {money(quote.renewal)} a month from {day(new Date(quote.renewsOn))}</p>}
      </div>
      <button disabled={!quote} onClick={() => onConfirm(quote.id)}>
        {!quote ? 'Getting the amount' : quote.dueToday > 0 ? `Pay ${money(quote.dueToday)} and switch` : `Switch on ${day(new Date(quote.renewsOn))}`}
      </button>
    </div>
  );
}
```

```css
.quote { min-height: 160px; }                 /* the button stays put while the amount loads */
.due { display: flex; justify-content: space-between; align-items: baseline; font-weight: 600; }
.due b { font-size: 1.5625rem; font-variant-numeric: tabular-nums; }
```

- **Quote, then charge the quote.** Most providers work the amount out to the second, so a minute on this screen can change it. Save the moment the quote was made and send the same one with the change, and let a quote run out after a few minutes.
- **Charge now or later?** Some setups put the difference on the next invoice. Then the line reads "Due today $0.00" and the next invoice shows the sum. Say whichever is true.
- **Downgrades** usually start at the next renewal: "You keep Team until May 14". If you give credit instead, show the credit.
- **Adding seats** is the same question, so use the same two lines.
- If the amount changes while people look at it, roll the digits as in `text-and-number-motion`.

## Cancel is a plain link

**Looks like:** the last line on the page is an underlined "Cancel subscription". It opens a small dialog with three short facts and two buttons of the same size, "Keep plan" and "Cancel plan". Afterwards the top of the page says "No more charges" and the link has become "Resume plan".

**Rule of thumb:** one link, one dialog, done. Quiet, on the billing page itself, and never more steps than signing up.

```html
<button type="button" class="text-button" id="ask-cancel">Cancel subscription</button>

<dialog id="cancel" aria-labelledby="cancel-title">
  <h2 id="cancel-title">Cancel your Team plan?</h2>
  <ul>
    <li>It stays on until May 14</li>
    <li>You can still download your invoices</li>
    <li>You can resume any time</li>
  </ul>
  <form method="dialog" class="duo">
    <button value="keep">Keep plan</button>
    <button value="stop">Cancel plan</button>
  </form>
</dialog>
```

```css
.text-button { min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
.duo { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.duo button { min-height: 44px; }
```

```js
const dialog = document.querySelector('#cancel');
document.querySelector('#ask-cancel').addEventListener('click', () => { dialog.returnValue = ''; dialog.showModal(); });
dialog.addEventListener('close', async () => {
  if (dialog.returnValue !== 'stop') return;                  // Escape and Keep plan change nothing
  const { endsOn } = await cancelAtPeriodEnd();               // your call
  showCancelled(endsOn);                                      // the date at the top, and Resume plan
});
```

- **Say only what's true.** If files are deleted after 30 days, that's one of the three lines, with the date.
- **One offer is fine** if it's below the choice and can be ignored, like "Pause for a month instead". A second screen of offers isn't.
- **A reason is optional.** Ask after cancelling, in one question people can skip.
- **Deleting the account** is a different act, can't be undone and does deserve a stronger warning. Don't join the two.
- Send an email with the end date, so there's proof that it worked.
