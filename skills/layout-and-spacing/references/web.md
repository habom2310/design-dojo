# Layout and spacing: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Leave 30 to 50% empty

**Looks like:** a grid of tiles that fills the frame edge to edge ("empty 0%") reads as noise; the same content with margins, gaps and air around the main block reads at once, because the eye has somewhere to start.

**Rule of thumb:** on any one screen, roughly a third to a half of the area should hold nothing: no text, no image, no filled box. Below 30% the screen feels crammed; far above 50% on a content screen usually means the content is too small or too spread out. A section's background colour counts as empty; a card's filled surface counts as filled.

How to get there, in order:

1. Add outer margins before anything else (see "Two steps up doubles the gap" for sizes).
2. Put space between groups instead of dividers and borders (see `ux-laws`, "Proximity", and `landing-page-sections`, "Stop boxing everything in").
3. Narrow text columns ("Lines of 45 to 75 characters"); a full-width paragraph fills a lot of area for little gain.
4. If it is still under 30%, cut ("Remove one element before shrinking gaps").

Rough check in the browser console: it marks the boxes of the words themselves, plus images, controls and small filled boxes, on an 8px grid, and reports the empty share of the viewport.

```js
// Paste in the console. A rough estimate, not a precise measure.
(() => {
  const cell = 8, W = innerWidth, H = innerHeight;
  const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
  const filled = new Uint8Array(cols * rows);
  const mark = (r) => {
    const x0 = Math.max(0, Math.floor(r.left / cell)), x1 = Math.min(cols, Math.ceil(r.right / cell));
    const y0 = Math.max(0, Math.floor(r.top / cell)),  y1 = Math.min(rows, Math.ceil(r.bottom / cell));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) filled[y * cols + x] = 1;
  };
  const shown = (el) => {
    const s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0;
  };

  // Text: the line boxes of the words, not their containers.
  const range = document.createRange();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => n.textContent.trim() && n.parentElement && shown(n.parentElement)
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  });
  for (let n; (n = walker.nextNode()); ) {
    range.selectNodeContents(n);
    for (const r of range.getClientRects()) mark(r);
  }

  // Images, controls, and filled or bordered boxes smaller than half the screen
  // (a full-width section background counts as empty space).
  const media = /^(img|svg|video|canvas|picture|iframe|input|select|textarea|button)$/i;
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el)) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    const painted = s.backgroundImage !== 'none' || s.backgroundColor !== 'rgba(0, 0, 0, 0)'
      || parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none';
    if (media.test(el.tagName) || (painted && r.width * r.height < 0.5 * W * H)) mark(r);
  }

  const used = filled.reduce((a, b) => a + b, 0) / filled.length;
  console.log(`Empty: about ${Math.round(100 * (1 - used))}% of the viewport (aim for 30–50%)`);
})();
```

In design files and native apps, take a screenshot and squint, or blur it: you should see clear patches of background between the blocks, not one even grey.

## Two steps up doubles the gap

**Looks like:** gaps that come from a short list of sizes, so the 2x rules in this skill and in `ux-laws` are easy to follow without measuring.

**Rule of thumb:** use one scale for every margin, padding and gap. On this scale, two steps up roughly doubles the gap (8 → 16, 12 → 24, 16 → 32, 24 → 48, 32 → 64), so "at least 2x" means "at least two steps bigger".

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  /* Screen margins grow with the screen */
  --page-margin: var(--space-4);                 /* phones: 16px */
}
@media (min-width: 600px)  { :root { --page-margin: var(--space-6); } }   /* tablets: 24px */
@media (min-width: 1024px) { :root { --page-margin: var(--space-12); } }  /* desktop: 48px or more */

