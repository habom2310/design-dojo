# Overlay and loading transitions: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Card that expands into its detail view

**Looks like:** you tap a card and it grows into the full detail screen, the same box stretching to fill the page, instead of the page cutting to something new. It moves fast at first, then slows as it settles.

**Rule of thumb:** about 350 ms with an ease-out ("fast first, then slow"). Close a little faster (about 250 ms).

On the web, the View Transitions API morphs one element into another across a DOM change. Give the card and the detail view the same `view-transition-name`, but never both at once:

```css
::view-transition-group(card-hero) {
  animation-duration: 350ms;
  animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);   /* fast, then slow */
}
```

```js
function openCard(card, renderDetail) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const update = () => {
    card.style.viewTransitionName = '';
    const detail = renderDetail(card);              // show the detail view
    detail.style.viewTransitionName = 'card-hero';
  };
  if (!document.startViewTransition || reduce) return update();
  card.style.viewTransitionName = 'card-hero';
  document.startViewTransition(update);
}
```

Where the API isn't supported, the detail view simply appears. For React, Motion's `layoutId` on the card and the detail container gives the same morph. Reuse the *same* `layoutId` (or `view-transition-name`) for the card and its detail so people see one object expand; two separately animated elements read as a disconnected replacement.

Keep the card's image and title as the shared parts; fade the rest of the detail content in slightly after the box settles (50–100 ms), so text doesn't stretch.

## Menu that grows from its trigger

The menu morphs out of the button that opened it instead of popping in from nowhere, and goes back into it when it closes.

**Rule of thumb:** 150–250 ms (600 ms feels like waiting), ease-out, starting from `scale(0.95)`. Starting from `scale(0)` makes the menu balloon out of a dot and look cartoonish. Set `transform-origin` to the corner touching the trigger (`top right` for a menu under a right-aligned button), and keep that origin while it closes so it shrinks back toward the trigger instead of fading away from its centre.

Option A: scale from the trigger's corner (simplest).

```css
.menu {
  transform-origin: top left;          /* match the corner nearest the trigger */
  transition: opacity 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
              transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.menu:not([data-open]) { opacity: 0; transform: scale(0.95); pointer-events: none;
  transition-duration: 160ms; }   /* close: 20% shorter, still ease-out, back to the trigger */
.menu[data-open] { opacity: 1; transform: none; }
```

If the menu flips above the trigger (collision handling), flip the origin too (`bottom left`). Component libraries work out the origin for you, including after a flip, and hand it over as a CSS variable. Use it instead of a fixed corner:

```css
/* Radix: one variable per component (popover, dropdown-menu, select, tooltip, hover-card, context-menu) */
.PopoverContent      { transform-origin: var(--radix-popover-content-transform-origin); }
.DropdownMenuContent { transform-origin: var(--radix-dropdown-menu-content-transform-origin); }
/* Base UI: set on the positioner, read on the popup */
.Popup               { transform-origin: var(--transform-origin); }
```

With Floating UI on its own, read the final `placement` from `computePosition` and set the origin from it (`bottom-start` becomes `top left`).

Option B: reveal with `clip-path` from the button's size to the menu's size, which reads as the button itself expanding.

```css
.menu { clip-path: inset(0 calc(100% - var(--trigger-w)) calc(100% - var(--trigger-h)) 0 round 10px);
  transition: clip-path 220ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.menu[data-open] { clip-path: inset(0 0 0 0 round 10px); }
```

```js
menu.style.setProperty('--trigger-w', trigger.offsetWidth + 'px');
menu.style.setProperty('--trigger-h', trigger.offsetHeight + 'px');
```

Option C (React + Motion): give the button and the menu container the same `layoutId` and render one or the other; Motion morphs the box between them.

Using native popovers? `[popover]` with `@starting-style` and `transition-behavior: allow-discrete` animates entry and exit without JS:

```css
[popover] {
  transition: opacity 200ms, transform 200ms, overlay 200ms allow-discrete, display 200ms allow-discrete;
  opacity: 0; transform: scale(0.95);
}
[popover]:popover-open { opacity: 1; transform: none; }
@starting-style { [popover]:popover-open { opacity: 0; transform: scale(0.95); } }
```

## Command palette that teaches the shortcuts

**Looks like:** you press ⌘K and a search box is there, already taking your typing, with commands listed under it and a small key cap at the end of each row. Type "pri" and only Set priority is left, highlighted. Enter runs it. Next time you remember the P.

