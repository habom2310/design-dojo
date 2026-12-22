---
name: overlay-and-loading-transitions
description: Things that open, close or load on web and in iOS, Android and Flutter apps - a card that expands into its detail view, menus and popovers that grow from their trigger and shrink back, alerts that grow out of a pill, tooltips where only the first waits, bottom sheets, toasts/snackbars, skeleton screens instead of spinners (left-to-right shimmer, no layout shift, cross-fade into content), list rows that cascade in. Use when building card-to-detail transitions, menus, sheets, tooltips, toasts, status pills, loading states, loading spinners, placeholders or staggered lists. Not for loading text labels (see text-and-number-motion) or drag gestures (see gesture-and-drag-motion).
---

# Overlay and loading transitions

Overlays should look like they come *from* something, and loading states should hand over to content without a jump. Tokens come from the `motion-principles` skill.

---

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

Native apps:

```swift
// SwiftUI (iOS 18+): the card zooms into the pushed screen
@Namespace private var ns
NavigationLink(value: item) { CardView(item: item).matchedTransitionSource(id: item.id, in: ns) }
// destination:
DetailView(item: item).navigationTransition(.zoom(sourceID: item.id, in: ns))
// Earlier iOS, or within one screen: matchedGeometryEffect(id:in:) with withAnimation(.easeOut(duration: 0.35))
```

```kotlin
// Jetpack Compose: shared bounds inside a SharedTransitionLayout + AnimatedContent / NavHost
Modifier.sharedBounds(
  rememberSharedContentState(key = "card-${item.id}"),
  animatedVisibilityScope = this@AnimatedContent,
  boundsTransform = { _, _ -> tween(350, easing = LinearOutSlowInEasing) },
)
```

```dart
// Flutter: Material container transform from the `animations` package
OpenContainer(
  transitionDuration: const Duration(milliseconds: 350),
  closedBuilder: (context, open) => ItemCard(item: item, onTap: open),
  openBuilder: (context, _) => ItemDetail(item: item),
);
```

Keep the card's image and title as the shared parts; fade the rest of the detail content in slightly after the box settles (50–100 ms), so text doesn't stretch.

## Dropdown that grows from its trigger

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

## Tooltips: animate the first, not the next

**Looks like:** on a toolbar (Bold, Italic, Underline, Link), the first tooltip waits a moment and fades in. Slide the pointer to the next button and its tooltip is there at once, no wait and no fade. In the cheap version every button makes you wait and watch the fade again.

**Rule of thumb:** the first tooltip in a group gets a short delay (about 400–600 ms) and a quick enter (about 150 ms, from `scale(0.97)` and opacity 0). While a tooltip is open, or for about 300 ms after one closes, the next one shows with no delay and no animation. The user already waited once.

```js
let lastClosed = 0;
const SKIP_MS = 300;

function showTip(tip) {
  const instant = document.querySelector('.tip[data-open]') || performance.now() - lastClosed < SKIP_MS;
  tip.toggleAttribute('data-instant', !!instant);
  clearTimeout(tip._t);
  tip._t = setTimeout(() => tip.setAttribute('data-open', ''), instant ? 0 : 500);
}
function hideTip(tip) {
  clearTimeout(tip._t);
  if (tip.hasAttribute('data-open')) lastClosed = performance.now();
  tip.removeAttribute('data-open');
}
```

```css
.tip { opacity: 0; transform: scale(0.97); transform-origin: var(--origin, bottom center);
  transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out); }
.tip[data-open] { opacity: 1; transform: none; }
.tip[data-instant] { transition: none; }
```

Radix does the timing for you (`Tooltip.Provider` with `delayDuration` and `skipDelayDuration`) and marks the open state as `data-state="delayed-open"` or `"instant-open"`; style only `delayed-open` with the animation. Show the tooltip on keyboard focus too, without the delay.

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

Native apps:

```swift
// SwiftUI: one capsule-shaped view that changes size; the spring does the morph
RoundedRectangle(cornerRadius: expanded ? 32 : 18, style: .continuous)
  .fill(.black)
  .frame(width: expanded ? 360 : 120, height: expanded ? 84 : 36)
  .overlay { if expanded { AlertContent().transition(.opacity.animation(.easeOut.delay(0.18))) } }
  .animation(.spring(response: 0.45, dampingFraction: 0.75), value: expanded)
```

