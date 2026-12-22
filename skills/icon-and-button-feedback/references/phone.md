# Icon and button feedback: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Press and spring back

```swift
// SwiftUI
struct PressStyle: ButtonStyle {
  func makeBody(configuration: Configuration) -> some View {
    configuration.label
      .scaleEffect(configuration.isPressed ? 0.95 : 1)
      .animation(.spring(response: 0.3, dampingFraction: 0.55), value: configuration.isPressed)
  }
}
// Button("Pay") { pay() }.buttonStyle(PressStyle())
```

```kotlin
// Jetpack Compose
val interaction = remember { MutableInteractionSource() }
val pressed by interaction.collectIsPressedAsState()
val scale by animateFloatAsState(
  targetValue = if (pressed) 0.95f else 1f,
  animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy, stiffness = Spring.StiffnessMedium),
  label = "press",
)
Button(onClick = ::pay, interactionSource = interaction,
  modifier = Modifier.graphicsLayer { scaleX = scale; scaleY = scale }) { Text("Pay") }
```

```dart
// Flutter: inside a StatefulWidget
GestureDetector(
  onTapDown: (_) => setState(() => pressed = true),
  onTapUp: (_) => setState(() => pressed = false),
  onTapCancel: () => setState(() => pressed = false),
  onTap: pay,
  child: AnimatedScale(
    scale: pressed ? 0.95 : 1,
    duration: Duration(milliseconds: pressed ? 100 : 400),
    curve: pressed ? Curves.easeOut : Curves.easeOutBack,
    child: const PayButton(),
  ),
)
```

SwiftUI `ButtonStyle.isPressed`, Compose `collectIsPressedAsState()` and Flutter `onTapDown` (all in the snippets above) already fire on touch-down. Inside a scrolling list, iOS and Android may hold the highlight back for a moment to tell a tap from a scroll; keep that platform behaviour rather than fighting it.

## Drawn success tick

Native versions (SwiftUI `trim`, Compose `PathMeasure`, Flutter `PathMetric`) are in [references/drawn-tick.md](drawn-tick.md). Save this for moments that deserve it (payment done, upload finished); a small inline action still wants the quicker icon swap.

## Instant like that rolls back

```swift
// SwiftUI
func toggleLike() {
  let before = (liked, count)
  liked.toggle(); count += liked ? 1 : -1
  isSaving = true                              // ignore taps while saving: .allowsHitTesting(!isSaving)
  Task { @MainActor in
    defer { isSaving = false }
    do { try await api.setLiked(liked) }
    catch { withAnimation(.easeOut(duration: 0.2)) { (liked, count) = before }; message = "Couldn't save that." }
  }
}
```

## Submit button: pill, spinner, tick

Full HTML, CSS (label fade, delayed spinner, tick that draws itself), the submit handler with `aria-busy` and a status message, and a SwiftUI version are in [references/cart-and-submit.md](cart-and-submit.md).

## Notification bell swing

SwiftUI (iOS 18+): `Image(systemName: "bell").symbolEffect(.wiggle, value: unreadCount)` gives a system bell wiggle. The swing is a cue, not the message: update the unread count and the button's accessible name ("Notifications, 2 unread") at the same time.

## Touch and tablet notes

- **Touch targets:** at least 44×44 pt on iOS and 48×48 dp on Android, even when the icon is 20 px. Pad the button, not the icon (hit-area recipe in `visual-polish-details`).
- **No hover on touch:** the learn-more arrow and any hover-only reveal must show their final state by default on touch screens (`@media (hover: none)`). The press-and-spring recipe is the touch equivalent of a hover cue.
- **Haptics:** pair success, like and toggle moments with a light haptic: SwiftUI `.sensoryFeedback(.success, trigger:)` (iOS 17+), Android `view.performHapticFeedback(HapticFeedbackConstants.CONFIRM)` (Android 11+), Flutter `HapticFeedback.lightImpact()`. Web: `navigator.vibrate` works on Android Chrome only.
- **Platform conventions:** a floating action button is an Android (Material) pattern. On iOS, put the main action in the navigation bar or toolbar, or use a menu, instead of the gooey FAB.
- **Reduced motion:** iOS `@Environment(\.accessibilityReduceMotion)`, Flutter `MediaQuery.disableAnimationsOf(context)`, Android "Remove animations" (animator duration scale 0). Keep the state change, drop the bounce.
- **Add to cart on phones:** the cart often sits in a bottom tab bar, so the item drops down to it rather than up. Shorten the flight to about 400 ms when the distance is short, and pair the badge bump with a light haptic in native apps.
- **Morphing submit on phones:** the 64 px circle is still a comfortable target. If the button is full width, make its slot `width: 100%` and let the circle shrink to the centre.
- **Instant like on a weak signal:** phones drop requests often. Retry once in the background before rolling back, and give the light haptic on the tap only, never on the rollback.
- **Notification bell:** don't ring for a notification the system already showed as a banner while the app was open, or one event gives two alerts.
