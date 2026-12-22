# Visual polish details: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Concentric radius

```swift
// SwiftUI: compute the inner radius the same way
let outer: CGFloat = 36, pad: CGFloat = 12
RoundedRectangle(cornerRadius: outer, style: .continuous)
  .overlay(RoundedRectangle(cornerRadius: max(0, outer - pad), style: .continuous).padding(pad))
```

## Two weights

```swift
Text("Install").font(.title3.weight(.semibold))       // SwiftUI: .regular and .semibold only
```

```kotlin
TextStyle(fontWeight = FontWeight.SemiBold)            // Compose: FontWeight.Normal and SemiBold only
```

```dart
TextStyle(fontWeight: FontWeight.w600)                 // Flutter: w400 and w600 only
```

## Optical centre for the play icon

```swift
// SwiftUI: SF Symbols "play.fill" is already optically balanced; for a custom triangle:
Image("play").offset(x: 3)   // nudge toward the point, tuned by eye
```

## Big type, tighter letter spacing

```swift
Text(time).font(.system(size: 96, weight: .semibold)).tracking(-4).monospacedDigit()   // SwiftUI
```

```kotlin
Text(time, fontSize = 96.sp, letterSpacing = (-0.05).em)   // Jetpack Compose
```

```dart
Text(time, style: const TextStyle(fontSize: 96, letterSpacing: -4, fontFeatures: [FontFeature.tabularFigures()]))   // Flutter
```

## Frosted bars: blur, don't block

```swift
// SwiftUI: system tab and navigation bars are already frosted. For a custom bar:
CustomTabBar().background(.ultraThinMaterial)   // respects Reduce Transparency automatically
```

```dart
// Flutter
ClipRect(child: BackdropFilter(
  filter: ImageFilter.blur(sigmaX: 30, sigmaY: 30),
  child: Container(color: Colors.white.withValues(alpha: 0.72), child: tabBar),
));
```

Jetpack Compose has no built-in modifier that blurs what is behind a view (`Modifier.blur` blurs the view's own content). Material apps usually use a solid or tonal bar instead; if you need the frosted look, use a backdrop-blur library and fall back to a solid bar on older Android versions.

## Continuous corners

```swift
// SwiftUI: ask for the continuous style explicitly
RoundedRectangle(cornerRadius: 28, style: .continuous)
Image("cover").clipShape(.rect(cornerRadius: 28, style: .continuous))   // iOS 17+
// UIKit: view.layer.cornerCurve = .continuous
```

```dart
// Flutter: ContinuousRectangleBorder draws a smooth corner. Its radius reads smaller than
// BorderRadius.circular, so start with a larger number and match it by eye.
Material(
  shape: ContinuousRectangleBorder(borderRadius: BorderRadius.circular(56)),
  clipBehavior: Clip.antiAlias,
  child: card,
)
```

Jetpack Compose's `RoundedCornerShape` is circular. For continuous corners, draw a custom `Shape` with cubic curves or use a squircle shape library; Material apps often keep circular corners, which is fine there.

## No lonely last word

Native apps:

```kotlin
// Jetpack Compose: Heading balances line lengths, Paragraph uses higher-quality breaking
Text(title, style = MaterialTheme.typography.headlineMedium.copy(lineBreak = LineBreak.Heading))
Text(body,  style = MaterialTheme.typography.bodyLarge.copy(lineBreak = LineBreak.Paragraph))
// Android views: android:breakStrategy="balanced" on a TextView
```

```swift
// iOS: the standard line-break strategy (UIKit's lineBreakStrategy = .standard, which includes .pushOut)
// already tries to push a word down so the last line isn't a lone word. SwiftUI Text uses system wrapping.
// There is no "balance" switch, so for a short fixed title tune the copy or width, not a manual \n.
label.lineBreakStrategy = .standard
```

Flutter has no balance or pretty setting. For a short headline, join the last two words with a non-breaking space (`'\u00A0'`) when building the string, or let the title wrap in a narrower `ConstrainedBox`; check it at the largest text size.

## Small icons, 44 px hit areas

Native apps:

```swift
// SwiftUI: small symbol, 44 pt tap area
Button(action: openInbox) {
  Image(systemName: "bell")
    .frame(minWidth: 44, minHeight: 44)   // grow the label, not the button's outside
    .contentShape(Rectangle())            // the empty space answers taps too
}
```

```kotlin
// Compose: Material 3 IconButton is already 48 dp; for a custom clickable icon:
Icon(Icons.Outlined.Notifications, null,
  Modifier.minimumInteractiveComponentSize().clickable(onClick = openInbox))
```

Flutter's `IconButton` is 48 × 48 by default; keep `materialTapTargetSize: MaterialTapTargetSize.padded` in the theme, and wrap custom `GestureDetector` icons in a `SizedBox(width: 48, height: 48)` with `behavior: HitTestBehavior.opaque`.

## Touch and tablet notes

- **Safe areas:** keep text and buttons out of the notch, Dynamic Island, rounded corners and home indicator. Web: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` and `padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)`. SwiftUI and Compose (`WindowInsets.safeDrawing`) and Flutter (`SafeArea`) give you the insets; let backgrounds run under them, keep content inside.
- **Concentric radius applies to the device too.** Cards and sheets near the screen edge look best when their corner radius follows the screen's own curve minus the margin, the same rule as nested boxes (iOS sheets already do this).
- **Continuous corners are the iOS look.** Use them in iOS and iPadOS apps; Android's Material shapes are circular, so follow each platform rather than forcing one shape on both.
- **Larger text settings:** one-line button labels and thin-weight rules must still hold at the biggest Dynamic Type or font-scale setting. Let buttons grow taller or stack rather than truncate the label.
- **Icon weights:** SF Symbols take a weight that matches the text next to them (`.fontWeight(.semibold)`, `.imageScale`); Material Symbols have a weight axis (100–700) for the same job.
- **Frosted bars on iOS and iPadOS** are the system default for tab bars, navigation bars and toolbars; only build your own for custom chrome. Honour Reduce Transparency (materials do this for you).
- **Optical centring and tracking at large text sizes:** check the play icon and big numbers at the largest Dynamic Type or font-scale setting too; a fixed pixel nudge or letter spacing can look wrong once the text grows.
- **No lonely last words at every size:** a headline that wraps cleanly on a phone can leave an orphan on a tablet, in landscape, at the largest text size or in another language. Use the wrap settings in "No lonely last word" instead of manual line breaks, and check the longest translation.
- **Tablets:** keep text columns at a readable width (45 to 75 characters; see `layout-and-spacing`, "Lines of 45 to 75 characters"), and use the extra width for a second pane or a grid, not wider paragraphs. Test portrait, landscape and split-screen sizes.