**Rule of thumb:** 150 ms in, about 100 ms out, ease-out, no overshoot. The row highlight moves instantly.

```html
<button type="button" class="btn" aria-keyshortcuts="N">New task <kbd aria-hidden="true">N</kbd></button>

<dialog class="palette" aria-label="Commands">
  <input type="text" role="combobox" aria-expanded="true" aria-controls="commands" aria-autocomplete="list"
         aria-label="Search commands" placeholder="Type a command" autocomplete="off" spellcheck="false">
  <ul id="commands" role="listbox" aria-label="Commands"></ul>
  <p class="none" role="status"></p>
</dialog>
```

```css
.palette {
  width: min(560px, calc(100vw - 32px)); margin: 12vh auto auto; padding: 0; overflow: hidden;
  border: 1px solid var(--border); border-radius: 12px; background: var(--surface-3); box-shadow: var(--shadow-3);
  opacity: 0; transform: translateY(-4px) scale(0.98);
  transition: opacity 100ms var(--ease-out), transform 100ms var(--ease-out),
              overlay 100ms allow-discrete, display 100ms allow-discrete;
}
.palette[open] { opacity: 1; transform: none; transition-duration: 150ms; }
@starting-style { .palette[open] { opacity: 0; transform: translateY(-4px) scale(0.98); } }
.palette::backdrop { background: rgb(0 0 0 / 0.2); }

.palette input { width: 100%; height: 48px; padding: 0 16px; border: 0; border-bottom: 1px solid var(--border);
                 background: none; color: inherit; font: inherit; font-size: 1rem; outline: none; }
.palette ul { margin: 0; padding: 6px; list-style: none; max-height: 320px; overflow: auto; }
.palette li { display: flex; align-items: center; justify-content: space-between; height: 36px; padding: 0 10px; border-radius: 8px; cursor: pointer; }
.palette li[aria-selected="true"] { background: var(--row-hover); }        /* no transition */
.palette .none { margin: 0 16px 12px; color: var(--ink-2); }

kbd { min-width: 20px; padding: 0 5px; border: 1px solid var(--border); border-radius: 5px;
      font: 500 0.6875rem/18px ui-monospace, monospace; text-align: center; color: var(--ink-2); }

@media (hover: none) and (pointer: coarse) { kbd { display: none; } }
@media (prefers-reduced-motion: reduce) { .palette { transform: none !important; } }
```

```js
const commands = [
  { name: 'New task', key: 'n', run: newTask },
  { name: 'Set priority', key: 'p', run: setPriority },
  { name: 'Assign to me', key: 'i', run: assignToMe },
];
const palette = document.querySelector('.palette');
const input = palette.querySelector('input'), list = palette.querySelector('ul'), none = palette.querySelector('.none');
let shown = [], at = 0;

function mark() {
  [...list.children].forEach((li, k) => li.setAttribute('aria-selected', String(k === at)));
  const li = list.children[at];
  if (li) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); }
  else input.removeAttribute('aria-activedescendant');
}
function draw() {
  const q = input.value.trim().toLowerCase();
  shown = commands.filter(c => c.name.toLowerCase().includes(q))
    .sort((a, b) => b.name.toLowerCase().startsWith(q) - a.name.toLowerCase().startsWith(q));
  at = 0;
  list.replaceChildren(...shown.map((c, k) => {
    const li = document.createElement('li'), hint = document.createElement('kbd');
    li.id = `command-${k}`; li.setAttribute('role', 'option');
    hint.textContent = c.key.toUpperCase();
    li.append(c.name, hint);
    return li;
  }));
  none.textContent = shown.length ? '' : 'No command with that name';
  mark();
}
function openPalette() { input.value = ''; draw(); palette.showModal(); input.focus(); }
function run(c) { palette.close(); c?.run(); }                 // close() gives focus back to where it was

input.addEventListener('input', draw);
input.addEventListener('keydown', e => {
  if (e.isComposing) return;                                   // someone is still choosing a character
  if (e.key === 'Enter') { e.preventDefault(); if (shown[at]) run(shown[at]); }
  if (shown.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault();
    at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length;
    mark();
  }
});
list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) run(shown[[...list.children].indexOf(li)]); });
palette.addEventListener('click', e => { if (e.target === palette) palette.close(); });   // a click outside

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    palette.open ? palette.close() : openPalette();
    return;
  }
  if (palette.open || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest('input, textarea, select, [contenteditable]')) return;
  const c = commands.find(c => c.key === e.key.toLowerCase());
  if (c) { e.preventDefault(); c.run(); }
});
```