```kotlin
// Jetpack Compose: animateContentSize gives the grow, AnimatedVisibility the content fade
Box(Modifier.clip(RoundedCornerShape(if (expanded) 32.dp else 18.dp)).background(Color.Black)
    .animateContentSize(spring(dampingRatio = 0.75f, stiffness = Spring.StiffnessMediumLow))
    .then(if (expanded) Modifier.size(360.dp, 84.dp) else Modifier.size(120.dp, 36.dp))) {
  AnimatedVisibility(expanded, enter = fadeIn(tween(150, delayMillis = 180)), exit = fadeOut(tween(100))) { AlertContent() }
}
```

```dart
// Flutter
AnimatedContainer(
  duration: const Duration(milliseconds: 450), curve: Curves.easeOutBack,
  width: expanded ? 360 : 120, height: expanded ? 84 : 36,
  decoration: BoxDecoration(color: Colors.black, borderRadius: BorderRadius.circular(expanded ? 32 : 18)),
  child: AnimatedOpacity(opacity: expanded ? 1 : 0, duration: const Duration(milliseconds: 150), child: const AlertContent()),
);
```

On an iPhone with a real Dynamic Island, live updates from your app (a timer, a delivery) go into the system island through Live Activities rather than a fake pill drawn under it. Use the in-app pill for alerts inside your own screens, and keep it clear of the hardware cut-out.

## Skeleton to content reveal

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

```swift
// SwiftUI: the real view drawn as grey shapes, so it can't drift from the layout
PostCard(post: post ?? .sample)
  .redacted(reason: post == nil ? .placeholder : [])
  .allowsHitTesting(post != nil)
  .accessibilityHidden(post == nil)            // VoiceOver skips the sample text
  .animation(.easeOut(duration: 0.3), value: post == nil)
```

```kotlin
// Jetpack Compose: one band across the card, drawn over the grey shapes
val x by rememberInfiniteTransition(label = "sk").animateFloat(-1f, 1f,
  infiniteRepeatable(tween(1500, easing = FastOutSlowInEasing)), label = "x")
Column(Modifier.clip(RoundedCornerShape(16.dp)).drawWithContent {
  drawContent()
  translate(left = x * size.width) {
    drawRect(Brush.horizontalGradient(0.2f to Color.Transparent, 0.5f to Color.White.copy(alpha = 0.6f), 0.8f to Color.Transparent))
  }
}) { PostPlaceholder() }
```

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

---

## Mobile and tablet notes

- **Menus become sheets on phones.** A dropdown with more than a few actions, or any form, opens as a bottom sheet on a phone: SwiftUI `.sheet` with `.presentationDetents([.medium, .large])` (iOS 16+), Compose `ModalBottomSheet`, Flutter `showModalBottomSheet`. On the web, use a `<dialog>` pinned to the bottom with `max-height: 90dvh` below about 640px wide.
- **Tablets keep popovers.** On iPad and large Android screens, a menu or picker stays a popover anchored to its button. SwiftUI's `.popover` does this automatically (popover on iPad, sheet on compact iPhone).
- **Safe areas:** toasts and bottom sheets sit above the home indicator and gesture bar. Web: `bottom: calc(24px + env(safe-area-inset-bottom))` with `viewport-fit=cover` in the viewport meta tag.
- **Platform conventions:** Android has the Snackbar (bottom, optional single action). iOS has no system toast; use a small banner from the top or an inline confirmation. Toasts should be swipeable to dismiss on touch.
- **Pill alerts:** place the pill below the top safe area, never over the notch or Dynamic Island. On iPad and large screens, a pill at the top centre of the window still works; keep it to the width of its message rather than the window.
- **Card expand on tablets:** in a two-pane layout (list beside detail), don't zoom the card full-screen; highlight the selected card and cross-fade the detail pane instead.
- **Tooltips don't exist on touch.** Label icon buttons with visible text or an accessibility label; a long press can show the name (SwiftUI `.help()` shows on iPad pointer hover; Compose `TooltipBox` opens on long press). On iPad with a trackpad, the same first-waits, next-is-instant rule applies.
- **Skeletons on phones and tablets:** fill the first screen and no more (three or four feed cards on a phone), with the same columns the tablet layout will have. Keep the header and tab bar real and usable while the content loads.
- **List cascade:** count the 6 to 8 row cap from the rows that fit on screen, which is fewer on a phone. Rows that load later while scrolling just fade in, without the stagger. Native lists can stagger with a per-row delay (SwiftUI `.animation(.easeOut.delay(Double(index) * 0.07), value: loaded)`).
