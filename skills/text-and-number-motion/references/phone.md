# Text and number motion: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Rolling digits on a price

Native apps:

```swift
// SwiftUI (iOS 17+): the system rolls each changed digit
Text(balance, format: .currency(code: "USD"))
  .monospacedDigit()
  .contentTransition(.numericText(value: balance))
// change it inside withAnimation(.snappy) { balance = 529 }
```

```kotlin
// Jetpack Compose: one AnimatedContent per character, staggered by position
Row {
  text.forEachIndexed { i, ch ->
    AnimatedContent(
      targetState = ch,
      transitionSpec = {
        (slideInVertically(tween(350, delayMillis = i * 100)) { it / 2 } + fadeIn(tween(350, delayMillis = i * 100))) togetherWith
          (slideOutVertically(tween(150)) { -it / 2 } + fadeOut(tween(150)))
      },
      label = "digit",
    ) { Text(it.toString(), style = style.copy(fontFeatureSettings = "tnum")) }
  }
}
```

In Flutter, wrap each character in an `AnimatedSwitcher` with a `SlideTransition` plus `FadeTransition`, keyed by the character, and set `fontFeatures: [FontFeature.tabularFigures()]` on the style.

## Touch and tablet notes

- **Text size settings:** labels that swap or roll must survive larger text (Dynamic Type on iOS, font scale on Android, `textScaler` in Flutter). Never hard-code a button's width around one label; let it size to its content and animate that size.
- **Tabular digits everywhere:** SwiftUI `.monospacedDigit()`, Compose `fontFeatureSettings = "tnum"`, Flutter `FontFeature.tabularFigures()`, so a rolling number never shifts sideways.
- **Announce the final value, once:** iOS `UIAccessibility.post(notification: .announcement, argument:)` or an `.accessibilityValue`, Android `liveRegion` semantics in Compose, Flutter `SemanticsService.announce`. Don't announce every digit.
- **Loading text on phones:** prefer a shimmer label or skeleton (see `overlay-and-loading-transitions`) to a bare spinner for waits over about a second; keep it within the safe area so it isn't hidden behind the notch or home indicator.
