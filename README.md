# Design Dojo

Design Dojo is a Claude Code plugin of UI design skills for **websites and for mobile and tablet apps**: crafted transitions, micro-interactions, touch gestures, colour rules, typography, layout and white space, visual polish details, UX laws, form fields and landing page heroes. Each skill is built from a UI/UX post (reel, article, thread) and turned into practical guidance with copy-paste code, so Claude can apply it when you build or review a UI.

### Web, mobile and tablet

- **Web:** every recipe has CSS and JS (and React where it helps).
- **iOS, Android and Flutter apps:** where a technique has a native form, the skill gives SwiftUI, Jetpack Compose and Flutter snippets, and says when the platform's own control already does the job.
- **Mobile and tablet notes:** each skill ends with what changes on touch screens and tablets: touch target sizes, what replaces hover, safe areas, iOS and Android conventions, haptics, reduced motion, text size and two-pane tablet layouts.

The collection grows as new posts are added. See [SOURCES.md](SOURCES.md) for every post and which skill it fed.

## Install

In Claude Code:

```
/plugin marketplace add habom2310/design-dojo
/plugin install design-dojo@design-dojo
```

To update later:

```
/plugin marketplace update design-dojo
```

You can also copy any folder under `skills/` into `~/.claude/skills/` (personal) or `.claude/skills/` (one project) to use a single skill without the plugin.

## Skill catalog

You don't have to pick a skill. Claude reads each skill's short description and loads the one that fits what you ask for, like "add a hover effect to this pricing card" or "make the pay button in my SwiftUI app feel premium". The catalog below is for people: it shows what's inside and the kind of request that brings each skill in.

### Motion foundations

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [motion-principles](skills/motion-principles/SKILL.md) | Shared easing, duration, blur and reduced-motion tokens that every animation here builds on (with SwiftUI, Compose and Flutter equivalents), most UI motion under 300 ms, custom curves instead of the CSS keywords, when not to animate (arrow-key moves, rows used all day, the second tooltip), ease-out for anything entering or leaving and ease-in-out for moves, exits 20% shorter, one motion per event (nothing staggers inside a panel that already slides in), no bounce on everyday UI, springs with damping 0.8 (a 1.5% overshoot), animations that turn around mid-move instead of making you wait, arcs instead of straight paths that lift to 1.3× at the peak, `popLayout` swaps so nothing jumps, `will-change` for a 1px shake, details that settle 50 ms after the main object, state swaps that overlap with no blank beat, clip and mask reveals, smooth frame rates up to 120 Hz, fading overlapping items as a group | "Review the animations on this page so they feel less cheap", "What spring should my Compose app use?", "Let this drawer reverse if I tap again mid-slide", "Make the segmented control's label turn white under the sliding pill", "This card jumps by a pixel when it slides, fix it" |

### Interaction feedback

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [icon-and-button-feedback](skills/icon-and-button-feedback/SKILL.md) | Press that moves the instant you touch (0 ms, not 120 ms), sinks to 95–97% and springs back, blurred icon swap, toggle knob that stretches 12% as it moves, success check, one-off success pulse, success tick that draws its circle then the tick, self-drawing checkbox, like pop, confetti, gooey plus menu, error shake, learn-more arrow, add to cart that flies into the cart, submit button that morphs into a spinner then a tick, swinging notification bell, touch targets and haptics | "Make the copy button swap to a check when clicked", "Make the buttons in my app feel springy when tapped", "Show a drawn success tick after payment", "Make Add to cart fly the item into the cart" |
| [hover-depth-effects](skills/hover-depth-effects/SKILL.md) | Subtle card hover scale (2% in 150 ms), 3D tilt with glare, avatar group lift, card stack fan-out, animated glowing border, flashcard flip that lifts halfway, hover that doesn't flicker (hover the parent, move the child), and what to do instead on touch screens and iPad | "Give these product cards a 3D tilt on hover", "Why does my card hover feel sluggish?", "Make these flashcards flip when tapped", "My card flickers when I hover its edge" |

