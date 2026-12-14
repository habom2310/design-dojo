---
name: gesture-and-drag-motion
description: Touch and drag motion for apps and mobile web - pull to refresh that resists the finger (the list moves about 35% of the pull), drag to reorder where the picked-up row lifts to 105% and the others slide out of the way, drag handles, long-press to pick up, haptics, and accessible alternatives to dragging. Use when building or reviewing pull-to-refresh, sortable or reorderable lists, drag-and-drop cards or any gesture-driven list in a web page, iOS (SwiftUI), Android (Jetpack Compose) or Flutter app. Not for tap or press feedback on buttons (see icon-and-button-feedback) or mouse hover effects (see hover-depth-effects).
---

# Gesture and drag motion

When a finger moves something, the thing should feel like it has weight. It resists when pulled past its edge, lifts when picked up, and the things around it make room instead of jumping. Easing and duration tokens come from the `motion-principles` skill.

On iOS, Android and Flutter, start from the platform's own pull-to-refresh and reorderable list: they already have the right feel, haptics and accessibility. Build the gestures yourself for the web, or when the design needs something the platform control can't do.

---

## Pull to refresh that resists the pull

**Looks like:** you drag the top of a list down and it follows the finger, but slower, as if on a stretchy band. Let go past a point and it holds open while a spinner turns, then springs back.

**Rule of thumb:** the list moves about 35% of the finger's distance. When the finger moves 100 px, the list moves 35 px. Spring it back with an ease-out on release.

```html
<div class="ptr" id="feed">
  <div class="ptr-spinner" aria-hidden="true"></div>
  <ul class="ptr-list"><!-- rows --></ul>
  <p class="visually-hidden" role="status" aria-live="polite"></p>
</div>
```

```css
.ptr {
  position: relative; height: 100svh; overflow-y: auto;
  overscroll-behavior-y: contain;           /* stop the browser's own pull-to-refresh */
  --pull: 0px;
}
.ptr-list { translate: 0 var(--pull); }
.ptr-spinner {
  position: absolute; top: 12px; left: 50%; width: 24px; height: 24px; margin-left: -12px;
  border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%;
  opacity: calc(var(--progress, 0));
  rotate: calc(var(--progress, 0) * 270deg);
}
.ptr.is-releasing .ptr-list { transition: translate 400ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.ptr.is-refreshing .ptr-spinner { opacity: 1; animation: ptr-spin 700ms linear infinite; }
@keyframes ptr-spin { to { rotate: 360deg; } }
@media (prefers-reduced-motion: reduce) {
  .ptr.is-releasing .ptr-list { transition-duration: 0ms; }
  .ptr.is-refreshing .ptr-spinner { animation: none; }
}
```

```js
const RESIST = 0.35;   // list moves 35% of the finger
const TRIGGER = 64;    // list distance that starts a refresh
const HOLD = 48;       // where the list rests while refreshing

function pullToRefresh(feed, refresh) {
  const status = feed.querySelector('[role="status"]');
  let startY = null, pull = 0, busy = false;
  const set = px => {
    pull = px;
    feed.style.setProperty('--pull', px + 'px');
    feed.style.setProperty('--progress', Math.min(px / TRIGGER, 1));
  };

  feed.addEventListener('touchstart', e => {
    if (busy || feed.scrollTop > 0) return;
    startY = e.touches[0].clientY;
    feed.classList.remove('is-releasing');
  }, { passive: true });

  feed.addEventListener('touchmove', e => {
    if (startY === null) return;
    const dy = e.touches[0].clientY - startY;
    if (dy <= 0) { set(0); return; }      // scrolling up: let the list scroll
    e.preventDefault();                   // we own this drag now
    set(dy * RESIST);
  }, { passive: false });

  feed.addEventListener('touchend', async () => {
    if (startY === null) return;
    startY = null;
    feed.classList.add('is-releasing');
    if (pull >= TRIGGER) {
      busy = true;
      set(HOLD);
      feed.classList.add('is-refreshing');
      status.textContent = 'Refreshing';
      await refresh();
      status.textContent = 'Updated';
      feed.classList.remove('is-refreshing');
      busy = false;
    }
    set(0);
  });
}

pullToRefresh(document.getElementById('feed'), () => fetch('/api/feed').then(/* render */));
```