.page { padding-inline: max(var(--page-margin), env(safe-area-inset-left)); }
```

- **Inside vs between groups:** a label and its field might sit `--space-2` apart, field to field `--space-4` or `--space-6`, section to section `--space-12`. Why and how to group is `ux-laws`, "Proximity".
- **One-off values are a smell.** A 13px or 22px gap usually means a guess; snap it to the nearest step. Section 8 has a console check that finds them.
- **Tailwind:** the default spacing scale already uses these steps (`gap-2`, `gap-4`, `gap-8`, `p-12`); stick to them and skip arbitrary values like `gap-[22px]`.

## Most room for the main element

**Looks like:** on a dashboard, the balance sits in a wide band of air and everything else is spaced normally, so it is the first thing anyone sees. When every block gets the same gap, nothing leads.

**Rule of thumb:** decide the one thing each screen is for (the headline and its button, the key figure, the photo, the current step). The space around it should be at least 2x any other gap on the screen. Size and colour help, but room is the cheapest way to say "start here".

```css
/* Ordinary blocks 32px apart; the main element gets 64px above and below. */
.screen > * + *   { margin-top: var(--space-8); }
.screen > .lead   { margin-block: var(--space-16); }   /* margins collapse in block flow, so 64 wins over 32 */
```

```css
/* In a grid or flex column, where margins add to the gap instead of collapsing: */
.screen       { display: flex; flex-direction: column; gap: var(--space-8); }
.screen .lead { padding-block: var(--space-8); }        /* 32 gap + 32 padding = 64 on each side */
```

- **Only one per screen.** If two things both get the most room, neither leads; pick one.
- **Room inside counts too.** A key figure in a card with generous padding (`--space-8` or more) beats the same figure squeezed into a tight one.
- **Check:** list the gaps on the screen from largest to smallest. The largest should sit around the main element and be at least double the next one.

## Lines of 45 to 75 characters

**Looks like:** a paragraph that runs the full width of a laptop screen makes the eye lose its place on the way back to the next line; the same text in a narrower column is easy to read, with the spare width left as margin or used for something else.

**Rule of thumb:** body text reads best at 45 to 75 characters per line, spaces included (Robert Bringhurst, *The Elements of Typographic Style*; about 66 is his ideal for a single column). When text runs long, narrow the column; don't stretch it to fill the width, and don't make the font bigger to fill it.

```css
/* ch is the width of the "0"; most body fonts fit a few more letters per line than this number.
   Start at 60ch, count the characters on one full line, and adjust. */
.prose { max-width: 60ch; }

/* Article layout: text in a readable centre column, wide items can break out */
.article {
  display: grid;
  grid-template-columns: 1fr min(60ch, 100% - 2 * var(--page-margin)) 1fr;
}
.article > *       { grid-column: 2; }
.article > .wide   { grid-column: 1 / -1; }   /* images, tables, code */
```

- **Use the spare width:** a side column (table of contents, notes, images), a second pane, or simply margin. Not a wider paragraph.
- **Too short is a problem too:** below about 45 characters, lines break too often and the text looks ragged. Multi-column card text and narrow sidebars are where this happens; give them fewer, wider columns.
- **Phones:** a phone column at body size often holds only 35 to 45 characters. That is fine; don't shrink the text to squeeze more in.
- **Short UI text** (labels, buttons, table cells) doesn't need this rule; it is for paragraphs.

Check the cap at the largest text size setting: lines then hold fewer characters, which is fine, but the column must never clip the text.

## Remove one element before shrinking gaps

**Looks like:** a toolbar that keeps every button on a small screen by cutting the gaps to 2px reads as one cluttered strip; the same toolbar with two buttons moved into a "More" menu keeps its spacing and stays easy to tap.

**Rule of thumb:** when things don't fit, first take one element away (remove it, merge it, or move it behind a menu or a disclosure). Shrinking every gap keeps all the clutter and loses the grouping that made the screen readable. Only when nothing more can go, shrink the gaps, and shrink them together so the 2x ratios hold.

What to remove first:

1. Decoration: icons that repeat their label, dividers that the spacing already does, background shapes.
2. Repetition: a heading that says what the page title already says, helper text that repeats the label, a second button that does what the first one does.
3. Secondary actions: move them into a "More" menu, an overflow menu or a details disclosure.
4. Rarely used content: put it on its own screen or behind "Show more".

```css
/* Toolbar: below 420px, secondary buttons move into the More menu instead of the gaps shrinking */
.toolbar { container-type: inline-size; display: flex; gap: var(--space-2); }
.toolbar .more { display: none; }