### Touch and gestures

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [gesture-and-drag-motion](skills/gesture-and-drag-motion/SKILL.md) | Sliders and drags that follow the finger 1:1 while held, rubber band at the edges (a 200 px pull stretches 86 px), momentum after a flick (glides about 1000 px), throwable carousels, pull to refresh that resists the finger (35% of the pull), drag to reorder where the row lifts to 105% and the others make room, swipe-away cards that tilt and flick off, drag handles, haptics, and accessible move buttons | "Add pull to refresh to this feed", "Let people reorder this playlist by dragging", "Let people swipe cards away", "Make this card strip glide and bounce at the ends like iOS" |

### Text and data

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [text-and-number-motion](skills/text-and-number-motion/SKILL.md) | Rolling digits (slower 100 ms roll for hero figures like balances), label state swaps, staggered text reveal, shimmer loading text, input clear dissolve | "Animate the price when the plan toggle changes", "Roll the balance on my wallet screen when it updates" |

### Overlays and loading

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [overlay-and-loading-transitions](skills/overlay-and-loading-transitions/SKILL.md) | Card that expands into its detail view (350 ms ease-out), menus and popovers that grow from their trigger (150–250 ms, from scale 0.95, with the Radix and Base UI origin variables) and shrink back into it, toolbar tooltips where only the first one waits and animates, alerts that grow out of a Dynamic Island style pill, bottom sheets on phones, toasts and snackbars, skeleton to content reveal, list rows that cascade in | "Add a skeleton loader that fades into the real cards", "Make this card open into its detail screen", "Show this alert growing out of a pill at the top", "Make the toolbar tooltips stop making me wait" |

### Colour and theming

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [oklch-color-and-dark-mode](skills/oklch-color-and-dark-mode/SKILL.md) | 60-30-10 colour split with one loud accent (two base colours plus a spark, three accent elements max, blur test), five ready-made four-colour app palettes (two light, three dark), greys tinted toward the brand, OKLCH palettes and gradients, one-hue shade ramps (five shades of a brand colour that never clash), eased scrims, greys from one hue, on-brand status colours, tinted shadows, alpha borders, dark mode layers (background, cards, pop-ups) with Apple-style elevated sheets | "Pick an accent colour for this hero so the CTA pops", "Add a third colour to this two-colour brand", "This dashboard looks cheap, fix the colour balance", "Build a colour palette and dark mode for this app", "Make the modal stand out in dark mode", "Give me a ready-made dark palette for this app", "My blues look off together, fix the shades" |

### Typography

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [typography](skills/typography/SKILL.md) | A type scale from one base size instead of guessed font sizes (16px body, ×1.5 up to 24 and 36, ÷1.2 down to 13 and 11), size tokens and text styles per role, line height that tightens as text grows (headlines 110%, subheadings 130%, body 160%), and typefaces that don't look AI-made, sorted by mood (Swiss, friendly, characterful, techy mono), with SwiftUI, Compose and Flutter text styles | "Set up a type scale for this site", "My headings and body text all look the same size, fix the hierarchy", "Give my Flutter app a proper text theme", "What line height should my headlines use?", "Pick a font for this site that doesn't look AI-generated" |

### Layout and spacing

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [layout-and-spacing](skills/layout-and-spacing/SKILL.md) | Five white space rules: leave 30 to 50% of a screen empty (with a console check), a spacing scale where two steps up doubles the gap, screen margins by device, the most room (2x any other gap) around the one element each screen is for, text lines of 45 to 75 characters by narrowing the column (readable width in UIKit, SwiftUI, Compose and Flutter), and removing an element before shrinking the gaps when space runs out | "This dashboard feels crowded, fix the spacing", "My article stretches across the whole screen, make it readable", "Set up spacing tokens for this app", "The toolbar doesn't fit on small phones, what should go?" |

### Visual polish

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [visual-polish-details](skills/visual-polish-details/SKILL.md) | Concentric radius (inner = outer minus padding), continuous squircle corners, icon stroke weight, optical centring of play icons, tight tracking on big numbers, no one-word last lines in headlines (text-wrap balance and pretty), frosted glass tab bars, masked scroll edges, 100svh heroes, safe areas, product shots on white, fewer alignment edges, highlights that stick out, hanging quotes, one-line buttons, 44px hit areas around small icons, slashed zeros, no thin small text, tablet line lengths | "Line up this sidebar and hero so nothing looks off", "Make my app's tab bar and clock look as polished as iOS", "Stop my headlines ending on one lonely word", "This bell icon is hard to tap, fix it" |