- One list of commands feeds the palette, the shortcuts and the hints, so a hint can't be wrong.
- Show ⌘ on a Mac and Ctrl elsewhere.
- Single-letter shortcuts get in the way of people who speak to their computer, so give them a switch to turn the letters off.
- Leave the browser's own shortcuts alone (⌘T, ⌘W, ⌘L), and keep a visible button that opens the palette.
- With an empty search box, put recent commands first.
- In React, `cmdk` handles the search, the arrow keys and the roles. The timing and the hints are still yours.

## Toolbar tooltips: only the first waits

**Looks like:** on a toolbar (Bold, Italic, Underline, Link), the first tooltip waits a moment and fades in. Slide the pointer to the next button and its tooltip is there at once, no wait and no fade. In the cheap version every button makes you wait and watch the fade again.

**Rule of thumb:** the first tooltip in a group gets a short delay (about 400–600 ms) and a quick enter (about 150 ms, from `scale(0.97)` and opacity 0). It closes about 100 ms after the pointer leaves. While a tooltip is open, or for about 300 ms after one closes, the next one shows with no delay and no animation. The user already waited once.

```js
// One set of timers for the whole group. show(button, instant) and hide(button) are yours.
function tooltipGroup(buttons, show, hide, { open = 500, close = 100, skip = 300 } = {}) {
  let on = null, opening, closing, closedAt = -Infinity;

  const shut = () => {
    clearTimeout(opening); clearTimeout(closing);
    if (on) { hide(on); on = null; closedAt = performance.now(); }
  };
  const enter = (button, now) => {
    clearTimeout(opening); clearTimeout(closing);
    if (on === button) return;
    const instant = !!on || performance.now() - closedAt < skip;
    const go = () => { if (on) hide(on); on = button; show(button, instant); };
    if (instant || now) go(); else opening = setTimeout(go, open);
  };
  const leave = () => { clearTimeout(opening); clearTimeout(closing); closing = setTimeout(shut, close); };

  for (const button of buttons) {
    button.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') enter(button); });
    button.addEventListener('pointerleave', leave);
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) enter(button, true); });
    button.addEventListener('blur', () => { if (on === button) shut(); });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  return { stay: () => clearTimeout(closing), leave };   // for a pointer resting on the tooltip itself
}
```

```css
.tip { opacity: 0; transform: scale(0.97); transform-origin: var(--origin, bottom center);
  transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out); }
.tip:not([data-open]) { pointer-events: none; }      /* a hidden tooltip must not block what's under it */
.tip[data-open] { opacity: 1; transform: none; }
.tip[data-instant] { transition: none; }
```

- Radix does the timing for you (`Tooltip.Provider` with `delayDuration` and `skipDelayDuration`) and marks the open state as `data-state="delayed-open"` or `"instant-open"`; style only `delayed-open` with the animation. Its default wait is 700 ms, so set 500.
- Floating UI takes both numbers in one place: `<FloatingDelayGroup delay={{ open: 500, close: 100 }} timeoutMs={300}>`.
- A plain `title` attribute has none of this: you can't set its delay, and it never shows for a keyboard.

## Tooltip: a name and a key, nothing more

**Looks like:** you rest on the two overlapping squares and read "Duplicate ⌘D". Nothing else. A small "?" at the end of the bar opens a card that explains what a duplicate keeps, and the card waits until you close it. On a phone the same bar is a short list with an icon and a name in every row.

**Rule of thumb:** one or two words and a key. As soon as you type a full stop, it's a popover.

```html
<button type="button" aria-label="Duplicate" aria-keyshortcuts="Meta+D Control+D" data-tip="Duplicate" data-key="D">
  <svg aria-hidden="true">…</svg>
</button>

<!-- One tooltip for the whole bar. It repeats the button's name, so screen readers skip it. -->
<div class="tip" aria-hidden="true"><span></span> <kbd></kbd></div>

<!-- The sentence lives in a popover, opened by a click or a tap -->
<button type="button" popovertarget="about-duplicate" aria-label="About duplicating">?</button>
<div id="about-duplicate" popover>
  <b>Duplicate</b>
  <p>Makes a copy of the selected layer and puts it right on top of the first one.</p>
</div>
```

