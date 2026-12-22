---
name: form-input-fields
description: Text input field rules for web and iOS, Android and Flutter apps - visible label above the field (not placeholder-only), 44px tall with 16px text (stops iOS Safari zooming on focus), a real 2px focus ring with 2px offset, a resting border with 3:1 contrast, errors shown after blur (not while typing) under the field with aria-describedby, and the right type, inputmode and autocomplete for the right keyboard and autofill. Use when building or reviewing text fields, email and password inputs, sign-in, sign-up, search boxes or form validation. Not for prefilling whole flows (see ux-laws), the error shake (see icon-and-button-feedback) or a site-wide focus audit (see launch-checklist).
---

# Form input fields

The text field is the control people touch most and the one that most often looks cheap. Six rules with numbers fix most of it. Colours use the tokens from `color-and-palettes`; there's no motion here beyond the ring appearing.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Keep the label outside

> A hint that disappears when you type was never a label.

**Key insights**

- A placeholder vanishes on the **first keystroke**, so anyone who looks away has to delete their answer to see the question.
- Placeholder text is pale by design and screen readers don't reliably read it as the field's name.
- The placeholder still has a job: show the **format**, like `name@example.com`.
- A floating label is fine when space is tight, as long as it never disappears and stays readable when small.

**Do**

- Put a visible label above every field and tie it to the field, so tapping the label focuses it.
- Use the placeholder for an example only.

**Don't**

- Use the placeholder as the only label.
- Hide the label once the field has a value.

**Web:** `<label for>` with a matching `id`, 14px medium, 6px above the field.

**Phone:** SwiftUI's `TextField` shows its title as a placeholder, so add a `Text` above it. Material's outlined field keeps its label visible for you.

## 44 px tall, 16 px text

> Small text in a field makes an iPhone zoom the whole page.

**Key insights**

- iOS Safari zooms into any focused field whose text is **under 16px**, and people have to pinch their way back out.
- **44px** is a comfortable thumb target, and 48px matches Android's 48 dp.
- It's the text inside the field that triggers the zoom, so labels and hints can stay at 14px.

**Do**

- Set `min-height: 44px` and field text to at least 16px.
- Use a minimum height, not a fixed one, so large text settings still fit.

**Don't**

- Block zoom with `maximum-scale=1`. It also stops people who need to zoom.
- Shrink fields to 32px to save space on a phone.

**Web:** `font-size: max(16px, 1rem)` also respects a larger browser font size.

**Phone:** native fields don't zoom, but keep 17 pt (iOS) or 16 sp (Android) text and a height of 44 pt or 48 dp.

## A real focus ring

> You should see which field is active without looking for it.

**Key insights**

- A border that only darkens a shade is easy to miss. A **2px ring with a 2px gap** isn't.
- The ring needs **3:1 contrast** against the page behind it.
- Text fields match `:focus-visible` for mouse, touch and keyboard alike, so one rule covers everyone.

**Do**

- Draw a 2px outline, offset by 2px, in one focus colour used across the product.
- Keep a transparent `outline` if you draw the ring with `box-shadow`, so high contrast mode still shows it.

**Don't**

- Remove the outline without putting something stronger in its place.
- Signal focus with a slightly darker border alone.

**Web:** style `:focus-visible` once for inputs, selects and textareas.

**Phone:** a tapped field shows the ring too. It tells people which field the keyboard is typing into.

## A border you can see: 3:1

> If the edge of the field fades into the page, people can't tell where to tap.

**Key insights**

- A field's edge needs at least **3:1 contrast** against what's around it.
- The common `#e5e5e5` on white is only **1.3:1**. The lightest grey that passes is about `#949494`.
- A field with a fill and no border passes only if the fill itself reaches 3:1.

**Do**

- Keep the resting border in one `--field-border` token with a light and a dark value.
- Tint the grey towards the brand hue and keep the lightness that gives 3:1.

**Don't**

- Reuse the pale divider colour for field borders.
- Assume the light theme's grey also works on a dark page.

**Web:** about `#8a8a8a` on white (3.5:1) and `#6b6b75` on near-black (3.7:1).

**Phone:** check it outdoors at low brightness, where pale borders go first.

## Show errors after you leave the field

> Let people finish typing before you tell them it's wrong.

**Key insights**

- An error while someone is halfway through an address flags a mistake they **haven't made yet**.
- Check when the field loses focus. Once an error shows, re-check on **every keystroke** so it clears the moment it's fixed.
- Red alone isn't enough: use words, an icon, and a link between the message and the field.

**Do**

- Put the message right under the field and say what to do, like "Enter a valid email".
- On submit, show every error and move focus to the first one.

**Don't**

- Validate on the first keystroke.
- Flag an empty field because someone tabbed through it. Leave "required" for submit.

**Web:** `aria-invalid` plus `aria-describedby` pointing at the message.

**Phone:** scroll the field and its error above the keyboard. Material's `supportingText` and Flutter's `errorText` place the message for you.

## Right type, right keyboard

> The right attribute brings up the right keys and fills the answer in.

**Key insights**

- `type="email"` adds an **@ key**, and `autocomplete="email"` offers the saved address in one tap.
- `inputmode="numeric"` gives a number pad without the spinner arrows of `type="number"`.
- `autocomplete="one-time-code"` offers the code from a text message.

**Do**

- Set the type (or input mode) and `autocomplete` on every field.
- Turn off capitals and spellcheck for emails, usernames and codes.

**Don't**

- Leave everything as `type="text"`.
- Use `type="number"` for card numbers, codes or postcodes.

**Web:** the same attributes also let password managers fill the form on a computer.

**Phone:** this is where it pays off most. Set the return key too: Next between fields, Search or Go at the end.