### UX laws and flows

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [ux-laws](skills/ux-laws/SKILL.md) | Named UX laws as screen rules: let the next card peek about a third (closure), dim what's behind a dialog to about 2.5:1 (figure-ground), keep key messages from looking like ads (banner blindness), prefill and autofill forms, 30 keystrokes to 7 (Parkinson's law), join flow steps with a line (connectedness), lead with about three options (choice overload), space by group with gaps between groups at least 2x those inside (proximity) | "Review this checkout against UX laws", "Make this carousel show there's more to swipe", "Cut down what people type in this sign-up form", "Simplify this pricing page", "This event card looks messy, fix the spacing" |

### Forms and inputs

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [form-input-fields](skills/form-input-fields/SKILL.md) | Six rules for a text field: label above the field instead of placeholder-only, 44px tall with 16px text so iOS doesn't zoom, a 2px focus ring with 2px offset, a border with 3:1 contrast, errors after blur under the field, and the right type and autocomplete for the right keyboard and autofill (with SwiftUI, Compose and Flutter versions) | "Make the inputs on this sign-up form look less cheap", "Why does my page zoom when I tap the email field on iPhone?", "Show the email error only after the person leaves the field" |

### Landing pages

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [landing-page-sections](skills/landing-page-sections/SKILL.md) | Ten fixes that make a hero or an app's welcome screen look less AI-generated: no eyebrow badge that repeats the headline, no borders around everything, no decorative status dots, one primary button plus a text link, tight headline leading and gaps that grow down the page, a backdrop that fits the product instead of glow orbs, grain on gradients, a product shot whose figures tick, an entrance that leads with the headline, and a gentle 3D parallax on the product shot | "Unslop this hero section", "My landing page looks AI-generated, what should change?", "Make the welcome screen of my app feel less generic" |

### Before you publish

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [launch-checklist](skills/launch-checklist/SKILL.md) | A 17-point pre-launch pass, plus share previews (meta tags, OG image), visible focus rings, no sideways scroll on phones, urgency in words not only red, and app release checks (screen sizes, text size, safe areas, VoiceOver and TalkBack) | "Polish this site before I publish it", "Check my app before I submit it to the store" |

### Coming as new posts arrive

More landing page sections (pricing, features, testimonials), more layout patterns (grids, adaptive phone and tablet layouts), page, route and app navigation transitions, scroll-driven animation, and full component recipes. See [CONTRIBUTING.md](CONTRIBUTING.md) for how topics become skills.

### Sources

