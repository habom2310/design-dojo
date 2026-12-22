# Landing page sections: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## One real quote beats a big number

```swift
// SwiftUI
VStack(alignment: .leading, spacing: 12) {
  Text(quote).font(.title3)
  Text("\(name), \(role), \(company)").font(.subheadline).foregroundStyle(.secondary)
}
.accessibilityElement(children: .combine)
```

```kotlin
// Compose
Column(Modifier.semantics(mergeDescendants = true) {}, verticalArrangement = Arrangement.spacedBy(12.dp)) {
  Text(quote, style = MaterialTheme.typography.titleLarge)
  Text("$name, $role, $company", style = MaterialTheme.typography.bodyMedium,
       color = MaterialTheme.colorScheme.onSurfaceVariant)
}
```

```dart
// Flutter
MergeSemantics(child: Column(crossAxisAlignment: CrossAxisAlignment.start, spacing: 12, children: [
  Text(quote, style: Theme.of(context).textTheme.titleLarge),
  Text('$name, $role, $company', style: Theme.of(context).textTheme.bodyMedium),
]))
```

## Stagger the entrance, headline first

Native apps:

```swift
// SwiftUI: each block appears with a delay by its index
.opacity(shown ? 1 : 0).offset(y: shown ? 0 : 12)
.animation(.easeOut(duration: 0.5).delay(Double(index) * 0.1), value: shown)
```

```kotlin
// Compose: AnimatedVisibility per block, delayed by index
AnimatedVisibility(visible, enter = fadeIn(tween(500, delayMillis = index * 100)) +
    slideInVertically(tween(500, delayMillis = index * 100)) { it / 8 })
```

```dart
// Flutter: one controller, an Interval per block
final a = CurvedAnimation(parent: c, curve: Interval(i * .15, i * .15 + .55, curve: Curves.easeOut));
```

## Add grain to smooth gradients

Native apps: ship a 256 px tiling noise PNG and lay it over the gradient at low opacity (SwiftUI `Image("noise").resizable(resizingMode: .tile).opacity(0.05).blendMode(.overlay)`, Compose `ImageShader` with `TileMode.Repeated`, Flutter `ImageRepeat.repeat`).

## Touch and tablet notes

- **Same habits in apps:** welcome, onboarding and paywall screens show the same slop (a badge, glow orbs, two equal buttons). Apply 1–7, 9 and 11–13 there too.
- **One primary action:** on phones the primary button sits full width near the bottom, inside the safe area; the second action is a text button under it. Touch targets 44×44 pt (iOS), 48×48 dp (Android), so give the text link real padding.
- **Spacing:** keep the same rhythm but scale it down (for example 12, 24, 48); fit the first screen with `100svh` (see `visual-polish-details`).
- **No cursor on touch:** skip the 3D parallax on phones. Don't swap in device-motion tilt by default; it needs a permission prompt on iOS web and drains battery. A slow scroll-linked rise of the product shot is enough. iPad with a trackpad can keep the pointer version.
- **Grain:** use a tiled image, not a full-screen SVG filter, on phones; full-screen filters cost frames on older devices.
- **Live figures:** pause on Low Power Mode and when the app is in the background.
- **Reduced motion and text size:** show everything at once without the stagger when reduced motion is on, and check the hero with the largest text size so the headline still wraps cleanly.
- **Copy on phones:** the headline, the line under it and the button should all fit above the fold at 375 px. Cut words before cutting type size. Feature cards stack in one column, most important first; don't hide them in a carousel.
- **Tablets:** in landscape the product shot can sit beside the text (two columns); in portrait stack it under the buttons.
