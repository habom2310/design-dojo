/* typography: scale, one ratio for app screens, line height by size, typeface mood, UI font comparison, tabular numbers */
{
const { $, $$ } = DD;
// name, feel, corner radius, view, the setting that goes with the font
const FONTS = [
  ['Inter', 'Neutral, the safe default', 8, 'table', '8 rows at 36px, nothing else changed'],
  ['Geist', 'Tighter, more technical', 8, 'tight', 'KPI numbers at -0.03em, IDs in Geist Mono'],
  ['IBM Plex Sans', 'More character, dense data', 8, 'dense', '12 rows at 24px in the same height'],
  ['Manrope', 'Rounder, friendlier', 16, 'table', 'corner radius from 8 to 16px'],
  ['Satoshi', 'Geometric, premium', 12, 'hero', 'at its best on a hero, not in a table'],
];
const RATIO_LINES = [
  ['Essay · 6 min read', 15, 13, 400, 'muted'],
  ['Why small teams ship faster', 23, 31, 600, ''],
  ['Less process, more momentum.', 22, 20, 400, 'muted'],
  ['Fewer handoffs', 17, 20, 600, ''],
  ['A team of four can hold the whole product in their heads. Nobody waits on a ticket to move.', 14, 16, 400, ''],
  ['By Ana Costa', 13, 13, 400, 'muted'],
];
const ROWS = [['Northwind', '$11,111.11'], ['Acme Ltd', '$68,909.80'], ['Globex', '$88,048.60'], ['Initech', '$1,717.17']];
const ACCOUNTS = [...ROWS, ['Umbra Foods', '$9,204.00'], ['Kestrel Air', '$12,480.35'], ['Halden & Co', '$7,315.90'], ['Lumen Print', '$640.00'],
  ['Tidal Labs', '$15,061.12'], ['Orchard Pay', '$3,418.75'], ['Bramble', '$990.20'], ['Vantage', '$10,305.44']];
const IDS = ['7f3k2', '1l0oi', '9b8x1', '4e2q7', '3c6vn', '8h4rz', '2m9qd', '5t1xw', '6j8ua', '7w3fd', '1n5gt', '2x9lm'];

DD.skill({
  slug: 'typography',
  name: 'Typography',
  group: 'Type and layout',
  tagline: 'One base size, a few steps, tighter as it grows.',
  blurb: 'Build every size from one base and a ratio, tighten line height as text gets bigger, pick a typeface by mood, and switch numbers to tabular figures wherever they sit in columns or change in place.',
  css: `
  .ty-scale { width: 100%; max-width: 340px; display: grid; gap: 6px; }
  .ty-scale div { display: grid; grid-template-columns: 52px 1fr; align-items: baseline; gap: 10px; }
  .ty-scale code { font: 500 11px/1 var(--mono); color: var(--ink-2); }
  .ty-scale span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.01em; }
  .ty-ratio { width: 100%; max-width: 340px; background: var(--surface); border-radius: 16px; padding: 16px; display: grid; gap: 8px; }
  .ty-ratio > div { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 10px; }
  .ty-ratio span { transition: font-size 250ms; letter-spacing: -0.01em; }
  .ty-ratio code { font: 500 11px/1 var(--mono); color: var(--ink-2); background: var(--surface-2); border-radius: 6px; padding: 3px 5px; }
  .ty-ratio .muted { color: var(--ink-2); }
  .ty-steps { font: 500 12px/1.4 var(--mono); color: var(--ink-2); text-align: center; margin: 0; }
  .ty-steps b { color: var(--accent); }
  .ty-lh { width: 100%; max-width: 330px; }
  .ty-lh h4 { margin: 0 0 10px; font-size: 34px; letter-spacing: -0.02em; font-weight: 700; transition: line-height 250ms; }
  .ty-lh h5 { margin: 0 0 6px; font-size: 22px; font-weight: 600; transition: line-height 250ms; }
  .ty-lh p { margin: 0; font-size: 15px; transition: line-height 250ms; }
  .ty-lh[data-v=scaled] h4 { line-height: 1.1; } .ty-lh[data-v=scaled] h5 { line-height: 1.3; } .ty-lh[data-v=scaled] p { line-height: 1.6; }
  .ty-lh[data-v=same] h4, .ty-lh[data-v=same] h5, .ty-lh[data-v=same] p { line-height: 1.5; }
  .ty-dash { width: 100%; max-width: 360px; background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--r); padding: 12px; display: grid; gap: 10px; transition: border-radius 250ms; }
  .ty-dash .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .ty-dash .kpi { background: var(--surface); border-radius: var(--r); padding: 8px; transition: border-radius 250ms; }
  .ty-dash .kpi small { display: block; font-size: 11px; color: var(--ink-2); }
  .ty-dash .kpi b { font-size: 19px; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
  .ty-dash table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .ty-dash td { height: 36px; padding: 0 2px; border-top: 1px solid var(--line); }
  .ty-dash tr:nth-child(n+9) { display: none; }
  .ty-dash[data-view=tight] .kpi b { letter-spacing: -0.03em; }
  .ty-dash[data-view=dense] td { height: 24px; }
  .ty-dash[data-view=dense] tr { display: table-row; }
  .ty-dash .hero { display: none; }
  .ty-dash[data-view=hero] :is(.kpis, table) { display: none; }
  .ty-dash[data-view=hero] .hero { display: grid; align-content: center; justify-items: center; gap: 12px; min-height: 352px; padding: 12px; text-align: center; }
  .ty-dash .hero strong { font-size: 38px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 700; text-wrap: balance; }
  .ty-dash .hero p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--ink-2); }
  .ty-dash .hero span { background: var(--ink); color: var(--bg); border-radius: 999px; padding: 10px 18px; font-size: 14px; font-weight: 500; }
  .ty-dash td:nth-child(2) { font: 500 11px/1 var(--mono); color: var(--ink-2); }
  .ty-dash td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
  .ty-pick { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
  .ty-pick button { border: 1px solid var(--line); background: var(--surface-2); border-radius: 999px; padding: 6px 12px; font-size: 13px; min-height: 36px; cursor: pointer; }
  .ty-pick button[aria-pressed=true] { background: var(--ink); color: var(--bg); }
  .ty-feel { font-size: 13px; color: var(--ink-2); text-align: center; margin: 0; }
  .ty-feel code { display: block; margin-top: 2px; font-size: 11px; }
  .ty-mood { width: 100%; max-width: 340px; display: grid; gap: 10px; }
  .ty-mood div { background: var(--surface); border-radius: 14px; padding: 14px; }
  .ty-mood small { font-size: 11px; color: var(--ink-2); font-family: var(--font); }
  .ty-mood p { margin: 4px 0 0; font-size: 26px; line-height: 1.05; letter-spacing: -0.02em; font-weight: 600; }
  .ty-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 340px; }
  .ty-nums div { background: var(--surface); border-radius: 14px; padding: 12px; font-family: "Inter", var(--font); }
  .ty-nums small { display: block; font-size: 11px; color: var(--ink-2); margin-bottom: 6px; font-family: var(--font); }
  .ty-nums p { margin: 0; text-align: right; font-size: 16px; line-height: 1.6; }
  .ty-nums .tab p { font-variant-numeric: tabular-nums; }
  .ty-nums .prop p { font-variant-numeric: proportional-nums; }
  `,
  demos: [
    {
      key: 'type-scale', f: 'type',
      t: 'A scale from one base size',
      n: 'Start at 16 px and multiply by <b>1.5</b> for each step up (24, 36, 54) and divide by 1.2 going down (13, 11). Six sizes cover a whole product.',
      h: `<div class="ty-scale">${[[54, 700, 'Display'], [36, 700, 'Headline'], [24, 600, 'Subheading'], [16, 400, 'Body text reads here'], [13, 500, 'Meta and captions'], [11, 500, 'TINY LABELS']].map(([s, w, t]) => `<div><code>${s}px</code><span style="font-size:${s}px;font-weight:${w};line-height:1.1">${t}</span></div>`).join('')}</div>`,
      i() {},
    },
    {
      key: 'app-type-ratio', f: 'type',
      t: 'One ratio, five sizes',
      n: 'Guessed sizes give six levels a pixel or two apart. For app screens multiply 16 by <b>1.25</b> (20, 25, 31, 39), divide once for 13, and keep a screen to five sizes at most.',
      h: `<div class="stack-v"><div class="ty-ratio">${RATIO_LINES.map(([txt, g, r, w, c]) => `<div><span class="${c}" data-g="${g}" data-r="${r}" style="font-weight:${w};line-height:1.2">${txt}</span><code></code></div>`).join('')}</div><p class="ty-steps"></p><span class="seg-slot"></span></div>`,
      i(el) {
        const card = $(el, '.ty-ratio'), steps = $(el, '.ty-steps');
        const set = v => {
          const used = new Set();
          $$(card, 'span').forEach(sp => { const px = +sp.dataset[v === 'ratio' ? 'r' : 'g']; used.add(px); sp.style.fontSize = px + 'px'; sp.nextElementSibling.textContent = px + 'px'; });
          steps.innerHTML = v === 'ratio'
            ? [13, 16, 20, 25, 31, 39].map(n => used.has(n) ? `<b>${n}</b>` : n).join(' · ') + `<br>×1.25 · ${used.size} sizes`
            : [...used].sort((a, b) => a - b).join(' · ') + `<br>guessed · ${used.size} sizes`;
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['guess', 'Guessed'], ['ratio', '×1.25']], 'ratio', set, 'Scale'));
        set('ratio');
      },
    },
    {
      key: 'line-height', f: 'type',
      t: 'Bigger text, tighter line height',
      n: 'Headlines at <b>1.1</b>, subheadings at 1.3, body at 1.6. With 1.5 everywhere the headline falls apart and the body feels tight.',
      h: `<div class="stack-v"><div class="ty-lh" data-v="scaled"><h4>Plan the whole trip in one place</h4><h5>Shared lists for everyone</h5><p>Add flights, stays and the restaurant your friend keeps mentioning. Everyone sees the same plan and can vote on what's next.</p></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.ty-lh'); $(el, '.seg-slot').replaceWith(DD.seg([['scaled', 'By size'], ['same', '1.5 everywhere']], 'scaled', v => b.dataset.v = v, 'Line height')); },
    },
    {
      wide: true,
      key: 'dashboard-font', f: 'type',
      t: 'Pick a UI font for a dashboard',
      n: 'Same data, five fonts, each with the setting that suits it: Geist takes tighter tracking, Plex holds <b>12 rows at 24px</b>, Manrope wants rounder boxes, Satoshi belongs on a hero. Judge it on the <b>numbers and the smallest label</b>, not a pangram. Satoshi loads from Fontshare and can\'t be redistributed, so it is linked here, not copied.',
      h: `<div class="stack-v"><div class="ty-pick" role="group" aria-label="Font">${FONTS.map(([f], i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${f}</button>`).join('')}</div><p class="ty-feel" aria-live="polite"></p><div class="ty-dash"><div class="kpis"><div class="kpi"><small>Revenue</small><b>$184.2k</b></div><div class="kpi"><small>Active</small><b>11,204</b></div><div class="kpi"><small>Churn</small><b>1.7%</b></div></div><table><tbody>${ACCOUNTS.map(([n, a], i) => `<tr><td>${n}</td><td>acc_${IDS[i]}</td><td>${a}</td></tr>`).join('')}</tbody></table><div class="hero"><strong>Every account, one calm page.</strong><p>See what came in, what is late and who to call first.</p><span>Try it free</span></div></div></div>`,
      i(el) {
        const d = $(el, '.ty-dash'), feel = $(el, '.ty-feel');
        const set = i => { const [f, t, r, view, setting] = FONTS[i]; d.style.fontFamily = `"${f}", system-ui, sans-serif`; d.style.setProperty('--r', r + 'px'); d.dataset.view = view; feel.innerHTML = `${f}: ${t}<code>${setting}</code>`; };
        $(el, '.ty-pick').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$(el, '.ty-pick button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); set(+b.dataset.i); };
        set(0);
      },
    },
    {
      key: 'chosen-face', f: 'type',
      t: 'A face that looks chosen',
      n: 'Geist and Space Grotesk now read as "another generated site". A less common grotesk like <b>Familjen Grotesk</b> (free on Google Fonts) feels picked on purpose. Choose the mood first, then the face.',
      h: `<div class="ty-mood"><div><small>Geist: the default look</small><p style="font-family:'Geist'">Fresh bread, every morning.</p></div><div><small>Familjen Grotesk: a bit of personality</small><p style="font-family:'Familjen Grotesk'">Fresh bread, every morning.</p></div></div>`,
      i() {},
    },
    {
      key: 'tabular-numbers', f: 'type',
      t: 'Tabular numbers in columns',
      n: 'With proportional digits a 1 is narrower than an 8, so the right edge wobbles. <b>Tabular figures</b> give every digit the same width and the decimals line up.',
      h: `<div class="ty-nums"><div class="prop"><small>Proportional</small>${ROWS.map(r => `<p>${r[1]}</p>`).join('')}</div><div class="tab"><small>Tabular</small>${ROWS.map(r => `<p>${r[1]}</p>`).join('')}</div></div>`,
      i() {},
    },
  ],
});
}