@container (max-width: 420px) {
  .toolbar .secondary { display: none; }       /* the same actions are inside the More menu */
  .toolbar .more      { display: inline-flex; }
}
```

- **Floors:** don't go below `--space-2` (8px) between separate tappable items, or `--space-4` (16px) for the screen margin on phones.
- **When you must shrink:** step every gap down together (for example 8 / 24 / 48 to 4 / 16 / 32), never only the big ones, or the groups melt into each other.
- **Keep it reachable:** whatever moves behind a menu must still be one or two taps away and reachable by keyboard and screen reader.

## About three gap sizes per screen

**Looks like:** a stack of dashboard cards where the label sits 5px above the figure, the chart 11px below it, the cards 13px apart in one place and 15px in another, and 19px of padding at the bottom. Nothing is badly wrong, but the eye reads it as sloppy. The same cards with 8px inside each group, 16px between cards and as card padding, and 32px between sections look designed.

**Rule of thumb:** pick three steps from the scale for each screen and use only those for layout gaps:

| Role | What it separates | Compact screen | Roomy screen |
| --- | --- | --- | --- |
| Tight | Things inside one group: label and value, title and subtitle, icon and text | 8 (`--space-2`) | 8 to 12 |
| Item | Items in a list, cards from each other, a card's padding | 16 (`--space-4`) | 24 (`--space-6`) |
| Section | Groups of items from each other, the page header from the content | 32 (`--space-8`) | 48 to 64 |

The same three work in a chat thread: 8 between bubbles from the same person, 16 when the sender changes or around a date label, 32 above the message box. (Some teams call the middle value "default".)

Each role is at least two steps (2x) above the one before, so grouping by proximity comes for free (`ux-laws`, "Proximity"). Two exceptions don't count toward the three: the extra room around the one element the screen is for ("Most room for the main element"), and the padding inside controls, which follows the font size ("Padding follows the type").

```css
/* Name the roles once per screen or layout, then use only these three. */
.screen {
  --gap-tight:   var(--space-2);   /*  8: inside a group */
  --gap-item:    var(--space-4);   /* 16: between items, card padding */
  --gap-section: var(--space-8);   /* 32: between sections */

  display: grid;
  gap: var(--gap-section);
}
.section     { display: grid; gap: var(--gap-item); }
.card        { padding: var(--gap-item); display: grid; gap: var(--gap-tight); }

/* A roomier page changes the three values, not the rules. */
.screen.roomy { --gap-item: var(--space-6); --gap-section: var(--space-12); }
```

- **Count before you tweak.** If a screen uses six different gap sizes, the fix is to map each one to tight, item or section, not to nudge one more pixel. The check in "The 8 px grid check" lists every size in use.
- **Card padding equals the gap between cards** (both are "item") unless the cards hold big content; then padding can go one step up, never down.
- **Tailwind:** pick three of `gap-2`, `gap-4`, `gap-8` (or `gap-3`, `gap-6`, `gap-12`) per screen and stick to them.

## Padding follows the type

**Looks like:** a small chip and a large button that share the same `padding: 12px 16px`. The chip looks puffy and the big button looks squeezed. With padding set in em, each one gets padding in proportion to its own text, and both look right.

**Rule of thumb:** padding inside anything that wraps a line of text (buttons, chips, tags, badges, inputs, segmented controls) scales with that text's font size: about **0.5em top and bottom, 1em left and right** (vertical is half the horizontal). Then a size change only touches `font-size`, and the padding, the radius and the height follow. Layout gaps between things stay on the fixed scale ("Two steps up doubles the gap" and "About three gap sizes per screen"); only padding that hugs text follows the type.

```css
.btn {
  font-size: var(--btn-text, 1rem);   /* 16px → 8 × 16 padding */
  padding: 0.5em 1em;
  border-radius: 0.5em;
  line-height: 1.5;                    /* 16px text → 24 line + 16 padding = 40px tall */
}
.btn.small { --btn-text: 0.875rem; }   /* 14px → 7 × 14 */
.btn.large { --btn-text: 1.125rem; }   /* 18px → 9 × 18 */

