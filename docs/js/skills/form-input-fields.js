/* form-input-fields: label outside, 44/16, focus ring, 3:1 border, errors after blur, input types,
   and the search box: its look, its shortcut, results while typing, Escape */
{
const { $, $$, icon } = DD;

function wireField(input, validate) {
  const error = document.getElementById(input.getAttribute('aria-describedby'));
  let touched = false;
  const show = () => {
    const message = validate(input.value);
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.hidden = !message;
    if (message) error.lastChild.textContent = ' ' + message;
  };
  input.addEventListener('blur', () => { if (input.value) touched = true; if (touched) show(); });
  input.addEventListener('input', () => { if (touched) show(); });
}

/* The search box, shared by its four demos */
const openKey = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform || '') ? '⌘K' : 'Ctrl K';
const line = d => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const kinds = {
  invoice: line('<path d="M6 3h8l4 4v14H6z"/><path d="M9.5 12h5M9.5 16h5"/>'),
  person: line('<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>'),
  file: line('<path d="M4 6h6l2 2.5h8V19H4z"/>'),
};
const records = [
  ['invoice', 'Invoice 2071', 'Harbour Cycles, $480.00'],
  ['invoice', 'Invoice 2064', 'Bluebird Cafe, $1,250.00'],
  ['invoice', 'Invoice 2058', 'North Pier Print, $96.50'],
  ['person', 'Ines Varga', 'Harbour Cycles'],
  ['person', 'Noah Lindt', 'Bluebird Cafe'],
  ['person', 'Priya Shah', 'North Pier Print'],
  ['file', 'Inventory.xlsx', 'Changed on Tuesday'],
  ['file', 'Harbour contract.pdf', 'Changed in May'],
  ['file', 'Logo pack.zip', 'Changed in March'],
];
function find(q) {
  q = q.trim().toLowerCase();
  if (!q) return [];
  const starts = r => r[1].toLowerCase().startsWith(q);
  return records.filter(r => (r[1] + '\n' + r[2]).toLowerCase().includes(q)).sort((a, b) => starts(b) - starts(a)).slice(0, 4);
}
function lit(text, q) {                    // slices our own text, never the typed one, so nothing typed becomes markup
  q = q.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  return at < 0 ? text : `${text.slice(0, at)}<mark>${text.slice(at, at + q.length)}</mark>${text.slice(at + q.length)}`;
}
const searchBox = (id, { value = '', chip = true, list = true } = {}) => `<div class="sb" role="search"><span class="sb-icon">${icon.search}</span><input type="search" ${list ? `role="combobox" aria-expanded="false" aria-controls="${id}" aria-autocomplete="list" ` : ''}aria-label="Search invoices, people and files" placeholder="Invoices, people, files" value="${value}" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false">${chip ? `<kbd class="sb-key" aria-hidden="true">${openKey}</kbd>` : ''}<button type="button" class="sb-clear" aria-label="Clear search">${icon.x}</button></div>`;

