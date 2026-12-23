# Data tables: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings. The snippets build on one table, so they can be used together.

## Shared setup

```html
<div class="table-box" tabindex="0" role="region" aria-label="Invoices">
  <table class="data" data-density="default">
    <thead>
      <tr>
        <th scope="col">Invoice</th>
        <th scope="col">Customer</th>
        <th scope="col" class="num">Amount</th>
        <th scope="col">Due date</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="/invoices/318">F-318</a></td>
        <th scope="row"><a class="cut" href="/customers/52">Harbour Lane Ceramics</a></th>
        <td class="num">$1,860.00</td>
        <td>Jun 9</td>
      </tr>
    </tbody>
  </table>
</div>
```

```css
.data { width: 100%; border-collapse: separate; border-spacing: 0; }   /* separate: see the pinned header */
.data :is(th, td) { padding: 0 12px; text-align: start; white-space: nowrap; }
.data thead th { font-size: 0.8125rem; font-weight: 500; color: var(--ink-2); }
.data tbody th { font-weight: 500; }
```

`tabindex="0"` lets someone without a mouse scroll the box with the arrow keys. Leave it off if the table never scrolls.

## Numbers right, text left

**Looks like:** an amounts column where every decimal point sits under the one above, like a receipt. Customer, status and date all start at the left of their column, and each header sits directly over its values.

**Rule of thumb:** if people compare it by size, it goes right. Everything else goes left, headers included.

```css
.data .num { text-align: end; font-variant-numeric: tabular-nums; }
```

Put the class on the header cell too. `end` flips by itself in right-to-left languages. Use one formatter for the whole column, so 75 shows as $75.00 under $1,860.00:

```js
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
cell.textContent = money.format(row.amount);
```

- A sort arrow in a right-aligned header goes **before** the label. After it, the arrow pushes the label off the column's edge.
- Mixed currencies don't line up in a useful way. Put the currency in its own column, or one table per currency.
- Mark a sorted column with `aria-sort="ascending"` on its `th`, and make the label a real `<button>`.

## One hairline between rows

**Looks like:** a calm table with thin lines between rows and nothing else. Move the pointer down it and one row at a time fills with a light grey and gets a 2px accent bar on its left edge.

**Rule of thumb:** one 1px line, no stripes, no vertical lines. Hover is instant (the reason is in `motion-principles`, under "UI people use all day").

```css
.data { --row: var(--surface); --row-hover: color-mix(in oklab, var(--surface), var(--ink) 5%); }
.data tbody :is(th, td) { background: var(--row); border-bottom: 1px solid var(--line); }
.data tbody tr:last-child :is(th, td) { border-bottom: 0; }

.data tbody tr > :first-child { box-shadow: inset 2px 0 var(--bar, transparent); }

@media (hover: hover) { .data tbody tr:hover { --row: var(--row-hover); --bar: var(--accent); } }
.data tbody tr:has(:focus-visible) { --row: var(--row-hover); --bar: var(--accent); }
```

- The hover colour is mixed into the surface, not see-through, so it also works on pinned cells.
- Hover promises that a click does something. If the row opens a page, put a real link in it; if it opens nothing, keep the fill lighter and skip the pointer cursor.
- **Selected isn't hover.** Give it a tinted fill that stays, plus a ticked checkbox, so it doesn't rely on colour.
- For a very wide table that does need stripes, keep them fainter than the hover fill: `tbody tr:nth-child(even) { --row: color-mix(in oklab, var(--surface), var(--ink) 2%); }`, placed before the hover rule.

## Three row heights

**Looks like:** a Compact, Default, Comfortable switch above the table. The rows move closer together or further apart, and the text and columns stay where they were.

**Rule of thumb:** 40, 48 and 56px. Operations screens start compact, most screens start at the default, and screens for reading and approving start comfortable.

```css
.data { --row-h: 48px; }
.data[data-density="compact"]     { --row-h: 40px; }
.data[data-density="comfortable"] { --row-h: 56px; }
.data tbody :is(th, td) { height: var(--row-h); }      /* in a table cell this is a minimum */

@media (pointer: coarse) { .data[data-density="compact"] { --row-h: 44px; } }
```

```html
<fieldset class="density">
  <legend>Row height</legend>
  <label><input type="radio" name="density" value="compact"> Compact</label>
  <label><input type="radio" name="density" value="default" checked> Default</label>
  <label><input type="radio" name="density" value="comfortable"> Comfortable</label>
</fieldset>
```

```js
const table = document.querySelector('.data');
const picker = document.querySelector('.density');
const saved = localStorage.getItem('density');
if (saved) {
  table.dataset.density = saved;
  const input = picker.querySelector(`[value="${CSS.escape(saved)}"]`);
  if (input) input.checked = true;
}
picker.addEventListener('change', e => {
  table.dataset.density = e.target.value;
  localStorage.setItem('density', e.target.value);
});
```

Set the height, not top and bottom padding: the row then stays 48px whether a cell holds plain text, a badge or an avatar. Buttons inside a compact row still need their own target size; see `small-screen-layouts`, "44px for thumbs, dense for a mouse".

## Pinned header and first column