.chip  { font-size: 0.8125rem; padding: 0.375em 0.75em; border-radius: 999px; }

/* Optional: keep the result on the 4px grid ("The 8 px grid check"). round() is in all current browsers. */
@supports (padding: round(1em, 4px)) {
  .btn { padding: round(0.5em, 4px) round(1em, 4px); }
}
```

- **Space below a heading follows the heading.** A 40px screen title with 8px under it crowds the list that follows, though 8px is fine under a 16px label. Give a heading about 0.5em below it, snapped to the scale (24px under a 40px title, 16px under a 24px one), and keep that gap smaller than the space above the heading so it still belongs to what follows.
- **Cards follow their biggest text too.** A card that holds a 32px figure needs a step more padding than a card of 14px list rows; going up one step on the scale (16 → 24) when the type goes up a step is a good start.
- **Text size settings:** with em on the web, padding grows when people raise their browser's font size, so the label never touches the edge.

Native apps: tie the padding to the same text style the label uses, so it grows with Dynamic Type or the font scale.

Touch targets still win: if em padding leaves a control under 44 pt (iOS) or 48 dp (Android), keep the visible padding and grow the hit area (`visual-polish-details`, "Small icons, 44 px hit areas").

## The 8 px grid check

**Looks like:** two dashboard cards 13px apart under a 16px top padding, with 15px and 19px gaps further down. Turn on an 8px grid overlay and nothing lands on a line. Snap each value to the scale and every edge sits on the grid.

**Rule of thumb:** every margin, padding and gap is a multiple of 8, with 4 and 12 allowed for small steps (that is exactly the `--space-N` scale). Fixed heights follow the same grid: icons 16, 20 or 24; controls 32, 40 or 48; list rows 48, 56 or 64. Line heights in multiples of 4 (14/20, 16/24, 24/32) keep text on it too (sizes live in `typography`). Anything else, like 13, 15, 19 or 22, is a guess: snap it to the nearest step.

Check a page in the browser console. It lists every margin, padding and gap that is off the 4px grid, which step it should snap to, and how many different sizes the page uses ("About three gap sizes per screen" aims for about three, plus the em padding inside controls, which it skips):

```js
// Paste in the console. Set root to one screen or section to check just that part.
(() => {
  const root = document.querySelector('main') || document.body;
  const scale = [4, 8, 12, 16, 24, 32, 48, 64, 80, 96];
  const props = ['marginTop', 'marginBottom', 'paddingTop', 'paddingRight', 'paddingBottom',
    'paddingLeft', 'rowGap', 'columnGap'];   // left and right margins skipped: auto centring shows up there
  const snap = (v) => scale.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '')
    + [...el.classList].slice(0, 2).map((c) => '.' + c).join('');
  const sizes = new Set(), off = [];
  for (const el of root.querySelectorAll('*')) {
    if (!el.getClientRects().length) continue;
    const s = getComputedStyle(el);
    const control = el.matches('button, input, select, textarea, [role="button"], .chip, .tag, .badge');
    for (const p of props) {
      if (control && p.startsWith('padding')) continue;   // follows the type ("Padding follows the type")
      const v = Math.round(parseFloat(s[p]) * 100) / 100;
      if (!(v > 0)) continue;
      sizes.add(v);
      if (v % 4) off.push({ element: name(el), property: p, px: v, snapTo: snap(v) });
    }
  }
  console.table(off.slice(0, 50));
  console.log(`${off.length} values off the grid. ${sizes.size} sizes in use: ${[...sizes].sort((a, b) => a - b).join(', ')}`);
})();
```

- **Design files:** set the nudge amount to 8, add an 8px layout grid, and bind auto layout gaps and padding to spacing variables so nobody types 13.
- **CSS in code:** the cheapest guard is a lint rule that only lets `var(--space-*)` (and `0`, `auto`, em in controls) through for margin, padding and gap; `stylelint-declaration-strict-value` can do this.
- **Visual check:** overlay a grid and look at the edges.

```css
/* Toggle with a class on <body> while you review. */
.show-grid { background-image:
  linear-gradient(to right, rgb(255 0 0 / .12) 1px, transparent 1px),
  linear-gradient(to bottom, rgb(255 0 0 / .12) 1px, transparent 1px);
  background-size: 8px 8px; }
