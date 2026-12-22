---
name: landing-page-sections
description: Unslop a landing page or an app welcome, onboarding or paywall screen (web, iOS, Android, Flutter) - an outcome headline in plain text, one primary CTA plus a text link, one real testimonial instead of "trusted by 10,000+", feature cards that show the product, no eyebrow badge, boxes or status dots, tight headline leading, a fitting backdrop instead of glow orbs, grain, a live product shot, a staggered entrance, 3D parallax. Use when building, writing or reviewing a hero, features or social proof section or first screen. Not for the type scale (see typography), alignment details (see visual-polish-details), palettes (see color-and-palettes) or card hover tilt (see hover-depth-effects).
---

# Landing page sections

Generated pages tend to look the same: a badge above the headline, two glowing orbs, a border around every box, two equal buttons and a user count nobody can check. Each pattern here removes one of those habits, or swaps it for something chosen for this product.

Writing the page from scratch? Start with "Say the outcome, and for whom". Improving one that exists? Start with "Fix a generic hero". Timing tokens come from `motion-principles`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Fix a generic hero, one rule at a time

> Take things away until only the product is left.

**Key insights**

- **Remove** the badge that repeats the headline, the box around everything and the dots that mean nothing.
- **Keep** one main action, a tight headline, and gaps that grow down the page.
- **Swap** the glow orbs for a backdrop that belongs to the product, and the still screenshot for a live one.

**Do**

- Apply one fix at a time and look again.
- Keep what is true about this product, even if it's plain.

**Don't**

- Add effects to rescue a weak message.
- Copy another site's hero. The fixes are habits, not a template.

**Web:** each fix has its own short rule further down, with code under the same heading.

**Phone:** welcome and paywall screens have the same habits. Everything works there except the pointer tilt.

## Say the outcome, and for whom

> Tell people what they'll have at the end.

**Key insights**

- "Send the quote before you leave the job" beats "Supercharge your quotes". It names **a moment people know**.
- The line underneath says **what it is and who it's for**.
- **Swap test:** put another company's name on it. If it still works, it isn't about you.

**Do**

- Strike out every word that would fit any product.
- Answer one worry at the button, if the answer is true.

**Don't**

- Set the headline in gradient text.
- Promise something the product doesn't do.

**Web:** left-aligned, next to the product shot.

**Phone:** headline, one line and the button all fit on the first screen at 375px. Cut words before size.

## One real quote beats a big number

> One person you could look up beats ten thousand you can't.

**Key insights**

- A quote needs a **name**, a **role and company**, and a **result with a number**.
- "Trusted by 10,000+" can't be checked, so people skip it.
- Get the number by asking what it took before and what it takes now.

**Do**

- Ask permission for the words, the name and the photo.
- Make the result stand out, not the praise.

**Don't**

- Invent a customer. With no quotes yet, show the product instead.
- Hide quotes in a carousel.

**Web:** a `figure` with a `blockquote` and a `figcaption`.

**Phone:** one quote above the price is enough. Group it, so screen readers read it as one item.

## Show the product, not adjectives

> Every feature card should hold a piece of the real thing.

**Key insights**

- Replace the icon with **one real row or control**, at a size people can read.
- Replace the adjective with **a verb and a result**: "See when they open it".
- A card with nothing to show is a sentence, not a feature.

**Do**

- Build the piece in HTML, so it stays sharp and follows dark mode.
- Give the most important feature more room.

**Don't**

- Shrink a whole dashboard into a thumbnail.
- Repeat "Learn more" under every card.

**Web:** cards of different widths in one grid.

**Phone:** one column with the most important first. In an app, show the real component with sample data.

## Stagger the entrance, headline first

> Things should arrive in the order you want them read.

**Key insights**

- Headline, subhead, button, product shot, about **100 ms** apart.
- Each takes **400 to 600 ms** and rises 8 to 16px. All done in about a second.
- When everything fades in together, nothing leads.

**Do**

- Play it once per visit.
- Show everything at once under reduced motion.

**Don't**

- Hold the button back so long that people wait for it.
- Replay it each time a section scrolls into view.

**Web:** one keyframe and a `--i` index for each block.

**Phone:** the same order on a welcome screen, a little faster.

## Drop the eyebrow badge unless it says something new

**Key insights**

- Keep the small pill only for **news** or a fact the headline doesn't have.
- One at most.

**Do**

- Let the headline open the page.

**Don't**

- Repeat the headline in smaller words.

## Stop boxing everything in

**Key insights**

- Group with **space and a slight change of surface**, not lines.
- A border earns its place where it's the only thing between two equal surfaces.

**Do**

- Keep the borders that remain faint.

**Don't**

- Outline a box inside a box inside a box.

## Remove decorative status dots

**Key insights**

- A dot is a **status**, so it has to mean something and differ between items.
- If every row has the same green dot, it's decoration.

**Do**

- Say the state in words on the rows that differ.

**Don't**

- Use dots as bullets.

## One clear primary action

**Key insights**

- **One filled button** per screen. The second action is a text link.
- The headline is at least twice the size of the line below, so eyes go headline, then button.

**Do**

- Say on the button what happens next.

**Don't**

- Put two buttons of the same size and weight side by side.

## Tight leading, spacing that grows down the page

**Key insights**

- Large headlines want a line height of **1.0 to 1.1**.
- Gaps grow as you go down, for example **16, 32, 80px**.

**Do**

- Take every gap from one spacing scale.

**Don't**

- Leave two gaps that differ by a few pixels.

## Replace the generic glow with a backdrop that fits

**Key insights**

- A blurred orb is the most common generated background.
- Pick something from the product's world: a **sky for energy, paper for writing, a map for deliveries**. Plain is fine too.

**Do**

- Mix gradients in OKLCH, so they don't go grey.

**Don't**

- Let the backdrop lower the headline's contrast.

## Add grain to smooth gradients

**Key insights**

- A **3 to 6%** noise layer makes a gradient feel like a surface and hides colour bands.

**Do**

- Use a small tiled image, under the text.

**Don't**

- Animate it, or use a full-screen SVG filter on phones.

## Make the product shot look live

**Key insights**

- Real-looking data, with **one or two numbers** that change a little every few seconds.
- Big jumps pull people away from the headline.

**Do**

- Pause it off screen and under reduced motion.

**Don't**

- Announce every new number to screen readers.

## A gentle 3D parallax on the product shot

**Key insights**

- Only the product shot tilts, **4 to 6° at most**, and it trails the pointer a little.
- The text never moves.

**Do**

- Ease back to flat when the pointer leaves.

**Don't**

- Swap in phone tilt on touch screens. A slow rise on scroll is enough.