Always give a second way to refresh (a refresh button, or refresh on focus) for mouse, keyboard and switch users. The 64 px trigger and 48 px hold are this plugin's starting points; tune them so the trigger needs a deliberate pull.

**Native apps:** use the system control, which already resists and springs.

```swift
// SwiftUI
List(items) { Row(item: $0) }
  .refreshable { await model.reload() }
```

```kotlin
// Jetpack Compose (Material 3)
PullToRefreshBox(isRefreshing = state.loading, onRefresh = { viewModel.reload() }) {
  LazyColumn { items(state.items) { Row(it) } }
}
```

```dart
// Flutter: Material spinner; CupertinoSliverRefreshControl for the iOS look
RefreshIndicator(onRefresh: reload, child: ListView(children: rows));
```

If you build a custom overscroll (a branded header that stretches, say), keep the same idea: scale the finger's distance by about 0.35 before moving the content.

## Drag to reorder: lift, then make room

**Looks like:** you pick up a row and it grows slightly and casts a deeper shadow, as if lifted off the page. As you drag it, the rows it passes slide up or down to open a gap. Let go and it drops into the gap.

**Rule of thumb:** the picked-up item scales to 105% with a bigger shadow. The other items slide out of the way over about 200 ms with an ease-out. The dragged item follows the finger with no delay.

```html
<ul class="sortable" aria-label="Playlist">
  <li>
    <button class="drag-handle" aria-label="Reorder Track one"></button>
    Track one
    <span class="move-buttons">
      <button data-move="-1" aria-label="Move Track one up">↑</button>
      <button data-move="1" aria-label="Move Track one down">↓</button>
    </span>
  </li>
  <!-- more rows -->
</ul>
<p class="visually-hidden" role="status" aria-live="polite" id="sort-status"></p>
```

```css
.sortable li {
  position: relative; background: var(--surface, #fff);
  transition: translate 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.sortable li.is-lifted {
  z-index: 2; scale: 1.05;
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.18);
  transition: scale 200ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms;  /* follows the finger: no translate transition */
}
.sortable li.is-settling { transition: translate 200ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 200ms, box-shadow 200ms; }
.sortable.no-anim li { transition: none !important; }
.drag-handle { touch-action: none; cursor: grab; min-width: 44px; min-height: 44px; }
@media (prefers-reduced-motion: reduce) {
  .sortable li, .sortable li.is-lifted, .sortable li.is-settling { transition: none; scale: 1; }
}
```

```js
// For rows of equal height. For mixed heights, grids or drag between lists, use dnd-kit or SortableJS.
function makeSortable(list, onChange) {
  list.addEventListener('pointerdown', e => {
    const handle = e.target.closest('.drag-handle');
    if (!handle) return;
    const item = handle.closest('li');
    const items = [...list.children];
    const from = items.indexOf(item);
    const r = items.map(el => el.getBoundingClientRect());
    const slot = items.length > 1 ? r[1].top - r[0].top : r[0].height;   // row height + gap
    const startY = e.clientY;
    let to = from;

    handle.setPointerCapture(e.pointerId);
    item.classList.add('is-lifted');
    navigator.vibrate?.(10);                       // a light tap on Android; ignored elsewhere

    const move = ev => {
      const dy = ev.clientY - startY;
      item.style.translate = `0 ${dy}px`;
      to = Math.max(0, Math.min(items.length - 1, from + Math.round(dy / slot)));
      items.forEach((el, i) => {
        if (el === item) return;
        let shift = 0;
        if (from < to && i > from && i <= to) shift = -slot;   // rows below move up
        if (from > to && i < from && i >= to) shift = slot;    // rows above move down
        el.style.translate = shift ? `0 ${shift}px` : '';
      });
    };

    const drop = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', drop);
      handle.removeEventListener('pointercancel', drop);
      item.classList.add('is-settling');
      item.classList.remove('is-lifted');
      item.style.translate = `0 ${(to - from) * slot}px`;      // glide into the gap
      setTimeout(() => {
        list.classList.add('no-anim');
        items.forEach(el => { el.style.translate = ''; });
        item.classList.remove('is-settling');
        list.insertBefore(item, list.children[to >= from ? to + 1 : to] ?? null);
        void list.offsetWidth;
        list.classList.remove('no-anim');
        if (to !== from) onChange?.(from, to);
      }, 200);
    };

    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', drop);
    handle.addEventListener('pointercancel', drop);
  });

  // Dragging needs a non-drag alternative (WCAG 2.5.7): move buttons
  list.addEventListener('click', e => {
    const btn = e.target.closest('[data-move]');
    if (!btn) return;
    const item = btn.closest('li');
    const from = [...list.children].indexOf(item);
    const to = from + Number(btn.dataset.move);
    if (to < 0 || to >= list.children.length) return;
    const first = item.getBoundingClientRect().top;
    list.insertBefore(item, Number(btn.dataset.move) > 0 ? item.nextElementSibling.nextElementSibling : item.previousElementSibling);
    item.animate([{ translate: `0 ${first - item.getBoundingClientRect().top}px` }, { translate: '0 0' }],
      { duration: 200, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
    btn.focus();
    document.getElementById('sort-status').textContent = `Moved to position ${to + 1} of ${list.children.length}`;
    onChange?.(from, to);
  });
}
```

