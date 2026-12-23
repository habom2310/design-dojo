# Small-screen layouts: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Shared setup

The bottom bar needs the safe area values, and those are 0 until the page asks for the full screen:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

Check at 375px wide in the browser's device mode with touch on (that also switches `pointer` to coarse), then once on a real phone: device mode has no home indicator.

## Table to cards on a phone

**Looks like:** an orders table with six columns. On a laptop it's a normal table. On a phone every order is a card: the order name and a status badge on the first line, then "Customer", "Due" and "Total" each on a line of their own with the value on the right, and two buttons of the same width at the foot.

**Rule of thumb:** switch at about 640px. Keep one table in the HTML and restyle it, so there's no second copy to keep in sync. `data-label` carries the column name onto the card.

```html
<div class="table-box">
  <table class="to-cards" role="table">
    <thead role="rowgroup">
      <tr role="row">
        <th role="columnheader">Order</th><th role="columnheader">Status</th>
        <th role="columnheader">Customer</th><th role="columnheader">Due</th>
        <th role="columnheader">Total</th><th role="columnheader">Actions</th>
      </tr>
    </thead>
    <tbody role="rowgroup">
      <tr role="row">
        <td role="cell" class="lead"><a href="/orders/1042">Oak desk, 140 cm</a></td>
        <td role="cell" class="state"><span class="badge late">Late</span></td>
        <td role="cell" data-label="Customer">Mina Park</td>
        <td role="cell" data-label="Due">12 May</td>
        <td role="cell" data-label="Total" class="num">$1,280</td>
        <td role="cell" class="actions">
          <button class="row-action">Invoice</button>
          <button class="row-action main">Ship</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

```css
.table-box { container-type: inline-size; }        /* follows the space it has, not the window */
.to-cards { width: 100%; border-collapse: collapse; }
.to-cards .num { text-align: end; font-variant-numeric: tabular-nums; }

