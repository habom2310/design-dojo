/* ux-laws: closure, figure-ground, banner blindness, Parkinson's law, connectedness, choice overload, proximity, Hick's law */
{
const { $, $$, icon } = DD;
const flip = (el, sel, opts, val, label) => { const b = $(el, sel); $(el, '.seg-slot').replaceWith(DD.seg(opts, val, v => b.dataset.v = v, label)); };
const hp = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HI = {
  adjust: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  wand: '<path d="M4 20 14 10"/><path d="M15 4v3M18.5 5.5l-2 2M20 9h-3"/>',
  light: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  contrast: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  filters: '<path d="M12 4a8 8 0 1 0 0 16c1.2 0 1.6-.9 1.2-1.8-.5-1 .2-2.2 1.3-2.2H17a3 3 0 0 0 3-3c0-4.4-3.6-9-8-9z"/><circle cx="8" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/>',
  erase: '<path d="M8 20h12M5.5 14.5 14 6a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L11 19.5H8.5l-3-3a1.4 1.4 0 0 1 0-2z"/>',
  text: '<path d="M5 6V5h14v1M12 5v14M9 19h6"/>',
  crop: '<path d="M7 3v14h14"/><path d="M3 7h14v14"/>',
  markup: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
  sticker: '<path d="M5 4h14v9l-6 7H5z"/><path d="M13 20v-5a2 2 0 0 1 2-2h4"/>',
  rotate: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
  export: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
};
const HT = [['adjust', 'Adjust'], ['wand', 'Auto enhance'], ['light', 'Light'], ['contrast', 'Contrast'], ['filters', 'Filters'], ['erase', 'Erase'], ['text', 'Text'], ['crop', 'Crop'], ['markup', 'Markup'], ['sticker', 'Sticker'], ['rotate', 'Rotate'], ['export', 'Export']];
const HN = Object.fromEntries(HT);

DD.skill({
  slug: 'ux-laws',
  name: 'UX laws',
  group: 'Principles',
  tagline: 'How people see a screen before they read it.',
  blurb: 'Eight laws of perception and behaviour turned into layout rules: let the next card peek, dim what is behind the focus, keep important things from looking like ads, fill in what you already know, join the steps of a flow, show fewer options up front, space by group, and trim crowded toolbars.',
  css: `
  .ux-peek { width: 100%; max-width: 330px; display: grid; grid-auto-flow: column; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none; padding: 2px 0; }
  .ux-peek::-webkit-scrollbar { display: none; }
  .ux-peek[data-v=peek] { grid-auto-columns: 75%; }
  .ux-peek[data-v=fit] { grid-auto-columns: calc((100% - 12px) / 2); }
  .ux-peek span { scroll-snap-align: start; height: 130px; border-radius: 16px; background: linear-gradient(160deg in oklch, oklch(78% .12 var(--h)), oklch(58% .15 calc(var(--h) + 40))); display: grid; align-content: end; padding: 12px; color: white; font-weight: 600; }
  :root[data-view=web] .ux-peek { max-width: 520px; }
  :root[data-view=web] .ux-peek[data-v=peek] { grid-auto-columns: 38%; }
  :root[data-view=web] .ux-peek[data-v=fit] { grid-auto-columns: calc((100% - 24px) / 3); }
  .ux-fg { position: relative; width: 100%; max-width: 300px; border-radius: 18px; overflow: hidden; background: var(--surface); padding: 16px; display: grid; gap: 8px; min-height: 210px; }
  .ux-fg p { margin: 0; font-size: 14px; } .ux-fg h5 { margin: 0; font-size: 18px; }
  .ux-fg .scrim { position: absolute; inset: 0; background: rgb(0 0 0 / var(--a)); transition: background 250ms; }
  .ux-fg .dlg { position: absolute; left: 24px; right: 24px; top: 50%; translate: 0 -50%; background: var(--surface-3); border-radius: 16px; padding: 16px; box-shadow: var(--shadow-3); display: grid; gap: 10px; }
  .ux-fg .dlg b { font-size: 16px; } .ux-fg .dlg span { font-size: 13px; color: var(--ink-2); }
  .ux-fg .dlg div { display: flex; gap: 8px; justify-content: end; }
  .ux-fg .dlg div i { font-style: normal; font-size: 13px; font-weight: 600; padding: 8px 12px; border-radius: 10px; background: var(--surface); }
  .ux-fg .dlg div i:last-child { background: var(--danger); color: white; }
  :root[data-view=phone] .ux-fg { max-width: 343px; min-height: 340px; align-content: start; }
  :root[data-view=phone] .ux-fg .dlg { left: 8px; right: 8px; top: auto; bottom: 8px; translate: none; }
  :root[data-view=phone] .ux-fg .dlg div i { flex: 1; text-align: center; padding: 14px 12px; font-size: 15px; }
  :root[data-view=web] .ux-fg { max-width: 480px; min-height: 260px; }
  :root[data-view=web] .ux-fg .dlg { left: 80px; right: 80px; }
  .ux-bb { width: 100%; max-width: 300px; background: var(--surface); border-radius: 18px; padding: 14px; display: grid; gap: 10px; }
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
  :root[data-view=phone] .ux-plans[data-v=few] .grid { grid-template-columns: 1fr; gap: 8px; }
  :root[data-view=phone] .ux-plans[data-v=few] .p { grid-template-columns: 1fr auto; align-items: center; text-align: left; padding: 14px 16px; font-size: 15px; }
  :root[data-view=phone] .ux-plans[data-v=few] .p.rec small { grid-column: 1 / -1; }
  :root[data-view=web] .ux-plans { max-width: 520px; }
  :root[data-view=web] .ux-plans[data-v=few] .grid { gap: 12px; }
  :root[data-view=web] .ux-plans[data-v=few] .p { padding: 22px 14px; font-size: 14px; align-content: center; }
  :root[data-view=web] .ux-plans[data-v=few] .p b { font-size: 24px; }
  .ux-prox { width: 100%; max-width: 260px; background: oklch(25% .05 300); color: oklch(96% .02 80); border-radius: 18px; padding: 20px; display: grid; }
  .ux-prox .g { display: grid; gap: var(--in); } .ux-prox { gap: var(--out); }
  .ux-prox b { font-size: 20px; line-height: 1.1; } .ux-prox span { font-size: 14px; opacity: .8; }
  .ux-prox[data-v=grouped] { --in: 4px; --out: 22px; } .ux-prox[data-v=even] { --in: 10px; --out: 10px; }
  .ux-tb { position: relative; width: 100%; max-width: 300px; background: var(--surface); border-radius: 18px; padding: 10px; display: grid; gap: 10px; }
  .ux-tb .hd { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; color: var(--ink-2); min-height: 36px; }
  .ux-tb .exp { border: 0; border-radius: 10px; min-height: 36px; padding: 0 14px; font-family: inherit; font-size: 13px; font-weight: 600; background: var(--accent); color: var(--on-accent); cursor: pointer; }
  .ux-tb[data-v=crowded] .exp { visibility: hidden; }
  .ux-tb .pic { height: 96px; border-radius: 12px; background: linear-gradient(160deg in oklch, oklch(80% .1 70), oklch(62% .14 20) 55%, oklch(40% .1 300)); }
  .ux-tb .bar { display: flex; align-items: center; background: var(--surface-2); border-radius: 14px; padding: 4px; }
  .ux-tb .bar button { border: 0; background: transparent; color: var(--ink-2); cursor: pointer; border-radius: 9px; font-family: inherit; }
  .ux-tb .bar button[aria-pressed=true] { background: var(--accent-soft); color: var(--ink); }
  .ux-tb .bar svg { width: 18px; height: 18px; }
  .ux-tb .crowd button { flex: 1 1 0; min-width: 0; height: 32px; display: grid; place-items: center; padding: 0; }
  .ux-tb .crowd svg { width: 14px; height: 14px; }
  .ux-tb .tidy { gap: 8px; justify-content: center; }
  .ux-tb .grp { display: flex; gap: 2px; } .ux-tb .grp + .grp { padding-left: 8px; border-left: 1px solid var(--line); }
  .ux-tb .grp button { min-width: 44px; min-height: 44px; padding: 4px 3px; display: grid; justify-items: center; align-content: center; gap: 2px; font-size: 10.5px; font-weight: 500; }
  .ux-tb[data-v=crowded] .tidy, .ux-tb[data-v=tidy] .crowd { display: none; }
  .ux-tb .menu { position: absolute; left: 10px; right: 10px; bottom: 96px; z-index: 2; background: var(--surface-3); border-radius: 12px; box-shadow: var(--shadow-3); padding: 4px; display: grid; grid-template-columns: 1fr 1fr; }
  .ux-tb .menu[hidden] { display: none; }
  .ux-tb .menu button { display: flex; gap: 8px; align-items: center; min-height: 36px; padding: 0 8px; white-space: nowrap; border: 0; background: transparent; color: var(--ink); font-family: inherit; font-size: 12.5px; border-radius: 8px; cursor: pointer; text-align: left; }
  .ux-tb .menu button:hover { background: var(--surface); }
  .ux-tb .menu svg { width: 16px; height: 16px; color: var(--ink-2); }
  .ux-tb .msg { margin: 0; text-align: center; font: 600 13px/1.3 var(--mono); color: var(--ink-2); min-height: 17px; }
  `,
  demos: [
    {
      key: 'closure-peek', f: 'laws',
      t: 'Closure: let the next card peek',
      n: 'When the row ends exactly on a card edge it says "nothing more here". With cards at <b>75% width</b> about a third of the next one shows and says "swipe for more".',
      h: `<div class="stack-v"><div class="ux-peek" data-v="peek">${['Kyoto', 'Lisbon', 'Oslo', 'Lima', 'Hanoi'].map((t, i) => `<span style="--h:${i * 60 + 20}">${t}</span>`).join('')}</div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-peek', [['peek', 'Next card peeks'], ['fit', 'Ends on an edge']], 'peek', 'Row'); },
    },
    {
      key: 'figure-ground', f: 'laws',
      t: 'Figure-ground: dim what\'s behind',
      n: 'A scrim at <b>68% black</b> takes the page text from about 17:1 down to about 2.5:1: still visible, but plainly behind the dialog. At 20% the page competes with it.',
      h: `<div class="stack-v"><div class="ux-fg" style="--a:0.68"><h5>Project Atlas</h5><p>Six tasks due this week. Mira left two comments on the launch plan and the design review moved to Thursday.</p><p>Budget: £12,400 of £15,000 used.</p><div class="scrim"></div><div class="dlg"><b>Delete this project?</b><span>Its six tasks go too.</span><div><i>Cancel</i><i>Delete</i></div></div></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.ux-fg'); $(el, '.seg-slot').replaceWith(DD.seg([['0.68', '68%'], ['0.2', '20%'], ['0', 'None']], '0.68', v => b.style.setProperty('--a', v), 'Scrim')); },
    },
    {
      key: 'banner-blindness', f: 'laws',
      t: 'Banner blindness',
      n: 'People skip anything shaped like an ad: a loud, animated strip. Put the message <b>next to what it affects</b>, in the page\'s own style.',
      h: `<div class="stack-v"><div class="ux-bb" data-v="content"><div class="ad">Order by 2pm for next-day delivery!</div><div class="row"><span>Linen shirt, size M</span><span>£48</span></div><div class="row"><span>Delivery</span><span>£4</span></div><div class="note">${icon.alert}<span>Order by 2pm today and it arrives tomorrow.</span></div><div class="go">Checkout</div></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-bb', [['content', 'Looks like content'], ['ad', 'Looks like an ad']], 'content', 'Message'); },
    },
    {
      key: 'parkinsons-law', f: 'laws',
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
      key: 'connectedness', f: 'laws',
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
      key: 'choice-overload', f: 'laws',
      t: 'Choice overload: three up front',
      n: 'Lead with three plans, mark one as <b>recommended</b>, and put the rest behind "Compare all". Eight at once makes choosing harder.',
      h: `<div class="stack-v"><div class="ux-plans" data-v="few"><div class="grid">${[['Starter', '£0'], ['Pro', '£9', 1], ['Team', '£24'], ['Solo+', '£5', 0, 1], ['Studio', '£39', 0, 1], ['Edu', '£3', 0, 1], ['Agency', '£79', 0, 1], ['Max', '£120', 0, 1]].map(([n, p, r, x]) => `<div class="p${r ? ' rec' : ''}${x ? ' extra' : ''}">${r ? '<small>RECOMMENDED</small>' : ''}<span>${n}</span><b>${p}</b></div>`).join('')}</div><details><summary>Compare all 8 plans</summary><p style="margin:6px 0 0;color:var(--ink-2)">The full table would open here.</p></details></div><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-plans', [['few', 'Three + more'], ['many', 'All eight']], 'few', 'Plans'); },
    },
    {
      key: 'proximity', f: 'laws',
      t: 'Proximity: space by group',
      n: 'Tight inside a group, at least <b>2x the gap</b> between groups. With even gaps the poster reads as one long list.',
      h: `<div class="stack-v"><article class="ux-prox" data-v="grouped"><div class="g"><b>Nova Twins</b><b>The Big Moon</b></div><div class="g"><span>Saturday 14 March</span><span>Doors 7pm</span></div><div class="g"><span>The Roundhouse</span><span>Chalk Farm Road, London</span></div></article><span class="seg-slot"></span></div>`,
      i(el) { flip(el, '.ux-prox', [['grouped', 'Grouped'], ['even', 'Even gaps']], 'grouped', 'Spacing'); },
    },
    {
      key: 'hicks-law', f: 'laws',
      t: 'Hick\'s law: trim the crowded toolbar',
      n: 'Tap <b>Find Crop</b> and time yourself. Twelve equal icons make you hunt; <b>four labelled tools</b>, one accent action and a More menu make it a glance. On a keyboard, tab into the bar and press C.',
      h: `<div class="stack-v"><div class="ux-tb" data-v="crowded"><div class="hd"><span>IMG_2041.jpg</span><button type="button" class="exp">Export</button></div><div class="pic"></div><div class="bar crowd" role="toolbar" aria-label="Edit photo, crowded">${HT.map(([k, n]) => `<button type="button" data-k="${k}" aria-label="${n}">${hp(HI[k])}</button>`).join('')}</div><div class="bar tidy" role="toolbar" aria-label="Edit photo"><div class="grp" role="group" aria-label="Edit">${['crop', 'adjust', 'filters'].map(k => `<button type="button" data-k="${k}" aria-keyshortcuts="${k[0].toUpperCase()}">${hp(HI[k])}<span>${HN[k]}</span></button>`).join('')}</div><div class="grp" role="group" aria-label="Insert"><button type="button" data-k="text" aria-keyshortcuts="T">${hp(HI.text)}<span>Text</span></button><button type="button" class="more-b" aria-haspopup="menu" aria-expanded="false">${icon.more}<span>More</span></button></div><div class="menu" role="menu" hidden>${HT.filter(([k]) => !['crop', 'adjust', 'filters', 'text', 'export'].includes(k)).map(([k, n]) => `<button type="button" role="menuitem" data-k="${k}">${hp(HI[k])}${n}</button>`).join('')}</div></div><p class="msg" aria-live="polite">Tap Find Crop to start.</p></div><div class="ctl-row"><button class="btn quiet small go-b" type="button">Find Crop</button><span class="seg-slot"></span></div></div>`,
      i(el) {
        const box = $(el, '.ux-tb'), msg = $(el, '.msg'), menu = $(el, '.menu'), mb = $(el, '.more-b');
        let t0 = 0;
        const setMenu = open => { menu.hidden = !open; mb.setAttribute('aria-expanded', String(open)); };
        const pick = k => {
          setMenu(false);
          $$(el, '.bar button[data-k]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
          if (!t0) { msg.textContent = `${HN[k]} selected.`; return; }
          if (k === 'crop') { msg.textContent = `Found Crop in ${((performance.now() - t0) / 1000).toFixed(1)} s.`; t0 = 0; }
          else msg.textContent = `That's ${HN[k]}. Keep looking.`;
        };
        $(el, '.go-b').onclick = () => { $$(el, '.bar button').forEach(b => b.removeAttribute('aria-pressed')); setMenu(false); msg.textContent = 'Find the crop tool…'; t0 = performance.now(); };
        box.addEventListener('click', e => {
          const b = e.target.closest('button[data-k]');
          if (b) pick(b.dataset.k);
          else if (e.target.closest('.more-b')) setMenu(menu.hidden);
          else if (e.target.closest('.exp')) msg.textContent = 'Export is the one accented action.';
        });
        box.addEventListener('keydown', e => {
          if (box.dataset.v !== 'tidy' || e.metaKey || e.ctrlKey || e.altKey) return;
          if (e.key === 'Escape') { setMenu(false); return; }
          const k = { c: 'crop', a: 'adjust', f: 'filters', t: 'text' }[e.key.toLowerCase()];
          if (k) { e.preventDefault(); pick(k); }
        });
        $(el, '.seg-slot').replaceWith(DD.seg([['crowded', '12 equal icons'], ['tidy', 'Six fixes']], 'crowded', v => { box.dataset.v = v; setMenu(false); }, 'Toolbar'));
      },
    },
  ],
});
}
