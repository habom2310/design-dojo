# Dark mode and theming: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.


## Touch and tablet notes

- **Light and dark pairs:** give every token both appearances (asset catalog "Any / Dark", `darkColorScheme()` in Compose, `ThemeData` with `brightness: Brightness.dark` in Flutter) instead of computing dark mode at runtime.
- **Elevation in dark mode:** iOS lightens sheets and pop-ups through its elevated background colours; Material 3 uses tonal surface roles (`surfaceContainerLowest` to `surfaceContainerHighest`). Both follow the rule that closer layers are lighter.
- **Dynamic colour:** Android 12+ can recolour Material apps from the wallpaper. Decide whether your brand accent opts out, and keep the 60-30-10 balance either way.
- **System bars:** match the status and navigation bars to the top and bottom surfaces. Mobile web: `<meta name="theme-color" content="#fff" media="(prefers-color-scheme: light)">` plus a dark one.
- **Test both themes:** switch dark mode on in system settings and walk through every screen, with a sheet or dialog open over a busy screen.