```js
const mac = /mac|iphone|ipad/i.test(navigator.platform);
const [name, key] = tip.children;

tooltipGroup(buttons, button => {
  name.textContent = button.dataset.tip;
  key.textContent = button.dataset.key ? (mac ? '⌘' : 'Ctrl ') + button.dataset.key : '';
  key.hidden = !button.dataset.key;
  tip.setAttribute('data-open', '');
}, () => tip.removeAttribute('data-open'));
```

```css
.bar button .name { display: none; }                /* a mouse has the tooltip */
@media (hover: none) {                              /* a finger has nothing, so show the name */
  .bar { flex-direction: column; }
  .bar button { display: flex; gap: 12px; min-height: 48px; }
  .bar button .name { display: inline; }
}
```

- If the tooltip says more than the button's name, don't hide it from screen readers. Give it an `id` and point to it with `aria-describedby`.
- A disabled button gets no pointer or focus events, so its tooltip never opens. Say why it's off in the page, next to it.
- The one text that may run longer is the rest of something cut short, like a customer name in a table (`data-tables`).

## Tooltip that keeps clear of its button

**Looks like:** the tooltip floats just above the button with a small arrow pointing down at it. On a button at the top of the window it opens below instead. In a corner it slides sideways to stay on the screen, and the arrow stays over the button.

**Rule of thumb:** 8px from the button, 8px from the window edge, 240px wide at most, 13px text.

```css
.tip {
  position: fixed; z-index: 1000; width: max-content; max-width: 240px;
  padding: 6px 10px; border-radius: 8px;
  background: var(--ink); color: var(--bg);          /* the page's own colours, swapped */
  font-size: 13px; line-height: 18px; font-weight: 500;
  transform-origin: var(--x) 100%;                   /* grows out of its arrow */
}
.tip[data-side="below"] { transform-origin: var(--x) 0; }
.tip::after {                                        /* the arrow */
  content: ""; position: absolute; left: var(--x); bottom: -4px;
  width: 8px; height: 8px; margin-left: -4px; rotate: 45deg; border-radius: 1px; background: inherit;
}
.tip[data-side="below"]::after { bottom: auto; top: -4px; }
```

```js
function placeTip(tip, button, gap = 8, edge = 8) {
  const b = button.getBoundingClientRect();
  const w = tip.offsetWidth, h = tip.offsetHeight;
  const below = b.top - gap - h < edge;                              // no room above: flip
  const middle = b.left + b.width / 2;
  const left = Math.max(edge, Math.min(middle - w / 2, innerWidth - edge - w));
  tip.dataset.side = below ? 'below' : 'above';
  tip.style.left = left + 'px';
  tip.style.top = (below ? b.bottom + gap : b.top - gap - h) + 'px';
  tip.style.setProperty('--x', Math.max(12, Math.min(middle - left, w - 12)) + 'px');   // the arrow follows the button
}
```

```jsx
// Radix: the same four rules as props
<Tooltip.Content sideOffset={8} collisionPadding={8} className="tip">
  Duplicate <kbd>⌘D</kbd>
  <Tooltip.Arrow />
</Tooltip.Content>
// Floating UI: middleware: [offset(8), flip(), shift({ padding: 8 }), arrow({ element: arrowRef })]
```

CSS can do the gap and the flip with no JS, in browsers that have anchor positioning:

```css
@supports (position-area: top) {
  .bar button[data-current] { anchor-name: --tip-for; }
  .tip { position-anchor: --tip-for; position-area: top; margin: 8px; position-try-fallbacks: flip-block; }
}
```

- Put the tooltip at the end of `<body>`, or in a portal. Inside a panel with `overflow: hidden` it gets cut off, and a parent with a `transform` moves it.
- Measure after the text is in, because a long name changes the size.
- Close it when the page scrolls. A label that trails behind its button looks broken.
- People who zoom in need to move the pointer onto the tooltip to read it. Use `stay` and `leave` from the group's timers on the tooltip, and its 100 ms is enough to cross the gap.

## Toast in and out

A "Changes saved" toast slides in from below with ease-out (about 350 ms) and leaves faster, still with ease-out (about 180 ms), so it starts moving the moment it is dismissed. See `motion-principles` rule 1.

```css
.toast {
  position: fixed; bottom: 24px; left: 50%; translate: -50% 0;
  animation: toast-in 350ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.toast.is-leaving { animation: toast-out 180ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@keyframes toast-in  { from { opacity: 0; transform: translateY(16px) scale(0.98); filter: blur(4px); } }
@keyframes toast-out { to   { opacity: 0; transform: translateY(8px) scale(0.98); filter: blur(4px); } }
@media (prefers-reduced-motion: reduce) {
  .toast, .toast.is-leaving { animation-duration: 120ms; animation-name: fade; }
  @keyframes fade { from { opacity: 0; } }
}
```

