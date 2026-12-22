# Typography: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Shared setup

Same scale and line heights as text styles. Use the platform's text size scaling so the scale grows with the person's settings.

```swift
// SwiftUI: scale sizes that grow with Dynamic Type
extension Font {
    static let titleXL  = Font.custom("Switzer", size: 36, relativeTo: .largeTitle)
    static let titleL   = Font.custom("Switzer", size: 24, relativeTo: .title2)
    static let bodyBase = Font.custom("Switzer", size: 16, relativeTo: .body)
    static let meta     = Font.custom("Switzer", size: 13, relativeTo: .footnote)
    static let caption  = Font.custom("Switzer", size: 11, relativeTo: .caption2)
}

// .lineSpacing adds space on top of the font's own line height (about 1.2× for most fonts),
// so for body at 1.6 add about 0.4× the size; headlines at 1.1 need none.
Text(method).font(.bodyBase).lineSpacing(6)
Text(title).font(.titleXL)
```

```kotlin
// Jetpack Compose: line height in em follows the font size
val AppTypography = Typography(
    headlineLarge  = TextStyle(fontSize = 36.sp, lineHeight = 1.1.em, fontWeight = FontWeight.SemiBold),
    titleLarge     = TextStyle(fontSize = 24.sp, lineHeight = 1.3.em, fontWeight = FontWeight.SemiBold),
    bodyLarge      = TextStyle(fontSize = 16.sp, lineHeight = 1.6.em),
    bodySmall      = TextStyle(fontSize = 13.sp, lineHeight = 1.5.em),
    labelSmall     = TextStyle(fontSize = 11.sp, lineHeight = 1.5.em),
)
MaterialTheme(typography = AppTypography) { /* … */ }
```

```dart
// Flutter: height is a multiple of fontSize
const textTheme = TextTheme(
  headlineLarge: TextStyle(fontSize: 36, height: 1.1, fontWeight: FontWeight.w600),
  titleLarge:    TextStyle(fontSize: 24, height: 1.3, fontWeight: FontWeight.w600),
  bodyLarge:     TextStyle(fontSize: 16, height: 1.6),
  bodySmall:     TextStyle(fontSize: 13, height: 1.5),
  labelSmall:    TextStyle(fontSize: 11, height: 1.5),
);
// MaterialApp(theme: ThemeData(textTheme: textTheme))
```

Bundling the typeface from "A face that looks chosen": on iOS add the font files to the target and list them under `UIAppFonts` (Fonts provided by application) in Info.plist, then use the font's PostScript name in `Font.custom`; on Android put them in `res/font/` and build a `FontFamily(Font(R.font.switzer_regular), Font(R.font.switzer_semibold, FontWeight.SemiBold))`; in Flutter list them under `fonts:` in `pubspec.yaml` and set `fontFamily` on the theme. An app needs an app (embedding) licence, which foundries often sell separately from the web licence.

On the ×1.25 scale, swap the sizes for 31, 25, 20, 16 and 13 and give the three heading styles a line height of 1.2.

React Native takes `lineHeight` in points, not a ratio: multiply it yourself (`{ fontSize: 16, lineHeight: 26 }`).

## Tabular numbers in columns

```swift
Text(amount, format: .currency(code: "USD")).monospacedDigit()   // SwiftUI
```

```kotlin
Text(amount, style = MaterialTheme.typography.bodyLarge.copy(fontFeatureSettings = "tnum"))   // Compose
```

```dart
Text(amount, style: const TextStyle(fontFeatures: [FontFeature.tabularFigures()]));   // Flutter
```

## Touch and tablet notes

- **Base size by platform:** iOS body text is 17 pt, so an iOS-only app can build the same scale from 17 (17 → 25.5 → 38; 17 ÷ 1.2 = 14, then 12). Android and the web use 16.
- **Smallest size:** don't go below 11 pt on iOS or 11 sp on Android, and use those only for short labels.
- **Text size settings:** tie every style to Dynamic Type (`relativeTo:`) or `sp` so the whole scale grows together; at the largest settings, let headings wrap rather than shrink.
- **Phones:** the top step is the one to rein in on narrow screens (clamp it, or use 36 instead of 54 for the main title).
- **App screens:** the ×1.25 scale ("One ratio, five sizes") is the safer default inside an app: its steps stay small, so a 31 or 39px title fits a 375pt-wide phone without clamping.
- **Typeface in apps:** the system font (SF Pro, Roboto) is the safe default for dense app UI and settings screens; a chosen face from "A face that looks chosen" earns its place in headings, onboarding and brand moments first. If you use it for body text too, check it at the largest text size setting.
- **Tablets:** keep the same scale; give body text a readable line length (45 to 75 characters; see `layout-and-spacing`, "Lines of 45 to 75 characters") instead of making the text bigger.
