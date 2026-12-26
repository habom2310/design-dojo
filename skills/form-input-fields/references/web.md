# Form input fields: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Shared setup

The text field is the control people touch most and the one that most often looks cheap. Most of it comes down to a label that stays, a size that fits fingers and stops zoom, a focus ring you can't miss, a border you can see, errors at the right moment, and the right keyboard. The search box and the prompt box have patterns of their own further down. Colours use the tokens from `color-and-palettes`, timings the ones from `motion-principles`.

One field with all of these:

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

When the text shares a box with buttons (a prompt box, a tag field, an amount with a currency menu), ring the box and take the ring off the text. `:focus-within` would also match when a button inside has focus, and then two rings show; `:has()` doesn't.

```css
.prompt:has(textarea:focus-visible) { outline: 2px solid var(--focus); outline-offset: 2px; }   /* the border keeps its colour */
.prompt textarea:focus-visible { outline: none; }
```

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

## Make search look like search

**Looks like:** a page with "Search" and "Email" in two identical boxes, and you have to read both. Then the search box turns into a pill with a magnifier at its left end and the hint "Search invoices, people, files", and there's nothing left to read.

**Rule of thumb:** pill for search, 8px corners for everything else. Same height and border as the other fields, so it still belongs to the set.

```html
<div class="search" role="search">
  <svg class="search-icon" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
       stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>
  </svg>
  <input type="search" aria-label="Search invoices, people and files" aria-keyshortcuts="Meta+K Control+K /"
         placeholder="Invoices, people, files" enterkeyhint="search"
         autocomplete="off" autocapitalize="none" spellcheck="false">
  <kbd aria-hidden="true">⌘K</kbd>
  <button type="button" class="search-clear" aria-label="Clear search">×</button>
</div>
```

```css
.search { position: relative; }
.search input {
  width: 100%; height: 44px; padding: 0 72px 0 44px;        /* room for the icon, and for the hint or × */
  border: 1px solid var(--field-border); border-radius: 999px;
  font-size: max(16px, 1rem); text-overflow: ellipsis;
  appearance: none;
}
.search input::placeholder { color: var(--ink-2); opacity: 1; }    /* it carries meaning here: 4.5:1 */
.search input::-webkit-search-cancel-button { display: none; }     /* we bring our own × */
.search input:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.search-icon { position: absolute; left: 14px; top: 12px; pointer-events: none; }
.search kbd  { position: absolute; right: 12px; top: 11px; pointer-events: none; }
.search-clear { position: absolute; right: 0; top: 0; width: 44px; height: 44px; border: 0; background: none; }

/* the key hint while it's empty, the × once there's text */
.search input:not(:placeholder-shown) ~ kbd,
.search input:placeholder-shown ~ .search-clear { display: none; }
@media (hover: none) and (pointer: coarse) { .search kbd { display: none; } }
```

In a right-to-left language the magnifier moves to the right end: use `inset-inline-start` and `padding-inline` if you support one.

## Search from any page with one key

**Looks like:** you're reading a client's page, press ⌘K, and the cursor is in the search box at the top. The same key does the same thing on every page, and the hint in the box is how you found out.

**Rule of thumb:** the listener and the box live in the app's frame, not in a page. ⌘K works anywhere; / only when nobody is typing.

```js
const search = document.querySelector('.search input');
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
document.querySelector('.search kbd').textContent = isMac ? '⌘K' : 'Ctrl K';
let cameFrom = null;

function openSearch() {
  if (document.activeElement !== search) cameFrom = document.activeElement;
  search.focus();
  search.select();                                   // typing replaces the last search
}
function leaveSearch() {
  if (cameFrom?.isConnected && cameFrom !== document.body) cameFrom.focus(); else search.blur();
}

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest('input, textarea, select, [contenteditable]')) return;
  e.preventDefault();                                // or the / ends up in the box
  openSearch();
});
```

- Compare `e.key`, not the key's position: / needs Shift on many keyboards.
- A one-character shortcut can fire by accident for people who speak to their computer. Offer a switch that turns / off and leaves ⌘K.
- If ⌘K opens a command palette (`overlay-and-loading-transitions`), add records to the palette's results and let / go to the box.