```js
function toast(message, ms = 3000) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-leaving');
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }, ms);
}
```

Library option: **Sonner** (React) has this feel built in, including stacking and swipe to dismiss.

## Alert that grows out of a pill

**Looks like:** a small dark pill sits at the top of the screen. When something happens (a timer ends, a call comes in, a download finishes), the pill itself stretches into a wider, taller card with the message, then shrinks back into the pill. Nothing pops in from nowhere: the alert grows out of a shape that was already there, like the iPhone's Dynamic Island.

**Rule of thumb:** morph, don't pop. Animate the pill's own width, height and corner radius with a spring, and fade the content in only after the shape has mostly grown (and out before it shrinks), so text never squashes.

```html
<div class="island" data-open="false" role="status" aria-live="polite">
  <div class="island-content">Timer done · Pasta</div>
</div>
```

```css
.island {
  position: fixed; top: calc(12px + env(safe-area-inset-top)); left: 50%; translate: -50% 0;
  width: 120px; height: 36px; border-radius: 18px;
  background: #000; color: #fff; overflow: hidden;
  display: grid; place-items: center;
  transition:
    width 450ms cubic-bezier(0.34, 1.56, 0.64, 1),          /* springy grow */
    height 450ms cubic-bezier(0.34, 1.56, 0.64, 1),
    border-radius 450ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.island[data-open="true"] { width: min(360px, calc(100vw - 24px)); height: 84px; border-radius: 32px; }
.island-content { opacity: 0; filter: blur(4px); transition: opacity 150ms, filter 150ms; white-space: nowrap; }
.island[data-open="true"] .island-content { opacity: 1; filter: none; transition-delay: 180ms; }
@media (prefers-reduced-motion: reduce) {
  .island { transition-duration: 1ms; }
  .island-content { filter: none; }
}
```

```js
function islandAlert(el, text, ms = 3000) {
  el.querySelector('.island-content').textContent = text;
  el.dataset.open = 'true';
  setTimeout(() => (el.dataset.open = 'false'), ms);   // content fades first, then the pill shrinks
}
```

Animating `width` and `height` is fine for one small element like this. For a pill that holds changing content, React's Motion with `layout` on the pill does the same morph with transforms.

On an iPhone with a real Dynamic Island, live updates from your app (a timer, a delivery) go into the system island through Live Activities rather than a fake pill drawn under it. Use the in-app pill for alerts inside your own screens, and keep it clear of the hardware cut-out.

## Skeleton that matches, so nothing jumps

**Looks like:** instead of a spinner in an empty card, you see the card itself in grey: a circle where the photo goes, a short bar for the name, long bars for the text, a block for the picture. A soft band of light sweeps across it from left to right, then the real content fades in exactly where the grey shapes were.

**Rule of thumb:** same shapes, same places, 0 px of movement when the content arrives. The wait is no shorter than with a spinner, but people can already see what is coming, so it feels shorter.

**Skeleton or spinner?**

| The wait | Show |
| --- | --- |
| Under about 300 ms | Nothing. A placeholder that flashes by is worse than a tiny pause |
| Content with a known layout (feed, card, profile, table) | Skeleton |
| A small action with no layout to preview (a button sending, pull to refresh) | Spinner, on the thing itself |
| Long, or with real progress to report (upload, export) | Progress bar, with words saying what is happening |
| A tap that nearly always works (like, save, follow) | No loader at all: the instant like in `icon-and-button-feedback` |

**1. Match the real content.** Draw one grey shape per element, with that element's size, not a stack of identical bars:

| Real element | Placeholder |
| --- | --- |
| Avatar | Circle of the same diameter |
| Name or title | One short bar, about 40% wide |
| Body text | As many bars as there will be lines, the last one about 60% wide |
| Photo or video | Block with the same `aspect-ratio` and corner radius |

Skip the small print (timestamps, badges, menu dots). Three to five shapes per card are enough to recognise it.

**2. One shimmer, in reading direction.** A single band crosses the whole card from left to right, the way people read. Running right to left looks broken, and a separate shimmer on every bar looks busy. In a right-to-left language, flip it.

