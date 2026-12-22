# Design Dojo

Design Dojo is a Claude Code plugin of UI design skills for **websites and for mobile and tablet apps**: crafted transitions, micro-interactions, touch gestures, colour rules, typography, layout and white space, visual polish details, UX laws, form fields and landing page heroes. Each skill turns UI/UX tips into practical guidance with copy-paste code, so Claude can apply it when you build or review a UI.

### Web, mobile and tablet

- **Web:** every recipe has CSS and JS (and React where it helps).
- **iOS, Android and Flutter apps:** where a technique has a native form, the skill gives SwiftUI, Jetpack Compose and Flutter snippets, and says when the platform's own control already does the job.
- **Mobile and tablet notes:** each skill ends with what changes on touch screens and tablets: touch target sizes, what replaces hover, safe areas, iOS and Android conventions, haptics, reduced motion, text size and two-pane tablet layouts.

The collection grows as new tips are added. Timings, easing and colour values are starting points; tune them by eye.

## Live demos

Try the patterns before you install: **[habom2310.github.io/design-dojo](https://habom2310.github.io/design-dojo/)**. Browse by what you're building (buttons, colour, gestures, forms) or by skill. Each pattern has its own page with a live demo you can switch between a phone screen and a web page, the key insights, what to do and what to avoid, and code to copy. The site is plain HTML, CSS and JS in [`docs/`](docs/).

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
| [icon-and-button-feedback](skills/icon-and-button-feedback/SKILL.md) | Press that moves the instant you touch (0 ms, not 120 ms), sinks to 95–97% and springs back, blurred icon swap, toggle knob that stretches 12% as it moves, success check, one-off success pulse, success tick that draws its circle then the tick, self-drawing checkbox, like pop, instant like that rolls back if the save fails (optimistic UI), confetti, gooey plus menu, error shake, learn-more arrow, add to cart that flies into the cart, submit button that morphs into a spinner then a tick, swinging notification bell, touch targets and haptics | "Make the copy button swap to a check when clicked", "Make the buttons in my app feel springy when tapped", "Show a drawn success tick after payment", "Make the like button update instantly and undo itself if the server fails", "Make Add to cart fly the item into the cart" |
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
| [overlay-and-loading-transitions](skills/overlay-and-loading-transitions/SKILL.md) | Card that expands into its detail view (350 ms ease-out), menus and popovers that grow from their trigger (150–250 ms, from scale 0.95, with the Radix and Base UI origin variables) and shrink back into it, toolbar tooltips where only the first one waits and animates, alerts that grow out of a Dynamic Island style pill, bottom sheets on phones, toasts and snackbars, skeleton screens instead of spinners (shapes that match the real content, one left-to-right shimmer, 0 px layout jump), list rows that cascade in | "Replace this spinner with a skeleton that matches the real cards", "Make this card open into its detail screen", "Show this alert growing out of a pill at the top", "Make the toolbar tooltips stop making me wait" |

### Colour and theming

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [color-and-palettes](skills/color-and-palettes/SKILL.md) | 60-30-10 colour split with one loud accent (two base colours plus a spark, three accent elements max, blur test, console checks), five ready-made four-colour app palettes (two light, three dark), OKLCH palettes and gradients, one-hue shade ramps (five shades of a brand colour that never clash), alpha borders, eased scrims, greys from one hue tinted toward the brand, on-brand status colours, two shadow levels (one resting, one floating), tinted shadows | "Pick an accent colour for this hero so the CTA pops", "Add a third colour to this two-colour brand", "This dashboard looks cheap, fix the colour balance", "Give me a ready-made dark palette for this app", "My blues look off together, fix the shades" |
| [dark-mode-and-theming](skills/dark-mode-and-theming/SKILL.md) | Dark mode that isn't light mode flipped: layers that get lighter as they come closer (page, cards, pop-ups), Apple-style elevated colours inside sheets and dialogs, Apple's iOS background values, light alpha borders, light and dark token pairs, Material tonal surfaces, dynamic colour and system bars | "Add dark mode to this app", "Make the modal stand out in dark mode", "My dark theme looks flat, fix the surfaces" |

### Typography

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [typography](skills/typography/SKILL.md) | A type scale from one base size instead of guessed font sizes (16px body, ×1.5 up to 24 and 36, ÷1.2 down to 13 and 11, or one ×1.25 ratio for app screens: 16, 20, 25, 31, 39), five font sizes per screen at most, size tokens and text styles per role, line height that tightens as text grows (headlines 110%, subheadings 130%, body 160%), typefaces that don't look AI-made, sorted by mood (Swiss, friendly, characterful, techy mono), five UI fonts for dashboards and apps compared (Inter, Geist with Geist Mono, IBM Plex Sans, Manrope, Satoshi) with what their licences allow, and tabular numbers so table columns line up, with SwiftUI, Compose and Flutter text styles | "Set up a type scale for this site", "This dashboard uses seven font sizes, cut it down", "My headings and body text all look the same size, fix the hierarchy", "Give my Flutter app a proper text theme", "What line height should my headlines use?", "Pick a font for this site that doesn't look AI-generated", "Which font should my SaaS dashboard use?", "The numbers in my table don't line up" |

### Layout and spacing

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [layout-and-spacing](skills/layout-and-spacing/SKILL.md) | Eight white space rules: leave 30 to 50% of a screen empty (with a console check), a spacing scale where two steps up doubles the gap, screen margins by device, the most room (2x any other gap) around the one element each screen is for, text lines of 45 to 75 characters by narrowing the column (readable width in UIKit, SwiftUI, Compose and Flutter), removing an element before shrinking the gaps when space runs out, about three gap sizes per screen (tight, item, section), padding that follows the font size (em, ScaledMetric, sp), and an 8px grid check that lists off-grid gaps like 13 or 15px (console audit plus a native grep) | "This dashboard feels crowded, fix the spacing", "My layout looks cheap but I can't say why, audit the spacing", "My article stretches across the whole screen, make it readable", "Set up spacing tokens for this app", "The toolbar doesn't fit on small phones, what should go?" |
| [small-screen-layouts](skills/small-screen-layouts/SKILL.md) | Four fixes for screens that work on a laptop and break on a 375px phone: wide tables that become cards under 640px, big KPI numbers that stay on one line, 44px targets for thumbs while the mouse layout stays dense, and a bottom bar that leaves room for the last row and the home indicator (with SwiftUI, Compose and Flutter versions) | "Make this admin table usable on a phone", "The revenue number wraps on mobile, fix it", "My tab bar covers the last item in the list", "Make the row buttons bigger on touch only" |

### Visual polish

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [visual-polish-details](skills/visual-polish-details/SKILL.md) | Concentric radius (inner = outer minus padding), continuous squircle corners, icon stroke weight, optical centring of play icons, tight tracking on big numbers, no one-word last lines in headlines (text-wrap balance and pretty), frosted glass tab bars, masked scroll edges, 100svh heroes, safe areas, product shots on white, fewer alignment edges, highlights that stick out, hanging quotes, one-line buttons, 44px hit areas around small icons, slashed zeros, two font weights (400 and 600), no thin small text, tablet line lengths | "Line up this sidebar and hero so nothing looks off", "Make my app's tab bar and clock look as polished as iOS", "Stop my headlines ending on one lonely word", "This bell icon is hard to tap, fix it" |

### UX laws and flows

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [ux-laws](skills/ux-laws/SKILL.md) | Named UX laws as screen rules: let the next card peek about a third (closure), dim what's behind a dialog to about 2.5:1 (figure-ground), keep key messages from looking like ads (banner blindness), prefill and autofill forms, 30 keystrokes to 7 (Parkinson's law), join flow steps with a line (connectedness), lead with about three options (choice overload), space by group with gaps between groups at least 2x those inside (proximity), trim a crowded toolbar to 3 to 5 labelled tools with one accent action, the rest behind More and shortcuts for experts (Hick's law) | "Review this checkout against UX laws", "Make this carousel show there's more to swipe", "Cut down what people type in this sign-up form", "Simplify this pricing page", "This event card looks messy, fix the spacing", "My editor toolbar has too many icons, clean it up" |

### Forms and inputs

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [form-input-fields](skills/form-input-fields/SKILL.md) | Six rules for a text field: label above the field instead of placeholder-only, 44px tall with 16px text so iOS doesn't zoom, a 2px focus ring with 2px offset, a border with 3:1 contrast, errors after blur under the field, and the right type and autocomplete for the right keyboard and autofill (with SwiftUI, Compose and Flutter versions) | "Make the inputs on this sign-up form look less cheap", "Why does my page zoom when I tap the email field on iPhone?", "Show the email error only after the person leaves the field" |

### Landing pages

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [landing-page-sections](skills/landing-page-sections/SKILL.md) | Thirteen fixes that make a landing page or an app's welcome screen look less AI-generated: a headline that names the outcome and who it's for, one real quote with a name, a role and a number instead of "trusted by 10,000+", feature cards that show the product instead of Fast, Secure and Easy, no eyebrow badge that repeats the headline, no borders around everything, no decorative status dots, one primary button plus a text link, tight headline leading and gaps that grow down the page, a backdrop that fits the product instead of glow orbs, grain on gradients, a product shot whose figures tick, an entrance that leads with the headline, and a gentle 3D parallax on the product shot | "Unslop this hero section", "My landing page looks AI-generated, what should change?", "Make the welcome screen of my app feel less generic", "Rewrite this headline so it says something" |

### Before you publish

| Skill | What it's for | Try asking |
| --- | --- | --- |
| [launch-checklist](skills/launch-checklist/SKILL.md) | A five-token pass that turns a grey wireframe or AI-built screen into a finished one (colour roles, spacing on a 4px grid, a type scale, nested radius, two shadows) with a console audit for off-token values, a 17-point pre-launch pass, plus share previews (meta tags, OG image), visible focus rings, no sideways scroll on phones, urgency in words not only red, and app release checks (screen sizes, text size, safe areas, VoiceOver and TalkBack) | "Polish this site before I publish it", "This screen still looks like a wireframe, set up its tokens", "Audit this page for spacing and font sizes that aren't on a scale", "Check my app before I submit it to the store" |

### Coming next

More landing page sections (pricing, FAQ, footer), more layout patterns (grids, two-pane tablet layouts), page, route and app navigation transitions, scroll-driven animation, and full component recipes. See [CONTRIBUTING.md](CONTRIBUTING.md) for how topics become skills.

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
CONTRIBUTING.md        # how a new link becomes a skill
docs/                  # the live demo site (GitHub Pages), one file per skill in docs/js/skills/
```

## Adding a new link

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: check the tip isn't already in a skill, then extend the skill that already covers its topic. A link becomes a new skill only when it brings a new topic; then add it to the catalog above. If the tip can be shown live, add a demo to that skill's file in `docs/js/skills/`.

## License

MIT for the text and code written in this repo. See [LICENSE](LICENSE).
