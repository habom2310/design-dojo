# Form input fields: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Shared setup

The text field is the control people touch most and the one that most often looks cheap. Six rules with numbers fix most of it: a label that stays, a size that fits fingers and stops zoom, a focus ring you can't miss, a border you can see, errors at the right moment, and the right keyboard. Colours use the tokens from `color-and-palettes`; there's no motion here beyond the ring appearing.

One field with all six rules:

```html
<div class="field">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email"
         placeholder="name@example.com"
         aria-describedby="email-error" required>
  <p id="email-error" class="field-error" hidden>
    <svg aria-hidden="true" width="16" height="16"><!-- alert icon --></svg>
    Enter a valid email
  </p>
</div>
```

```css
.field { display: grid; gap: 6px; }
.field label { font-weight: 500; font-size: 0.875rem; }
.field input {
  min-height: 44px;                       /* rule 2 */
  font-size: max(16px, 1rem);             /* rule 2: no iOS zoom */
  padding-inline: 12px;
  border: 1px solid var(--field-border);  /* rule 4: 3:1 against the page */
  border-radius: 8px;
  background: var(--field-bg, transparent);
}
.field input:focus-visible {              /* rule 3 */
  outline: 2px solid var(--focus, oklch(70% 0.12 185));
  outline-offset: 2px;
}
.field input[aria-invalid="true"] { border-color: var(--danger); }
.field-error { display: flex; gap: 6px; align-items: center; color: var(--danger); font-size: 0.875rem; margin: 0; }
```

## Keep the label outside

**Looks like:** two email fields. In the first, "Email" is only the placeholder, so the moment you type "name@" the hint is gone and nothing says what the field is. In the second, "Email" sits above the field and stays while you type; the placeholder only shows an example.

**Rule of thumb:** every field gets a visible `<label>` tied to it with `for`/`id`. The placeholder is an example of the format (`name@example.com`), never the label. Placeholder text is also low contrast by design and isn't reliably read as a name by screen readers.

```html
<!-- no: the label disappears on the first keystroke -->
<input type="email" placeholder="Email">

<!-- yes -->
<label for="email">Email</label>
<input id="email" type="email" placeholder="name@example.com">
```

A floating label (inside the field, moving up on focus) is acceptable when space is tight, as long as it never disappears and still meets text contrast when small. Above-the-field is simpler and reads faster.

## 44 px tall, 16 px text

**Looks like:** a sign-in screen on an iPhone. With `font-size: 14px`, tapping the email field makes Safari zoom the whole page in, and the person has to pinch back out. At 16px the page stays put. The field itself is 44px tall, an easy thumb target.