**3. Same slot, zero jump.** Put the skeleton and the content in the same grid cell so they share one box, and keep the real sizes on both:

```html
<div class="load-swap" data-loaded="false" aria-busy="true">
  <div class="skeleton post" aria-hidden="true">
    <span class="sk avatar"></span>
    <span class="sk line" style="width:40%"></span>
    <span class="sk photo"></span>
  </div>
  <article class="content post">…same grid, real avatar, name and photo…</article>
</div>
```

```css
.load-swap { display: grid; }
.load-swap > * { grid-area: 1 / 1; transition: opacity 300ms cubic-bezier(0.2, 0.8, 0.2, 1),
  filter 300ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.load-swap:not([data-loaded="true"]) .content,
.load-swap:not([data-loaded="false"]) .skeleton { opacity: 0; filter: blur(6px); visibility: hidden; }
.load-swap[data-loaded="true"] .skeleton { transition: opacity 300ms, filter 300ms, visibility 0s 300ms; }

/* placeholders take the real element's size (light-dark() needs color-scheme: light dark on :root) */
.sk { display: block; background: light-dark(rgb(0 0 0 / 0.09), rgb(255 255 255 / 0.1)); }
.sk.avatar { width: 40px; height: 40px; border-radius: 50%; }
.sk.line { height: 0.7em; margin-block: 0.4em; border-radius: 99px; }   /* 1.5em in total = one text line */
.sk.photo { aspect-ratio: 16 / 9; border-radius: 12px; }

/* one band of light over the whole card; only transform moves, so it stays smooth */
.skeleton { position: relative; overflow: hidden; }
.skeleton::after { content: ""; position: absolute; inset: 0; transform: translateX(-100%);
  background: linear-gradient(90deg, transparent 20%, light-dark(rgb(255 255 255 / 0.7), rgb(255 255 255 / 0.08)) 50%, transparent 80%);
  animation: sk-sweep 1.5s ease-in-out infinite; }
[dir="rtl"] .skeleton::after { animation-direction: reverse; }
.load-swap[data-loaded="true"] .skeleton::after { animation: none; }
@keyframes sk-sweep { to { transform: translateX(100%); } }

@media (prefers-reduced-motion: reduce) {
  .skeleton::after { display: none; }                 /* still grey shapes, no sweep */
  .load-swap > * { filter: none !important; }
}
```

```js
// "pending" holds the space but shows nothing for 300 ms, so fast loads never flash a skeleton
async function loadInto(box, getContent, render) {
  box.dataset.loaded = 'pending';
  box.setAttribute('aria-busy', 'true');
  const show = setTimeout(() => { box.dataset.loaded = 'false'; }, 300);
  try { render(box.querySelector('.content'), await getContent()); }
  finally { clearTimeout(show); }
  box.dataset.loaded = 'true';
  box.setAttribute('aria-busy', 'false');
}
```

If the load fails, replace the skeleton with a short message and a Try again button; never leave it shimmering. To check rule 3, note the height of the box before and after the swap, or watch Layout Shift in the browser's performance panel: it should be 0. Text that can run to any length needs a line clamp, or a skeleton with the most common number of lines.

## List rows that cascade in

**Looks like:** when a list finishes loading, its rows don't all pop in at once. Each row fades and rises a few pixels, starting about 70 ms after the row above it, so the list pours in from top to bottom.

**Rule of thumb:** about 70 ms between tall rows and cards, about 30 ms between one-line rows (menu items, settings), and only the first 6 to 8 rows cascade; the rest arrive with the last one. These follow the stagger scale in `motion-principles` (rule 7). Don't cascade rows inside a sheet or drawer that is itself sliding in (rule 6 there).

```html
<ul class="cascade">
  <li style="--i:0">…</li>
  <li style="--i:1">…</li>
  <li style="--i:2">…</li>
</ul>
```

```css
.cascade > li {
  animation: row-in 300ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(min(var(--i, 0), 7) * 70ms);
}
@keyframes row-in { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) {
  .cascade > li { animation: row-fade 150ms linear both; animation-delay: 0ms; }
  @keyframes row-fade { from { opacity: 0; } }
}
```

```js
// set the index when rows are rendered (or from your framework's map index)
list.querySelectorAll(':scope > li').forEach((li, i) => li.style.setProperty('--i', i));
```

Run the cascade on the first load and when a whole new set arrives (a new filter or page), not when a single row is added or the user scrolls back. Combine it with the skeleton reveal above by starting the cascade when `data-loaded` flips to `true`.
