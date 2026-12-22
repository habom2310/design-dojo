/* visual-polish-details: the small things that make a screen look finished */
{
const { $, $$, icon } = DD;
const flip = (el, sel, opts, val, label, attr = 'v') => { const b = $(el, sel); $(el, '.seg-slot').replaceWith(DD.seg(opts, val, v => b.dataset[attr] = v, label)); };

DD.skill({
  slug: 'visual-polish-details',
  name: 'Visual polish details',
  group: 'Polish',
  tagline: 'The last 5% that makes a screen look finished.',
  blurb: 'Concentric corners, masked scroll edges, highlights that bleed past the text, hanging quotes, optical centring, tight tracking on big type, frosted bars, squircle corners, balanced headlines and 44 px hit areas. Each one is small; together they decide whether a screen looks designed.',
  css: `
  .vp-conc { background: oklch(60% .14 250); padding: var(--p); border-radius: var(--outer); width: 220px; transition: border-radius 200ms, padding 200ms; }
  .vp-conc div { background: var(--surface-2); height: 110px; border-radius: var(--inner); display: grid; place-items: center; font: 600 13px/1.4 var(--mono); text-align: center; transition: border-radius 200ms; }
  .vp-mask { width: 100%; max-width: 320px; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 4px 0; }
  .vp-mask::-webkit-scrollbar { display: none; }
  .vp-mask span { flex: none; padding: 10px 16px; border-radius: 999px; background: var(--surface); font-size: 14px; font-weight: 500; }
  .vp-mask[data-v=mask] { mask-image: linear-gradient(to right, transparent, #000 24px, #000 calc(100% - 24px), transparent); }
  .vp-nav { width: 240px; background: var(--surface); border-radius: 16px; padding: 12px 16px; display: grid; gap: 2px; position: relative; }
  .vp-nav::before { content: ""; position: absolute; top: 0; bottom: 0; left: 16px; border-left: 1px dashed var(--accent); opacity: .5; }
  .vp-nav a { display: flex; gap: 10px; align-items: center; padding: 8px 0; border-radius: 10px; font-size: 14px; color: var(--ink); text-decoration: none; }
  .vp-nav a i { width: 16px; height: 16px; border-radius: 4px; background: var(--ink-2); opacity: .5; flex: none; }
  .vp-nav a[aria-current] { background: var(--accent-soft); }
  .vp-nav[data-v=bleed] a { padding-inline: 10px; margin-inline: -10px; }
  .vp-nav[data-v=inside] a[aria-current] { padding-inline: 10px; }
  .vp-quote { width: 100%; max-width: 300px; position: relative; padding-left: 0; }
  .vp-quote::before { content: ""; position: absolute; top: -8px; bottom: -8px; left: 0; border-left: 1px dashed var(--accent); opacity: .5; }
  .vp-quote p { margin: 0 0 10px; font-size: 14px; color: var(--ink-2); }
  .vp-quote blockquote { margin: 0; font-size: 21px; line-height: 1.3; font-weight: 600; letter-spacing: -0.01em; }
  .vp-quote[data-v=hang] blockquote { text-indent: -0.42em; }
  .vp-btns { display: flex; gap: 8px; width: var(--w, 260px); max-width: 100%; }
  .vp-btns button { flex: 1; border: 0; border-radius: 12px; min-height: 44px; padding: 8px 12px; font-weight: 600; font-size: 14px; background: var(--ink); color: var(--bg); }
  .vp-btns button + button { background: var(--surface-2); color: var(--ink); }
  .vp-btns[data-v=nowrap] button { white-space: nowrap; flex: 0 1 auto; }
  .vp-btns[data-v=nowrap] { flex-wrap: wrap; }
  @font-face { font-family: "DD Inter Full"; font-weight: 100 900; font-display: swap; src: url("https://rsms.me/inter/font-files/InterVariable.woff2?v=4.1") format("woff2"); }
  .vp-zero { display: grid; gap: 10px; font-family: "DD Inter Full", "Inter", var(--font); font-size: 22px; font-weight: 500; }
  .vp-zero div { display: grid; gap: 2px; } .vp-zero small { font: 500 11px/1 var(--font); color: var(--ink-2); }
  .vp-zero .on { font-feature-settings: "zero" 1; }
  .vp-wt { width: 100%; max-width: 330px; background: var(--surface); border-radius: 16px; padding: 12px; display: grid; gap: 10px; }
  .vp-wt nav { display: grid; gap: 2px; background: var(--surface-2); border-radius: 10px; padding: 6px; }
  .vp-wt nav span { font-size: 13px; padding: 5px 8px; border-radius: 6px; color: var(--ink-2); }
  .vp-wt nav span.on { background: var(--accent-soft); color: var(--ink); }
  .vp-wt > div > * { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin: 0; }
  .vp-wt h4 { font-size: 25px; line-height: 1.2; } .vp-wt h5 { font-size: 20px; line-height: 1.2; margin-top: 4px; } .vp-wt p { font-size: 14px; line-height: 1.5; }
  .vp-wt code.w { font: 500 11px/1 var(--mono); color: var(--ink-2); background: var(--surface-2); border-radius: 6px; padding: 3px 5px; flex: none; }
  .vp-wt pre { margin: 0; font: 400 12px/1.4 var(--mono); background: var(--surface-2); border-radius: 8px; padding: 8px; }
  .vp-wt [data-w] { transition: font-weight 200ms; }
  .vp-thin { display: grid; gap: 14px; width: 100%; max-width: 300px; }
  .vp-thin p { margin: 0; font-size: 12px; line-height: 1.5; color: var(--ink-2); }
  .vp-thin small { display: block; font-size: 11px; color: var(--ink); font-weight: 600; margin-bottom: 2px; }
  .vp-play { display: flex; gap: 24px; }
  .vp-play div { display: grid; gap: 6px; justify-items: center; font-size: 12px; color: var(--ink-2); }
  .vp-play button { width: 72px; height: 72px; border-radius: 50%; border: 0; background: var(--ink); color: var(--bg); display: grid; place-items: center; position: relative; }
  .vp-play.guides button::after { content: ""; position: absolute; inset: 50% 0 auto; border-top: 1px dashed var(--accent); } .vp-play.guides button::before { content: ""; position: absolute; inset: 0 50% 0 auto; border-left: 1px dashed var(--accent); }
  .vp-play .nudge svg { translate: 8% 0; }
  .vp-track { width: 100%; max-width: 330px; font-size: 44px; font-weight: 700; line-height: 1.02; margin: 0; transition: letter-spacing 200ms; }
  .vp-track[data-v=tight] { letter-spacing: -0.035em; }
  .vp-frost { position: relative; width: 100%; max-width: 300px; height: 220px; border-radius: 22px; overflow: hidden; background: var(--surface-2); }
  .vp-frost .feed { height: 100%; overflow-y: auto; padding: 10px 10px 70px; display: grid; gap: 8px; }
  .vp-frost .feed span { height: 70px; border-radius: 12px; background: linear-gradient(135deg in oklch, oklch(75% .15 var(--h)), oklch(55% .17 calc(var(--h) + 60))); }
  .vp-frost nav { position: absolute; inset: auto 0 0 0; height: 58px; display: flex; justify-content: space-around; align-items: center; font-size: 12px; font-weight: 600; border-top: 1px solid var(--line); }
  :root[data-view=web] .vp-frost { max-width: 480px; }
  :root[data-view=web] .vp-frost nav { inset: 0 0 auto 0; height: 48px; justify-content: start; gap: 24px; padding-inline: 20px; border-top: 0; border-bottom: 1px solid var(--line); }
  :root[data-view=web] .vp-frost .feed { padding: 58px 10px 10px; grid-template-columns: 1fr 1fr; }
  .vp-frost[data-v=frost] nav { background: light-dark(oklch(99% 0 0 / 0.72), oklch(25% 0.01 265 / 0.72)); backdrop-filter: blur(30px) saturate(180%); -webkit-backdrop-filter: blur(30px) saturate(180%); }
  .vp-frost[data-v=clear] nav { background: light-dark(oklch(99% 0 0 / 0.3), oklch(25% 0.01 265 / 0.3)); }
  .vp-frost[data-v=solid] nav { background: var(--surface-3); }
  .vp-sq { display: flex; gap: 16px; }
  .vp-sq div { width: 120px; height: 120px; border-radius: 34px; background: linear-gradient(160deg, oklch(70% .16 300), oklch(55% .2 270)); display: grid; place-items: end center; padding-bottom: 8px; color: white; font-size: 11px; font-weight: 600; }
  @supports (corner-shape: squircle) { .vp-sq .sq { corner-shape: squircle; border-radius: 40px; } }
  .vp-wrap { width: 100%; max-width: 280px; display: grid; gap: 6px; }
  .vp-wrap h4 { margin: 0; font-size: 26px; line-height: 1.1; letter-spacing: -0.02em; resize: horizontal; }
  .vp-wrap p { margin: 0; font-size: 14px; color: var(--ink-2); }
  .vp-wrap[data-v=balance] h4 { text-wrap: balance; } .vp-wrap[data-v=balance] p { text-wrap: pretty; }
  .vp-hit { display: flex; gap: 4px; background: var(--surface); border-radius: 14px; padding: 4px; }
  .vp-hit button { border: 0; background: none; color: var(--ink); display: grid; place-items: center; position: relative; border-radius: 10px; }
  .vp-hit[data-v=small] button { width: 24px; height: 24px; margin: 10px; }
  .vp-hit[data-v=big] button { width: 44px; height: 44px; }
  .vp-hit button svg { width: 18px; height: 18px; }
  .vp-hit.show button { outline: 1px dashed var(--accent); }
  .vp-taps { font: 600 13px/1 var(--mono); color: var(--ink-2); }
  `,
  demos: [
    {
      key: 'concentric-radius', f: 'space',
      t: 'Concentric radius',
      n: 'The inner corner should be the outer corner <b>minus the padding</b>, so both curves share a centre. Drag the padding; "Same radius" shows the pinched look.',
      h: `<div class="stack-v"><div class="vp-conc" style="--p:12px;--outer:28px;--inner:16px"><div class="out">outer 28<br>inner 16</div></div><label class="lab" style="width:220px">Padding <b class="pv">12</b>px<input type="range" min="4" max="24" value="12"></label><span class="seg-slot"></span></div>`,
      i(el) {
        const c = $(el, '.vp-conc'), r = $(el, 'input'), pv = $(el, '.pv'), out = $(el, '.out'); let mode = 'conc';
        const draw = () => { const p = +r.value, inner = mode === 'conc' ? Math.max(28 - p, 4) : 28; pv.textContent = p; c.style.setProperty('--p', p + 'px'); c.style.setProperty('--inner', inner + 'px'); out.innerHTML = `outer 28<br>inner ${inner}`; };
        r.oninput = draw;
        $(el, '.seg-slot').replaceWith(DD.seg([['conc', 'Outer − padding'], ['same', 'Same radius']], 'conc', v => { mode = v; draw(); }, 'Inner radius'));
      },
    },
    {
      key: 'masked-edges', f: 'space',
      t: 'Masked edges on scrolling rows',
      n: 'A hard cut looks like a mistake. A <b>24 px mask</b> fades chips out at the edge and tells you the row scrolls.',
      h: `<div class="stack-v"><div class="vp-mask" data-v="mask">${['All', 'Design', 'Motion', 'Colour', 'Type', 'Layout', 'Forms', 'Gestures', 'Polish'].map(t => `<span>${t}</span>`).join('')}</div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.vp-mask', [['mask', 'Masked'], ['cut', 'Hard cut']], 'mask', 'Edges'); },
    },
    {
      key: 'optical-margins', f: 'space',
      t: 'Highlights stick out, text stays put',
      n: 'The selected pill <b>bleeds 10 px past the text</b> with a negative margin, so every label stays on the dashed line. Put the padding inside and the active label jumps sideways.',
      h: `<div class="stack-v"><nav class="vp-nav" data-v="bleed">${['Inbox', 'Drafts', 'Sent', 'Archive'].map((t, i) => `<a href="#" ${i === 1 ? 'aria-current="page"' : ''}><i></i>${t}</a>`).join('')}</nav><span class="seg-slot"></span></div>`,
      i(el) { $$(el, '.vp-nav a').forEach(a => a.onclick = e => { e.preventDefault(); $$(el, '.vp-nav a').forEach(x => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'page'); }); flip(el, '.vp-nav', [['bleed', 'Bleed out'], ['inside', 'Padding inside']], 'bleed', 'Highlight'); },
    },
    {
      key: 'hanging-quotes', f: 'space',
      t: 'Hang the quote marks',
      n: 'Pull the opening mark out by its own width so the first letter of every line sits on the <b>same edge</b> as the text above.',
      h: `<div class="stack-v"><div class="vp-quote" data-v="hang"><p>What customers say</p><blockquote>“We shipped the redesign in a week and nobody asked where anything went.”</blockquote></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.vp-quote', [['hang', 'Hung'], ['inside', 'Inside']], 'hang', 'Quote mark'); },
    },
    {
      key: 'one-line-buttons', f: 'space',
      t: 'Button labels stay on one line',
      n: 'Squeeze the row: a label that wraps to two lines looks broken. With <code>white-space: nowrap</code> the buttons <b>stack instead</b>.',
      h: `<div class="stack-v"><div class="vp-btns" data-v="nowrap" style="--w:260px"><button type="button">Continue to payment</button><button type="button">Save for later</button></div><label class="lab" style="width:100%;max-width:300px">Width<input type="range" min="180" max="340" value="260"></label><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.vp-btns'), r = $(el, 'input'); r.oninput = () => b.style.setProperty('--w', r.value + 'px'); flip(el, '.vp-btns', [['nowrap', 'One line'], ['wrap', 'Allowed to wrap']], 'nowrap', 'Labels'); },
    },
    {
      key: 'slashed-zeros', f: 'type',
      t: 'Slashed zeros in codes and IDs',
      n: 'In a booking code, O and 0 look alike. Turn on the font\'s <b>slashed zero</b> wherever people copy codes by eye.',
      h: `<div class="vp-zero"><div><small>Default</small><span>REF O0D-80O1</span></div><div><small>font-feature-settings: "zero"</small><span class="on">REF O0D-80O1</span></div></div>`,
      i() {},
    },
    {
      key: 'no-thin-text', f: 'type',
      t: 'No thin, small text',
      n: 'Light weights vanish at 12 px, especially on dark screens. Below 14 px stay at <b>regular weight or heavier</b>.',
      h: `<div class="vp-thin"><div><small>Weight 300 at 12px</small><p style="font-weight:300">Your trial ends on 4 January. We'll remind you three days before.</p></div><div><small>Weight 450 at 12px</small><p style="font-weight:450">Your trial ends on 4 January. We'll remind you three days before.</p></div></div>`,
      i() {},
    },
    {
      key: 'two-weights', f: 'type',
      t: 'Two weights',
      n: 'Mixing 500, 700, 800 and 900 makes every line shout. <b>400 for reading, 600 for emphasis</b> keeps the hierarchy, because size already does most of the work.',
      h: `<div class="stack-v"><div class="vp-wt"><nav><span data-w="400,400">Introduction</span><span class="on" data-w="800,600">Getting started</span><span data-w="500,400">Components</span><span data-w="500,400">Theming</span></nav><div><h4><span data-w="900,600">Getting started</span><code class="w"></code></h4><h5><span data-w="700,600">Install</span><code class="w"></code></h5><p><span data-w="400,400">Add the package, then wrap your app in the provider.</span><code class="w"></code></p></div><pre>$ npm install stackbook</pre></div><span class="seg-slot"></span></div>`,
      i(el) {
        const set = v => $$(el, '[data-w]').forEach(n => { const w = n.dataset.w.split(',')[v === 'two' ? 1 : 0]; n.style.fontWeight = w; const tag = n.nextElementSibling; if (tag && tag.tagName === 'CODE') tag.textContent = w; });
        $(el, '.seg-slot').replaceWith(DD.seg([['mix', 'Five weights'], ['two', '400 + 600']], 'two', set, 'Weights'));
        set('two');
      },
    },
    {
      key: 'optical-centre', f: 'space',
      t: 'Optical centre for the play icon',
      n: 'Centred by its box, the triangle looks pushed left because its mass sits near the flat side. Nudge it <b>8% towards the point</b>.',
      h: `<div class="stack-v"><div class="vp-play"><div><button type="button" aria-label="Play, box centred">${icon.play}</button>Box centre</div><div><button type="button" class="nudge" aria-label="Play, optical centre">${icon.play}</button>Optical centre</div></div><button class="btn quiet small" type="button" aria-pressed="false">Show centre lines</button></div>`,
      i(el) { const p = $(el, '.vp-play'), b = $(el, '.btn'); b.onclick = () => b.setAttribute('aria-pressed', String(p.classList.toggle('guides'))); },
    },
    {
      key: 'tight-headlines', f: 'type',
      t: 'Big type, tighter letter spacing',
      n: 'Fonts are spaced for body sizes. At 44 px the gaps look loose; about <b>−0.035em</b> pulls the headline together.',
      h: `<div class="stack-v"><p class="vp-track" data-v="tight">Money that moves when you do</p><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.vp-track', [['tight', '−0.035em'], ['default', 'Default']], 'tight', 'Tracking'); },
    },
    {
      key: 'frosted-bars', f: 'space',
      t: 'Frosted bars: blur, don\'t block',
      n: 'Scroll the feed. A solid bar cuts the screen off, a clear one is hard to read, and a <b>72% fill with 30 px blur</b> lets content glow through while the labels stay sharp.',
      h: `<div class="stack-v"><div class="vp-frost" data-v="frost"><div class="feed">${[20, 80, 140, 200, 260, 320, 40].map(h => `<span style="--h:${h}"></span>`).join('')}</div><nav><span>Home</span><span>Search</span><span>Library</span><span>You</span></nav></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.vp-frost', [['frost', 'Frosted'], ['clear', 'Clear'], ['solid', 'Solid']], 'frost', 'Bar'); },
    },
    {
      key: 'continuous-corners', f: 'space',
      t: 'Continuous corners',
      n: 'A normal corner is a quarter circle stuck on a straight line. A <b>squircle</b> ramps into the curve like an app icon. Uses <code>corner-shape</code> where the browser has it; elsewhere both look the same.',
      h: `<div class="vp-sq"><div>Circular</div><div class="sq">Squircle</div></div>`,
      i(el) { if (!CSS.supports('corner-shape', 'squircle')) $(el, '.sq').textContent = 'Not supported here'; },
    },
    {
      key: 'no-lonely-word', f: 'type',
      t: 'No lonely last word',
      n: '<code>text-wrap: balance</code> evens out headline lines, and <code>pretty</code> stops a paragraph ending on <b>one orphaned word</b>.',
      h: `<div class="stack-v"><div class="vp-wrap" data-v="balance"><h4>Your photos, sorted by the people in them</h4><p>Faces are grouped on your phone, never uploaded, and you can rename anyone at any time.</p></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.vp-wrap', [['balance', 'Balanced'], ['default', 'Default']], 'balance', 'Wrapping'); },
    },
    {
      key: 'hit-area', f: 'space',
      t: 'Small icons, 44 px hit areas',
      n: 'The icons can stay small, but each button should be <b>44 by 44</b>. Show the hit areas and try tapping between them.',
      h: `<div class="stack-v"><div class="vp-hit" data-v="big">${['heart', 'bell', 'copy', 'more'].map(k => `<button type="button" aria-label="${k}">${icon[k]}</button>`).join('')}</div><span class="vp-taps">Hits: 0 · Misses: 0</span><div class="ctl-row"><span class="seg-slot"></span><button class="btn quiet small" type="button" aria-pressed="false">Show hit areas</button></div></div>`,
      i(el) {
        const h = $(el, '.vp-hit'), out = $(el, '.vp-taps'), b = $(el, '.btn.quiet'); let hit = 0, miss = 0;
        h.addEventListener('click', e => { e.target.closest('button') ? hit++ : miss++; out.textContent = `Hits: ${hit} · Misses: ${miss}`; });
        b.onclick = () => b.setAttribute('aria-pressed', String(h.classList.toggle('show')));
        flip(el, '.vp-hit', [['big', '44 px'], ['small', '24 px']], 'big', 'Hit area');
      },
    },
  ],
});
}
