# Launch checklist: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Five tokens: grey wireframe to finished screen

Native apps map the five sets onto their theme: SwiftUI colour assets per role plus a spacing enum, text styles, `RoundedRectangle` radii and two shadow modifiers; Compose and Flutter `ColorScheme` roles (`surface`, `surfaceContainer`, `onSurface`, `onSurfaceVariant`, `primary`, `onPrimary`), a spacing object, `Typography` or `TextTheme`, `Shapes` and two elevations. The native snippets are in each skill named in the table.

## Touch and tablet notes

Most of the 17 points apply to apps too (alignment, greys, wrapping buttons, red-only urgency, smooth motion). For an app release, add these checks:

- **Screen sizes:** the smallest phone you support (iPhone SE class, 320–375 pt wide), the largest phone, and a tablet in portrait, landscape and split screen. Nothing clips, nothing scrolls sideways.
- **Text size:** the largest Dynamic Type / font-scale setting. Labels wrap or the layout reflows; nothing is cut off with "…" that matters.
- **Safe areas:** no content under the notch, Dynamic Island, home indicator or Android gesture bar, in both orientations.
- **Screen readers:** every icon button has a label in VoiceOver and TalkBack, and the reading order follows the screen. This is the app version of the focus-ring check.
- **Touch targets:** 44×44 pt (iOS) and 48×48 dp (Android) at minimum (how to grow a small icon's hit area: `visual-polish-details`, "Small icons, 44 px hit areas").
- **Dark mode and reduced motion:** switch both on in system settings and walk through every screen (dark surfaces: `dark-mode-and-theming`; reduced motion: `motion-principles`).
- **Tokens in apps:** the five-token pass applies as written; put the sets in the platform theme (colour assets or `ColorScheme`, text styles, shapes, two elevations) and check that type and spacing next to text still scale with the text size setting.
- **The share preview's app twin:** app icon at every size, launch screen, and store screenshots that show the real UI, instead of Open Graph tags. A mobile web app still needs the tags plus `theme-color` and an `apple-touch-icon`.