## Results while you type

**Looks like:** you type "inv" and, a blink after the v, a list hangs under the box: Invoice 2071 with its client and amount, Invoice 2064, a file called Inventory. "Inv" is marked in each. The first row is highlighted, so Enter opens it.

**Rule of thumb:** 180 ms after the last key. With data already in the page, skip the wait and draw at once.

```html
<!-- on the input: -->
<input type="search" role="combobox" aria-expanded="false" aria-controls="results" aria-autocomplete="list" …>
<!-- under the box: -->
<ul id="results" role="listbox" aria-label="Results" hidden></ul>
<p class="search-status" role="status"></p>
```

```js
const list = document.querySelector('#results'), status = document.querySelector('.search-status');
let rows = [], at = 0, timer, request;

search.addEventListener('input', () => {
  clearTimeout(timer);
  request?.abort();                                          // a late answer can't replace a newer one
  const q = search.value.trim();
  if (!q) return closeResults();
  timer = setTimeout(() => run(q), 180);
});

async function run(q) {
  request = new AbortController();
  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: request.signal });
    if (!res.ok) throw new Error(res.status);
    show(await res.json(), q);                               // [{ title, detail, url }], best match first
  } catch (e) {
    if (e.name !== 'AbortError') { closeResults(); status.textContent = "Search isn't answering. Try again."; }
  }
}

function show(found, q) {
  rows = found; at = 0;
  list.replaceChildren(...found.map((r, i) => {
    const li = document.createElement('li'), title = document.createElement('b'), detail = document.createElement('small');
    li.id = `result-${i}`; li.setAttribute('role', 'option');
    title.append(...marked(r.title, q)); detail.append(...marked(r.detail, q));
    li.append(title, detail);
    return li;
  }));
  list.hidden = !found.length;
  search.setAttribute('aria-expanded', String(!!found.length));
  status.textContent = found.length ? `${found.length} results` : `Nothing for "${q}". Try a name or an invoice number.`;
  mark();
}

// Text nodes, never innerHTML: both the title and the search come from people
function marked(text, q) {
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return [text];
  const m = document.createElement('mark');
  m.textContent = text.slice(i, i + q.length);
  return [text.slice(0, i), m, text.slice(i + q.length)];
}

function mark() {
  [...list.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === at)));
  const li = list.children[at];
  if (li) { search.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); }
  else search.removeAttribute('aria-activedescendant');
}
function closeResults() {
  clearTimeout(timer); request?.abort();
  rows = []; list.hidden = true; status.textContent = '';
  search.setAttribute('aria-expanded', 'false'); search.removeAttribute('aria-activedescendant');
}

search.addEventListener('keydown', e => {
  if (e.isComposing) return;                                 // still choosing a character
  if (e.key === 'Enter' && rows[at]) { e.preventDefault(); location.href = rows[at].url; }
  if (rows.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault();
    at = (at + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
    mark();
  }
});
list.addEventListener('pointerdown', e => e.preventDefault());   // the cursor stays in the box
list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) location.href = rows[[...list.children].indexOf(li)].url; });
```

```css
#results li { display: grid; min-height: 48px; padding: 6px 12px; border-radius: 10px; cursor: pointer; }
#results li[aria-selected="true"] { background: var(--row-hover); }          /* no transition */
#results mark { background: light-dark(oklch(92% 0.06 250), oklch(40% 0.09 250)); color: inherit; border-radius: 3px; }
```

- Show five to eight rows, then a last one that opens the full results page.
- If an answer takes longer than about half a second, put a small spinner where the magnifier is and leave the old rows alone.
- In React, wrap the query in a debounced value and pass the abort signal to `fetch` from the effect's cleanup.

## Escape clears, then closes

**Looks like:** "inv" is in the box with results under it. Press Escape: the text goes, the cursor stays, and you type the right thing. Press Escape again and the search closes, with the page as you left it.

**Rule of thumb:** text in the box: clear. Empty box: close. The × is the first press for people using a mouse.

