/* ux-laws: closure, figure-ground, banner blindness, Parkinson's law, connectedness, choice overload, proximity */
{
const { $, $$, icon } = DD;
const flip = (el, sel, opts, val, label) => { const b = $(el, sel); $(el, '.seg-slot').replaceWith(DD.seg(opts, val, v => b.dataset.v = v, label)); };

DD.skill({
  slug: 'ux-laws',
  name: 'UX laws',
  group: 'Principles',
  tagline: 'How people see a screen before they read it.',
  blurb: 'Seven laws of perception and behaviour turned into layout rules: let the next card peek, dim what is behind the focus, keep important things from looking like ads, fill in what you already know, join the steps of a flow, show fewer options up front, and space by group.',
  css: `
  .ux-peek { width: 100%; max-width: 330px; display: grid; grid-auto-flow: column; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none; padding: 2px 0; }
  .ux-peek::-webkit-scrollbar { display: none; }
  .ux-peek[data-v=peek] { grid-auto-columns: 75%; }
  .ux-peek[data-v=fit] { grid-auto-columns: calc((100% - 12px) / 2); }
  .ux-peek span { scroll-snap-align: start; height: 130px; border-radius: 16px; background: linear-gradient(160deg in oklch, oklch(78% .12 var(--h)), oklch(58% .15 calc(var(--h) + 40))); display: grid; align-content: end; padding: 12px; color: white; font-weight: 600; }
  .ux-fg { position: relative; width: 100%; max-width: 300px; border-radius: 18px; overflow: hidden; background: var(--surface-2); padding: 16px; display: grid; gap: 8px; min-height: 210px; }
  .ux-fg p { margin: 0; font-size: 14px; } .ux-fg h5 { margin: 0; font-size: 18px; }
  .ux-fg .scrim { position: absolute; inset: 0; background: rgb(0 0 0 / var(--a)); transition: background 250ms; }
  .ux-fg .dlg { position: absolute; left: 24px; right: 24px; top: 50%; translate: 0 -50%; background: var(--surface-3); border-radius: 16px; padding: 16px; box-shadow: var(--shadow-3); display: grid; gap: 10px; }
  .ux-fg .dlg b { font-size: 16px; } .ux-fg .dlg span { font-size: 13px; color: var(--ink-2); }
  .ux-fg .dlg div { display: flex; gap: 8px; justify-content: end; }
  .ux-fg .dlg div i { font-style: normal; font-size: 13px; font-weight: 600; padding: 8px 12px; border-radius: 10px; background: var(--surface); }
  .ux-fg .dlg div i:last-child { background: var(--danger); color: white; }
  .ux-bb { width: 100%; max-width: 300px; background: var(--surface-2); border-radius: 18px; padding: 14px; display: grid; gap: 10px; }
  .ux-bb .row { display: flex; justify-content: space-between; font-size: 14px; }
  .ux-bb .ad { background: linear-gradient(90deg, oklch(70% .25 0), oklch(75% .2 60)); color: white; font-weight: 800; text-transform: uppercase; font-size: 13px; text-align: center; padding: 12px; border-radius: 6px; animation: bb-pulse 1.2s ease-in-out infinite alternate; letter-spacing: .03em; }
  @keyframes bb-pulse { to { filter: brightness(1.15); } }
  .ux-bb .note { display: flex; gap: 8px; align-items: start; font-size: 13px; color: var(--ink); background: var(--accent-soft); border-radius: 10px; padding: 8px 10px; }
  .ux-bb .note svg { width: 16px; height: 16px; flex: none; margin-top: 1px; color: var(--accent); }
  .ux-bb[data-v=ad] .note, .ux-bb[data-v=content] .ad { display: none; }
  .ux-bb .go { background: var(--ink); color: var(--bg); text-align: center; border-radius: 12px; padding: 12px; font-weight: 600; font-size: 14px; }
  .ux-auto { width: 100%; max-width: 280px; display: grid; gap: 10px; }
  .ux-auto label { display: grid; gap: 4px; font-size: 13px; font-weight: 500; }
  .ux-auto input { min-height: 44px; font-size: 16px; border-radius: 8px; border: 1px solid var(--field-border); padding-inline: 12px; background: var(--surface-2); color: var(--ink); font-family: inherit; transition: background 300ms; }
  .ux-auto input.filled { background: color-mix(in oklab, var(--focus) 10%, var(--surface-2)); }
  .ux-auto .count { font: 600 13px/1 var(--mono); color: var(--ink-2); text-align: center; }
  .ux-step { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); width: 100%; max-width: 320px; counter-reset: s; }
  .ux-step li { position: relative; display: grid; justify-items: center; gap: 6px; font-size: 12px; color: var(--ink-2); counter-increment: s; }
  .ux-step li::before { content: counter(s); width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-2); border: 2px solid var(--line); font-weight: 700; font-size: 12px; position: relative; z-index: 1; transition: background 200ms, border-color 200ms; }
  .ux-step li::after { content: ""; position: absolute; top: 13px; left: 50%; width: 100%; height: 2px; background: var(--line); }
  .ux-step li:last-child::after { display: none; }
  .ux-step li[data-s=done]::before { content: "✓"; background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
  .ux-step li[data-s=done]::after { background: var(--accent); }
  .ux-step li[aria-current]::before { border-color: var(--accent); color: var(--ink); }
  .ux-step li[aria-current] { color: var(--ink); font-weight: 600; }
  .ux-step[data-v=dots] li::after { display: none; }
  .ux-plans { width: 100%; max-width: 330px; display: grid; gap: 8px; }
  .ux-plans .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .ux-plans[data-v=many] .grid { grid-template-columns: repeat(4, 1fr); }
  .ux-plans .p { border: 1.5px solid var(--line); border-radius: 12px; padding: 8px 6px; text-align: center; font-size: 12px; background: var(--surface-2); display: grid; gap: 2px; }
  .ux-plans .p b { font-size: 15px; } .ux-plans .p.rec { border-color: var(--accent); }
  .ux-plans .p.rec small { color: var(--accent); font-weight: 700; font-size: 10px; }
  .ux-plans[data-v=few] .p.extra { display: none; }
  .ux-plans[data-v=many] .p.rec small, .ux-plans[data-v=many] details { display: none; }
  .ux-plans[data-v=many] .p.rec { border-color: var(--line); }
  .ux-plans details { font-size: 13px; } .ux-plans summary { cursor: pointer; color: var(--ink-2); min-height: 32px; display: flex; align-items: center; justify-content: center; }
  .ux-prox { width: 100%; max-width: 260px; background: oklch(25% .05 300); color: oklch(96% .02 80); border-radius: 18px; padding: 20px; display: grid; }
  .ux-prox .g { display: grid; gap: var(--in); } .ux-prox { gap: var(--out); }
  .ux-prox b { font-size: 20px; line-height: 1.1; } .ux-prox span { font-size: 14px; opacity: .8; }
  .ux-prox[data-v=grouped] { --in: 4px; --out: 22px; } .ux-prox[data-v=even] { --in: 10px; --out: 10px; }
  `,
  demos: [
    {
      t: 'Closure: let the next card peek',
      n: 'When the row ends exactly on a card edge it says "nothing more here". With cards at <b>75% width</b> about a third of the next one shows and says "swipe for more".',
      h: `<div class="stack-v"><div class="ux-peek" data-v="peek">${['Kyoto', 'Lisbon', 'Oslo', 'Lima', 'Hanoi'].map((t, i) => `<span style="--h:${i * 60 + 20}">${t}</span>`).join('')}</div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-peek', [['peek', 'Next card peeks'], ['fit', 'Ends on an edge']], 'peek', 'Row'); },
    },
    {
      t: 'Figure-ground: dim what\'s behind',
      n: 'A scrim at <b>68% black</b> takes the page text from about 17:1 down to about 2.5:1: still visible, but plainly behind the dialog. At 20% the page competes with it.',
      h: `<div class="stack-v"><div class="ux-fg" style="--a:0.68"><h5>Project Atlas</h5><p>Six tasks due this week. Mira left two comments on the launch plan and the design review moved to Thursday.</p><p>Budget: £12,400 of £15,000 used.</p><div class="scrim"></div><div class="dlg"><b>Delete this project?</b><span>Its six tasks go too.</span><div><i>Cancel</i><i>Delete</i></div></div></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.ux-fg'); $(el, '.seg-slot').replaceWith(DD.seg([['0.68', '68%'], ['0.2', '20%'], ['0', 'None']], '0.68', v => b.style.setProperty('--a', v), 'Scrim')); },
    },
    {
      t: 'Banner blindness',
      n: 'People skip anything shaped like an ad: a loud, animated strip. Put the message <b>next to what it affects</b>, in the page\'s own style.',
      h: `<div class="stack-v"><div class="ux-bb" data-v="content"><div class="ad">Order by 2pm for next-day delivery!</div><div class="row"><span>Linen shirt, size M</span><span>£48</span></div><div class="row"><span>Delivery</span><span>£4</span></div><div class="note">${icon.alert}<span>Order by 2pm today and it arrives tomorrow.</span></div><div class="go">Checkout</div></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-bb', [['content', 'Looks like content'], ['ad', 'Looks like an ad']], 'content', 'Message'); },
    },
    {
      t: 'Parkinson\'s law: fill in what you know',
      n: 'Never ask for what the account or device already knows. The same form drops from about <b>30 keystrokes to 7</b>. These are sample details, not yours.',
      h: `<div class="stack-v"><form class="ux-auto" autocomplete="off" onsubmit="return false"><label>Email<input type="email" data-v="sam@example.com"></label><label>Name<input type="text" data-v="Sam Rivera"></label><label>Postcode<input type="text" inputmode="numeric" data-v="EC1V 9BX"></label><label>Code from text message<input type="text" inputmode="numeric"></label><p class="count">About 30 keystrokes</p></form><span class="seg-slot"></span></div>`,
      i(el) {
        const ins = $$(el, 'input[data-v]'), c = $(el, '.count');
        $(el, '.seg-slot').replaceWith(DD.seg([['ask', 'Ask everything'], ['fill', 'Fill what\'s known']], 'ask', v => {
          ins.forEach((n, i) => { n.value = v === 'fill' ? n.dataset.v : ''; n.classList.toggle('filled', v === 'fill'); });
          c.textContent = v === 'fill' ? 'About 7 keystrokes: just the code' : 'About 30 keystrokes';
        }, 'Form'));
      },
    },
    {
      t: 'Connectedness: join the steps',
      n: 'A line joining the steps makes them <b>one journey</b>; the filled part shows how far you are. Loose dots read as separate screens.',
      h: `<div class="stack-v"><ol class="ux-step" data-v="line"><li data-s="done">Cart</li><li data-s="done">Delivery</li><li aria-current="step">Payment</li><li>Review</li></ol><div class="ctl-row"><button class="btn quiet small" type="button">Next step</button><span class="seg-slot"></span></div></div>`,
      i(el) {
        const lis = $$(el, '.ux-step li'); let cur = 2;
        const draw = () => lis.forEach((li, i) => { li.dataset.s = i < cur ? 'done' : ''; li.toggleAttribute('aria-current', i === cur); if (i === cur) li.setAttribute('aria-current', 'step'); });
        $(el, '.btn').onclick = () => { cur = (cur + 1) % 5; draw(); };
        flip(el, '.ux-step', [['line', 'Joined'], ['dots', 'Loose dots']], 'line', 'Steps');
      },
    },
    {
      t: 'Choice overload: three up front',
      n: 'Lead with three plans, mark one as <b>recommended</b>, and put the rest behind "Compare all". Eight at once makes choosing harder.',
      h: `<div class="stack-v"><div class="ux-plans" data-v="few"><div class="grid">${[['Starter', '£0'], ['Pro', '£9', 1], ['Team', '£24'], ['Solo+', '£5', 0, 1], ['Studio', '£39', 0, 1], ['Edu', '£3', 0, 1], ['Agency', '£79', 0, 1], ['Max', '£120', 0, 1]].map(([n, p, r, x]) => `<div class="p${r ? ' rec' : ''}${x ? ' extra' : ''}">${r ? '<small>RECOMMENDED</small>' : ''}<span>${n}</span><b>${p}</b></div>`).join('')}</div><details><summary>Compare all 8 plans</summary><p style="margin:6px 0 0;color:var(--ink-2)">The full table would open here.</p></details></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-plans', [['few', 'Three + more'], ['many', 'All eight']], 'few', 'Plans'); },
    },
    {
      t: 'Proximity: space by group',
      n: 'Tight inside a group, at least <b>2x the gap</b> between groups. With even gaps the poster reads as one long list.',
      h: `<div class="stack-v"><article class="ux-prox" data-v="grouped"><div class="g"><b>Nova Twins</b><b>The Big Moon</b></div><div class="g"><span>Saturday 14 March</span><span>Doors 7pm</span></div><div class="g"><span>The Roundhouse</span><span>Chalk Farm Road, London</span></div></article><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-prox', [['grouped', 'Grouped'], ['even', 'Even gaps']], 'grouped', 'Spacing'); },
    },
  ],
});
}
