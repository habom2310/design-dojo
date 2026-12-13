# Adding a post to the collection

Every new link (reel, article, tweet, Dribbble shot, CodePen) goes through the same steps so the plugin stays organised as it grows.

## Keeping the collection easy to use

Users never pick a skill by hand: Claude reads every skill's `description` and loads the ones that match the request. So the collection stays useful only if skills are few, clearly separated, and well described.

- **Grow by topic, not by post.** A new post almost always extends an existing skill. It becomes a new skill only when it brings a topic none of the current skills cover (for example the first post about layouts or typography).
- **Aim for about 10 to 20 skills.** Past that, Claude has more look-alike descriptions to choose between and picks less reliably. Before adding skill number 15 or so, look for two skills that could merge.
- **No overlap.** Each technique lives in exactly one skill. When two skills sit close together (shimmer text and shimmer border, skeleton loaders and loading text), each description ends with a "Not for … (see …)" pointer to the other.
- **Split into plugins when it gets big.** If the collection outgrows one plugin, this repo's `marketplace.json` can list several plugins from the same repo (for example `design-dojo-motion`, `design-dojo-color`, `design-dojo-layout`), each with its own `skills/` folder, so people install only what they want.
- **The README catalog is the map for people.** Every skill appears there under its topic with what it's for and an example request.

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
| Timing, easing, frame rate, reduced motion in general | `motion-principles` |
| Buttons, icons, toggles, form feedback | `icon-and-button-feedback` |
| Animating text or numbers | `text-and-number-motion` |
| Hover, pointer, depth, glow | `hover-depth-effects` |
| Menus, popovers, toasts, dialogs, loading states | `overlay-and-loading-transitions` |
| Colour, palettes, greys, gradients, shadows, theming, dark mode | `oklch-color-and-dark-mode` |
| Small layout, alignment and typography rules | `visual-polish-details` |
| Pre-launch checks: share previews, focus, mobile overflow, colour-only meaning | `launch-checklist` |
| Something new (page transitions, scroll effects, layouts, typography, a full component…) | a **new skill** |

Create a new skill when the topic would add more than ~3 techniques to an existing skill that don't share its trigger, or when an existing `SKILL.md` would pass ~500 lines (move long examples to `references/` first).

Likely future skills: `page-and-route-transitions`, `scroll-driven-animation`, `layout-patterns`, `typography`, `component-recipes`, `landing-page-sections`.

## 3. Write

- New skill: copy `templates/SKILL.template.md` to `skills/<kebab-name>/SKILL.md`.
- The `description` is what makes Claude pick the skill. Keep it under ~600 characters and on one line, and cover three things:
  1. what it contains, listing techniques by the words people use ("dropdown", "toast", "dark mode");
  2. when to use it: "Use when building or reviewing …" with the UI parts involved;
  3. what it is not for, pointing to the neighbouring skill: "Not for … (see other-skill)".
- When you extend a skill, add the new technique's everyday name to its `description` too, or Claude won't know it's there.
- Every technique gets: a one-line "looks like", the rule of thumb, copy-paste code, and a reduced-motion or accessibility note where it applies.
- End the skill with **Sources and confidence**, crediting the creator and linking the post.

## 4. Register

- Add a row to `SOURCES.md`.
- Add or update the skill's row in the README **Skill catalog**, under its topic, with what it's for and a "Try asking" example. A new topic gets its own heading.
- Bump `version` in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (new skill: minor; edits: patch).