```js
function clearSearch() { search.value = ''; closeResults(); search.focus(); }

search.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.isComposing) return;
  if (search.value) {
    e.preventDefault();            // the browser's own clearing, and a <dialog> around the box closing
    e.stopPropagation();           // your own Escape handlers further up
    clearSearch();
  } else {
    closeResults();
    leaveSearch();
  }
});
document.querySelector('.search-clear').addEventListener('click', clearSearch);
```

If the box shows recent searches when it's empty, they appear after the first press, and the search someone just cleared can be the top one, so nothing is lost.

## Prompt box that grows, toolbar that stays

**Looks like:** a rounded box at the bottom of a chat. Type past the end of the line and the box gets one line taller at the top, while +, "Search the web" and Send stay exactly where they were. At the seventh line the box stops and the text scrolls.

**Rule of thumb:** one line to start, six at most, buttons in a row of their own. The same form carries the next three patterns.

```html
<form class="prompt">
  <ul class="prompt-files" aria-label="Attached files" hidden></ul>
  <textarea rows="1" aria-label="Ask about your invoices" placeholder="Ask about your invoices"></textarea>
  <div class="prompt-bar">
    <button type="button" class="prompt-tool" aria-label="Add a file">+</button>
    <button type="button" class="prompt-tool" aria-pressed="false">Search the web</button>
    <button type="submit" class="prompt-send" aria-label="Send" aria-disabled="true">
      <svg class="up" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25"
           stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
      <svg class="square" aria-hidden="true" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg>
      <svg class="turning" aria-hidden="true" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20.75" pathLength="100"/></svg>
    </button>
  </div>
</form>
```

```css
.chat { display: flex; flex-direction: column; height: 100dvh; }
.chat-messages { flex: 1; min-height: 0; overflow-y: auto; }    /* gives up the space the box takes */

.prompt { padding: 6px; border: 1px solid var(--field-border); border-radius: 24px; cursor: text; }
.prompt textarea {
  display: block; width: 100%; box-sizing: border-box; padding: 8px 10px; border: 0; background: none;
  font: inherit; font-size: max(16px, 1rem); line-height: 1.5; resize: none;
  field-sizing: content;                                        /* grows by itself */
  max-height: calc(6lh + 16px); overflow-y: auto;               /* six lines plus the padding */
}
.prompt-bar { display: flex; align-items: center; gap: 4px; }
.prompt-send { margin-left: auto; }
```

```js
const form = document.querySelector('.prompt');
const text = form.querySelector('textarea');

function fitHeight() {
  if (CSS.supports('field-sizing', 'content')) return;
  text.style.height = 'auto';                                   // so it can shrink too
  text.style.height = text.scrollHeight + 'px';
}
text.addEventListener('input', fitHeight);

const touchFirst = matchMedia('(hover: none) and (pointer: coarse)');
text.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.shiftKey || e.isComposing || touchFirst.matches) return;
  e.preventDefault();
  if (!form.classList.contains('is-busy')) form.requestSubmit();   // Enter never stops an answer
});

// A click on the box's empty parts lands in the text
form.addEventListener('pointerdown', e => {
  if (e.target !== form && !e.target.matches('.prompt-bar')) return;
  e.preventDefault(); text.focus();
});
```

Setting `text.value` from code doesn't fire `input`, so call `fitHeight()` and `wake()` (below) after you clear or fill the box.

## Send wakes up with the first letter

**Looks like:** the arrow sits in a pale grey circle. Type "H" and the circle turns the accent colour; delete it and it goes grey again. It never moves.

**Rule of thumb:** one function decides, and everything that can change the answer calls it.

```js
const send = form.querySelector('.prompt-send');
let ready = 0, waiting = 0;                   // attached files: uploaded, and not there yet (or failed)

const canSend = () => (text.value.trim() !== '' || ready > 0) && waiting === 0;
function wake() { if (!form.classList.contains('is-busy')) send.setAttribute('aria-disabled', String(!canSend())); }
text.addEventListener('input', wake);        // typing, pasting, dictation and undo all arrive here

function fillBox(words) { text.value = words; fitHeight(); wake(); }
document.querySelectorAll('.starter').forEach(b =>
  b.addEventListener('click', () => { fillBox(b.dataset.text); text.focus(); }));      // fills, doesn't send
```

