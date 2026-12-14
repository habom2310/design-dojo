---
name: gesture-and-drag-motion
description: Touch and drag motion for apps and mobile web - follow the finger 1:1 while held, rubber band at the edges (a 200 px pull stretches about 86 px), momentum after a flick, pull to refresh that resists the finger, drag to reorder where the row lifts to 105% and others make room, swipe-away cards that tilt and flick off, haptics, accessible alternatives to dragging. Use when building sliders, pull-to-refresh, throwable carousels, overscroll, reorderable lists, swipe to dismiss or any gesture-driven surface on the web, iOS (SwiftUI), Android (Compose) or Flutter. Not for tap or press feedback (see icon-and-button-feedback) or mouse hover (see hover-depth-effects).
---

# Gesture and drag motion

When a finger moves something, the thing should feel like it has weight. It keeps gliding when flicked, resists when pulled past its edge, lifts when picked up, and the things around it make room instead of jumping. Easing and duration tokens come from the `motion-principles` skill.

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

## Swipe away card

**Looks like:** you drag a card sideways and it sticks to your finger, tilting up to about 12° in the direction you pull. Let go past a point, or with a quick flick, and it flies off screen; let go early and it springs back to the middle.

**Rule of thumb:** follow the finger exactly (no easing while dragging), tie the tilt to how far the card has moved, and decide on release using both distance and speed.

```css
.swipe-card { touch-action: pan-y; transform-origin: 50% 100%; user-select: none; }
```

```js
function swipeable(card, { onDismiss, maxTilt = 12 } = {}) {
  let startX = 0, dx = 0, lastX = 0, lastT = 0, speed = 0, dragging = false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  card.addEventListener('pointerdown', (e) => {
    dragging = true; startX = lastX = e.clientX; lastT = e.timeStamp; dx = 0; speed = 0;
    card.setPointerCapture(e.pointerId);
    card.style.transition = 'none';
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    speed = (e.clientX - lastX) / Math.max(e.timeStamp - lastT, 1);   // px per ms
    lastX = e.clientX; lastT = e.timeStamp;
    const tilt = reduce ? 0 : Math.max(-1, Math.min(1, dx / card.offsetWidth)) * maxTilt;
    card.style.transform = `translateX(${dx}px) rotate(${tilt}deg)`;
  });

  const release = () => {
    if (!dragging) return;
    dragging = false;
    const w = card.offsetWidth;
    if (Math.abs(dx) > w * 0.35 || Math.abs(speed) > 0.5) {
      const dir = Math.sign(dx || speed);
      card.style.transition = 'transform 250ms cubic-bezier(0.4, 0, 1, 1), opacity 250ms';
      card.style.transform = `translateX(${dir * w * 1.5}px) rotate(${reduce ? 0 : dir * maxTilt}deg)`;
      card.style.opacity = '0';
      card.addEventListener('transitionend', () => onDismiss?.(dir), { once: true });
    } else {
      card.style.transition = 'transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)';   // spring back
      card.style.transform = '';
    }
  };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);   // the page scrolled vertically instead
}
```

Native apps: for list rows, use the platform's own swipe actions (SwiftUI `.swipeActions`, Compose `SwipeToDismissBox`, Flutter `Dismissible`); build this free, tilting throw for stacks of cards.

`touch-action: pan-y` keeps vertical scrolling working on the page while your code handles the sideways drag. Swiping should be a shortcut, never the only way: give each card a visible button (Dismiss, Archive, Not now) that does the same thing and works from the keyboard.

---

## Follow the finger 1:1 while it's held

**Looks like:** a slider knob (or a dragged card, sheet or map) sits exactly under the finger the whole time. In the cheap version the knob runs a short eased animation to every new pointer position, so it trails behind like it's on a rubber leash.

**Rule of thumb:** while the finger or mouse is down, set the position directly on every move event, with no transition or tween. Animate only after release (settling to a snap point, springing back, gliding with momentum).

```css
.slider .knob { transition: translate 200ms var(--ease-out); }   /* for clicks and release */
.slider.is-dragging .knob { transition: none; }                  /* held: track the pointer */
```

