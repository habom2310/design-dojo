---
name: color-and-palettes
description: Colour rules for web and iOS/Android/Flutter apps - the 60-30-10 split (two base colours plus one spark accent, three accents max, blur test), ready-made four-colour app palettes, OKLCH palettes, one-hue shade ramps and gradients, alpha borders, eased scrims, greys from one hue tinted toward the brand, on-brand status colours, two shadow levels and tinted shadows. Use when choosing a palette, brand shades, colour combo, accent or third colour, colour tokens, greys or shadows, or when a screen looks cheap, busy or muddy or one colour's shades clash. Not for dark mode surfaces or light/dark themes (see dark-mode-and-theming) or animated colour effects (see hover-depth-effects).
---

# Colour and palettes: OKLCH and proportion

How to pick, mix and balance colours. How they stack into surfaces in a dark theme is in `dark-mode-and-theming`.

Four roles cover almost any screen:

| Role | Share | Where it goes |
| --- | --- | --- |
| Main | about 60% | page background and large surfaces |
| Second | about 30% | text, cards, a band or side panel, secondary buttons |
| Loud | 10% at most | the main action, a badge, one highlighted word |
| Status | only when needed | success, warning and error, outside the split |

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Same lightness in OKLCH vs HSL

> Equal numbers should look equally bright.

**Key insights**

- In HSL, **50% lightness** is glaring for yellow and dark for blue.
- In OKLCH the same `L` **looks the same** in every hue.
- So a set of tags, avatars or chart colours needs only its hue changed.

**Do**

- Fix L and C, then turn H for each colour in the set.
- Check text contrast after you pick L.

**Don't**

- Build a colour set by turning the hue in HSL.
- Assume equal lightness means the text passes WCAG.

**Web:** `oklch(L C H)` works in all current browsers.

**Phone:** design in OKLCH, then export hex or P3 values to the asset catalog or `ColorScheme`.

## Gradients mixed in OKLCH

> Keep the middle of a gradient as lively as its ends.

**Key insights**

- Blue to yellow in sRGB passes through **grey**.
- Two extra words, `in oklch`, keep the colour all the way across.
- The same works in `color-mix()`.

**Do**

- Use it for any gradient between distant hues.
- Add `longer hue` when you want a rainbow sweep.

**Don't**

- Fix a muddy middle by hand-placing extra stops.
- Put small text over the busiest part.

**Web:** `linear-gradient(in oklch, …)`.

**Phone:** native gradients mix in sRGB or P3, so sample five or six OKLCH steps and pass them as stops.

## A shade ramp from one hue

> One hue, and only the lightness steps.

**Key insights**

- Shades that look fine alone and wrong together usually have **different hues**.
- Keep the hue the same and step lightness by a **fixed amount**.
- Colourfulness peaks in the middle and drops near white and black.

**Do**

- Build button, selected row and chip from the same ramp.
- Name shades by step, and keep the formula next to them.

**Don't**

- Pick each shade by eye.
- Push colourfulness at the very light and dark ends. Screens can't show it.

**Web:** a five-shade formula and a check that finds the shade that drifted are in [shade-ramps](references/shade-ramps.md).

**Phone:** export the ramp once and use the same names on every platform.

## Greys tinted with the brand hue

> Give every grey a drop of the brand.

**Key insights**

- Pick **one hue for all neutrals**, and change only their lightness.
- Chroma of **0.01 to 0.02** is enough. Nobody sees a colour, but the screen holds together.
- A cool grey next to a warm divider is a common sign of a screen nobody designed.

**Do**

- Search for stray `#ccc` and mixed grey families, and swap them for one scale.
- Use the section's own hue for greys on a tinted band.

**Don't**

- Let the greys read as coloured. The accent loses its job.
- Mix two grey families on one screen.

**Web:** set the hue once as a variable and build all greys from it.

**Phone:** the same greys in the asset catalog or `ColorScheme`, for light and dark.

## 60-30-10 instead of thirds

> The rare colour is the one people notice.

**Key insights**

- About **60%** main, **30%** second, **10%** loud, counted by visible area.
- The loud colour works **because it's scarce**.
- In a product screen the three are usually two neutrals and one accent.

**Do**

- Name tokens by role, not by hue, so the split survives a rebrand.
- Use dark text on very bright accents like lime and pink.

**Don't**

- Give the loud colour to secondary buttons, dividers or icons.
- Split the screen into equal thirds.

**Web:** a check that measures the split is in [colour-checks](references/colour-checks.md).

**Phone:** less room means fewer accents. One loud button per screen is plenty.

## Same weight looks cheap

> Three matching colours still clash when they're all the same size.

**Key insights**

- A dark body, teal cards and an orange header at **40/30/30** all shout at once.
- The fix is **a smaller colour, not a new one**. Orange on one little pill looks right.
- When a design feels loud, look for the biggest area that isn't the main colour.

**Do**

- Turn the header back into the neutral surface.
- Keep the third colour for a single small thing.

