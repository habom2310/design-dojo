# Hover depth effects: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.


## Touch and tablet notes

Phones have no hover, so nothing important may depend on it.

- **Hover scale:** skip on touch, where `:hover` sticks after a tap. Use the press sink from `icon-and-button-feedback` instead (95–97% while pressed). On iPad with a pointer, SwiftUI's `.hoverEffect(.lift)` is the native version of this.
- **Tilt and glare:** skip on touch. If the card needs life on a phone, use the press-and-spring recipe in `icon-and-button-feedback`, or a slow idle shimmer. Tilting with the phone's motion sensors needs a permission prompt on iOS and usually feels like a gimmick.
- **Avatar group:** show names on tap (a popover or sheet listing everyone) instead of on hover.
- **Card stack:** fan out on tap, or show the cards already fanned on small screens.
- **Glowing border:** works on touch as-is; it isn't a hover effect. Keep it to one surface per screen, and pause it under reduced motion and Low Power Mode where you can detect it.
- **Card flip:** works on touch as-is, with the whole card as the tap target. Don't also make a flip card swipeable unless the swipe means something different (such as "next card"), or taps and drags will fight. In SwiftUI, `rotation3DEffect(.degrees(flipped ? 180 : 0), axis: (x: 0, y: 1, z: 0))` plus a `scaleEffect` keyframe gives the same turn and lift.
- **iPad and tablets with a trackpad or mouse do hover.** On the web, `(any-hover: hover)` catches an attached trackpad even when the primary input is touch. In SwiftUI use `.hoverEffect(.lift)` or `.hoverEffect(.highlight)` on iPadOS; in Compose, `Modifier.hoverable` with an `InteractionSource` for ChromeOS and tablets with a mouse.
