# Web Design Skills

A Claude Code plugin of web design skills: crafted UI transitions, micro-interactions, colour rules and visual polish details. Each skill is built from a UI/UX post (reel, article, thread) and turned into practical guidance with copy-paste CSS and JS, so Claude can apply it when you build or review a web UI.

The collection grows as new posts are added. See [SOURCES.md](SOURCES.md) for every post and which skill it fed.

## Install

In Claude Code:

```
/plugin marketplace add habom2310/web-design-skills
/plugin install web-design-skills@web-design-skills
```

This repo is private, so Claude Code needs Git access to it (for example a signed-in `gh` CLI or a Git credential helper on that machine). To update later:

```
/plugin marketplace update web-design-skills
```

You can also copy any folder under `skills/` into `~/.claude/skills/` (personal) or `.claude/skills/` (one project) to use a single skill without the plugin.

## Skills

| Skill | Use it for | Source |
| --- | --- | --- |
| [motion-principles](skills/motion-principles/SKILL.md) | Shared easing, duration, blur and reduced-motion tokens for any UI animation | Reel 1 |
| [icon-and-button-feedback](skills/icon-and-button-feedback/SKILL.md) | Blurred icon swap, success check, self-drawing checkbox, like pop, confetti, gooey plus menu, error shake, learn-more arrow | Reel 1, Reel 2 |
| [text-and-number-motion](skills/text-and-number-motion/SKILL.md) | Rolling digits, label state swaps, staggered text reveal, shimmer text, input clear dissolve | Reel 1 |
| [hover-depth-effects](skills/hover-depth-effects/SKILL.md) | 3D tilt with glare, avatar group lift, card stack fan-out, animated glowing border | Reel 1 |
| [overlay-and-loading-transitions](skills/overlay-and-loading-transitions/SKILL.md) | Menus that grow from their trigger, toasts, skeleton to content reveal | Reel 1 |
| [oklch-color-and-dark-mode](skills/oklch-color-and-dark-mode/SKILL.md) | OKLCH palettes and gradients, alpha borders, dark mode depth with lighter surfaces | Reel 2 |
| [visual-polish-details](skills/visual-polish-details/SKILL.md) | Concentric radius, icon stroke weight, masked scroll edges, 100dvh, product shots on white | Reel 2 |

Sources:
- **Reel 1:** Charles Liu, "20 High Craft Transitions AI Won't Do Unless You Ask" (inspired by Jakub Antalik). https://www.facebook.com/share/r/19kuNJJZxB/
- **Reel 2:** Charles Liu, "10 Niche Design Hacks (In under 50 seconds)". https://www.facebook.com/share/r/1CuFzCVHUr/

Each skill ends with a "Sources and confidence" note saying which parts were seen directly in the post and which came from an automatic summary. Timings and easing values are starting points; tune them by eye.

## Repo layout

```
.claude-plugin/
  plugin.json          # plugin manifest
  marketplace.json     # lets this repo be added as a Claude Code marketplace
skills/
  <skill-name>/
    SKILL.md           # frontmatter (name, description) + guidance + snippets
    references/        # optional longer examples, demos
templates/
  SKILL.template.md    # starting point for a new skill
SOURCES.md             # log of every post and the skills it fed
CONTRIBUTING.md        # how a new post becomes a skill
```

## Adding a new post

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: log the post in `SOURCES.md`, then either extend the skill that already covers its topic or add a new `skills/<name>/` folder from the template, and add it to the table above.

## Credits

All techniques belong to their original creators, credited in each skill and in `SOURCES.md`. This repo only collects and re-explains them as implementation notes.

## License

MIT for the text and code written in this repo. See [LICENSE](LICENSE).