```css
.prompt-send {
  position: relative; isolation: isolate; display: grid; place-items: center;
  width: 44px; height: 44px; padding: 0; border: 0; background: none; color: var(--on-accent);
}
.prompt-send::before {                       /* a 36px circle in a 44px target */
  content: ""; position: absolute; inset: 4px; z-index: -1; border-radius: 50%;
  background: var(--accent); transition: background-color 150ms var(--ease-out);
}
.prompt-send[aria-disabled="true"] { color: var(--ink-2); }
.prompt-send[aria-disabled="true"]::before { background: color-mix(in oklab, var(--surface-2), var(--ink) 8%); }
```

```jsx
// React
const canSend = (value.trim() !== '' || files.length > 0) && files.every(f => f.done);
<button type="submit" aria-label={busy ? 'Stop' : 'Send'} aria-disabled={!busy && !canSend}>…</button>
```

## Files upload inside the box

**Looks like:** you press + and pick two quotes. Two chips appear over your half-written question, each with a ring filling round "PDF" and "Uploading 40%". You go on typing. The rings disappear, "2.1 MB" takes their place and Send wakes up.

**Rule of thumb:** the chip is there before the upload starts, and it's the only place that shows how the upload is going.

```js
const files = form.querySelector('.prompt-files');

function addFile(file) {
  const li = document.createElement('li');
  li.innerHTML = `
    <span class="ring"><svg viewBox="0 0 36 36" aria-hidden="true">
      <circle class="rail" cx="18" cy="18" r="16"/><circle class="part" cx="18" cy="18" r="16" pathLength="100"/></svg></span>
    <span><b></b><small></small></span>
    <button type="button" class="retry" hidden>Retry</button>
    <button type="button" class="remove">×</button>`;
  li.querySelector('b').textContent = file.name;                       // never innerHTML: the name comes from outside
  li.querySelector('.remove').setAttribute('aria-label', `Remove ${file.name}`);
  li.querySelector('.retry').setAttribute('aria-label', `Retry ${file.name}`);
  const note = li.querySelector('small'), retry = li.querySelector('.retry');
  let request, state = '';

  const to = next => {                                                 // '', 'uploading', 'done' or 'failed'
    const waits = s => s === 'uploading' || s === 'failed';
    waiting += waits(next) - waits(state);
    ready += (next === 'done') - (state === 'done');
    state = next; li.dataset.state = next; retry.hidden = next !== 'failed'; wake();
  };
  const upload = () => {
    to('uploading'); note.textContent = 'Uploading 0%';
    request = new XMLHttpRequest();                                    // fetch has no upload progress
    request.upload.onprogress = e => {
      if (!e.lengthComputable) return;
      const p = Math.round(e.loaded / e.total * 100);
      li.style.setProperty('--p', p); note.textContent = `Uploading ${p}%`;
    };
    request.onload = () => {
      if (request.status >= 400) return request.onerror();
      to('done'); note.textContent = `${(file.size / 1e6).toFixed(1)} MB`;
    };
    request.onerror = () => { to('failed'); note.textContent = "Didn't upload"; };
    request.open('POST', '/api/files');
    const body = new FormData(); body.append('file', file);
    request.send(body);
  };
  retry.onclick = upload;
  li.querySelector('.remove').onclick = () => {
    request.abort(); to(''); li.remove(); files.hidden = !files.children.length; text.focus();
  };
  files.append(li); files.hidden = false;
  upload();
}

// On Send the chips leave the box; if nothing comes of it, they come back
function takeFiles() { const sent = [...files.children]; files.replaceChildren(); files.hidden = true; ready = 0; return sent; }
function putFiles(sent) { files.prepend(...sent); ready += sent.length; files.hidden = !files.children.length; }

// + opens a hidden <input type="file" multiple>; paste and drop go the same way
form.addEventListener('paste', e => {
  if (!e.clipboardData.files.length) return;                           // plain text pastes as usual
  e.preventDefault(); [...e.clipboardData.files].forEach(addFile);
});
form.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
form.addEventListener('drop', e => {
  if (!e.dataTransfer.files.length) return;
  e.preventDefault(); [...e.dataTransfer.files].forEach(addFile);
});
```