**Rule of thumb:** `min-height: 44px` (48px is fine and matches Android's 48 dp) and input text at least 16px. iOS Safari zooms any focused field whose text is under 16px. Fix the font size; don't block zoom with `maximum-scale=1`, which also stops people zooming on purpose.

```css
input, select, textarea {
  font-size: max(16px, 1rem);   /* respects a larger user font size */
  min-height: 44px;
}
textarea { min-height: 88px; }
```

Labels and helper text can be smaller (14px); it's the text inside the field that triggers the zoom.

## A real focus ring

**Looks like:** two focused fields side by side. The first only darkens its border a shade; it's easy to miss which field is active. The second draws a 2px teal ring 2px outside the border, so focus is obvious at a glance.

**Rule of thumb:** on focus, draw a 2px outline with a 2px offset in the focus colour. A border that only changes shade is easy to miss. Text inputs match `:focus-visible` on every focus (mouse, touch or keyboard), so `:focus-visible` is safe here.

```css
input:focus-visible, textarea:focus-visible, select:focus-visible {
  outline: 2px solid var(--focus, oklch(70% 0.12 185));
  outline-offset: 2px;
}
```

If you style the ring with `box-shadow` instead (for rounded corners in old browsers), keep a transparent `outline` too, so Windows High Contrast mode still shows something: `outline: 2px solid transparent`.

The ring colour needs 3:1 against the page background. The teal above on a near-black page (`#0b0b0f`) is about 7.9:1.

## A border you can see: 3:1

**Looks like:** a field whose resting border is a pale grey line that disappears on a white page, versus one whose edge you can see without hunting.

**Rule of thumb:** the field's boundary needs at least 3:1 contrast against what's around it (WCAG 1.4.11, non-text contrast). The common `#e5e5e5` on white is only 1.3:1. A filled field with no border passes only if its fill is 3:1 against the page.

| Page | Border that passes | Contrast |
| --- | --- | --- |
| White `#ffffff` | `#8a8a8a` (or darker) | 3.5:1 |
| White `#ffffff` | `#949494` | 3.0:1, the lightest that passes |
| Near-black `#0b0b0f` | `#6b6b75` (or lighter) | 3.7:1 |
| Near-black `#0b0b0f` | `#3a3a42` | 1.7:1, fails |

```css
:root { --field-border: oklch(62% 0.01 260); }          /* ≈ #8a8a8a on white */
@media (prefers-color-scheme: dark) {
  :root { --field-border: oklch(52% 0.015 280); }       /* ≈ #6b6b75 on #0b0b0f */
}
```

Tint the grey toward the brand hue as in `color-and-palettes`; keep the lightness that gives 3:1.

## Show errors after you leave the field

**Looks like:** while someone types "name@exa", the field stays calm with no error. When they leave the field, the border turns red and "Enter a valid email" appears under it with an alert icon.

**Rule of thumb:** don't flag an error while the person is still typing; validate when the field loses focus (blur). Once an error is showing, re-check on every keystroke so it clears the moment the value is fixed. Put the message directly under the field, in words plus an icon (not red alone), and connect it with `aria-describedby` and `aria-invalid`.

```js
function wireField(input, validate) {
  const error = document.getElementById(input.getAttribute('aria-describedby'));
  let touched = false;

  const show = () => {
    const message = validate(input.value);           // '' when valid
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.hidden = !message;
    if (message) error.lastChild.textContent = ' ' + message;
  };

  input.addEventListener('blur', () => { touched = true; show(); });
  input.addEventListener('input', () => { if (touched) show(); }); // clear as they fix it
}

wireField(document.getElementById('email'),
  v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter a valid email');
```

In React this is `onBlur={validate}` plus `aria-describedby="email-error"`. On submit, validate every field, show all errors and move focus to the first invalid field. Don't validate an empty field on blur if the person only tabbed through it; flag "required" on submit instead.

## Right type, right keyboard

**Looks like:** on a "Create account" screen, an email field with `type="text"` opens the plain letter keyboard. With `type="email"` and `autocomplete="email"`, the keyboard gets an `@` and `.` key and a bar above it offers the saved email address in one tap.

**Rule of thumb:** set the right `type` (or `inputmode`) and `autocomplete` on every field. It's half the work of a good field, for free.

| Field | Attributes | What people get |
| --- | --- | --- |
| Email | `type="email" autocomplete="email"` | `@` key, saved email suggested |
| Phone | `type="tel" autocomplete="tel"` | phone pad |
| One-time code | `inputmode="numeric" autocomplete="one-time-code"` | number pad, code from SMS suggested |
| Amount, postcode | `inputmode="numeric"` (or `decimal`) with `type="text"` | number pad without the spinner arrows of `type="number"` |
| Card number | `inputmode="numeric" autocomplete="cc-number" enterkeyhint="next"` | number pad, saved card suggested, and a Next key where the keyboard has one |
| Website | `type="url" autocomplete="url"` | `/` and `.com` keys |
| Search | `type="search" enterkeyhint="search"` | Return key labelled Search |
| Password | `type="password" autocomplete="current-password"` (sign-in) or `new-password` (sign-up) | password manager fills or suggests a strong one |

Also turn off what gets in the way: `autocapitalize="none"` and `spellcheck="false"` on emails, usernames and codes. Prefilling from what you already know is the next step; see `ux-laws` (Parkinson's law).
