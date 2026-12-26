# Design Dojo

Design Dojo is a Claude Code plugin of UI design skills for **websites and for phone and tablet apps**. It covers motion, buttons, gestures, colour, type, layout, tables, dashboards, billing pages, polish, UX laws, forms and landing pages, so Claude can use them when you build or review a screen.

### What a pattern looks like

Every skill is a set of patterns, and every pattern has the same parts:

- **One line** that says the idea.
- **Key insights**: the 3 to 5 numbers and reasons that make it work.
- **Do** and **Don't**.
- **Web** and **Phone**: what changes on each, with CSS, JS and React on one side and SwiftUI, Jetpack Compose and Flutter on the other. If the system control already does the job, the skill says so.

Timings, easing and colour values are starting points. Tune them by eye.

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

You don't have to pick a skill. Claude reads each skill's short description and loads the one that fits what you ask for. The catalog is for people: what's inside, and the kind of request that brings it in. **Demos** opens the skill on the site.

### Motion

| Skill | What it's for | Try asking | |
| --- | --- | --- | --- |
| [motion-principles](skills/motion-principles/SKILL.md) | Easing, timing and springs that everything else builds on, and when not to animate | "Review the animations on this page so they feel less cheap" | [Demos](https://habom2310.github.io/design-dojo/#motion-principles) |
| [icon-and-button-feedback](skills/icon-and-button-feedback/SKILL.md) | Presses, icon swaps, ticks, toggles, likes, add to cart, submit buttons, error shakes | "Make the buttons in my app feel springy when tapped" | [Demos](https://habom2310.github.io/design-dojo/#icon-and-button-feedback) |
| [hover-depth-effects](skills/hover-depth-effects/SKILL.md) | Card hover, 3D tilt, fanned stacks, flip cards, glowing borders, and what replaces hover on touch | "Give these product cards a 3D tilt on hover" | [Demos](https://habom2310.github.io/design-dojo/#hover-depth-effects) |
| [gesture-and-drag-motion](skills/gesture-and-drag-motion/SKILL.md) | Sliders, flicks, pull to refresh, drag to reorder, swipe-away cards | "Let people reorder this playlist by dragging" | [Demos](https://habom2310.github.io/design-dojo/#gesture-and-drag-motion) |
| [text-and-number-motion](skills/text-and-number-motion/SKILL.md) | Rolling digits, label swaps, text reveals, shimmer text, clearing a field | "Animate the price when the plan toggle changes" | [Demos](https://habom2310.github.io/design-dojo/#text-and-number-motion) |
| [overlay-and-loading-transitions](skills/overlay-and-loading-transitions/SKILL.md) | Menus, command palettes, tooltips, toasts, expanding cards, skeletons and spinners | "Replace this spinner with a skeleton that matches the real cards" | [Demos](https://habom2310.github.io/design-dojo/#overlay-and-loading-transitions) |

### Colour and type

| Skill | What it's for | Try asking | |
| --- | --- | --- | --- |
| [color-and-palettes](skills/color-and-palettes/SKILL.md) | 60-30-10, accents, ready palettes, shade ramps, greys, scrims, shadows, status colours | "This dashboard looks cheap, fix the colour balance" | [Demos](https://habom2310.github.io/design-dojo/#color-and-palettes) |
| [dark-mode-and-theming](skills/dark-mode-and-theming/SKILL.md) | Layers that get lighter as they come closer, elevated sheets, light and dark tokens | "Add dark mode to this app" | [Demos](https://habom2310.github.io/design-dojo/#dark-mode-and-theming) |
| [typography](skills/typography/SKILL.md) | Type scales, line height, choosing a font, numbers that line up | "My headings and body text look the same size, fix the hierarchy" | [Demos](https://habom2310.github.io/design-dojo/#typography) |

### Layout and polish

| Skill | What it's for | Try asking | |
| --- | --- | --- | --- |
| [layout-and-spacing](skills/layout-and-spacing/SKILL.md) | White space, a spacing scale, line length, three gap sizes, an 8px grid check, text laid out for how people scan (the F pattern) | "My layout looks cheap but I can't say why, audit the spacing" | [Demos](https://habom2310.github.io/design-dojo/#layout-and-spacing) |
| [data-tables](skills/data-tables/SKILL.md) | Alignment, row lines and heights, pinned headers and columns, missing values, long names, status shapes | "This invoices table is hard to scan, clean it up" | [Demos](https://habom2310.github.io/design-dojo/#data-tables) |
| [small-screen-layouts](skills/small-screen-layouts/SKILL.md) | Tables, big numbers, tap targets, bottom bars and picking several rows at phone width | "Make this admin table usable on a phone" | [Demos](https://habom2310.github.io/design-dojo/#small-screen-layouts) |
| [visual-polish-details](skills/visual-polish-details/SKILL.md) | Nested corners, optical centring, frosted bars, hit areas, last words, font weights | "Make my tab bar and clock look as polished as iOS" | [Demos](https://habom2310.github.io/design-dojo/#visual-polish-details) |

### Screens and flows

| Skill | What it's for | Try asking | |
| --- | --- | --- | --- |
| [ux-laws](skills/ux-laws/SKILL.md) | Eight named laws as screen rules, from choice overload to Hick's law | "My editor toolbar has too many icons, clean it up" | [Demos](https://habom2310.github.io/design-dojo/#ux-laws) |
| [form-input-fields](skills/form-input-fields/SKILL.md) | Labels, size, focus, borders, error timing and the right keyboard for a text field, a search box people can find, and an AI prompt box that grows, uploads and stops | "Why does my page zoom when I tap the email field on iPhone?" | [Demos](https://habom2310.github.io/design-dojo/#form-input-fields) |
| [dashboard-screens](skills/dashboard-screens/SKILL.md) | One leading figure, plain charts, flat cards and no icon tiles, for a dashboard that looks generated | "This dashboard looks AI-made, unslop it" | [Demos](https://habom2310.github.io/design-dojo/#dashboard-screens) |
| [billing-screens](skills/billing-screens/SKILL.md) | The next charge first, card warnings, invoice rows, plan changes without surprises, plain cancelling | "Clean up our billing page, people can't find what they'll pay" | [Demos](https://habom2310.github.io/design-dojo/#billing-screens) |
| [landing-page-sections](skills/landing-page-sections/SKILL.md) | Headlines, proof, feature cards and heroes that don't look generated | "Unslop this hero section" | [Demos](https://habom2310.github.io/design-dojo/#landing-page-sections) |
| [launch-checklist](skills/launch-checklist/SKILL.md) | Five token sets, share previews, focus rings and a 17-point check before you publish | "Polish this site before I publish it" | [Demos](https://habom2310.github.io/design-dojo/#launch-checklist) |

### Coming next

More landing page sections (pricing, FAQ, footer), more layout patterns (grids, two-pane tablet layouts), page, route and app navigation transitions, scroll-driven animation, and full component recipes. See [CONTRIBUTING.md](CONTRIBUTING.md) for how topics become skills.

## Repo layout

```
.claude-plugin/
  plugin.json          # plugin manifest
  marketplace.json     # lets this repo be added as a Claude Code marketplace
skills/
  <skill-name>/
    SKILL.md           # name, description and the patterns in short: hook, key insights, do, don't, web, phone
    references/
      web.md           # CSS, JS and React for each pattern
      phone.md         # SwiftUI, Compose and Flutter, then touch and tablet notes
templates/
  SKILL.template.md    # starting point for a new skill
CONTRIBUTING.md        # how a new link becomes a skill
scripts/
  build-site.mjs       # turns the skills into the site's pattern pages, and checks that titles match
docs/                  # the live demo site (GitHub Pages), one demo file per skill in docs/js/skills/
```

## Adding a new link

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: check the tip isn't already in a skill, then extend the skill that already covers its topic. A link becomes a new skill only when it brings a new topic; then add it to the catalog above. If the tip can be shown live, add a demo to that skill's file in `docs/js/skills/`.

## License

MIT for the text and code written in this repo. See [LICENSE](LICENSE).
