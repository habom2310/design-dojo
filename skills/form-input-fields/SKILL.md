---
name: form-input-fields
description: Text field, search box and AI prompt box rules for web and iOS, Android and Flutter apps - visible label (not placeholder-only), 44px tall with 16px text (no iOS zoom), a real focus ring, 3:1 border, errors after blur, right type and autocomplete; a search bar with ⌘K or /, live results and a first Escape that clears; a chat or prompt box (composer) that grows with the text, wakes Send, uploads attachments in place and turns Send into Stop. Use when building or reviewing text fields, sign-in, sign-up, search, autocomplete, chat inputs or validation. Not for prefilling whole flows (see ux-laws), command palettes (see overlay-and-loading-transitions) or the error shake (see icon-and-button-feedback).
---

# Form input fields

The text field is the control people touch most and the one that most often looks cheap. A few rules with numbers fix most of it. After them come the search box, then the prompt box people type into when they talk to an AI or to each other. Colours use the tokens from `color-and-palettes` and timings come from `motion-principles`; there's little motion here, because people use these all day.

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
- When the text shares its box with buttons, the ring goes round **the whole box**, and the border keeps its colour. The box is what people see as the field.

**Do**

- Draw a 2px outline, offset by 2px, in one focus colour used across the product.
- Keep a transparent `outline` if you draw the ring with `box-shadow`, so high contrast mode still shows it.

**Don't**

- Remove the outline without putting something stronger in its place.
- Signal focus with a slightly darker border alone.
- Show two rings at once. When a button inside the box has focus, only the button gets one.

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

## Prompt box that grows, toolbar that stays

> People should be able to read back what they're about to send.

**Key insights**

- Start at **one line**. Each new line makes the box one line taller, and after about **six lines** it stops and the text scrolls inside.
- The bottom edge is fixed, so the box grows **upwards**. The row of buttons under the text never moves, and neither does the thumb over Send.
- The buttons sit in **their own row below the text**. Beside it, they take away width and drift as the text grows.
- The height changes **at once, with no animation**. It happens in the middle of typing, where any movement is a distraction.

**Do**

- Shrink back to one line after sending.
- On a computer, let Enter send and Shift + Enter start a new line.
- Put the cursor in the text when someone clicks any empty part of the box.

**Don't**

- Keep a long question in a single line that scrolls sideways or shows one row at a time.
- Send on Enter while someone is still choosing a character, as in Japanese or Chinese.
- Let the box push the conversation off the screen.

**Web:** `field-sizing: content` with a `max-height`, and three lines of JS for browsers without it.

**Phone:** native fields take a range of lines, one to six. The box sits on top of the keyboard, and Return starts a new line because Send is right there.

## Send wakes up with the first letter

> A bright button on an empty box promises something it can't do.

**Key insights**

- Empty box: Send is a **quiet grey**. First letter: it fills with the **accent colour in 150 ms**. That's how people learn they can go.
- It's **visible from the start and in the same place**. A button that pops up later moves things around and has to be found.
- **Spaces don't count** as text. An attached file does, if your product can work with a file alone.
- Pasting, dictating and tapping a starter all have to wake it, so watch **the value and not the keys**.

**Do**

- Let a starter like "Write a reply" fill the box and stop there, so people can finish the sentence.
- Keep the arrow readable while it's quiet: 3:1 against its circle.

**Don't**

- Give another button in the box the accent colour. Only Send has it.
- Show an error for pressing Send on an empty box. Do nothing.

**Web:** `aria-disabled` and a check in the submit handler. The `disabled` attribute drops keyboard focus each time the box empties.

**Phone:** a filled round button with a clear disabled look, and a 44 pt or 48 dp target around it.

## Files upload inside the box

> A dialog stops people in the middle of a sentence.

**Key insights**

- Each file becomes a **chip above the text** the moment it's picked, with its name and a **ring that fills** round its icon.
- **Typing goes on** during the upload. Most uploads are done before the question is.
- When it's done, the ring goes and "Uploading 68%" turns into **the size**. The chip never changes width by much, so nothing jumps.
- A failed file keeps its chip and gets **Retry inside it**. The text and the other files are untouched.

**Do**

- Take files from the + button, from a paste and from a drop anywhere on the box.
- Give every chip an × with a 44px target, also during the upload.
- Keep Send quiet until the last file is ready, or send by itself when it is.

**Don't**

- Cover the box with a progress window.
- Show a spinner when you know the percentage.
- Clear the text when an upload fails.

**Web:** `fetch` doesn't report upload progress. Use `XMLHttpRequest` and its `upload.onprogress`.

**Phone:** one row of chips that scrolls sideways, so the box stays small above the keyboard. Photos show as a small picture with no name.

## Send turns into Stop

> If you can start it, you can stop it, from the same place.

**Key insights**

- While the answer is being written, Send becomes **a square in the same circle**, with a thin ring turning round it. The finger is already there.
- One button does both, because sending and stopping are **never both possible**.
- Stopping **keeps what was written**. Stop before the first word and the question goes **back into the box**, ready to fix.
- A double-click would send and stop at once, so ignore the second press for about **half a second**.

**Do**

- Stop the work on the server too, and not only the words on the screen.
- Let people type their next question while the answer is still coming.
- Change the spoken name from "Send" to "Stop" together with the icon.

**Don't**

- Put Stop somewhere else, like a pill floating over the answer.
- Swap Send for a spinner that can't be pressed.
- Remove a half-written answer.

**Web:** an `AbortController` on the request, and Escape as a second way to stop. The icons change like in "Blurred icon swap" (`icon-and-button-feedback`).

**Phone:** put the keyboard away on Send, so the answer has the screen, and leave the box with its Stop button in view.