@container (max-width: 640px) {
  .to-cards, .to-cards tbody { display: block; }
  .to-cards thead {                                 /* hidden to the eye, still read aloud */
    position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);
  }
  .to-cards tr {
    display: grid; grid-template-columns: 1fr auto; gap: 8px 12px;
    position: relative; padding: 16px; margin-bottom: 12px;
    border: 1px solid var(--line); border-radius: 12px;
  }
  .to-cards td { padding: 0; }
  .to-cards .lead { font-weight: 600; }             /* name left, badge right */
  .to-cards td[data-label] {
    grid-column: 1 / -1; display: flex; justify-content: space-between; gap: 16px;
  }
  .to-cards td[data-label]::before { content: attr(data-label); color: var(--ink-2); }
  .to-cards .lead a::after { content: ""; position: absolute; inset: 0; }  /* whole card taps */
  .to-cards .actions {                              /* two equal halves, above that link */
    grid-column: 1 / -1; position: relative; z-index: 1;
    display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 8px; margin-top: 8px;
  }
}
```

- The `role` attributes look redundant, but some browsers stop treating a table as a table once its `display` changes, and screen readers then lose the headers. The roles keep them.
- `z-index: 1` keeps the buttons above the link that covers the card. Their height comes from "44px for thumbs, dense for a mouse" below. With more than two actions, keep the two people use daily and put the rest on the detail page.
- Say a late date in words ("Late", "Due yesterday") as well as red.

When comparing is the point (prices per plan, monthly figures), keep the table and choose one of two ways to make it fit:

- **Key columns only.** Mark the two or three columns that answer the question, and hide the others below 640px. Best when people look something up and open the row for the rest.
- **Pin and scroll.** Every column stays and the first one is pinned. Best when all the columns matter. The code is in `data-tables`, under "Pinned header and first column".

```css
/* <table class="key-only">, with data-key on the th and td cells that stay */
@container (max-width: 640px) {
  .key-only :is(th, td):not([data-key]) { display: none; }
}
```

`display: none` also hides those cells from screen readers, so everything hidden has to be on the detail page, one tap away.

## Big numbers stay on one line

**Looks like:** two KPI cards side by side on a phone. At 48px, "+$128.4K" splits after the plus sign and the card doubles in height. At 30px on one line, both cards stay level.

**Rule of thumb:** never wrap a figure, and let its size follow the card with a ceiling of about 30px on a phone-width card.

```css
.kpi { container-type: inline-size; }
.kpi-value {
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  font-size: clamp(1.25rem, 18cqi, 1.875rem);   /* 20 to 30px, by card width */
  line-height: 1.1;
}
@container (min-width: 280px) { .kpi-value { font-size: 3rem; } }   /* wide cards can go big */
```

`18cqi` is 18% of the card's inner width, which fits about eight characters. For longer values lower it, or shorten the number:

```js
const short = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact',
  maximumFractionDigits: 1, signDisplay: 'exceptZero',
});
short.format(128400);   // "+$128.4K"
```

Keep the full amount for the detail view and for screen readers, for example a visually hidden "$128,400" next to a short figure marked `aria-hidden="true"`.

## 44px for thumbs, dense for a mouse

**Looks like:** the same table row on two devices. With a mouse, the Edit button is 28px tall and many rows fit. On a phone or tablet the same button is 44px and the row grows with it.

**Rule of thumb:** one height token for controls, raised once when the main pointer is a finger.

```css
:root { --control-h: 28px; --control-gap: 4px; }
@media (pointer: coarse) {
  :root { --control-h: 44px; --control-gap: 8px; }
}
.row-action, .tab, .menu-item { min-height: var(--control-h); min-width: var(--control-h); }
.row-actions { display: flex; gap: var(--control-gap); }
```

- `pointer` describes the **main** input. A laptop with a touch screen reports `fine`, which is right for most people using one. If yours is used by touch a lot, `any-pointer: coarse` catches it.
- Even for a mouse, stay at 24px or more (the WCAG 2.2 minimum).
- A small icon that has to stay small keeps its size and gets a larger invisible hit area; see `visual-polish-details`.

## Bottom bar that hides nothing

**Looks like:** a list of orders with a "Total and Checkout" bar at the bottom. Scrolled to the end, the last order is half behind the bar, and the button touches the home indicator. Fixed, the last order stops 16px above the bar and the button sits clear of the indicator.

**Rule of thumb:** prefer `sticky`, which keeps its own space in the page:

```css
.screen { min-height: 100dvh; display: flex; flex-direction: column; }
.list   { flex: 1; padding-bottom: 16px; }
.bottom-bar {
  position: sticky; bottom: 0;
  padding: 8px 16px calc(8px + env(safe-area-inset-bottom));   /* background runs to the edge */
}
```

When the bar has to be `fixed` (a tab bar shared by every page), make room by hand:

```css
:root { --bar-h: 60px; }
.bottom-bar {
  position: fixed; inset: auto 0 0 0;
  min-height: calc(var(--bar-h) + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
}
.list { padding-bottom: calc(var(--bar-h) + env(safe-area-inset-bottom) + 16px); }
html  { scroll-padding-bottom: calc(var(--bar-h) + env(safe-area-inset-bottom) + 16px); }
```

`scroll-padding-bottom` is for people using the keyboard: when Tab moves to a link near the bottom, the browser scrolls it above the bar and not behind it.

If the bar's height changes (a promo line, larger text), measure it instead of hard-coding it:

```js
const bar = document.querySelector('.bottom-bar');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--bar-total', `${bar.offsetHeight}px`);
}).observe(bar);
```

Then use `--bar-total` plus 16px for both paddings; it already includes the safe area.

## Select a few, act once

**Looks like:** a list of expense claims with a checkbox on each card. Tick one and a bar slides up from the bottom: an x, "1 selected" and a button that says Approve 1. Tick another and both numbers change. After the press the same bar says "2 approved" with Undo. On a wide screen the bar covers the list's header instead, so the rows don't move.

**Rule of thumb:** one bar, one main action, and the number on the button.

```html
<section class="picker">
  <header class="picker-head"><h2>Expense claims</h2></header>
  <ul class="picker-list">
    <li>
      <label class="pick">
        <input type="checkbox" value="118">
        <span class="pick-name">Train to Leeds</span>
        <span class="pick-amount">$86</span>
      </label>
    </li>
  </ul>
  <div class="pick-bar" role="group" aria-label="Selected claims">
    <button type="button" class="clear" aria-label="Clear selection">&times;</button>
    <span class="count"></span>
    <button type="button" class="act"></button>
  </div>
  <p class="visually-hidden" role="status"></p>
