# Adding a post to the collection

Every new link (reel, article, tweet, Dribbble shot, CodePen) goes through the same steps so the plugin stays organised as it grows.

## 1. Extract

Write down, per technique in the post:
- **Name** of the effect or rule.
- **What it looks like** in one sentence.
- **How to build it**: properties, timings, easing, library options.
- **Confidence**: seen / caption / auto-summary (see `SOURCES.md`).

## 2. Decide: extend or create

Group by what a developer would be doing when they need it, not by which post it came from.

| If the technique is about… | Put it in |
| --- | --- |
| Timing, easing, reduced motion in general | `motion-principles` |
| Buttons, icons, toggles, form feedback | `icon-and-button-feedback` |
| Animating text or numbers | `text-and-number-motion` |
| Hover, pointer, depth, glow | `hover-depth-effects` |
| Menus, popovers, toasts, dialogs, loading states | `overlay-and-loading-transitions` |
| Colour, palettes, gradients, theming, dark mode | `oklch-color-and-dark-mode` |
| Small layout and visual rules | `visual-polish-details` |
| Something new (page transitions, scroll effects, layouts, typography, a full component…) | a **new skill** |

Create a new skill when the topic would add more than ~3 techniques to an existing skill that don't share its trigger, or when an existing `SKILL.md` would pass ~500 lines (move long examples to `references/` first).

Likely future skills: `page-and-route-transitions`, `scroll-driven-animation`, `layout-patterns`, `typography`, `component-recipes`, `landing-page-sections`.

## 3. Write

- New skill: copy `templates/SKILL.template.md` to `skills/<kebab-name>/SKILL.md`.
- The `description` is what makes Claude pick the skill: say what it contains **and** when to use it, with the words a developer would actually type ("dropdown", "toast", "dark mode").
- Every technique gets: a one-line "looks like", the rule of thumb, copy-paste code, and a reduced-motion or accessibility note where it applies.
- End the skill with **Sources and confidence**, crediting the creator and linking the post.

## 4. Register

- Add a row to `SOURCES.md`.
- Add or update the row in the README skills table.
- Bump `version` in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (new skill: minor; edits: patch).
