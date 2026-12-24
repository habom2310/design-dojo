---
name: form-input-fields
description: Text field and search box rules for web and iOS, Android and Flutter apps - visible label above the field (not placeholder-only), 44px tall with 16px text (stops iOS zoom), a real focus ring, a 3:1 border, errors after blur (not while typing), the right type, inputmode and autocomplete, and a search bar that looks like search, opens with ⌘K or /, shows results as you type (debounce, highlighted matches) and clears on the first Escape. Use when building or reviewing text fields, sign-in, sign-up, search bars, autocomplete or form validation. Not for prefilling whole flows (see ux-laws), command palettes (see overlay-and-loading-transitions) or the error shake (see icon-and-button-feedback).
---

# Form input fields

The text field is the control people touch most and the one that most often looks cheap. Six rules with numbers fix most of it, and four more make a search box easy to find and quick to use. Colours use the tokens from `color-and-palettes`; there's no motion here beyond the ring appearing.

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
- Copy the search box here. It's the one field whose magnifier can stand in for a visible label.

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

## Make search look like search

> If search has the same shape as the email field, people have to read to find it.

**Key insights**

- Every other field is a box. A **fully rounded pill with a magnifier on the left** can only be search, so the eye finds it without reading.
- The icon goes **inside, on the left**, where reading starts. On the right it looks like a button.
- "Search" in the hint repeats what the icon says. **"Invoices, people, files"** tells people what's in there, and what isn't.

**Do**

- Keep the pill for search alone, and give every other field the same square-ish corners.
- Name the two or three things people look for most, in their words.
- Give it a spoken name with `aria-label`, since the magnifier replaces the visible label.

**Don't**

- Hide search behind a lone icon on a wide screen that has room for the box.
- Promise something in the hint that search can't find.

**Web:** `type="search"` with 44px of left padding for the icon, inside an element with `role="search"`.

**Phone:** the system search bar already has the shape and the icon. You only write the hint, and keep it to about 25 characters.

## Search from any page with one key

> Search is only quick if it's in the same place, with the same key, everywhere.

**Key insights**

- **⌘K** (Ctrl K on Windows) works even while someone is typing. **/** is one finger, and works when they aren't.
- A small **key hint inside the box**, on the right, is how people learn the shortcut exists.
- The box sits in the top bar of **every page**. A shortcut that works on some pages gets forgotten.

**Do**

- Put the cursor in the box and select the old text, so typing replaces it.
- Send focus back where it was when search closes.

**Don't**

- Let / jump to search while someone is typing in another field.
- Give ⌘K two jobs. If it already opens a command palette, put search in the palette and keep / for the box.

**Web:** one `keydown` listener on the document, and `aria-keyshortcuts` on the field.

**Phone:** no keys and no hint, so the fixed place does the work: a search tab, or the top of the list. On a tablet with a keyboard, ⌘K still works.

## Results while you type

> Three letters should be enough to see it and open it.

**Key insights**

- People often don't know the exact name. Results under the box show them **after a few letters** whether they're on the right track.
- Wait about **180 ms after the last key** before searching. It feels instant and skips a request for every letter.
- **Mark the letters that matched**, so it's clear why each row is there.
- The first row is already picked, so **Enter opens it** without an arrow key.

**Do**

- Give each row a second line (client, amount, date), so two invoices can be told apart.
- Throw away an answer that arrives after a newer search has started.
- When nothing matches, say so and suggest what to try.

**Don't**

- Empty the list between letters. Keep the old rows until the new ones are ready.
- Animate rows on every key.

**Web:** a combobox: focus stays in the field while the arrow keys move `aria-activedescendant` through the list.

**Phone:** rows 48px tall, and the list ends above the keyboard. Scrolling the results puts the keyboard away.

## Escape clears, then closes

> One press fixes a typo. Two presses leave.

**Key insights**

- With text in the box, Escape usually means **"let me start again"**, not "take me away".
- So the first press **empties the box and keeps the cursor there**. The second press, on an empty box, closes search.
- Once there's text, a **round ×** takes the place of the key hint. It does the same as the first press.

**Do**

- Put the cursor back in the box after ×.
- When search closes, return people to the page as they left it.

**Don't**

- Close search and lose what was typed on a single press.
- Let the same press also close a dialog around the search box.

**Web:** handle Escape yourself, because browsers disagree: some clear a search field, others do nothing.

**Phone:** two controls instead of two presses: × inside the box clears, Cancel beside it closes. On Android, Back closes the keyboard first and then the search.
