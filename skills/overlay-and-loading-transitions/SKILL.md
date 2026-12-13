---
name: overlay-and-loading-transitions
description: Recipes for things that open, close or load - dropdowns, menus and popovers that grow out of the button that opened them, toasts/snackbars that slide in and leave faster than they arrive, and skeleton placeholders that cross-fade into real content with a blur. Use when building menus, popovers, select lists, tooltips, context menus, toast notifications, loading states, skeleton screens, or lazy-loaded cards, lists and dashboards. Not for loading text labels (see text-and-number-motion).
---

# Overlay and loading transitions

Overlays should look like they come *from* something, and loading states should hand over to content without a jump. Tokens come from the `motion-principles` skill.

---

## Dropdown that grows from its trigger

The menu morphs out of the button that opened it instead of popping in from nowhere.

Option A: scale from the trigger's corner (simplest).

```css
.menu {
  transform-origin: top left;          /* match the corner nearest the trigger */
  transition: opacity 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
              transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.menu:not([data-open]) { opacity: 0; transform: scale(0.9); pointer-events: none; }
.menu[data-open] { opacity: 1; transform: none; }
```

If the menu flips above the trigger (collision handling), flip the origin too (`bottom left`). Floating UI and Radix expose the placement so you can set the origin from it, e.g. Radix sets `--radix-dropdown-menu-content-transform-origin`.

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
  opacity: 0; transform: scale(0.9);
}
[popover]:popover-open { opacity: 1; transform: none; }
@starting-style { [popover]:popover-open { opacity: 0; transform: scale(0.9); } }
```

Close menus faster than they open (about 120–150 ms).

## Toast in and out

A "Changes saved" toast slides in from below with ease-out (about 350 ms) and leaves faster with ease-in (about 180 ms).

```css
.toast {
  position: fixed; bottom: 24px; left: 50%; translate: -50% 0;
  animation: toast-in 350ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.toast.is-leaving { animation: toast-out 180ms cubic-bezier(0.4, 0, 1, 1) both; }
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

## Skeleton to content reveal

Grey placeholders turn into real content with an overlapping, blurred cross-fade, so there is no flash of empty space.

Put the skeleton and the content in the same grid cell so they occupy exactly the same box:

```html
<div class="load-swap" data-loaded="false">
  <div class="skeleton" aria-hidden="true">…placeholder blocks…</div>
  <div class="content">…real content…</div>
</div>
```

```css
.load-swap { display: grid; }
.load-swap > * { grid-area: 1 / 1; transition: opacity 300ms cubic-bezier(0.2, 0.8, 0.2, 1),
  filter 300ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.load-swap[data-loaded="false"] .content,
.load-swap[data-loaded="true"] .skeleton { opacity: 0; filter: blur(6px); pointer-events: none; }
.load-swap[data-loaded="true"] .content { opacity: 1; filter: none; }

/* the skeleton's own pulse */
.skeleton .bar { height: 12px; border-radius: 6px; background: rgb(0 0 0 / 0.08);
  animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: 0.5; } }
@media (prefers-reduced-motion: reduce) {
  .skeleton .bar { animation: none; }
  .load-swap > * { filter: none !important; }
}
```

Make the skeleton match the real layout (same line count, same image ratio) so the swap does not shift anything. Set `aria-busy="true"` on the region while loading.

---

## Sources and confidence

- Charles Liu, *"20 High Craft Transitions AI Won't Do Unless You Ask"* (credits Jakub Antalik as inspiration): https://www.facebook.com/share/r/19kuNJJZxB/
  - Seen directly in the reel's demos: toast open and close (#17).
  - From Facebook's automatic summary of the reel (names seen on screen, details not verified frame by frame): skeleton loader and reveal (#12), dropdown menu morph (#16).

The build steps and exact numbers are this plugin's interpretation of the demos, meant as starting points.
