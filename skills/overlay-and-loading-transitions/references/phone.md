# Overlay and loading transitions: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Card that expands into its detail view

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

## Alert that grows out of a pill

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

## Skeleton that matches, so nothing jumps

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

## Touch and tablet notes

- **Menus become sheets on phones.** A dropdown with more than a few actions, or any form, opens as a bottom sheet on a phone: SwiftUI `.sheet` with `.presentationDetents([.medium, .large])` (iOS 16+), Compose `ModalBottomSheet`, Flutter `showModalBottomSheet`. On the web, use a `<dialog>` pinned to the bottom with `max-height: 90dvh` below about 640px wide.
- **Tablets keep popovers.** On iPad and large Android screens, a menu or picker stays a popover anchored to its button. SwiftUI's `.popover` does this automatically (popover on iPad, sheet on compact iPhone).
- **Safe areas:** toasts and bottom sheets sit above the home indicator and gesture bar. Web: `bottom: calc(24px + env(safe-area-inset-bottom))` with `viewport-fit=cover` in the viewport meta tag.
- **Platform conventions:** Android has the Snackbar (bottom, optional single action). iOS has no system toast; use a small banner from the top or an inline confirmation. Toasts should be swipeable to dismiss on touch.
- **Pill alerts:** place the pill below the top safe area, never over the notch or Dynamic Island. On iPad and large screens, a pill at the top centre of the window still works; keep it to the width of its message rather than the window.
- **Card expand on tablets:** in a two-pane layout (list beside detail), don't zoom the card full-screen; highlight the selected card and cross-fade the detail pane instead.
- **Tooltips don't exist on touch.** Label icon buttons with visible text or an accessibility label; a long press can show the name (SwiftUI `.help()` shows on iPad pointer hover; Compose `TooltipBox` opens on long press). On iPad with a trackpad, the same first-waits, next-is-instant rule applies.
- **Skeletons on phones and tablets:** fill the first screen and no more (three or four feed cards on a phone), with the same columns the tablet layout will have. Keep the header and tab bar real and usable while the content loads.
- **List cascade:** count the 6 to 8 row cap from the rows that fit on screen, which is fewer on a phone. Rows that load later while scrolling just fade in, without the stagger. Native lists can stagger with a per-row delay (SwiftUI `.animation(.easeOut.delay(Double(index) * 0.07), value: loaded)`).