```

Native code: the scale lives in one `Space` or `Gap` type ("Two steps up doubles the gap" and "About three gap sizes per screen"), so a literal number in a padding or spacing call is the thing to catch in review. A rough search for literals that are not a multiple of 4:

```sh
# Swift, Kotlin and Dart sources: padding/spacing calls with a number that is off the 4 grid
grep -rnoE "(padding|spacing|spacedBy|SizedBox|EdgeInsets[.a-zA-Z]*)\([^)]*[0-9]+(\.[0-9]+)?" Sources app lib 2>/dev/null \
  | awk -F'[^0-9.]+' '{ if ($NF % 4 != 0) print }'
```

On iOS and Android the grid is in points and dp, not physical pixels; the system turns 8 pt into 16 or 24 pixels on high-density screens.

## Key message in the first two lines

**Looks like:** a help page titled "Can I change my delivery day?". In the weak version it opens with how the delivery routes are planned, and "Yes, until 8 pm the day before" is the last sentence. In the strong version that sentence comes first, a little larger, and the reasons follow.

**Rule of thumb:** write the page, find the sentence people came for, and move it to the top. Then cut whatever the new opening made unnecessary.

```html
<article class="answer">
  <h1>Can I change my delivery day?</h1>
  <p class="lede"><strong>Yes, until 8 pm the day before.</strong> Open Deliveries and pick a new day.</p>
  <p>Changes after 8 pm move to the week after, because the van is already packed.</p>
</article>
```

```css
.answer h1    { margin-block: 0 var(--space-3); }
.answer .lede { font-size: 1.25em; line-height: 1.45; max-width: 45ch; margin-block: 0 var(--space-6); }
```

- **What counts as the message:** on a help page the answer, on an incident page whether it's fixed, on a product page what it does and for whom, in an email what you need and by when.
- **Nothing between the title and the message.** Author, date, share buttons and a banner push it down. Put them under it.
- **Bold the few words that carry it**, not the sentence around them. Three bold sentences in a row are a wall again.
- **It's also the preview.** Search results, link previews and inbox rows usually take the first words, so the same edit fixes those.

## Lead with the two most telling words

**Looks like:** five help results that read "How to pause…", "How to refund…", "How to change…". Cover all but the first two words and they're identical. As "Pause deliveries", "Refund missing items" and "Change address", each one stands out from its first word.

**Rule of thumb:** the first two words of every heading, link and row should be enough to pick the right one.

| Before | After |
| --- | --- |
| How to pause your deliveries | Pause deliveries for a week |
| Information about your refund | Refund: 3 to 5 days |
| Click here to see the size guide | Size guide |
| Your account: billing settings | Billing |

Paste this in the browser console. It groups headings, links and list rows that sit together and start with the same two words:

```js
(() => {
  const root = document.querySelector('main') || document.body;
  const words = (el) => el.textContent.trim().split(/\s+/).filter(Boolean);
  const items = [...root.querySelectorAll('h2, h3, h4, li > a, nav a, [role="menuitem"], th[scope="row"]')]
    .filter((el) => el.getClientRects().length && words(el).length > 2);
  const groups = new Map();
  for (const el of items) {
    const list = el.closest('ul, ol, nav, table, [role="menu"]') || root;
    if (!groups.has(list)) groups.set(list, {});
    const start = words(el).slice(0, 2).join(' ').toLowerCase();
    (groups.get(list)[start] ??= []).push(el.textContent.trim().slice(0, 60));
  }
  const repeats = [...groups.values()].flatMap(Object.entries).filter(([, rows]) => rows.length > 1)
    .map(([start, rows]) => ({ start, times: rows.length, example: rows[0] }));
  console.table(repeats);
  console.log(repeats.length ? 'Move the shared words to the end, or into a heading above.' : 'Every row starts differently.');
})();
```

- **Shared words go above the list.** Five rows about deliveries sit under one "Deliveries" heading, and the rows drop the word.
- **Keep links meaningful alone.** Screen reader users often pull up a list of only the links or only the headings. The same edit helps them.
- **Numbers count as telling words:** "3 failed payments" beats "There are 3 failed payments".

## Main content left, extras right

**Looks like:** an app page with four small tiles (rating, rank, age, version) down the left and the reason to install it on the right. Swap them and the first look lands on the reason.

**Rule of thumb:** name the one block the page is for. On a wide screen its left edge starts in the left half, and everything that only supports it sits after it, on the right.

```html
<div class="page-split">
  <main>…the thing the page is for…</main>
  <aside aria-label="Details">…rating, hours, related links…</aside>