</section>
```

```css
.picker { position: relative; }
.picker-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.pick {                                             /* the label makes the whole card the target */
  display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 12px 16px;
  border: 1px solid var(--line); border-radius: 12px; cursor: pointer;
}
.pick:has(:checked) { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
.pick input { width: 20px; height: 20px; accent-color: var(--accent); }
.pick-name { flex: 1; }
.pick-amount, .pick-bar { font-variant-numeric: tabular-nums; }

.pick-bar {
  position: fixed; inset: auto 0 0 0; z-index: 2;
  display: flex; align-items: center; gap: 12px;
  padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
  background: var(--surface); border-top: 1px solid var(--line);
  translate: 0 100%; visibility: hidden;            /* off screen and out of the Tab order */
  transition: translate 300ms var(--ease-out), visibility 0s 300ms;
}
.pick-bar.is-on { translate: 0 0; visibility: visible; transition-delay: 0s; }
.pick-bar .count { flex: 1; }
.pick-bar button { min-width: 44px; min-height: 44px; }

@media (max-width: 639.98px) {
  html:has(.pick-bar.is-on) .tab-bar { visibility: hidden; }    /* replace the tab bar, don't stack */
  html:has(.pick-bar.is-on) { scroll-padding-bottom: calc(60px + env(safe-area-inset-bottom) + 16px); }
  .picker:has(.pick-bar.is-on) .picker-list { padding-bottom: calc(60px + env(safe-area-inset-bottom) + 16px); }
}
@media (min-width: 640px) {                         /* wide: cover the header above the rows */
  .picker { overflow: clip; }
  .picker-head { min-height: 60px; }
  .pick-bar {
    position: absolute; inset: 0 0 auto 0; padding: 8px 16px;
    border-top: 0; border-bottom: 1px solid var(--line); translate: 0 -100%;
  }
}
@media (prefers-reduced-motion: reduce) { .pick-bar { transition: none; } }
```

```js
const picker = document.querySelector('.picker');
const bar = picker.querySelector('.pick-bar');
const say = picker.querySelector('[role=status]');
const picked = () => [...picker.querySelectorAll('.pick input:checked')];

function update() {
  const n = picked().length;
  bar.classList.toggle('is-on', n > 0);
  if (!n) return;                                   // keep the old text while the bar slides away
  bar.querySelector('.count').textContent = `${n} selected`;
  bar.querySelector('.act').textContent = `Approve ${n}`;
}

picker.addEventListener('change', e => {
  update();
  say.textContent = `${picked().length} selected`;
  if (e.target.checked) e.target.closest('.pick').scrollIntoView({ block: 'nearest' });  // clear of the bar
});

bar.querySelector('.clear').addEventListener('click', () => {
  picked().forEach(box => { box.checked = false; });
  update();
  say.textContent = 'Selection cleared';
  picker.querySelector('.pick input')?.focus();     // the x is gone, so focus needs a new home
});
```

- After the action, keep the bar up with the result and Undo ("2 approved"), and clear the ticks underneath. Let it go when the next card is ticked or the x is pressed.
- `scrollIntoView` stops above the bar because of `scroll-padding-bottom`. That only works in the box that scrolls: if the list scrolls by itself, put the padding there and not on `html`.
- When some of the picked rows can't take the action, say so in the bar ("2 of 3 can be approved") instead of failing afterwards.
- With a pointer, let Shift-click pick the rows in between, and give long lists a "Select all" checkbox in the header.
