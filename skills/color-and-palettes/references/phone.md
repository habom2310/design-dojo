# Colour and palettes: OKLCH and proportion: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Shadows tinted with the background

The names match the surface steps in `dark-mode-and-theming`, where dark mode shows depth with lighter surfaces and the resting shadow drops to `none`. In apps use the same two levels: two `.shadow` modifiers in SwiftUI, and two elevations (about 1 and 8 dp) in Compose and Flutter.

## Touch and tablet notes

- **OKLCH is for designing, not shipping, in native apps.** iOS, Android and Flutter take sRGB or Display P3 values. Build the palette in OKLCH, then export hex (or P3) tokens: Xcode asset catalog colours, Compose `Color(0xFF...)` in a `ColorScheme`, Flutter `ColorScheme`. Keep the OKLCH source next to the tokens so changes stay consistent.
- **Dark mode, light/dark token pairs, dynamic colour and system bars:** see `dark-mode-and-theming`. If Android's dynamic colour recolours the app, keep the 60-30-10 balance either way.