</div>
```

```css
.page-split { display: grid; gap: var(--space-6); }          /* narrow: main, then extras */
@media (min-width: 900px) {
  .page-split { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: var(--space-12); }
}
```

- **The HTML order is the order.** Main first in the markup gives the right order on a phone, for the keyboard and for screen readers. Don't fix it with `order` or `row-reverse`: the eye and the Tab key would disagree.
- **Mirroring is free.** Grid and flex columns flip under `dir="rtl"`. Use `margin-inline-start`, `padding-inline` and `text-align: start` so the details flip too.
- **Side menus are fine on the left.** The first tenth of the width gets only a few percent of the looking, so a menu there takes nothing away from the content next to it.
- **On very wide screens** centre the pair with a `max-width`, so "left" isn't the edge of a 2560px monitor.
- **The right rail reads like an ad slot** (`ux-laws`, "Banner blindness"). Anything people must see goes in the main column.

## A break every three or four paragraphs

**Looks like:** nine even paragraphs. The eye crosses the first lines, then slides down the edge and out. Put a heading after the third and a picture after the sixth, and it crosses again at each one.

**Rule of thumb:** no more than 3 or 4 paragraphs in a row without a heading, a picture, a list, a quote or a table.

```css
/* The heading belongs to what follows: more room above than below. */
.prose h2          { font-size: 1.5em; line-height: 1.25; margin-block: var(--space-12) var(--space-3); }
.prose h3          { font-size: 1.2em; line-height: 1.3;  margin-block: var(--space-8) var(--space-2); }
.prose figure      { margin-block: var(--space-8); }
.prose p + p       { margin-top: 1em; }
.prose :is(h2, h3) { scroll-margin-top: var(--space-16); }   /* clears a sticky header when linked to */
```

Paste this in the browser console to find the longest run:

```js
(() => {
  const root = document.querySelector('article, main') || document.body;
  let run = [], worst = [];
  for (const el of root.querySelectorAll('p, h1, h2, h3, h4, figure, img, video, ul, ol, table, blockquote')) {
    if (el.tagName !== 'P') run = [];
    else if (el.textContent.trim().length > 80) run = [...run, el];   // skip captions and one-liners
    if (run.length > worst.length) worst = run;
  }
  console.log(`Longest run without a break: ${worst.length} paragraphs (aim for 4 or fewer)`, worst[0]);
})();
```

- **Headings that say something** ("Refunds take 3 to 5 days") let people read the page from the headings alone. "Overview" and "More information" don't.
- **Add the breaks last.** First cut the text: a shorter page needs fewer of them.
- **Order the levels:** `h2`, then `h3` inside it. Screen reader users jump by heading, so a skipped level feels like a missing section.