Put `touch-action: none` on the handle only, so the rest of the row still scrolls the list. Without a handle, start the drag on a long press (about 300–500 ms) so a normal swipe still scrolls. The move buttons can stay visually hidden until focused, but they must exist for keyboard and screen reader users.

**Native apps:**

```swift
// SwiftUI: the system reorder has its own lift and make-room motion
List {
  ForEach(tracks) { Text($0.title) }
    .onMove { tracks.move(fromOffsets: $0, toOffset: $1) }
}
```

```dart
// Flutter: built-in reorderable list; proxyDecorator styles the lifted row
ReorderableListView(
  onReorder: (from, to) => setState(() => tracks.insert(to > from ? to - 1 : to, tracks.removeAt(from))),
  proxyDecorator: (child, index, animation) => ScaleTransition(
    scale: Tween(begin: 1.0, end: 1.05).animate(CurvedAnimation(parent: animation, curve: Curves.easeOut)),
    child: Material(elevation: 8, child: child),
  ),
  children: [for (final t in tracks) ListTile(key: ValueKey(t.id), title: Text(t.title))],
);
```

Jetpack Compose has no built-in reorderable list. `Modifier.animateItem()` on `LazyColumn` items gives the make-room slide when the list order changes; the drag itself usually comes from a small library (for example `sh.calvin.reorderable`). Lift the dragged row with `Modifier.graphicsLayer { scaleX = 1.05f; scaleY = 1.05f; shadowElevation = 8.dp.toPx() }`.

---

## Mobile and tablet notes

- **Haptics on pick-up and drop** make dragging feel physical: SwiftUI `.sensoryFeedback(.selection, trigger: order)` (iOS 17+), Android `view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)`, Flutter `HapticFeedback.selectionClick()`. On the web, `navigator.vibrate` works on Android Chrome only; iOS Safari ignores it.
- **Don't fight system gestures.** Keep custom horizontal drags away from the left screen edge (iOS back swipe) and the bottom edge (home indicator, Android gesture bar).
- **Tablets:** iPad and Android tablets support drag and drop between apps and split-view panes. If a reorderable list holds files or images, consider the platform drag-and-drop APIs (`.draggable` / `.dropDestination` in SwiftUI, `Modifier.dragAndDropSource` in Compose) instead of an in-list reorder only.
- **Touch targets:** drag handles at least 44×44 pt on iOS and 48×48 dp on Android.

## Sources and confidence

- Motion Ui Interface (@motion_ui_interface), *"Premium apps aren't faster. They move better."* (6 motion details): https://www.facebook.com/share/r/1DyLF9Jn5u/
  - From the creator's caption: details 02 "Pull to refresh: finger moves 100%, the list only 35%" and 04 "Drag to reorder: lifts to 105%, the others slide out of the way".
  - From Facebook's automatic summary: the labels "resists the pull" and "lifts then makes room", and that the other rows slide after about 200 ms.
  - The reel's frames could not be played in the browser used to read it, so the demos were not seen.

The trigger and hold distances, the code and the native snippets are this plugin's interpretation, meant as starting points.
