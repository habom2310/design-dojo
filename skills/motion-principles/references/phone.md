# Motion principles for crafted UI: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Springs that turn around mid-move

| SwiftUI | Jetpack Compose | Flutter |
| --- | --- | --- |
| `.spring(response: 0.4, dampingFraction: 0.8)` | `spring(dampingRatio = 0.8f, stiffness = Spring.StiffnessMediumLow)` | `SpringDescription.withDampingRatio(mass: 1, stiffness: 300, ratio: 0.8)` with a `SpringSimulation` |

Native frameworks do this for you if you let them: SwiftUI animations retarget and keep velocity when state changes mid-animation; Compose `animate*AsState` and `Animatable.animateTo` do the same; in Flutter, call `controller.animateWith(SpringSimulation(spring, controller.value, target, controller.velocity))` from the current value instead of resetting the controller to 0.

## Move along an arc, not a straight line

Native: SwiftUI and Compose can drive x and y with two separate animations (two `withAnimation` blocks with different curves, or two `Animatable`s); in Flutter, move along a quadratic Bézier with `Path` + `PathMetric.getTangentForOffset`. Under reduced motion, cross-fade at the destination instead of flying. The add-to-cart flight in `icon-and-button-feedback` is one use of this.

## Overlap the old and new states

In React with Motion, use `<AnimatePresence mode="popLayout">` when one element replaces another in the same spot (a bookmark icon turning into a filled one): the leaving element is popped out of the layout, so the new one takes its place right away. With the default `sync`, both sit in the layout during the swap and the new one jumps into position when the old one is removed. Avoid `mode="wait"`, which plays the exit, then the gap, then the entry. SwiftUI's `.contentTransition(.opacity)` and Compose's `Crossfade` / `AnimatedContent` already overlap; in Flutter, `AnimatedSwitcher` overlaps by default.

## Reveal with a clip, not a fade

The real buttons sit in the first label layer for clicks and screen readers; the clipped copy is `aria-hidden`. In SwiftUI, put the light labels in an overlay with `.mask { Capsule().matchedGeometryEffect(...) }`; in Compose, draw the light layer with `Modifier.drawWithContent { clipRect(...) { this@drawWithContent.drawContent() } }`; in Flutter, a `ClipRect` with a custom clipper. Native segmented controls (`Picker(.segmented)`, Material `SegmentedButton`, `CupertinoSlidingSegmentedControl`) are fine as they are.

## Details settle a beat after the main object

SwiftUI: `.animation(.snappy.delay(0.05), value: shown)` on the badge; Compose: `tween(300, delayMillis = 50)`; Flutter: an `Interval(0.15, 1)` on the badge's curve.

## One motion per event

In SwiftUI, apply the `.transition(.move(edge: .leading))` to the sidebar container only, not `.transition` on each row; in Compose, wrap the whole drawer content in one `AnimatedVisibility`; in Flutter, slide the `Drawer` and leave its `ListTile`s static.

## Stop the one-pixel shake: `will-change: transform`

- Use it only on the few elements that animate and show the problem. Every layer costs memory; `* { will-change: transform }` makes a page slower.
- For something that animates rarely, add it just before the animation and remove it after (`el.style.willChange = 'transform'`, then `'auto'` on `transitionend`).
- Text on its own layer can look slightly softer on some screens. If it does, move the text by whole pixels or round the final position.
- Native apps don't need this: SwiftUI, Compose and Flutter already draw animations on the GPU. In Flutter, a `RepaintBoundary` around a moving widget stops it repainting its neighbours.

## Touch and tablet notes

The same tokens, in native terms:

| Token | SwiftUI | Jetpack Compose | Flutter |
| --- | --- | --- | --- |
| `--ease-out`, 300 ms | `.easeOut(duration: 0.3)` | `tween(300, easing = LinearOutSlowInEasing)` | `Curves.easeOutCubic`, `Duration(milliseconds: 300)` |
| Exit: `--ease-out`, 200 ms | `.easeOut(duration: 0.2)` | `tween(200, easing = LinearOutSlowInEasing)` | `Curves.easeOutCubic` |
| `--ease-spring` | `.spring(response: 0.35, dampingFraction: 0.7)` or `.snappy` | `spring(dampingRatio = Spring.DampingRatioMediumBouncy)` | `Curves.easeOutBack` |
| Reduced motion | `@Environment(\.accessibilityReduceMotion)` | animator duration scale is 0 when "Remove animations" is on | `MediaQuery.disableAnimationsOf(context)` |

- **Prefer springs for anything a finger moves.** Springs can be interrupted mid-way and keep the finger's speed, which fixed-duration curves can't. Use durations for things the app moves on its own.
- **120 Hz screens:** recent iPhones, iPads and many Android phones refresh up to 120 times a second. Drive custom animation from the display (`requestAnimationFrame`, `TimelineView`/`CADisplayLink`, `withFrameNanos`, `Ticker`) rather than fixed 16 ms steps, so it stays smooth at any rate.
- **Phones feel motion more:** on a small screen a 300 ms slide covers a large part of the view. Keep travel short and durations at the low end of each range; tablets can use the same values as desktop.
- **React Native:** `AccessibilityInfo.isReduceMotionEnabled()`; Reanimated's `withSpring` and `withTiming` take the same numbers.
- **Hardware keyboards on iPad and Android tablets:** arrow-key and Tab focus moves should jump straight to the next item, as on the web. Keep animated highlights for touch and pointer.