```js
knob.addEventListener('pointerdown', e => {
  knob.setPointerCapture(e.pointerId);
  slider.classList.add('is-dragging');
});
knob.addEventListener('pointermove', e => {
  if (!slider.classList.contains('is-dragging')) return;
  const r = slider.getBoundingClientRect();
  const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
  knob.style.translate = `${x}px 0`;
});
knob.addEventListener('pointerup', () => slider.classList.remove('is-dragging'));
```

Native: in SwiftUI, set the offset inside `DragGesture.onChanged` with no `withAnimation` (animate only in `onEnded`); in Compose, `snapTo` in the drag callback, as in the momentum snippet below; in Flutter, `setState` from `onPanUpdate` without an implicit animation widget around the position. For a real `<input type="range">` or native slider, the platform already does this.

## Rubber band at the edges

**Looks like:** you drag a list or carousel past its end and it still follows, but less and less the farther you pull, like stretching elastic. Let go and it snaps back. Without it, the content stops dead at the edge and the app feels frozen.

**Rule of thumb:** past the edge, the content moves less the farther you pull, never stopping completely and never going past the size of the view. The reel's numbers: a 200 px pull stretches 86 px. Those numbers match the formula widely used to copy iOS scrolling, with a constant of 0.55 and the view's size (here 393 pt, an iPhone's width): (1 − 1 / (200 × 0.55 / 393 + 1)) × 393 ≈ 86.

```js
// How far content moves when pulled `over` px past its edge. d = the view's size in that direction.
const rubberBand = (over, d, c = 0.55) =>
  Math.sign(over) * (1 - 1 / ((Math.abs(over) * c) / d + 1)) * d;

rubberBand(200, 393);   // ≈ 86
rubberBand(600, 393);   // ≈ 179: still moving, but slowly
```

This differs from the constant 35% pull to refresh above: the rubber band gets stiffer as you pull, which is what tells the finger "this is the end". You can use it for pull to refresh too. On release, spring back to the edge with the finger's speed (damping around 1, so it doesn't bounce past).

## Momentum after a flick

**Looks like:** you flick a list and it keeps gliding after your finger lifts, slowing down smoothly. The reel's example glides about 1000 px. Without momentum, the content stops the moment you let go, like dragging paper on a table.

**Rule of thumb:** measure the finger's speed over the last ~100 ms before it lifts, then let that speed fade by the same fraction every millisecond. iOS's normal scrolling keeps 0.998 of its speed per millisecond, so the glide is about 500 × the release speed: a firm 2 px/ms (2000 px/s) flick glides about 1000 px.

```js
const DECEL = 0.998;                                    // speed kept per ms (iOS "normal")
const glideDistance = v => (v * DECEL) / (1 - DECEL);   // v in px/ms → ≈ v × 499 px

// Where will it land? Use this to pick a snap point before the glide even starts.
const landing = x + glideDistance(v);
```

Per frame: `x += v * dt; v *= DECEL ** dt;` and stop when `|v|` drops under about 0.02 px/ms. If the glide runs into an edge, hand its speed to the rubber band and spring back. When the finger lands on a gliding list, stop it where it is (see "Interruptible" in `motion-principles`).

The full throwable carousel (velocity tracking, glide, rubber band while dragging and on impact, catching it mid-glide, reduced motion, click suppression after a drag) is in [references/momentum-and-rubber-band.md](references/momentum-and-rubber-band.md).

**Don't rebuild scrolling.** Native page and list scrolling already has momentum and the right edge effect on every platform. Use `overflow: auto` with `scroll-snap-type` for ordinary carousels, and build this only for surfaces that aren't scroll containers: canvases, maps, card stacks, sheets, custom sliders.

Native, for custom drags:

```swift
// SwiftUI: predictedEndTranslation already includes the flick's momentum
.gesture(DragGesture()
  .onChanged { offset = base + $0.translation.width }
  .onEnded { value in
    base = nearestSnap(base + value.predictedEndTranslation.width)
    withAnimation(.spring(response: 0.4, dampingFraction: 0.8)) { offset = base }
  })
```