**Looks like:** a table of 12 columns with six on screen. Scroll right and the invoice number and customer stay put, with a soft shadow where the other columns slide under them. Scroll down and the header stays.

**Rule of thumb:** pin one or two identity columns and the header, all inside the same scrolling box.

```css
.table-box { overflow: auto; max-height: 70dvh; overscroll-behavior-x: contain;
             scroll-padding: 48px 0 0 260px; }           /* keeps focused cells clear of the pinned ones */
.data { --col-1: 100px; --col-2: 160px; }

.data thead th { position: sticky; inset-block-start: 0; z-index: 2; height: 40px;
                 background: var(--surface); border-bottom: 1px solid var(--line); }

.data tr > :nth-child(1) { position: sticky; inset-inline-start: 0; z-index: 1;
                           min-width: var(--col-1); max-width: var(--col-1); }
.data tr > :nth-child(2) { position: sticky; inset-inline-start: var(--col-1); z-index: 1;
                           min-width: var(--col-2); max-width: var(--col-2); }
.data thead tr > :nth-child(-n+2) { z-index: 3; }        /* the corner sits above both */

.data tr > :nth-child(2)::after {                        /* the edge, only once scrolled */
  content: ""; position: absolute; inset-block: 0; inset-inline-start: 100%; width: 10px;
  background: linear-gradient(to right, rgb(0 0 0 / 0.12), transparent);
  opacity: 0; pointer-events: none;
}
.table-box[data-scrolled] .data tr > :nth-child(2)::after { opacity: 1; }
[dir="rtl"] .data tr > :nth-child(2)::after { scale: -1 1; }
```

```js
const box = document.querySelector('.table-box');
box.addEventListener('scroll', () => {
  box.toggleAttribute('data-scrolled', Math.abs(box.scrollLeft) > 0);   // negative in right-to-left
}, { passive: true });
```

When it doesn't stick or looks wrong:

- **The header scrolls away.** A box with only `overflow-x: auto` still becomes the scroller for both directions, so the header sticks to that box and not to the page. Give the box a height, as above, or don't pin the header.
- **The lines disappear while scrolling.** With `border-collapse: collapse` the borders belong to the table and don't travel with a pinned cell. Use `separate` with zero spacing.
- **A gap between the two pinned columns.** The second one's offset has to equal the first one's real width, so set both from the same variable.
- **Text shows through.** Pinned cells need a solid background in the normal, hover and selected states.
- Below 640px, unpin the second column, or switch to cards (`small-screen-layouts`, "Table to cards on a phone").

## Missing gets a dash, not a blank

**Looks like:** a due date column with "Jun 9", then a pale dash, then "Jun 21". Nobody has to wonder whether the second one failed to load.

**Rule of thumb:** dash for missing, 0 for zero, skeleton bar for loading.

```html
<td><span class="none" aria-hidden="true">–</span><span class="visually-hidden">No due date</span></td>
```

```css
.none { color: var(--ink-3, color-mix(in oklab, var(--ink), transparent 50%)); }
```

```js
// One place decides, so no screen invents its own "N/A"
function showValue(value, format, missing) {
  if (value === undefined) return '<span class="bar" aria-hidden="true"></span>';   // still loading
  if (value === null || value === '')
    return `<span class="none" aria-hidden="true">–</span><span class="visually-hidden">${missing}</span>`;
  return format(value);                                                             // 0 comes through here
}
```

- Watch out for `value || '–'`: it turns a real 0 into a dash.
- `format` has to escape text that people typed, or build the cell with `textContent`.
- While rows load, put `aria-busy="true"` on the table. How the bars look and when to show them is in `overlay-and-loading-transitions`.
- When a whole column is dashes, hide the column.

## One line per row

**Looks like:** "Harbour Lane Ceramics and Gl…" on one line, in a row as tall as its neighbours. Rest the pointer on it, or tab to it, and the full name appears in a tooltip.

**Rule of thumb:** text columns get cut, number columns never do.

```css
.data .cut { display: block; max-width: min(22ch, 100%); overflow: hidden; text-overflow: ellipsis; }
.data .num { white-space: nowrap; }                      /* and no max-width, ever */
```

The limit goes on an element inside the cell, because browsers don't treat `max-width` on a table cell the same way in every layout. Where columns have fixed widths, use `max-width: 100%`.

Offer the full text only when something is hidden:

```js
const isCut = el => el.scrollWidth > el.clientWidth;

for (const type of ['pointerover', 'focusin']) {
  document.querySelector('.data').addEventListener(type, e => {
    const el = e.target.closest('.cut') ?? e.target.querySelector?.('.cut');
    if (el && isCut(el)) showTooltip(el, el.textContent);   // your tooltip component
  });
}
```

- A plain `title` attribute is a fair start for a mouse, but it never shows for a keyboard or a finger. Use a real tooltip that opens on focus and closes with Escape.
- The full text is still in the HTML, so screen readers read all of it. Don't cut the string itself in JS.
- Cutting the middle (`report-final…v12.pdf`) takes two elements side by side: a first part that shrinks with an ellipsis and a last part with `flex: none`.
- A number that doesn't fit gets a wider column or a shorter format (`small-screen-layouts`, "Big numbers stay on one line").
