/* form-input-fields: label outside, 44/16, focus ring, 3:1 border, errors after blur, input types */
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
let uid = 0;

DD.skill({
  slug: 'form-input-fields',
  name: 'Form input fields',
  group: 'Forms',
  tagline: 'The control people touch most.',
  blurb: 'A visible label above the field, 44 px tall with 16 px text so iOS doesn\'t zoom, a 2 px focus ring, a border with 3:1 contrast, errors shown after you leave the field, and the right input type for the right keyboard. Nothing you type here is sent anywhere.',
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
  ],
});
}
