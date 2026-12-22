# Gesture and drag motion: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Follow the finger 1:1 while it's held

Native: in SwiftUI, set the offset inside `DragGesture.onChanged` with no `withAnimation` (animate only in `onEnded`); in Compose, `snapTo` in the drag callback, as in the momentum snippet below; in Flutter, `setState` from `onPanUpdate` without an implicit animation widget around the position. For a real `<input type="range">` or native slider, the platform already does this.

## Pull to refresh that resists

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

## Drag to reorder: lift, then make room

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

## Swipe-away cards

Native apps: for list rows, use the platform's own swipe actions (SwiftUI `.swipeActions`, Compose `SwipeToDismissBox`, Flutter `Dismissible`); build this free, tilting throw for stacks of cards.

## Momentum and rubber band carousel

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

## Touch and tablet notes

- **Haptics on pick-up and drop** make dragging feel physical: SwiftUI `.sensoryFeedback(.selection, trigger: order)` (iOS 17+), Android `view.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)`, Flutter `HapticFeedback.selectionClick()`. On the web, `navigator.vibrate` works on Android Chrome only; iOS Safari ignores it.
- **Don't fight system gestures.** Keep custom horizontal drags away from the left screen edge (iOS back swipe) and the bottom edge (home indicator, Android gesture bar).
- **Tablets:** iPad and Android tablets support drag and drop between apps and split-view panes. If a reorderable list holds files or images, consider the platform drag-and-drop APIs (`.draggable` / `.dropDestination` in SwiftUI, `Modifier.dragAndDropSource` in Compose) instead of an in-list reorder only.
- **Touch targets:** drag handles at least 44×44 pt on iOS and 48×48 dp on Android.
- **Swipe-away cards:** start a card swipe no closer than about 20 px to the left screen edge on iPhone, where the same swipe means "go back".