**Don't**

- Swap colours around before you've changed their sizes.
- Give two colours about the same share.

**Web:** repeat the check on wide screens, where headers and side panels grow.

**Phone:** a coloured header takes a big share of a small screen, so it's the first thing to calm down.

## Three accent elements at most

> If everything is highlighted, nothing is.

**Key insights**

- Count every element in the accent colour. **Three is the limit.**
- A player with seven teal controls has no main button. With **two**, play stands out at once.
- Size matters less here than the number of places.

**Do**

- Keep the accent for the main action and the state it changes.
- Turn the other icons grey.

**Don't**

- Colour an icon only because it looks bare.
- Count hover and focus states. They show one at a time.

**Web:** a check that outlines every accent element is in [colour-checks](references/colour-checks.md).

**Phone:** the active tab counts as one, so that leaves two.

## Five ready palettes, one set of roles

> Change the palette without touching a single component.

**Key insights**

- Four roles: **background, contrast, action, glow**.
- The neutrals carry a trace of the accent's hue, so everything reads as one family.
- The two accents are neighbours, **40 to 70 degrees** apart. The contrast comes from accent against neutral.

**Do**

- Choose the action colour first, by contrast, then its text colour.
- Start from a tested palette and change one role at a time.

**Don't**

- Use colour names like "purple" inside components.
- Give the glow colour a job. It's only for mood.

**Web:** one `data-palette` attribute switches them all. Values are in [palettes](references/palettes.md).

**Phone:** the same four roles as named colours, with a light and a dark value each.

## Eased scrim behind text on photos

> Darken the photo without a visible edge.

**Key insights**

- A plain two-stop fade ends in a **line you can see**.
- Several stops that follow a curve **melt away** instead.
- A dark version of the photo's own tone looks better than pure black.

**Do**

- Check the text's contrast where the scrim is lightest.
- Make the scrim taller than the text.

**Don't**

- Darken the whole photo to save one caption.
- Rely on the photo being dark enough.

**Web:** a gradient with six to nine stops.

**Phone:** pass the same stops to `LinearGradient` or `Brush.verticalGradient`.

## Shadows tinted with the background

> A shadow is a darker shade of what it falls on.

**Key insights**

- On a coloured background, a black shadow looks like **dirt**.
- Use the background's hue, darker and a little stronger, at low opacity.
- **Two shadow sizes** are enough: resting on the page, and floating above it. On a screen full of cards, drop the resting one (see `dashboard-screens`).

**Do**

- Derive the shadow from the surface token.
- Keep a neutral shadow on white.

**Don't**

- Invent a new shadow for each component.
- Lean on shadows in dark mode. Lighter surfaces do that job there.

**Web:** `oklch(from var(--section-bg) …)` builds the shadow for you.

**Phone:** `.shadow(color:)` in SwiftUI, two elevation levels in Compose and Flutter.

## A spark colour far from the base

> Two colours build the brand. The third one gets remembered.

**Key insights**

- Start with a **base pair** that already works, ideally light and dark of one hue.
- Add one spark with a **distant hue** and strong colour.
- Spend it on **three or four small things**, and swap it to change the mood.

**Do**

- Try several sparks on the same layout before you choose.
- Check the text on the spark. Bright ones need dark text.

**Don't**

- Pick a spark close to the base hue. It vanishes.
- Set words people must read in a low-contrast spark.

**Web:** one token for the spark, so a swap is one line.

**Phone:** the same spark for the main button and one badge. That's the whole budget.

## The blur test

> Blur the screen. What still stands out?

**Key insights**

- You should see **three zones**: a big area, a clear second one and a small spot.
- A scatter of colours means there are too many roles.
- It takes **ten seconds** and needs no tool.

**Do**

- Turn extra hues into neutrals until one spot wins.
- Keep colours that carry meaning, like chart series, small and even.

**Don't**

- Give every settings icon its own colour.
- Judge only the sharp version.

**Web:** one line in the console blurs the page.

**Phone:** squint at a screenshot, or shrink it to a thumbnail.

## Semantic colours with a shape too

> Green and red should fit your palette, and still work without colour.

**Key insights**

- Keep the **hue** that carries the meaning, and match lightness and strength to your palette.
- An **icon and a word** go with every state.
- About 1 in 12 men can't reliably tell red from green.

**Do**

- Use a soft tint, a border and an icon together.
- Take these colours from the design system if there is one.
- In a long list, drop the tint and keep the shape. How is in `data-tables`.

**Don't**

- Paste in bright default green and red.
- Show an error only by colouring a border.

**Web:** three tokens per state: background, border, text.

**Phone:** pair the state with a haptic where it matters, and check it with the system's colour filters.

## Alpha borders

**Key insights**

- A see-through border sits well on **any** background, photos included.
- Around **8 to 12%** black or white is enough for cards and inputs.

**Do**

- Use the same idea for dividers and quiet hover fills.

**Don't**

- Hard-code one grey border for every surface.