```kotlin
// Jetpack Compose: glide with the platform's decay, then settle
val x = remember { Animatable(0f) }
val decay = rememberSplineBasedDecay<Float>()
val scope = rememberCoroutineScope()
Modifier.offset { IntOffset(x.value.roundToInt(), 0) }.draggable(
  state = rememberDraggableState { delta -> scope.launch { x.snapTo(x.value + delta) } },
  orientation = Orientation.Horizontal,
  onDragStopped = { velocity ->
    val target = nearestSnap(decay.calculateTargetValue(x.value, velocity))
    x.animateTo(target, spring(dampingRatio = 0.8f), initialVelocity = velocity)
  },
)
```

Flutter: scrollables already use `BouncingScrollPhysics` (rubber band) on iOS and the stretch effect on Android. For a custom drag, run a `FrictionSimulation` from `details.velocity.pixelsPerSecond` in `onPanEnd`, then a `SpringSimulation` back to the edge.

---

## Mobile and tablet notes

- **Haptics on pick-up and drop** make dragging feel physical: SwiftUI `.sensoryFeedback(.selection, trigger: order)` (iOS 17+), Android `view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)`, Flutter `HapticFeedback.selectionClick()`. On the web, `navigator.vibrate` works on Android Chrome only; iOS Safari ignores it.
- **Don't fight system gestures.** Keep custom horizontal drags away from the left screen edge (iOS back swipe) and the bottom edge (home indicator, Android gesture bar).
- **Tablets:** iPad and Android tablets support drag and drop between apps and split-view panes. If a reorderable list holds files or images, consider the platform drag-and-drop APIs (`.draggable` / `.dropDestination` in SwiftUI, `Modifier.dragAndDropSource` in Compose) instead of an in-list reorder only.
- **Touch targets:** drag handles at least 44×44 pt on iOS and 48×48 dp on Android.
- **Swipe-away cards:** start a card swipe no closer than about 20 px to the left screen edge on iPhone, where the same swipe means "go back".

## Sources and confidence

- Motion Ui Interface (@motion_ui_interface), *"Premium apps aren't faster. They move better."* (6 motion details): https://www.facebook.com/share/r/1DyLF9Jn5u/
  - From the creator's caption: details 02 "Pull to refresh: finger moves 100%, the list only 35%" and 04 "Drag to reorder: lifts to 105%, the others slide out of the way".
  - From Facebook's automatic summary: the labels "resists the pull" and "lifts then makes room", and that the other rows slide after about 200 ms.
  - The reel's frames could not be played in the browser used to read it, so the demos were not seen.
- Motion Ui Interface (@motion_ui_interface), *"Six details that make apps feel smooth"* (6 more micro-interactions): https://www.facebook.com/share/r/193ZjfYuLh/
  - From the creator's caption: 04 "Swipe away: follows the finger, tilts 12°, flicks off". The video did not play in the browser used to read it, so the demo was not seen. The release distance and speed, the spring back and the code are this plugin's.

- Motion Ui Interface (@motion_ui_interface), *"Six details you feel but never see."*: https://www.facebook.com/share/v/1d1ffGoACC/
  - From the creator's caption: 03 "Momentum: a flick glides 1000 px after your finger lifts" and 04 "Rubber band: a 200 px pull stretches 86 px, then snaps back". The video did not play in the browser used to read it, so the without-and-with demos were not seen. The match with the 0.55 rubber band formula and with iOS's 0.998 deceleration, and all the code, are this plugin's.

- Charles Liu, *"20 Ways to Make Beautiful AI Animations (In under 60 seconds)"*: https://www.facebook.com/share/r/1ENVsLhdEx/
  - Seen in the video: 14 "Don't tween while held" (a slider knob that tweens while held vs direct pointer tracking). Tip 19 "Rubber band past bounds" by name only; it matches the rubber band section above.

The trigger and hold distances, the code and the native snippets are this plugin's interpretation, meant as starting points.
