/* color-and-palettes: OKLCH, ramps, greys from one hue, 60-30-10, palettes, scrims, tinted shadows, sparks */
{
const { $, $$ } = DD;

const PALETTES = [
  ['mocha-cream', 'Mocha Cream'], ['digital-lavender', 'Digital Lavender'],
  ['acid-lime', 'Acid Lime'], ['molten-amber', 'Molten Amber'], ['velvet-orchid', 'Velvet Orchid'],
];
const ramp = (h, c0 = 0.09) => [
  [50, 0.930, 0.02], [200, 0.827, 0.06], [400, 0.724, 0.1], [500, 0.621, 0.13], [700, 0.518, 0.12], [800, 0.42, 0.1], [900, 0.3, 0.07],
].map(([n, l, c]) => [n, `oklch(${(l * 100).toFixed(1)}% ${(c + c0 * 0.3).toFixed(3)} ${h})`]);

DD.skill({
  slug: 'color-and-palettes',
  name: 'Color and palettes',
  group: 'Colour',
  tagline: 'OKLCH ramps, tinted greys, one loud accent.',
  blurb: 'Pick colours in OKLCH so equal steps look equal, build shade ramps by moving lightness, tint every grey with the brand hue, and keep one spark colour for the few things that must be seen.',
  css: `
  .cp-tags { display: grid; gap: 8px; width: 100%; max-width: 320px; }
  .cp-tags .row { display: flex; gap: 6px; flex-wrap: wrap; }
  .cp-tags .row small { width: 100%; font-size: 12px; color: var(--ink-2); font-weight: 500; }
  .cp-tag { padding: 6px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; color: white; }
  .cp-grad { width: 100%; max-width: 320px; display: grid; gap: 8px; }
  .cp-grad div { height: 44px; border-radius: 12px; display: grid; place-items: center start; padding-left: 12px; color: white; font-size: 12px; font-weight: 600; text-shadow: 0 1px 2px rgb(0 0 0 / 0.4); }
  .cp-ramp { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; width: 100%; max-width: 340px; }
  .cp-ramp span { aspect-ratio: 1 / 1.3; border-radius: 10px; display: grid; align-content: end; padding: 4px; font: 600 10px/1 var(--mono); }
  .cp-ramp input { grid-column: 1 / -1; }
  input[type=range] { width: 100%; accent-color: var(--accent); min-height: 32px; }
  .cp-greys { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 340px; }
  .cp-ui { border-radius: 16px; padding: 12px; display: grid; gap: 8px; background: var(--g1); color: var(--g9); }
  .cp-ui small { font-size: 11px; font-weight: 600; color: var(--g6); }
  .cp-ui .card { background: var(--g0); border-radius: 10px; padding: 10px; font-size: 13px; box-shadow: 0 1px 2px rgb(0 0 0 / .06); }
  .cp-ui .card i { display: block; height: 6px; border-radius: 3px; background: var(--g3); margin-top: 6px; font-style: normal; }
  .cp-ui b { font-size: 13px; } .cp-ui .btnx { background: var(--g9); color: var(--g0); border-radius: 8px; padding: 6px; text-align: center; font-size: 12px; font-weight: 600; }
  .cp-603010 { width: 100%; max-width: 340px; border-radius: 20px; padding: 20px; display: grid; gap: 10px; transition: background 300ms, color 300ms; }
  .cp-603010 h4 { margin: 0; font-size: 26px; line-height: 1.05; letter-spacing: -0.02em; }
  .cp-603010 p { margin: 0; font-size: 14px; }
  .cp-603010 .pill { justify-self: start; border-radius: 999px; padding: 10px 18px; font-weight: 700; font-size: 14px; border: 0; }
  .cp-603010[data-v=balanced] { background: #F6EFD9; color: #1E3B2F; }
  .cp-603010[data-v=balanced] em { font-style: normal; color: #FF3EA5; }
  .cp-603010[data-v=balanced] .pill { background: #FF3EA5; color: #1E3B2F; }
  .cp-603010[data-v=thirds] { background: repeating-linear-gradient(90deg, #F6EFD9 0 33%, #1E3B2F 33% 66%, #FF3EA5 66%); color: #1E3B2F; }
  .cp-603010[data-v=thirds] em { font-style: normal; }
  .cp-603010[data-v=thirds] .pill { background: #1E3B2F; color: #F6EFD9; }
  .cp-pal { width: 100%; max-width: 330px; border-radius: 32px; padding: 18px; display: grid; gap: 10px; background: var(--bg); color: var(--text); transition: background 300ms, color 300ms; font-family: var(--font); }
  .cp-pal[data-palette=mocha-cream] { color-scheme: light; --bg: #F3ECE4; --contrast: #2B211C; --action: #C0502A; --on-action: #FFF; --glow: #A47864; }
  .cp-pal[data-palette=digital-lavender] { color-scheme: light; --bg: #F2F0FA; --contrast: #1B1830; --action: #7B5CFF; --on-action: #FFF; --glow: #FF7EB3; }
  .cp-pal[data-palette=acid-lime] { color-scheme: dark; --bg: #0A0C0A; --contrast: #1C2420; --action: #C8FF4D; --on-action: #0A0C0A; --glow: #2DE2C4; }
  .cp-pal[data-palette=molten-amber] { color-scheme: dark; --bg: #0C0906; --contrast: #231A12; --action: #FFB23F; --on-action: #0C0906; --glow: #FF5A36; }
  .cp-pal[data-palette=velvet-orchid] { color-scheme: dark; --bg: #0B0614; --contrast: #1E1430; --action: #E07FC0; --on-action: #0B0614; --glow: #9D4EFF; }
  .cp-pal { --text: light-dark(var(--contrast), #FFF); --muted: color-mix(in oklab, var(--text) 62%, var(--bg)); --card: light-dark(color-mix(in oklab, var(--bg) 40%, white), var(--contrast)); --pline: color-mix(in oklab, var(--text) 12%, transparent); }
  .cp-pal .hero { height: 120px; display: grid; place-items: center; background: radial-gradient(60% 80% at 50% 100%, color-mix(in oklab, var(--glow) 35%, transparent), transparent); }
  .cp-pal .orb { width: 70px; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 35% 30%, white, color-mix(in oklab, var(--glow) 40%, var(--bg)) 70%); box-shadow: 0 0 40px color-mix(in oklab, var(--glow) 45%, transparent); }
  .cp-pal .label { color: var(--action); font-weight: 600; font-size: 13px; margin: 0; }
  .cp-pal .score { font-size: 48px; font-weight: 700; margin: 0; line-height: 1; font-variant-numeric: tabular-nums; }
  .cp-pal .chips { display: flex; gap: 6px; flex-wrap: wrap; }
  .cp-pal .chip { background: var(--card); color: var(--text); border: 1.5px solid var(--pline); border-radius: 999px; padding: 6px 12px; font-size: 13px; }
  .cp-pal .chip.on { border-color: var(--action); }
  .cp-pal .card { background: var(--card); border: 1px solid var(--pline); border-radius: 20px; padding: 14px; display: grid; gap: 6px; }
  .cp-pal .card h5 { margin: 0; font-size: 18px; } .cp-pal .card p { margin: 0; font-size: 13px; color: var(--muted); }
  .cp-pal .go { background: var(--action); color: var(--on-action); border: 0; border-radius: 999px; min-height: 44px; font-weight: 700; font-size: 15px; margin-top: 4px; }
  .cp-pal-pick { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
  .cp-pal-pick button { border: 1px solid var(--line); background: var(--surface-2); border-radius: 999px; padding: 6px 12px; font-size: 13px; min-height: 36px; cursor: pointer; }
  .cp-pal-pick button[aria-pressed=true] { background: var(--ink); color: var(--bg); }
  .cp-scrim { position: relative; width: 100%; max-width: 320px; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden; background: linear-gradient(160deg, oklch(85% .1 90), oklch(70% .14 40) 50%, oklch(55% .12 300)); }
  .cp-scrim::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 70% 30%, oklch(98% .05 90), transparent 40%); }
  .cp-scrim .over { position: absolute; inset: 0; }
  .cp-scrim[data-v=eased] .over { background: linear-gradient(to top, hsl(0 0% 0% / 0.75) 0%, hsl(0 0% 0% / 0.6) 18%, hsl(0 0% 0% / 0.42) 34%, hsl(0 0% 0% / 0.25) 50%, hsl(0 0% 0% / 0.12) 64%, hsl(0 0% 0% / 0.04) 78%, transparent 100%); }
  .cp-scrim[data-v=linear] .over { background: linear-gradient(to top, rgb(0 0 0 / 0.75), transparent); }
  .cp-scrim p { position: absolute; left: 16px; right: 16px; bottom: 14px; margin: 0; color: white; font-weight: 600; font-size: 18px; }
  .cp-shadow { width: 100%; max-width: 320px; padding: 30px 20px; border-radius: 20px; background: oklch(45% 0.12 330); display: flex; gap: 16px; justify-content: center; }
  .cp-shadow div { width: 110px; height: 80px; border-radius: 14px; background: oklch(60% 0.13 330); color: white; display: grid; place-items: center; font-size: 12px; font-weight: 600; text-align: center; }
  .cp-shadow .grey { box-shadow: 0 14px 24px rgb(0 0 0 / 0.45); }
  .cp-shadow .tint { box-shadow: 0 14px 24px oklch(25% 0.12 330 / 0.8); }
  .cp-spark { width: 100%; max-width: 320px; border-radius: 20px; padding: 20px; background: #C15334; color: #F2E8DC; display: grid; gap: 10px; position: relative; }
  .cp-spark h4 { margin: 0; font-size: 28px; line-height: 1; letter-spacing: -0.02em; }
  .cp-spark em { font-style: normal; color: var(--spark); }
  .cp-spark .badge { position: absolute; top: 14px; right: 14px; width: 54px; aspect-ratio: 1; border-radius: 50%; background: var(--spark); color: #2a120a; display: grid; place-items: center; font-size: 12px; font-weight: 800; rotate: 12deg; }
  .cp-spark button { justify-self: start; background: var(--spark); color: #2a120a; border: 0; border-radius: 999px; padding: 10px 18px; font-weight: 700; }
  .cp-blur { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 330px; transition: filter 300ms; }
  .cp-blur.is-on { filter: blur(10px); }
  .cp-blur div { border-radius: 14px; padding: 12px; display: grid; gap: 6px; }
  .cp-blur b { font-size: 13px; } .cp-blur span { border-radius: 8px; padding: 6px; font-size: 12px; text-align: center; font-weight: 600; }
  .cp-weight, .cp-player { width: 100%; max-width: 320px; border-radius: 22px; overflow: hidden; background: #111315; color: #F4F5F5; font-family: var(--font); box-shadow: 0 10px 30px rgb(0 0 0 / .25); }
  .cp-weight .hd { padding: 16px 16px 14px; display: flex; justify-content: space-between; align-items: center; transition: background 300ms, color 300ms; }
  .cp-weight .hd b { display: block; font-size: 18px; } .cp-weight .hd small { font-size: 12px; opacity: .75; }
  .cp-weight .av { width: 34px; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; background: #24302E; color: #F4F5F5; }
  .cp-weight[data-v=even] .hd { background: #F59E0B; color: #1F1300; }
  .cp-weight[data-v=even] .av { background: #C97F06; color: #1F1300; }
  .cp-weight .bd { padding: 12px 14px 14px; display: grid; gap: 8px; }
  .cp-weight .bal { border-radius: 14px; padding: 12px; background: #0F3B37; border: 1px solid #145049; }
  .cp-weight .bal small { font-size: 12px; color: #9AA5A3; } .cp-weight .bal .row { display: flex; align-items: center; gap: 8px; }
  .cp-weight .bal strong { font-size: 24px; font-variant-numeric: tabular-nums; }
  .cp-weight .pill { padding: 2px 9px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #F59E0B; color: #2A1A00; display: none; }
  .cp-weight[data-v=fixed] .pill { display: inline-block; }
  .cp-weight .tx { display: flex; justify-content: space-between; font-size: 13px; border-radius: 12px; padding: 9px 12px; background: #0F3B37; border: 1px solid #145049; }
  .cp-weight .tx span:last-child { font-variant-numeric: tabular-nums; }
  .cp-share { width: 100%; max-width: 320px; display: grid; gap: 4px; }
  .cp-share .bar { display: flex; gap: 3px; height: 10px; }
  .cp-share .bar i { border-radius: 999px; transition: flex-grow 400ms var(--ease-out, ease); }
  .cp-share .lbl { display: flex; justify-content: space-between; font: 600 11px/1 var(--mono); color: var(--ink-2); }
  .cp-player { padding: 18px; display: grid; gap: 12px; --tl: #2DD4BF; }
  .cp-player .art { aspect-ratio: 1.6; border-radius: 14px; background: linear-gradient(140deg, #1D2A29, #0E1514); display: grid; place-items: center; font-size: 34px; color: #3B4F4C; }
  .cp-player .meta { display: flex; justify-content: space-between; align-items: center; }
  .cp-player .meta b { font-size: 17px; display: block; } .cp-player .meta small { font-size: 12px; color: #8E9997; }
  .cp-player .track { height: 5px; border-radius: 3px; background: #2A3331; overflow: hidden; } .cp-player .track i { display: block; height: 100%; width: 38%; background: var(--tl); }
  .cp-player .ctl { display: flex; justify-content: space-between; align-items: center; }
  .cp-player svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; display: block; }
  .cp-player .play { width: 52px; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; background: var(--tl); color: #062A25; }
  .cp-player .play svg { fill: currentColor; stroke: none; }
  .cp-player [data-a] { color: #C9D1CF; transition: color 250ms; } .cp-player .soft { color: #7D8987; }
  .cp-player[data-v=many] [data-a] { color: var(--tl); } .cp-player[data-v=few] .meta b { color: #F4F5F5; }
  .cp-count { font: 600 12px/1 var(--mono); color: var(--ink-2); }
    .cp-sem { display: grid; gap: 8px; width: 100%; max-width: 320px; }
  .cp-sem div { display: flex; gap: 10px; align-items: center; border-radius: 12px; padding: 10px 12px; font-size: 14px; background: color-mix(in oklab, var(--c) 14%, var(--surface-2)); color: var(--ink); border: 1px solid color-mix(in oklab, var(--c) 35%, transparent); }
  .cp-sem i { width: 22px; height: 22px; border-radius: 50%; background: var(--c); color: white; display: grid; place-items: center; font-style: normal; font-size: 13px; font-weight: 700; flex: none; }
  `,
  demos: [
    {
      key: 'oklch-lightness', f: 'colour',
      t: 'Same lightness in OKLCH vs HSL',
      n: 'Both rows keep lightness fixed and only turn the hue. In HSL the yellow and cyan tags glare while blue sinks; in <b>OKLCH</b> they look equally bright, so white text works on all of them.',
      h: `<div class="cp-tags"><div class="row"><small>hsl(h 70% 50%)</small>${[0, 60, 120, 180, 240, 300].map(h => `<span class="cp-tag" style="background:hsl(${h} 70% 50%)">Tag</span>`).join('')}</div><div class="row"><small>oklch(62% 0.15 h)</small>${[25, 85, 145, 205, 265, 325].map(h => `<span class="cp-tag" style="background:oklch(62% 0.15 ${h})">Tag</span>`).join('')}</div></div>`,
      i() {},
    },
    {
      key: 'oklch-gradients', f: 'colour',
      t: 'Gradients mixed in OKLCH',
      n: 'Blue to yellow mixed in sRGB goes through a <b>grey middle</b>. Add <code>in oklch</code> and it stays vivid all the way.',
      h: `<div class="cp-grad"><div style="background:linear-gradient(90deg, #2563EB, #FACC15)">in srgb (default)</div><div style="background:linear-gradient(90deg in oklch, #2563EB, #FACC15)">in oklch</div></div>`,
      i() {},
    },
    {
      key: 'shade-ramp', f: 'colour',
      t: 'A shade ramp from one hue',
      n: 'Each step moves lightness by a fixed amount and keeps the hue, with chroma peaking in the middle. Drag the hue: the whole ramp follows and <b>stays even</b>.',
      h: `<div class="stack-v"><div class="cp-ramp"></div><label class="lab" style="width:100%;max-width:340px">Hue <span class="hv">265</span><input type="range" min="0" max="360" value="265"></label></div>`,
      i(el) {
        const box = $(el, '.cp-ramp'), r = $(el, 'input'), hv = $(el, '.hv');
        const draw = () => { const h = +r.value; hv.textContent = h; box.innerHTML = ramp(h).map(([n, c], i) => `<span style="background:${c};color:${i < 3 ? 'oklch(25% 0.05 ' + h + ')' : 'white'}">${n}</span>`).join(''); };
        r.oninput = draw; draw();
      },
    },
    {
      key: 'tinted-greys', f: 'colour',
      t: 'Greys tinted with the brand hue',
      n: 'Left: pure neutral greys. Right: every grey carries a little of the brand hue (chroma 0.01 to 0.02). It reads as <b>one designed palette</b> instead of default grey.',
      h: `<div class="cp-greys">${[0, 1].map(t => { const c = t ? 0.015 : 0, h = 160; const g = l => `oklch(${l}% ${c} ${h})`; return `<div class="cp-ui" style="--g0:${g(100)};--g1:${g(95)};--g3:${g(86)};--g6:${g(55)};--g9:${g(22)}"><small>${t ? 'TINTED' : 'NEUTRAL'}</small><b>Inbox</b><div class="card">Weekly review<i></i></div><div class="card">Team notes<i style="width:60%"></i></div><div class="btnx">New</div></div>`; }).join('')}</div>`,
      i() {},
    },
    {
      key: '60-30-10', f: 'colour',
      t: '60-30-10 instead of thirds',
      n: 'Cream for about 60%, forest green for 30%, hot pink for <b>10% at most</b>: one word, one button. Split it evenly and nothing leads.',
      h: `<div class="stack-v"><div class="cp-603010" data-v="balanced"><h4>Plant swap,<br><em>this Sunday</em></h4><p>Bring a cutting, take a cutting. 10am in the park.</p><button class="pill" type="button">Save my spot</button></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.cp-603010'); $(el, '.seg-slot').replaceWith(DD.seg([['balanced', '60-30-10'], ['thirds', 'Even thirds']], 'balanced', v => b.dataset.v = v, 'Colour split')); },
    },
    {
      key: 'same-weight', f: 'colour',
      t: 'Same weight looks cheap',
      n: 'Dark body, teal cards and an amber header at about <b>40/30/30</b>: three colours at equal volume. Turn the header back to the dark surface, keep amber only on a small "+2.4%" pill, and the same three colours read as 60-30-10.',
      h: `<div class="stack-v"><div class="cp-weight" data-v="even"><div class="hd"><div><b>Ledgerly</b><small>Good evening, JD</small></div><span class="av">JD</span></div><div class="bd"><div class="bal"><small>Balance</small><div class="row"><strong>$12,480.50</strong><span class="pill">+2.4%</span></div></div><div class="tx"><span>Coffee Lab</span><span>-$4.80</span></div><div class="tx"><span>Salary</span><span>+$3,200.00</span></div><div class="tx"><span>Rent</span><span>-$1,150.00</span></div></div></div><div class="cp-share" aria-hidden="true"><div class="bar"><i style="background:#2A3331"></i><i style="background:#14B8A6"></i><i style="background:#F59E0B"></i></div><div class="lbl"><span class="a"></span><span class="b"></span><span class="c"></span></div></div><span class="seg-slot"></span></div>`,
      i(el) {
        const card = $(el, '.cp-weight'), bars = $$(el, '.cp-share .bar i'), lbl = $$(el, '.cp-share .lbl span');
        const shares = { even: [40, 30, 30], fixed: [60, 30, 10] };
        const set = v => { card.dataset.v = v; shares[v].forEach((n, i) => { bars[i].style.flexGrow = n; lbl[i].textContent = n + '%'; }); };
        $(el, '.seg-slot').replaceWith(DD.seg([['even', 'Even weight'], ['fixed', 'Amber shrunk']], 'even', set, 'Colour weight'));
        set('even');
      },
    },
    {
      key: 'three-accents', f: 'colour',
      t: 'Three accent elements at most',
      n: 'Title, heart, progress, shuffle, back, play and next all in teal is <b>7 accents</b>, and the eye has nowhere to land. Keep teal on play and progress only, and play reads first.',
      h: `<div class="stack-v"><div class="cp-player" data-v="many"><div class="art" aria-hidden="true">♪</div><div class="meta"><div><b data-a>Night Drive</b><small>Lumen Park</small></div><span data-a aria-label="Liked"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span></div><div class="track" aria-hidden="true"><i></i></div><div class="ctl"><span data-a class="soft"><svg viewBox="0 0 24 24"><path d="M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 4l2 3-2 3M18 14l2 3-2 3"/></svg></span><span data-a><svg viewBox="0 0 24 24"><path d="M18 6 9 12l9 6zM6 6v12"/></svg></span><span class="play" aria-label="Play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span data-a><svg viewBox="0 0 24 24"><path d="m6 6 9 6-9 6zM18 6v12"/></svg></span><span class="soft"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5"/></svg></span></div></div><span class="cp-count">7 accent elements</span><span class="seg-slot"></span></div>`,
      i(el) {
        const p = $(el, '.cp-player'), c = $(el, '.cp-count');
        $(el, '.seg-slot').replaceWith(DD.seg([['many', 'Teal everywhere'], ['few', 'Teal on two']], 'many', v => { p.dataset.v = v; c.textContent = (v === 'many' ? 7 : 2) + ' accent elements'; }, 'Accent count'));
      },
    },
    {
      wide: true,
      key: 'ready-palettes', f: 'colour',
      t: 'Five ready palettes, one set of roles',
      n: 'Components only use role names: background, contrast, action, glow. Switching palette is <b>one attribute</b>, and every screen updates. Two light and three dark starters from the skill.',
      h: `<div class="stack-v"><div class="cp-pal-pick" role="group" aria-label="Palette">${PALETTES.map(([k, t], i) => `<button type="button" data-p="${k}" aria-pressed="${i === 2}">${t}</button>`).join('')}</div><main class="cp-pal" data-palette="acid-lime"><div class="hero"><div class="orb"></div></div><p class="label">Calm score</p><p class="score">81</p><div class="chips"><span class="chip">Sleep 53</span><span class="chip on">Focus 90</span><span class="chip">Unwind 100</span></div><div class="card"><p class="label">Focus · Next block</p><h5>Deep work at 14:00?</h5><p>Holds a steady pulse for 50 minutes.</p><button class="go" type="button">Start deep focus</button></div></main></div>`,
      i(el) {
        const pal = $(el, '.cp-pal');
        $(el, '.cp-pal-pick').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$(el, '.cp-pal-pick button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); pal.dataset.palette = b.dataset.p; };
      },
    },
    {
      key: 'eased-scrim', f: 'colour',
      t: 'Eased scrim behind text on photos',
      n: 'A plain linear fade leaves a visible edge where it starts. An <b>eased scrim</b> with many stops fades out smoothly and still keeps the caption readable.',
      h: `<div class="stack-v"><div class="cp-scrim" data-v="eased"><div class="over"></div><p>Sunset over the bay, 8:42pm</p></div><span class="seg-slot"></span></div>`,
      i(el) { const s = $(el, '.cp-scrim'); $(el, '.seg-slot').replaceWith(DD.seg([['eased', 'Eased'], ['linear', 'Linear']], 'eased', v => s.dataset.v = v, 'Scrim')); },
    },
    {
      key: 'tinted-shadows', f: 'colour',
      t: 'Shadows tinted with the background',
      n: 'On a coloured background a black shadow looks like <b>dirt</b>. A darker shade of the background hue looks like real shade.',
      h: `<div class="cp-shadow"><div class="grey">Black shadow</div><div class="tint">Tinted shadow</div></div>`,
      i() {},
    },
    {
      key: 'spark-colour', f: 'colour',
      t: 'A spark colour far from the base',
      n: 'On clay red and bone white, the spark is a <b>distant hue</b> with high chroma, used on one word, a badge and the button. Turn it towards red and it disappears.',
      h: `<div class="stack-v"><div class="cp-spark" style="--spark:oklch(92% 0.22 125)"><span class="badge">NEW</span><h4>Run the<br><em>river loop</em></h4><p style="margin:0;font-size:14px">Thursdays, 7am, all paces.</p><button type="button">Join the run</button></div><label class="lab" style="width:100%;max-width:320px">Spark hue <span class="hv">125</span><input type="range" min="0" max="360" value="125"></label></div>`,
      i(el) { const s = $(el, '.cp-spark'), r = $(el, 'input'), hv = $(el, '.hv'); r.oninput = () => { hv.textContent = r.value; s.style.setProperty('--spark', `oklch(88% 0.2 ${r.value})`); }; },
    },
    {
      key: 'blur-test', f: 'colour',
      t: 'The blur test',
      n: 'Blur the screen and see what still stands out. On the left the action survives; on the right everything is <b>equally loud</b>, so nothing does.',
      h: `<div class="stack-v"><div class="cp-blur"><div style="background:oklch(96% .01 250)"><b>Focused</b><span style="background:oklch(90% .01 250)">Details</span><span style="background:oklch(55% .2 260);color:white">Buy now</span></div><div style="background:oklch(85% .15 140)"><b>Noisy</b><span style="background:oklch(70% .2 30);color:white">Details</span><span style="background:oklch(65% .2 300);color:white">Buy now</span></div></div><button class="btn quiet small" type="button" aria-pressed="false">Blur it</button></div>`,
      i(el) { const g = $(el, '.cp-blur'), b = $(el, '.btn'); b.onclick = () => { const on = g.classList.toggle('is-on'); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Unblur' : 'Blur it'; }; },
    },
    {
      key: 'semantic-colours', f: 'colour',
      t: 'Semantic colours with a shape too',
      n: 'Success, warning and error each get a tinted fill, a border and an <b>icon</b>, so the meaning survives for people who can\'t tell red from green.',
      h: `<div class="cp-sem"><div style="--c:oklch(62% .15 150)"><i>✓</i>Payment received</div><div style="--c:oklch(72% .16 75)"><i>!</i>Card expires next month</div><div style="--c:oklch(58% .2 28)"><i>×</i>Couldn't save your changes</div></div>`,
      i() {},
    },
  ],
});
}
