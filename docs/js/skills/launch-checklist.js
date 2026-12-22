/* launch-checklist: five tokens (wireframe to finished screen), share previews, focus ring, no sideways scroll, urgency in words, the 17-point pass */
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
  ['Every colour, gap, font size, radius and shadow comes from a token.', 'launch-checklist'],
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
  blurb: 'Most of what makes a quickly built site look generated is a dozen small misses, each with a one-line fix: five tokens that turn a grey wireframe into a finished screen, real share previews, a visible focus ring, nothing scrolling sideways on a phone, urgency said in words, and a 17-point pass that links back to the skill with each fix.',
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
  .lc-focus button { min-height: 44px; padding: 0 16px; border-radius: 12px; border: 0; background: var(--surface); font-weight: 500; font-size: 14px; color: var(--ink); }
  .lc-focus[data-v=none] button:focus, .lc-focus[data-v=none] button:focus-visible { outline: none; }
  .lc-focus[data-v=ring] button:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  .lc-phone { width: 200px; height: 240px; border: 6px solid var(--ink); border-radius: 26px; overflow: auto; background: var(--surface-2); padding: 12px; font-size: 12px; line-height: 1.5; }
  .lc-phone p { margin: 0 0 8px; } .lc-phone pre { margin: 0; font: 11px/1.4 var(--mono); background: var(--surface); padding: 6px; border-radius: 6px; }
  .lc-phone img, .lc-phone .wide { display: block; width: 320px; height: 50px; border-radius: 6px; background: linear-gradient(90deg, oklch(75% .12 200), oklch(70% .14 300)); margin-bottom: 8px; }
  .lc-phone[data-v=fixed] p { overflow-wrap: anywhere; } .lc-phone[data-v=fixed] .wide { max-width: 100%; } .lc-phone[data-v=fixed] pre { overflow-x: auto; }
  .lc-bill { width: 100%; max-width: 280px; background: var(--surface); border-radius: 16px; padding: 14px; display: grid; gap: 10px; }
  .lc-bill .row { display: flex; justify-content: space-between; align-items: center; font-size: 14px; }
  .lc-bill .st { display: inline-flex; gap: 6px; align-items: center; font-weight: 600; font-size: 13px; color: var(--danger); }
  .lc-bill .st svg { width: 16px; height: 16px; }
  .lc-bill button { min-height: 44px; border-radius: 12px; border: 0; font-weight: 600; font-size: 14px; }
  .lc-bill[data-v=colour] .st svg, .lc-bill[data-v=colour] .words { display: none; } .lc-bill[data-v=words] .plain { display: none; }
  .lc-bill[data-v=colour] button { background: var(--surface-2); color: var(--ink); } .lc-bill[data-v=words] button { background: var(--danger); color: white; }
  .lc-pass { list-style: none; margin: 0; padding: 0; width: 100%; max-width: 620px; display: grid; gap: 2px; counter-reset: p; }
  .lc-pass li { counter-increment: p; }
  .lc-pass label { display: grid; grid-template-columns: 28px 22px 1fr; gap: 8px; align-items: start; padding: 8px 10px; border-radius: 10px; font-size: 14px; line-height: 1.45; cursor: pointer; min-height: 44px; }
  .lc-pass label:hover { background: var(--surface); }
  .lc-pass label::before { content: counter(p); font: 600 12px/1.9 var(--mono); color: var(--ink-2); text-align: right; }
  .lc-pass input { width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--success); }
  .lc-pass input:checked + span { color: var(--ink-2); text-decoration: line-through; text-decoration-color: var(--line); }
  .lc-pass a { color: var(--accent); font-size: 12px; font-weight: 600; text-decoration: none; margin-left: 6px; white-space: nowrap; }
  .lc-score { font: 600 13px/1 var(--mono); color: var(--ink-2); }

  .lc-tk { --tk-bg: light-dark(oklch(96.5% 0.004 265), oklch(16% 0.008 265)); --tk-surface: light-dark(oklch(100% 0 0), oklch(21% 0.01 265));
    --tk-text: light-dark(oklch(22% 0.015 265), oklch(95% 0.006 265)); --tk-muted: light-dark(oklch(50% 0.012 265), oklch(72% 0.012 265));
    --tk-primary: var(--accent); --tk-on-primary: var(--on-accent); --tk-tint: var(--accent-soft);
    position: relative; width: 100%; max-width: 340px; padding: 20px 16px 44px; border-radius: 20px; background: var(--surface); }
  .lc-tk * { margin: 0; transition: none; }
  .lc-tk.anim * { transition: color .3s var(--ease-out), background-color .3s var(--ease-out), border-color .3s var(--ease-out), padding .3s var(--ease-out), gap .3s var(--ease-out), margin .3s var(--ease-out), font-size .3s var(--ease-out), border-radius .3s var(--ease-out), box-shadow .3s var(--ease-out); }
  /* step 0: the wireframe - greys, guessed gaps, sizes by eye, one radius everywhere, no depth */
  .tk-card { background: var(--surface-2); border: 1px solid var(--line); color: var(--ink-2); padding: 19px; border-radius: 14px; display: grid; }
  .tk-head { display: flex; align-items: center; gap: 13px; }
  .tk-av { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font: 600 13px/1 var(--font); background: var(--line); color: var(--ink-2); flex: none; }
  .tk-name { display: block; font-size: 15px; font-weight: 600; } .tk-role { display: block; font-size: 11px; }
  .tk-title { font-size: 22px; font-weight: 600; letter-spacing: -0.01em; margin-top: 13px; line-height: 1.2; }
  .tk-sub { font-size: 14px; margin-top: 5px; }
  .tk-rows { list-style: none; padding: 5px; margin-top: 13px; display: grid; gap: 5px; border: 1px solid var(--line); border-radius: 14px; }
  .tk-rows li { display: flex; justify-content: space-between; align-items: center; padding: 13px 19px; border: 1px solid var(--line); border-radius: 14px; font-size: 15px; font-weight: 500; }
  .tk-rows em { font-style: normal; font-size: 10px; font-weight: 600; padding: 3px 7px; border-radius: 5px; background: var(--line); color: var(--ink-2); }
  .tk-actions { display: flex; gap: 5px; margin-top: 19px; }
  .tk-actions button { flex: 1; min-height: 44px; padding: 0 13px; font: 600 13px/1 var(--font); border: 1px solid var(--line); background: transparent; color: var(--ink-2); border-radius: 14px; }
  .tk-actions .tk-pri { background: var(--line); }
  .tk-toast { display: none; position: absolute; left: 50%; bottom: 24px; translate: -50% 0; white-space: nowrap; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 999px; font: 600 var(--text-down-1)/1 var(--font); background: var(--tk-surface); color: var(--tk-text); }
  .tk-toast svg { width: 16px; height: 16px; color: var(--tk-primary); }
  /* 1. colour roles */
  .lc-tk.s1 { background: var(--tk-bg); }
  .lc-tk.s1 .tk-card { background: var(--tk-surface); border-color: transparent; color: var(--tk-text); }
  .lc-tk.s1 .tk-av { background: var(--tk-primary); color: var(--tk-on-primary); }
  .lc-tk.s1 .tk-role, .lc-tk.s1 .tk-sub { color: var(--tk-muted); }
  .lc-tk.s1 .tk-rows { background: var(--tk-bg); border-color: transparent; }
  .lc-tk.s1 .tk-rows li { background: var(--tk-surface); border-color: transparent; }
  .lc-tk.s1 .tk-rows em { background: var(--line); color: var(--tk-muted); }
  .lc-tk.s1 .tk-rows em.ok { background: var(--tk-tint); color: var(--tk-text); }
  .lc-tk.s1 .tk-actions button { border-color: transparent; color: var(--tk-muted); }
  .lc-tk.s1 .tk-actions .tk-pri { background: var(--tk-primary); color: var(--tk-on-primary); }
  /* 2. spacing on 4 */
  .lc-tk.s2 .tk-card { padding: var(--space-4); } .lc-tk.s2 .tk-head { gap: var(--space-3); }
  .lc-tk.s2 .tk-title { margin-top: var(--space-4); } .lc-tk.s2 .tk-sub { margin-top: var(--space-1); }
  .lc-tk.s2 .tk-rows { padding: var(--space-2); margin-top: var(--space-4); gap: var(--space-2); }
  .lc-tk.s2 .tk-rows li { padding: var(--space-3) var(--space-4); } .lc-tk.s2 .tk-rows em { padding: var(--space-1) var(--space-2); }
  .lc-tk.s2 .tk-actions { gap: var(--space-2); margin-top: var(--space-4); } .lc-tk.s2 .tk-actions button { padding: 0 var(--space-4); }
  /* 3. type scale */
  .lc-tk.s3 .tk-name, .lc-tk.s3 .tk-rows li, .lc-tk.s3 .tk-actions button { font-size: var(--text-base); }
  .lc-tk.s3 .tk-role, .lc-tk.s3 .tk-sub, .lc-tk.s3 .tk-av { font-size: var(--text-down-1); }
  .lc-tk.s3 .tk-title { font-size: var(--text-up-1); } .lc-tk.s3 .tk-rows em { font-size: var(--text-down-2); }
  /* 4. nested radius: inner 8, group 8 + 8 = 16, card 8 + 16 = 24 */
  .lc-tk.s4 .tk-rows li, .lc-tk.s4 .tk-actions button { border-radius: 8px; }
  .lc-tk.s4 .tk-rows { border-radius: 16px; } .lc-tk.s4 .tk-card { border-radius: 24px; } .lc-tk.s4 .tk-rows em { border-radius: 999px; }
  /* 5. two shadows: resting card, floating toast */
  .lc-tk.s5 .tk-card { box-shadow: var(--shadow-1); }
  .lc-tk.s5 .tk-toast { display: inline-flex; box-shadow: var(--shadow-3); animation: tk-toast .3s var(--ease-out) both; }
  @keyframes tk-toast { from { opacity: 0; transform: translateY(8px); } }
  @media (prefers-reduced-motion: reduce) { .lc-tk.anim * { transition: none; } .lc-tk.s5 .tk-toast { animation: none; } }
  .tk-step { font-size: 14px; font-weight: 600; text-align: center; }
  .tk-audit { font: 500 12px/1.5 var(--mono); color: var(--ink-2); text-align: center; max-width: 340px; }
  `,
  demos: [
    {
      wide: true,
      key: 'five-tokens', f: 'pages',
      t: 'Five tokens: grey wireframe to finished screen',
      n: 'Step through the five token sets. No element is added: <b>colour roles</b>, gaps on a <b>4px grid</b>, a <b>type scale</b>, <b>nested radius</b> (outer = inner + padding) and <b>two shadows</b> (resting card, floating toast). The line under the card runs the skill\'s console checks live on this card.',
      h: `<div class="stack-v"><div class="lc-tk"><div class="tk-card"><div class="tk-head"><span class="tk-av">JR</span><div><b class="tk-name">Jun Reyes</b><span class="tk-role">Product designer</span></div></div><h4 class="tk-title">Weekly report</h4><p class="tk-sub">9 tasks shipped, 2 waiting on review.</p><ul class="tk-rows"><li><span>Onboarding copy</span><em class="ok">Shipped</em></li><li><span>Settings page</span><em>In review</em></li><li><span>Empty states</span><em class="ok">Shipped</em></li></ul><div class="tk-actions"><button type="button" class="tk-pri">Send report</button><button type="button">Later</button></div></div><span class="tk-toast" role="status">${icon.check}Report sent</span></div><span class="tk-step" aria-live="polite"></span><span class="seg-slot"></span><span class="tk-audit"></span></div>`,
      i(el) {
        const box = $(el, '.lc-tk'), card = $(el, '.tk-card'), step = $(el, '.tk-step'), out = $(el, '.tk-audit');
        const NAMES = ['The wireframe: greys and guessed values', '1 of 5: colour roles', '2 of 5: spacing on a 4px grid', '3 of 5: type scale', '4 of 5: nested radius', '5 of 5: two shadows'];
        // The same checks as references/token-audit.md, scoped to this card.
        const audit = () => {
          const px = v => parseFloat(v) || 0;
          const els = [card, ...box.querySelectorAll('*')].filter(e => e.getBoundingClientRect().width > 0);
          let off = 0, bad = 0; const sizes = new Set(), shadows = new Set();
          const props = ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'row-gap', 'column-gap'];
          for (const e of els) {
            const cs = getComputedStyle(e);
            for (const p of props) { const v = Math.abs(px(cs.getPropertyValue(p))); if (v > 2 && Math.abs(v - Math.round(v / 4) * 4) > 0.5) off++; }
            if ([...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) sizes.add(Math.round(px(cs.fontSize) * 10) / 10);
            if (cs.boxShadow !== 'none') shadows.add(cs.boxShadow);
            const par = e.parentElement, rc = px(cs.borderTopLeftRadius);
            if (e !== card && par && rc > 0) {
              const rp = px(getComputedStyle(par).borderTopLeftRadius);
              if (rp > 0) {
                const a = par.getBoundingClientRect(), b = e.getBoundingClientRect(), gap = Math.max(b.left - a.left, b.top - a.top);
                if (gap >= 0 && gap <= rp && Math.abs(rc - Math.max(0, rp - gap)) > 2) bad++;
              }
            }
          }
          const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
          out.textContent = `Audit: ${n(off, 'gap', 'gaps')} off the grid · ${n(sizes.size, 'font size', 'font sizes')} · ${n(bad, 'radius mismatch', 'radius mismatches')} · ${n(shadows.size, 'shadow', 'shadows')}`;
        };
        let timer;
        const set = n => {
          box.classList.toggle('anim', !DD.reduce());
          for (let i = 1; i <= 5; i++) box.classList.toggle('s' + i, i <= n);
          step.textContent = NAMES[n];
          clearTimeout(timer); timer = setTimeout(audit, DD.reduce() ? 0 : 360);
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['0', 'Grey'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']], '0', v => set(+v), 'Tokens applied'));
        set(0);
      },
    },
    {
      key: 'share-preview', f: 'pages',
      t: 'Share previews',
      n: 'Paste a link in a group chat. Without tags you get the framework\'s default title and a grey box; with a real title, description and a <b>1200 by 630</b> image it looks like a product.',
      h: `<div class="stack-v"><div class="lc-share" data-v="real"><span class="lc-bubble">have you seen this place?</span><div class="lc-card"><div class="img"><span class="if-real">Marée</span></div><div class="meta"><b class="ti">Marée: rooms by the sea</b><span class="de">Twelve rooms, every one facing the sea.</span><span>maree.example</span></div></div></div><span class="seg-slot"></span></div>`,
      i(el) {
        const s = $(el, '.lc-share'), ti = $(el, '.ti'), de = $(el, '.de'), im = $(el, '.if-real');
        $(el, '.seg-slot').replaceWith(DD.seg([['real', 'With tags'], ['default', 'Starter defaults']], 'real', v => { s.dataset.v = v; const r = v === 'real'; ti.textContent = r ? 'Marée: rooms by the sea' : 'Create Next App'; de.textContent = r ? 'Twelve rooms, every one facing the sea.' : 'Generated by create next app'; im.textContent = r ? 'Marée' : 'No image'; }, 'Preview'));
      },
    },
    {
      key: 'keep-focus-ring', f: 'pages',
      t: 'Keep the focus ring',
      n: 'With a keyboard, press Tab through the buttons. A global <code>outline: none</code> leaves you <b>no idea where you are</b>. Style <code>:focus-visible</code> instead so it shows for keys but not taps.',
      h: `<div class="stack-v"><div class="lc-focus" data-v="ring"><button type="button">Back</button><button type="button">Save draft</button><button type="button">Publish</button></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.lc-focus', [['ring', ':focus-visible ring'], ['none', 'outline: none']], 'ring', 'Focus'); },
    },
    {
      key: 'no-side-scroll', f: 'pages',
      t: 'Nothing scrolls sideways',
      n: 'One long URL, a wide image or a code line makes the whole phone page wiggle. Wrap long strings, cap media at <b>100%</b> and let code scroll in its own box. Try scrolling the phone sideways.',
      h: `<div class="stack-v"><div class="lc-phone" data-v="broken"><p>Read the full guide at https://example.com/guides/launching-your-first-site-without-surprises</p><span class="wide"></span><pre>npm create site@latest -- --template minimal</pre></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.lc-phone', [['broken', 'Before'], ['fixed', 'Fixed']], 'broken', 'Page'); },
    },
    {
      key: 'urgency-in-words', f: 'pages',
      t: 'Say urgency in words',
      n: 'Red alone doesn\'t say late to someone who can\'t see red, or anyone in sunlight. Say <b>"Past due since Aug 9"</b> with an icon, and make the button match the urgency.',
      h: `<div class="stack-v"><div class="lc-bill" data-v="words"><div class="row"><span>Phone bill</span><b>£24.00</b></div><span class="st">${icon.alert}<span class="words">Past due since Aug 9</span><span class="plain">Due Aug 9</span></span><button type="button"><span class="words">Pay now</span><span class="plain">Pay</span></button></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.lc-bill', [['words', 'Words and icon'], ['colour', 'Red only']], 'words', 'Status'); },
    },
    {
      wide: true,
      key: 'pre-publish-pass', f: 'pages',
      t: 'The 17-point pre-publish pass',
      n: 'Run every item over each page. Each one links to the skill with the fix and its demo. Ticks are not saved anywhere.',
      h: `<div class="stack-v"><ol class="lc-pass">${PASS.map(([t, s], i) => `<li><label><input type="checkbox"><span>${t}<a data-site href="#${s}">${s === 'launch-checklist' ? 'above' : s.replace(/-/g, ' ')}</a></span></label></li>`).join('')}</ol><span class="lc-score">0 of 17 checked</span></div>`,
      i(el) {
        const out = $(el, '.lc-score');
        $(el, '.lc-pass').addEventListener('change', () => { out.textContent = `${$$(el, '.lc-pass input:checked').length} of 17 checked`; });
        $$(el, '.lc-pass a').forEach(a => { if (a.getAttribute('href') === '#launch-checklist') a.onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: DD.reduce() ? 'auto' : 'smooth' }); }; });
      },
    },
  ],
});
}
