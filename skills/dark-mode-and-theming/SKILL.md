---
name: dark-mode-and-theming
description: Dark mode and light/dark theming for web and iOS, Android and Flutter apps - a dark theme is not the light theme flipped; closer layers are lighter (page, cards, pop-ups as three surface steps about 4% apart), Apple-style elevated colours inside sheets, dialogs and popovers, Apple's iOS background values for reference, light alpha borders, separate light and dark tokens, Material tonal surfaces, dynamic colour and system bars. Use when adding or reviewing dark mode, a theme switch, surface or elevation tokens, or when a dark screen looks flat, muddy or like inverted light mode. Not for picking brand colours, palettes, greys or accents (see color-and-palettes).
---

# Dark mode and theming

Palettes, greys and accents come from `color-and-palettes`. This skill is about how those colours stack into surfaces in a dark theme, and how the light and dark versions are wired up.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Lighter means closer

> In the dark, the nearest thing is the lightest.

**Key insights**

- **Page darkest, cards a step lighter, menus lightest.** Steps of about 4% lightness are easy to see.
- Shadows barely show on dark backgrounds, so lightness has to do their job.
- A dark theme needs its **own tokens**. Flipping the light one makes every layer the same black.

**Do**

- Set up three surfaces: page, card, pop-up.
- Use thin light borders at 8 to 12% white.
- Show hover by moving a row one step lighter. It needs no shadow.

**Don't**

- Invert the light theme.
- Use the same grey for two layers that overlap.

**Web:** `light-dark()` or a `data-theme` attribute over the same token names.

**Phone:** give each colour a light and a dark value. Material has tonal surface roles for this.

## A sheet moves the whole stack up

> When something opens on top, everything inside it gets lighter too.

**Key insights**

- The sheet's background, cards and fields **all move up one step**.
- That way the sheet reads as closer **without a heavy shadow**.
- Components keep the same token names. Only what the names mean changes inside the sheet.

**Do**

- Change the tokens on the overlay itself.
- Test it over a busy screen.

**Don't**

- Reuse the page's dark for the sheet. It blends in.
- Go past two levels.

**Web:** a `[data-elevated]` block that points the surface tokens one step up.

**Phone:** iOS does this by itself with system backgrounds. Custom colours need an elevated value in the asset catalog.

## Apple's background layers

> The values iPhone users already have in their eyes.

**Key insights**

- Dark steps go from **black** to **#1C1C1E** to **#2C2C2E**. In a sheet, each starts one step higher.
- In light mode, grouped screens are grey with white cards.
- They're a good sanity check for your own steps, even on the web.

**Do**

- Use the system colours in an iOS app and get both themes for free.
- Pick a near-black page on the web unless you want true black.

**Don't**

- Copy the hex values into an iOS app. The named colours adapt, hex doesn't.
- Expect the same steps to suit a warm palette.

**Web:** treat the table in the code file as a reference, not a rule.

**Phone:** `systemBackground`, `secondarySystemBackground` and `tertiarySystemBackground`.

## Try this whole site in either theme

> One set of names, two themes, one switch.

**Key insights**

- Page, card and menu are **separate tokens**, each with a light and a dark value.
- **System** is the default, so the site follows the phone.
- A choice people make is remembered.

**Do**

- Offer System, Light and Dark.
- Match the browser bar with `theme-color`.

**Don't**

- Flash the wrong theme while the page loads.
- Test only one theme before you ship.

**Web:** `color-scheme: light dark` makes scrollbars and form fields follow.

**Phone:** follow the system setting. Add a switch only if people ask for one.

## Checklist for a dark theme

- Page darkest, cards lighter, pop-ups lightest; never the same grey for two layers that overlap.
- Anything opened on top switches to the elevated set.
- Borders are light alpha (`rgb(255 255 255 / 0.08–0.12)`), not dark lines.
- Text still meets contrast on the lightest surface, not only on the page.
- Test with the overlay open over a busy screen; if the sheet blends in, raise its step before adding shadow.