- **Reel 1:** Charles Liu, "20 High Craft Transitions AI Won't Do Unless You Ask" (inspired by Jakub Antalik). https://www.facebook.com/share/r/19kuNJJZxB/
- **Reel 2:** Charles Liu, "10 Niche Design Hacks (In under 50 seconds)". https://www.facebook.com/share/r/1CuFzCVHUr/
- **Reel 3:** Charles Liu, "is your dark mode just your light mode flipped?" (dark mode layers). https://www.facebook.com/share/r/19H14ADfyG/
- **Reel 4:** Charles Liu, "17 Design Polish Tips to Give Claude (Before you publish)". https://www.facebook.com/share/r/1A5gPBmDXP/
- **Reel 5:** UIUXMaestro (made by quanovaai), "Color tips to enhance your hero Section" (60-30-10 colour rule). https://www.facebook.com/share/r/18x3fjECGz/
- **Reel 6:** Design Motion, "Two colors that match. Then a third one shows up at the same size…" (ratio, accent count, blur test). https://www.facebook.com/share/r/1D65cSWVgF/
- **Reel 7:** SmartDuke Technologies, "POV: Two colours look good. The third one makes the design unforgettable" (two base colours plus a spark). https://www.facebook.com/share/r/1JpG25nx9w/
- **Reel 8:** janm_ux, "Amazing color combos for your next UI" (five four-colour light and dark palettes). https://www.facebook.com/share/r/1ESRWMvmdo/
- **Reel 9:** Motion Ui Interface, "Premium apps aren't faster. They move better." (six app motion details: press, pull to refresh, rolling number, drag to reorder, card expand, success tick). https://www.facebook.com/share/r/1DyLF9Jn5u/
- **Reel 10:** Motion Ui Interface, "Six details that make apps feel smooth" (add to cart, morphing submit, list load, swipe away, card flip, notification bell). https://www.facebook.com/share/r/193ZjfYuLh/
- **Reel 11:** Motion Ui Interface, "Six laws. Six side-by-side proofs." (closure, figure-ground, banner blindness, Parkinson's law, connectedness, choice overload). https://www.facebook.com/share/v/18uuvxhtHT/
- **Reel 12:** Motion Ui Interface, "Six details make iPhone look expensive." (frosted glass, concentric corners, optical centre, tight big type, matched icons, alerts that grow out of the pill). https://www.facebook.com/share/r/1A9P6f3P9q/
- **Reel 13:** Motion Ui Interface, "Six details you feel but never see." (instant press, springs at damping 0.8, momentum, rubber band, interruptible motion, continuous corners). https://www.facebook.com/share/v/1d1ffGoACC/
- **Reel 14:** Design Motion, "Six rules for an input field" (label outside, 44px and 16px, focus ring, 3:1 border, errors after blur, right keyboard). https://www.facebook.com/share/r/1RUoYPdxra/
- **Reel 15:** Charles Liu, "20 Ways to Make Beautiful AI Animations". https://www.facebook.com/share/r/1ENVsLhdEx/
- **Reel 16:** Charles Liu, "10 underrated tips to unslop your website" (hero section fixes). https://www.facebook.com/share/r/18j7VErY99/
- **Reel 17:** Charles Liu, "Fix headline text wrap" (no lonely last word in headlines). https://www.facebook.com/share/r/1BvBozaKw1/
- **Reel 18:** Charles Liu, "Design rule in 10 seconds" (one hue per colour family, OKLCH shade formula). https://www.facebook.com/share/r/1CbgmZWAhH/
- **Reel 19:** Charles Liu, "Design rule in 30 seconds" (type scale from one base size, line height by size). https://www.facebook.com/share/r/1MAcWm3nRu/
- **Reel 20:** Charles Liu, "Design Rule in 30 Seconds: Law of Proximity for Event Posters". https://www.facebook.com/share/r/151TbBJxwUi/
- **Reel 21:** Charles Liu, "Taste Test (Can you spot the difference?)" (IB: Emil Kowalski). https://www.facebook.com/share/r/1CS7p1iE1u/
- **Reel 22:** Charles Liu, "Fonts that don't look AI-made (part 2)". https://www.facebook.com/share/r/1A7UR3XJYy/
- **Reel 23:** Charles Liu, "20 Practical Animation Tips (In under 40 seconds)". https://www.facebook.com/reel/1687552099422894
- **Reel 24:** Design Motion, "Every pixel is filled. The eye has nowhere to start." (five rules for white space). https://www.facebook.com/share/r/1CPapoGS8M/

The full log of posts and which skill each one fed is in [SOURCES.md](SOURCES.md). Each skill ends with a "Sources and confidence" note saying which parts were seen directly in the post and which came from an automatic summary. Timings and easing values are starting points; tune them by eye.

## Repo layout

```
.claude-plugin/
  plugin.json          # plugin manifest
  marketplace.json     # lets this repo be added as a Claude Code marketplace
skills/
  <skill-name>/
    SKILL.md           # frontmatter (name, description) + guidance + web and native snippets + mobile and tablet notes
    references/        # optional longer examples, demos
templates/
  SKILL.template.md    # starting point for a new skill
SOURCES.md             # log of every post and the skills it fed
CONTRIBUTING.md        # how a new post becomes a skill
```

## Adding a new post

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: log the post in `SOURCES.md`, then extend the skill that already covers its topic. A post becomes a new skill only when it brings a new topic; then add it to the catalog above.

## Credits

All techniques belong to their original creators, credited in each skill and in `SOURCES.md`. This repo only collects and re-explains them as implementation notes.

## License

MIT for the text and code written in this repo. See [LICENSE](LICENSE).