```css
.prompt-files { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 4px 4px 2px; list-style: none; }
.prompt-files li { display: flex; align-items: center; gap: 8px; height: 48px; padding-left: 6px; border-radius: 14px; }
.prompt-files b, .prompt-files small { display: block; }
.prompt-files small { font-variant-numeric: tabular-nums; }            /* the percentage doesn't wobble */
.prompt-files button { min-width: 44px; min-height: 44px; }
.ring svg { width: 36px; height: 36px; rotate: -90deg; fill: none; stroke-width: 2.5; }
.ring .rail { stroke: var(--line); }
.ring .part { stroke: var(--accent); stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--p, 0)); }
[data-state="done"] .ring svg { opacity: 0; transition: opacity 300ms var(--ease-out); }
@media (max-width: 600px) { .prompt-files { flex-wrap: nowrap; overflow-x: auto; } .prompt-files li { flex: none; } }
```

Announce only the ends ("Quote June.pdf is ready", "didn't upload") in a `role="status"` line. A live percentage would talk over everything else. Check size and type before the upload, and say in the chip what's wrong.

## Send turns into Stop

**Looks like:** you press the arrow. It shrinks into a square inside the same circle and a thin arc starts turning round the edge while the answer appears above. Press again: the words stop where they are and the arrow comes back.

**Rule of thumb:** same element, same place, two names. The class on the form drives the icon, the ring and the label.

```js
let request = null, startedAt = 0;

form.addEventListener('submit', e => {
  e.preventDefault();
  if (request) { if (performance.now() - startedAt > 500) request.abort(); return; }   // a double-click doesn't stop it
  if (send.getAttribute('aria-disabled') === 'true') return;
  ask(text.value.trim());
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.isComposing) request?.abort(); });

function busy(on) {
  form.classList.toggle('is-busy', on);
  send.setAttribute('aria-label', on ? 'Stop' : 'Send');
  if (on) send.setAttribute('aria-disabled', 'false'); else wake();
}

async function ask(question) {
  request = new AbortController(); startedAt = performance.now();
  const answer = addMessage(question);                 // your own: draws the question, returns the empty answer
  const sent = takeFiles();                            // send their ids along with the question
  let wrote = false;
  fillBox(''); busy(true);
  try {
    const res = await fetch('/api/ask', { method: 'POST', body: JSON.stringify({ question }),
      headers: { 'content-type': 'application/json' }, signal: request.signal });
    if (!res.ok) throw new Error(res.status);
    for await (const words of readWords(res.body)) { answer.append(words); wrote = true; }
  } catch (err) {
    if (wrote) answer.after(note(err.name === 'AbortError' ? 'Stopped' : 'The answer was cut off'));
    else { removeLastMessage(); putFiles(sent); if (!text.value) fillBox(question); }     // nothing came: give it all back
  } finally { request = null; busy(false); }
}

async function* readWords(body) {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader();
  for (let r; !(r = await reader.read()).done;) yield r.value;
}
```

```css
.prompt-send > svg { grid-area: 1 / 1; width: 20px; height: 20px; transition: opacity 200ms var(--ease-out), scale 200ms var(--ease-out), filter 200ms var(--ease-out); }
.square, .is-busy .up { opacity: 0; scale: 0.5; filter: blur(4px); }
.is-busy .square { opacity: 1; scale: 1; filter: none; }
.prompt-send > .turning { width: 44px; height: 44px; fill: none; stroke: var(--accent); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 28 72; opacity: 0; }
.is-busy .turning { opacity: 1; animation: turn 1s linear infinite; }
@keyframes turn { to { rotate: 360deg; } }
@media (prefers-reduced-motion: reduce) {
  .is-busy .turning { animation: none; stroke-dasharray: none; }          /* a still, closed ring */
  .prompt-send > svg { transition: opacity 150ms; scale: 1; filter: none; }
}
```

- On the server, stop the model's work when the connection closes. Otherwise it goes on writing, and costing, for nobody.
- If a dialog or menu is open, let Escape close that first.