function wireSearch(root, { wait = 180, onEscape, onPick } = {}) {
  const input = $(root, '.sb input'), list = $(root, '.sb-list'), status = $(root, '.sb-status');
  let shown = [], at = 0, timer = 0;
  const api = { input, wait, isOpen: () => !list.hidden, close, clear, draw };
  function mark() {
    [...list.children].forEach((li, k) => li.setAttribute('aria-selected', String(k === at)));
    if (shown[at]) input.setAttribute('aria-activedescendant', list.children[at].id); else input.removeAttribute('aria-activedescendant');
  }
  function draw() {
    clearTimeout(timer);
    const q = input.value;
    shown = find(q); at = 0;
    list.innerHTML = shown.map(([kind, name, sub], k) => `<li id="${list.id}-${k}" role="option">${kinds[kind]}<span><b>${lit(name, q)}</b><small>${lit(sub, q)}</small></span></li>`).join('');
    list.hidden = !shown.length;
    input.setAttribute('aria-expanded', String(!!shown.length));
    status.textContent = !q.trim() ? '' : shown.length ? `${shown.length} ${shown.length === 1 ? 'result' : 'results'}` : `Nothing for "${q.trim()}". Try a name or an invoice number.`;
    mark();
  }
  function close() { clearTimeout(timer); list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); status.textContent = ''; }
  function clear() { input.value = ''; draw(); input.focus({ preventScroll: true }); }
  const pick = r => { close(); onPick?.(r); };
  input.addEventListener('input', () => { clearTimeout(timer); if (!input.value) draw(); else if (api.wait !== null) timer = setTimeout(draw, api.wait); else close(); });
  input.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Escape') { e.preventDefault(); onEscape ? onEscape() : input.value ? clear() : close(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (api.isOpen() && shown[at]) pick(shown[at]); else draw(); }
    else if (api.isOpen() && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; mark(); }
  });
  list.addEventListener('pointerdown', e => e.preventDefault());      // the cursor stays in the box
  list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick(shown[[...list.children].indexOf(li)]); });
  list.addEventListener('pointermove', e => { const li = e.target.closest('li'); if (li && e.pointerType === 'mouse') { at = [...list.children].indexOf(li); mark(); } });
  $(root, '.sb-clear').addEventListener('click', clear);
  return api;
}

