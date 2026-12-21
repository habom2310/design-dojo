/* launch-checklist: share previews, focus ring, no sideways scroll, urgency in words, the 17-point pass */
{
const { $, $$, icon } = DD;
const flip = (el, sel, opts, val, label) => { const b = $(el, sel); $(el, '.seg-slot').replaceWith(DD.seg(opts, val, v => b.dataset.v = v, label)); };
const PASS = [
  ['Each section starts on one or two left edges, not five.', 'visual-polish-details'],
  ['Real title, description and preview image when the link is shared.', 'launch-checklist'],
  ['Animations run smoothly; video loops are 24 fps or more.', 'motion-principles'],
  ['All greys come from one hue.', 'color-and-palettes'],
  ['No button label wraps onto two lines.', 'visual-polish-details'],
  ['Gradient fades and scrims have no hard line.', 'color-and-palettes'],
  ['Codes, keys and IDs use slashed zeros.', 'visual-polish-details'],
  ['Overlapping items fade as a group.', 'motion-principles'],
  ['Active highlights stick out; the text stays on its edge.', 'visual-polish-details'],
  ['Every colour, including success and error, comes from the design system.', 'color-and-palettes'],
  ['Tabbing shows a visible focus ring everywhere.', 'launch-checklist'],
  ['Nothing scrolls sideways at 320px.', 'launch-checklist'],
  ['No thin weights on small text.', 'visual-polish-details'],
  ['Urgent states are said in words and icons, not only in red.', 'launch-checklist'],
  ['Full-screen heroes use 100svh.', 'visual-polish-details'],
  ['Shadows on coloured surfaces are tinted, not grey.', 'color-and-palettes'],
  ['Quote marks hang outside the text edge.', 'visual-polish-details'],
];

DD.skill({
  slug: 'launch-checklist',
  name: 'Launch checklist',
  group: 'Pages',
  tagline: 'The last pass before a site goes public.',
  blurb: 'Most of what makes a quickly built site look generated is a dozen small misses, each with a one-line fix: real share previews, a visible focus ring, nothing scrolling sideways on a phone, urgency said in words, and a 17-point pass that links back to the skill with each fix.',
  css: `
  .lc-share { width: 100%; max-width: 300px; display: grid; gap: 6px; }
  .lc-bubble { align-self: end; justify-self: end; background: oklch(62% .17 250); color: white; border-radius: 18px 18px 4px 18px; padding: 8px 12px; font-size: 14px; }
  .lc-card { border-radius: 16px; overflow: hidden; background: var(--surface-2); border: 1px solid var(--line); }
  .lc-card .img { aspect-ratio: 1200 / 630; display: grid; place-items: center; }
  .lc-card .meta { padding: 10px 12px; display: grid; gap: 2px; }
  .lc-card b { font-size: 14px; } .lc-card span { font-size: 12px; color: var(--ink-2); }
  .lc-share[data-v=default] .img { background: var(--line); color: var(--ink-2); font-size: 12px; }
  .lc-share[data-v=real] .img { background: radial-gradient(120% 70% at 50% 100%, oklch(80% .12 60), transparent 60%), linear-gradient(to bottom in oklch, oklch(35% .08 250), oklch(70% .1 60)); color: white; font: 700 24px/1 var(--font); letter-spacing: -0.02em; }
  .lc-focus { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .lc-focus button { min-height: 44px; padding: 0 16px; border-radius: 12px; border: 0; background: var(--surface-2); font-weight: 500; font-size: 14px; color: var(--ink); }
  .lc-focus[data-v=none] button:focus, .lc-focus[data-v=none] button:focus-visible { outline: none; }
  .lc-focus[data-v=ring] button:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  .lc-phone { width: 200px; height: 240px; border: 6px solid var(--ink); border-radius: 26px; overflow: auto; background: var(--surface-2); padding: 12px; font-size: 12px; line-height: 1.5; }
  .lc-phone p { margin: 0 0 8px; } .lc-phone pre { margin: 0; font: 11px/1.4 var(--mono); background: var(--surface); padding: 6px; border-radius: 6px; }
  .lc-phone img, .lc-phone .wide { display: block; width: 320px; height: 50px; border-radius: 6px; background: linear-gradient(90deg, oklch(75% .12 200), oklch(70% .14 300)); margin-bottom: 8px; }
  .lc-phone[data-v=fixed] p { overflow-wrap: anywhere; } .lc-phone[data-v=fixed] .wide { max-width: 100%; } .lc-phone[data-v=fixed] pre { overflow-x: auto; }
  .lc-bill { width: 100%; max-width: 280px; background: var(--surface-2); border-radius: 16px; padding: 14px; display: grid; gap: 10px; }
  .lc-bill .row { display: flex; justify-content: space-between; align-items: center; font-size: 14px; }
  .lc-bill .st { display: inline-flex; gap: 6px; align-items: center; font-weight: 600; font-size: 13px; color: var(--danger); }
  .lc-bill .st svg { width: 16px; height: 16px; }
  .lc-bill button { min-height: 44px; border-radius: 12px; border: 0; font-weight: 600; font-size: 14px; }
  .lc-bill[data-v=colour] .st svg, .lc-bill[data-v=colour] .words { display: none; } .lc-bill[data-v=words] .plain { display: none; }
  .lc-bill[data-v=colour] button { background: var(--surface); color: var(--ink); } .lc-bill[data-v=words] button { background: var(--danger); color: white; }
  .lc-pass { list-style: none; margin: 0; padding: 0; width: 100%; max-width: 620px; display: grid; gap: 2px; counter-reset: p; }
  .lc-pass li { counter-increment: p; }
  .lc-pass label { display: grid; grid-template-columns: 28px 22px 1fr; gap: 8px; align-items: start; padding: 8px 10px; border-radius: 10px; font-size: 14px; line-height: 1.45; cursor: pointer; min-height: 44px; }
  .lc-pass label:hover { background: var(--surface-2); }
  .lc-pass label::before { content: counter(p); font: 600 12px/1.9 var(--mono); color: var(--ink-2); text-align: right; }
  .lc-pass input { width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--success); }
  .lc-pass input:checked + span { color: var(--ink-2); text-decoration: line-through; text-decoration-color: var(--line); }
  .lc-pass a { color: var(--accent); font-size: 12px; font-weight: 600; text-decoration: none; margin-left: 6px; white-space: nowrap; }
  .lc-score { font: 600 13px/1 var(--mono); color: var(--ink-2); }
  `,
  demos: [
    {
      t: 'Share previews',
      n: 'Paste a link in a group chat. Without tags you get the framework\'s default title and a grey box; with a real title, description and a <b>1200 by 630</b> image it looks like a product.',
      h: `<div class="stack-v"><div class="lc-share" data-v="real"><span class="lc-bubble">have you seen this place?</span><div class="lc-card"><div class="img"><span class="if-real">Marée</span></div><div class="meta"><b class="ti">Marée: rooms by the sea</b><span class="de">Twelve rooms, every one facing the sea.</span><span>maree.example</span></div></div></div><span class="seg-slot"></span></div>`,
      i(el) {
        const s = $(el, '.lc-share'), ti = $(el, '.ti'), de = $(el, '.de'), im = $(el, '.if-real');
        $(el, '.seg-slot').replaceWith(DD.seg([['real', 'With tags'], ['default', 'Starter defaults']], 'real', v => { s.dataset.v = v; const r = v === 'real'; ti.textContent = r ? 'Marée: rooms by the sea' : 'Create Next App'; de.textContent = r ? 'Twelve rooms, every one facing the sea.' : 'Generated by create next app'; im.textContent = r ? 'Marée' : 'No image'; }, 'Preview'));
      },
    },
    {
      t: 'Keep the focus ring',
      n: 'With a keyboard, press Tab through the buttons. A global <code>outline: none</code> leaves you <b>no idea where you are</b>. Style <code>:focus-visible</code> instead so it shows for keys but not taps.',
      h: `<div class="stack-v"><div class="lc-focus" data-v="ring"><button type="button">Back</button><button type="button">Save draft</button><button type="button">Publish</button></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.lc-focus', [['ring', ':focus-visible ring'], ['none', 'outline: none']], 'ring', 'Focus'); },
    },
    {
      t: 'Nothing scrolls sideways',
      n: 'One long URL, a wide image or a code line makes the whole phone page wiggle. Wrap long strings, cap media at <b>100%</b> and let code scroll in its own box. Try scrolling the phone sideways.',
      h: `<div class="stack-v"><div class="lc-phone" data-v="broken"><p>Read the full guide at https://example.com/guides/launching-your-first-site-without-surprises</p><span class="wide"></span><pre>npm create site@latest -- --template minimal</pre></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.lc-phone', [['broken', 'Before'], ['fixed', 'Fixed']], 'broken', 'Page'); },
    },
    {
      t: 'Say urgency in words',
      n: 'Red alone doesn\'t say late to someone who can\'t see red, or anyone in sunlight. Say <b>"Past due since Aug 9"</b> with an icon, and make the button match the urgency.',
      h: `<div class="stack-v"><div class="lc-bill" data-v="words"><div class="row"><span>Phone bill</span><b>£24.00</b></div><span class="st">${icon.alert}<span class="words">Past due since Aug 9</span><span class="plain">Due Aug 9</span></span><button type="button"><span class="words">Pay now</span><span class="plain">Pay</span></button></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.lc-bill', [['words', 'Words and icon'], ['colour', 'Red only']], 'words', 'Status'); },
    },
    {
      wide: true,
      t: 'The 17-point pre-publish pass',
      n: 'Run every item over each page. Each one links to the skill with the fix and its demo. Ticks are not saved anywhere.',
      h: `<div class="stack-v"><ol class="lc-pass">${PASS.map(([t, s], i) => `<li><label><input type="checkbox"><span>${t}<a href="#${s}">${s === 'launch-checklist' ? 'above' : s.replace(/-/g, ' ')}</a></span></label></li>`).join('')}</ol><span class="lc-score">0 of 17 checked</span></div>`,
      i(el) {
        const out = $(el, '.lc-score');
        $(el, '.lc-pass').addEventListener('change', () => { out.textContent = `${$$(el, '.lc-pass input:checked').length} of 17 checked`; });
        $$(el, '.lc-pass a').forEach(a => { if (a.getAttribute('href') === '#launch-checklist') a.onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: DD.reduce() ? 'auto' : 'smooth' }); }; });
      },
    },
  ],
});
}