DD.skill({
  slug: 'form-input-fields',
  name: 'Form input fields',
  group: 'Forms',
  tagline: 'The control people touch most.',
  blurb: 'A visible label above the field, 44 px tall with 16 px text so iOS doesn\'t zoom, a 2 px focus ring, a border with 3:1 contrast, errors shown after you leave the field, and the right input type for the right keyboard. Then the search box: easy to spot, one key away, results while you type and an Escape that clears first. Nothing you type here is sent anywhere.',
  css: `
  .ff { display: grid; gap: 6px; width: 100%; max-width: 280px; text-align: left; }
  .ff label { font-weight: 500; font-size: 14px; }
  .ff input { min-height: 44px; font-size: max(16px, 1rem); padding-inline: 12px; border: 1px solid var(--field-border); border-radius: 8px; background: var(--surface-2); color: var(--ink); font-family: inherit; width: 100%; }
  .ff input:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  .ff input[aria-invalid=true] { border-color: var(--danger); }
  .ff .err { display: flex; gap: 6px; align-items: center; color: var(--danger); font-size: 14px; margin: 0; }
  .ff .err svg { width: 16px; height: 16px; flex: none; }
  .ff .hint { font-size: 13px; color: var(--ink-2); margin: 0; }
  .ff-pair { display: grid; gap: 18px; width: 100%; max-width: 280px; }
  :root[data-view=web] .ff-pair { max-width: 520px; grid-template-columns: 1fr 1fr; align-items: end; }
  .ff-pair small { font-size: 11px; font-weight: 600; color: var(--ink-2); display: block; margin-bottom: 4px; }
  .ff.bad-ring input:focus-visible { outline: none; border-color: color-mix(in oklab, var(--field-border) 70%, var(--ink)); }
  .ff.small input { font-size: 14px; min-height: 32px; padding-inline: 8px; pointer-events: none; }
  .ff.pale input { border-color: light-dark(#e5e5e5, #2a2a30); }
  .ff-types { display: grid; gap: 12px; width: 100%; max-width: 280px; }
  .ff code { font: 500 11px/1.3 var(--mono); color: var(--ink-2); }

  /* the search box */
  .sb { position: relative; width: 100%; text-align: left; }
  .sb input { width: 100%; height: 44px; margin: 0; padding: 0 72px 0 44px; border: 1px solid var(--field-border); border-radius: 999px; background: var(--surface-2); color: var(--ink); font-family: inherit; font-size: max(16px, 1rem); appearance: none; -webkit-appearance: none; text-overflow: ellipsis; }
  .sb input::placeholder { color: var(--ink-2); opacity: 1; }
  .sb input::-webkit-search-cancel-button { display: none; }
  .sb input:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  .sb-icon { position: absolute; left: 14px; top: 12px; height: 20px; color: var(--ink); pointer-events: none; }
  .sb-key { display: inline-block; padding: 0 6px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); color: var(--ink-2); font: 500 11px/20px var(--mono); white-space: nowrap; }
  .sb .sb-key { position: absolute; right: 12px; top: 11px; pointer-events: none; }
  .sb input:not(:placeholder-shown) ~ .sb-key { display: none; }
  .sb-clear { position: absolute; right: 0; top: 0; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: none; color: var(--ink); cursor: pointer; }
  .sb-clear svg { width: 22px; height: 22px; padding: 4px; border-radius: 50%; background: color-mix(in oklab, var(--surface-2), var(--ink) 12%); }
  .sb input:placeholder-shown ~ .sb-clear { display: none; }
  .sb-same input { border-radius: 8px; padding: 0 12px; }
  .sb-col { display: grid; gap: 10px; }
  .sb-col small { margin: 0; }
  .sb-area { position: relative; width: 100%; max-width: 420px; height: 292px; text-align: left; }
  .sb-list { list-style: none; margin: 8px 0 0; padding: 6px; border: 1px solid var(--line); border-radius: 16px; background: var(--surface-3); box-shadow: var(--shadow-3); }
  .sb-list li { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 10px; border-radius: 10px; cursor: pointer; color: var(--ink-2); }
  .sb-list li[aria-selected=true] { background: color-mix(in oklab, var(--surface-3), var(--ink) 8%); }
  .sb-list svg { flex: none; }
  .sb-list b, .sb-list small { display: block; font-size: 14px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sb-list b { color: var(--ink); font-weight: 500; }
  .sb-list small { font-size: 12px; }
  .sb-list mark { background: light-dark(oklch(92% 0.06 250), oklch(40% 0.09 250)); color: inherit; border-radius: 3px; }
  .sb-status { margin: 8px 4px 0; font-size: 13px; color: var(--ink-2); }
  .sb-app { width: 100%; max-width: 520px; border: 1px solid var(--line); border-radius: 16px; background: var(--surface-2); overflow: hidden; text-align: left; }
  .sb-bar { padding: 12px; border-bottom: 1px solid var(--line); background: var(--surface); }
  .sb-tabs { display: flex; gap: 4px; padding: 8px 12px 0; }
  .sb-tabs button { min-height: 36px; padding: 0 12px; border: 0; border-radius: 8px; background: none; color: var(--ink-2); font-size: 14px; font-weight: 500; cursor: pointer; }
  .sb-tabs button[aria-pressed=true] { background: color-mix(in oklab, var(--surface-2), var(--ink) 8%); color: var(--ink); }
  .sb-rows { list-style: none; margin: 0; padding: 4px 24px 8px; height: 144px; font-size: 14px; }
  .sb-rows li { display: flex; justify-content: space-between; gap: 12px; height: 44px; line-height: 44px; white-space: nowrap; }
  .sb-rows li + li { border-top: 1px solid var(--line); }
  .sb-rows span { color: var(--ink-2); overflow: hidden; text-overflow: ellipsis; }
  .sb-press { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 48px; font-size: 14px; color: var(--ink-2); }
  .sb-press button { min-width: 48px; height: 44px; padding: 0 14px; border: 1px solid var(--field-border); border-bottom-width: 3px; border-radius: 10px; background: var(--surface-2); color: var(--ink); font: 500 14px/1 var(--mono); cursor: pointer; }
  .sb-press button:active { translate: 0 1px; }
  .sb-say { margin: 0; min-height: 1.6em; font-size: 13px; color: var(--ink-2); text-align: center; }
  .sb-row { display: flex; align-items: center; gap: 4px; }
  .sb-row .sb { flex: 1; }
  .sb-cancel { min-height: 44px; padding: 0 8px; border: 0; background: none; color: var(--ink); font-weight: 500; cursor: pointer; }
  :root[data-view=phone] .sb-key, :root:not([data-view=phone]) .sb-cancel { display: none; }
  :root[data-view=phone] .sb-tabs button { min-height: 44px; }
  `,
  demos: [
    {
      key: 'label-outside', f: 'inputs',
      t: 'Keep the label outside',
      n: 'Type in both. When the label is only a placeholder, it <b>disappears on the first keystroke</b> and nothing says what the field is for. Above the field, it stays.',
      h: `<div class="ff-pair"><div class="ff"><small>Placeholder only</small><input type="email" placeholder="Email" aria-label="Email, placeholder only example" autocomplete="off"></div><div class="ff"><small>Label above</small><label for="ff-e1">Email</label><input id="ff-e1" type="email" placeholder="name@example.com" autocomplete="off"></div></div>`,
      i() {},
    },
    {
      key: 'field-size', f: 'inputs',
      t: '44 px tall, 16 px text',
      n: 'iOS Safari zooms the page into any field whose text is under 16 px. The top field is 32 px tall with 14 px text, shown as a picture so it doesn\'t zoom this page. The bottom one is <b>44 px with 16 px</b> text and stays put.',
      h: `<div class="ff-pair"><div class="ff small"><small>32 px, 14 px text: zooms on iPhone</small><input type="text" value="Jamie" tabindex="-1" readonly aria-hidden="true"></div><div class="ff"><small>44 px, 16 px text</small><label for="ff-n">First name</label><input id="ff-n" type="text" value="Jamie" autocomplete="off"></div></div>`,
      i() {},
    },
    {
      key: 'focus-ring', f: 'inputs',
      t: 'A real focus ring',
      n: 'Tap or tab into each field. A border that darkens a shade is easy to miss; a <b>2 px ring, 2 px outside</b> the border, is not.',
      h: `<div class="ff-pair"><div class="ff bad-ring"><small>Border shade only</small><label for="ff-f1">City</label><input id="ff-f1" type="text" autocomplete="off"></div><div class="ff"><small>2 px focus ring</small><label for="ff-f2">City</label><input id="ff-f2" type="text" autocomplete="off"></div></div>`,
      i() {},
    },
    {
      key: 'field-border', f: 'inputs',
      t: 'A border you can see: 3:1',
      n: 'The common pale grey border is about <b>1.3:1</b> against white and the field almost vanishes. The lightest grey that passes 3:1 is around #949494.',
      h: `<div class="ff-pair"><div class="ff pale"><small>#e5e5e5 on white, 1.3:1</small><label for="ff-b1">Postcode</label><input id="ff-b1" type="text" autocomplete="off"></div><div class="ff"><small>3:1 or more</small><label for="ff-b2">Postcode</label><input id="ff-b2" type="text" autocomplete="off"></div></div>`,
      i() {},
    },
    {
      key: 'error-on-blur', f: 'inputs',
      t: 'Show errors after you leave the field',
      n: 'Type "name@exa": nothing flags while you type. Leave the field and the error appears with an icon. Fix it and the error <b>clears on the next keystroke</b>.',
      h: `<div class="ff"><label for="ff-v">Email</label><input id="ff-v" type="email" placeholder="name@example.com" aria-describedby="ff-v-err" autocomplete="off" autocapitalize="none" spellcheck="false"><p id="ff-v-err" class="err" hidden>${icon.alert}<span> Enter a valid email</span></p><p class="hint">Nothing here is sent anywhere.</p></div>`,
      i(el) { wireField($(el, 'input'), v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter a valid email'); },
    },
    {
      key: 'right-keyboard', f: 'inputs',
      t: 'Right type, right keyboard',
      n: 'On a phone, tap each field and watch the keyboard change: an <b>@ key</b> for email, a phone pad, a number pad for a code and a Search key.',
      h: `<div class="ff-types"><div class="ff"><label for="ff-t1">Email</label><input id="ff-t1" type="email" autocapitalize="none" spellcheck="false" autocomplete="off"><code>type="email"</code></div><div class="ff"><label for="ff-t2">Phone</label><input id="ff-t2" type="tel" autocomplete="off"><code>type="tel"</code></div><div class="ff"><label for="ff-t3">Amount</label><input id="ff-t3" type="text" inputmode="decimal" autocomplete="off"><code>inputmode="decimal"</code></div><div class="ff"><label for="ff-t4">Search</label><input id="ff-t4" type="search" enterkeyhint="search" autocomplete="off"><code>type="search" enterkeyhint="search"</code></div></div>`,
      i() {},
    },
    {
      key: 'search-box', f: 'inputs',
      t: 'Make search look like search',
      n: 'On one side the search box and the email box are <b>the same shape</b>, so you have to read to tell them apart. On the other, a round-ended box with a magnifier can only be search, and its hint says <b>what you can look for</b>.',
      h: `<div class="ff-pair"><div class="ff sb-col"><small>Same shape</small><div class="sb sb-same"><input type="search" placeholder="Search" aria-label="Search, plain example" autocomplete="off"></div><div class="sb sb-same"><input type="email" placeholder="Email" aria-label="Email, plain example" autocomplete="off"></div></div><div class="ff sb-col"><small>Pill and magnifier</small><div class="sb"><span class="sb-icon">${icon.search}</span><input type="search" placeholder="Invoices, people, files" aria-label="Search invoices, people and files" autocomplete="off" style="padding-right:12px"></div><div class="sb sb-same"><input type="email" placeholder="Email" aria-label="Email" autocomplete="off"></div></div></div>`,
      i() {},
    },
    {
      key: 'search-shortcut', f: 'inputs',
      t: 'Search from any page with one key',
      n: `On the web, click the demo once, then press <b>${openKey}</b> or <b>/</b> on any of the three pages: the cursor lands in the same box. Escape takes you back. On a phone there are no keys, so the box simply <b>stays in the same place</b> on every page.`,
      h: `<div class="stack-v"><div class="sb-app"><div class="sb-bar">${searchBox('', { list: false })}</div><div class="sb-tabs" role="group" aria-label="Page">${['Invoices', 'People', 'Files'].map((t, k) => `<button type="button" aria-pressed="${!k}">${t}</button>`).join('')}</div><ul class="sb-rows"></ul></div><div class="sb-press"><button type="button">${openKey}</button> or <button type="button" aria-label="Slash">/</button></div><p class="sb-say" role="status"></p></div>`,
      i(el) {
        const input = $(el, '.sb input'), rows = $(el, '.sb-rows'), say = $(el, '.sb-say'), tabs = $$(el, '.sb-tabs button'), press = $(el, '.sb-press');
        const types = ['invoice', 'person', 'file'];
        let page = 0, back = null;
        const draw = () => {
          const q = input.value.trim(), found = q ? find(q).slice(0, 3) : records.filter(r => r[0] === types[page]);
          rows.innerHTML = found.map(r => `<li>${r[1]}<span>${r[2]}</span></li>`).join('') || '<li>Nothing with that name</li>';
        };
        const go = key => {
          if (document.activeElement !== input) back = document.activeElement;
          input.focus({ preventScroll: true }); input.select();
          say.textContent = `${key} on ${tabs[page].textContent}: type to search`;
        };
        tabs.forEach((b, k) => { b.onclick = () => { page = k; input.value = ''; tabs.forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }; });
        $$(press, 'button').forEach((b, k) => { b.onclick = () => go(k ? '/' : openKey); });
        input.addEventListener('input', draw);
        $(el, '.sb-clear').onclick = () => { input.value = ''; draw(); input.focus(); };
        input.addEventListener('keydown', e => {
          if (e.key !== 'Escape' || e.isComposing) return;
          e.preventDefault();
          if (input.value) { input.value = ''; draw(); return; }
          say.textContent = '';
          if (back && back !== document.body) back.focus({ preventScroll: true }); else input.blur();
        });
        if (DD.view === 'phone') press.hidden = true;
        if (DD.view === 'web') document.addEventListener('keydown', e => {
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return go(openKey); }
          if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
          e.preventDefault(); go('/');
        });
        draw();
      },
    },
    {
      key: 'search-as-you-type', f: 'inputs',
      t: 'Results while you type',
      n: 'Change the text to "har" or "in". Results come <b>180 ms after your last key</b>, with the matching letters marked and the first row ready for Enter. Then switch to <b>Only on Enter</b> and feel how much you have to guess.',
      h: `<div class="stack-v"><div class="sb-area">${searchBox('sb-found', { value: 'inv' })}<ul class="sb-list" id="sb-found" role="listbox" aria-label="Results" hidden></ul><p class="sb-status" role="status"></p></div><span class="seg-slot"></span></div>`,
      i(el) {
        const box = wireSearch(el, { onPick: r => { $(el, '.sb-status').textContent = `Opened ${r[1]}`; } });
        $(el, '.seg-slot').replaceWith(DD.seg([['type', 'As you type'], ['enter', 'Only on Enter']], 'type', v => { box.wait = v === 'type' ? 180 : null; if (v === 'type') box.draw(); else { box.close(); $(el, '.sb-status').textContent = 'Nothing until you press Enter'; } }, 'Results'));
        box.draw();
      },
    },
    {
      key: 'search-escape', f: 'inputs',
      t: 'Escape clears, then closes',
      n: 'Press <b>esc</b>, on the screen or on your keyboard. The first press only <b>empties the box</b> and you can type again at once. The second closes the search. On a phone, the round x clears and <b>Cancel</b> closes.',
      h: `<div class="stack-v"><div class="sb-area"><div class="sb-row">${searchBox('sb-esc', { value: 'inv' })}<button type="button" class="sb-cancel">Cancel</button></div><ul class="sb-list" id="sb-esc" role="listbox" aria-label="Results" hidden></ul><p class="sb-status" role="status"></p></div><div class="sb-press"><button type="button">esc</button></div><p class="sb-say" role="status">Search is open</p><span class="seg-slot"></span></div>`,
      i(el) {
        const say = $(el, '.sb-say'), cancel = $(el, '.sb-cancel'), press = $(el, '.sb-press');
        let mode = 'two', open = true;
        const shut = text => { box.input.value = ''; box.close(); open = false; cancel.hidden = true; box.input.blur(); say.textContent = text; };
        const escape = () => {
          if (!open) return;
          if (mode === 'two' && box.input.value) { box.clear(); say.textContent = 'First press: cleared, still searching'; }
          else shut(mode === 'two' ? 'Second press: closed' : 'One press: the search is gone, start over');
        };
        const box = wireSearch(el, { onEscape: escape, onPick: r => shut(`Opened ${r[1]}`) });
        const start = () => { box.input.value = 'inv'; box.draw(); open = true; cancel.hidden = false; say.textContent = 'Search is open'; };
        box.input.addEventListener('focus', () => { if (!open) { open = true; cancel.hidden = false; say.textContent = 'Search is open'; } });
        $(el, '.sb-clear').addEventListener('click', () => { say.textContent = 'Cleared, still searching'; });
        cancel.onclick = () => shut('Closed');
        const key = $(press, 'button');
        key.addEventListener('pointerdown', e => e.preventDefault());
        key.onclick = () => { if (open) escape(); else start(); };
        if (DD.view === 'phone') { press.hidden = true; $(el, '.seg-slot').remove(); }      // no Escape key there
        else $(el, '.seg-slot').replaceWith(DD.seg([['two', 'Clear, then close'], ['one', 'Close at once']], 'two', v => { mode = v; start(); }, 'Escape'));
        start();
      },
    },
  ],
});
}
