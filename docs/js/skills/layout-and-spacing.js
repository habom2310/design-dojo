/* layout-and-spacing: empty space, spacing scale, room for the lead, line length, remove before shrinking,
   three values per screen, padding that follows the type, 8px grid check, and the F pattern: first two lines,
   first two words, main content left, a break every few paragraphs */
{
const { $, $$, icon } = DD;

// Rough empty-space estimate: share of 8px cells not covered by leaf boxes.
function emptyShare(box) {
  const r = box.getBoundingClientRect(), cell = 8;
  const W = Math.floor(r.width / cell), H = Math.floor(r.height / cell);
  if (!W || !H) return 0;
  const g = new Uint8Array(W * H);
  $$(box, '[data-fill]').forEach(n => {
    const b = n.getBoundingClientRect();
    const x0 = Math.max(0, Math.floor((b.left - r.left) / cell)), x1 = Math.min(W, Math.ceil((b.right - r.left) / cell));
    const y0 = Math.max(0, Math.floor((b.top - r.top) / cell)), y1 = Math.min(H, Math.ceil((b.bottom - r.top) / cell));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) g[y * W + x] = 1;
  });
  let used = 0; g.forEach(v => used += v);
  return Math.round(100 - used / g.length * 100);
}

// Draws the path of a scanning eye over a box. Each stroke is { x, y, w, h }; it grows across or down, one after another.
function drawScan(box, strokes, play) {
  $$(box, '.ls-scan').forEach(n => n.remove());
  let at = 150;
  strokes.forEach(({ x, y, w, h, fade }) => {
    const n = document.createElement('i'), across = w > h;
    n.className = 'ls-scan' + (fade ? ' fade' : ''); n.setAttribute('aria-hidden', 'true');
    n.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    box.append(n);
    const ms = Math.min(700, Math.max(260, Math.max(w, h) * 1.8));
    if (play && !DD.reduce()) n.animate([{ clipPath: across ? 'inset(0 100% 0 0 round 6px)' : 'inset(0 0 100% 0 round 6px)' }, { clipPath: 'inset(0 0 0 0 round 6px)' }], { duration: ms, delay: at, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'backwards' });
    at += ms + 60;
  });
}
// Line boxes of the text in a node, top to bottom, relative to box.
function textLines(node, box) {
  const r = document.createRange(), o = box.getBoundingClientRect(), k = o.width / box.offsetWidth || 1, out = [];
  r.selectNodeContents(node);
  [...r.getClientRects()].forEach(b => {
    const y = (b.top - o.top) / k, last = out[out.length - 1];
    if (last && Math.abs(last.y - y) < 6) last.w = Math.max(last.w, (b.right - o.left) / k - last.x);
    else out.push({ x: (b.left - o.left) / k, y, w: b.width / k, h: b.height / k });
  });
  return out;
}

DD.skill({
  slug: 'layout-and-spacing',
  name: 'Layout and spacing',
  group: 'Type and layout',
  tagline: 'Room is the cheapest way to say "start here".',
  blurb: 'Leave a third to a half of the screen empty, take every gap from one scale where two steps doubles it, give the main element the most room, keep lines 45 to 75 characters, remove something before you shrink the gaps, use about three gap sizes per screen, let padding follow the type, and check it all against an 8 px grid. Then lay the text out for how people scan: key message in the first two lines, telling words first, main content left, a break every few paragraphs.',
  css: `
  .ls-frame { width: 100%; max-width: 300px; aspect-ratio: 3 / 4; background: var(--surface-2); border: 1px solid var(--line); border-radius: 18px; overflow: hidden; display: grid; align-content: start; transition: padding 300ms var(--ease-out), gap 300ms var(--ease-out); }
  .ls-frame[data-v=crammed] { padding: 4px; gap: 4px; grid-template-columns: repeat(3, 1fr); grid-template-rows: auto auto; grid-auto-rows: 1fr; align-content: stretch; }
  .ls-frame[data-v=airy] { padding: 28px 24px; gap: 16px; grid-template-columns: 1fr; align-content: center; }
  .ls-frame .t { border-radius: 8px; background: oklch(70% .12 var(--h)); min-height: 56px; }
  .ls-frame[data-v=airy] .t.x { display: none; }
  .ls-frame[data-v=airy] .t { min-height: 0; height: 90px; }
  .ls-frame h5 { margin: 0; font-size: 18px; grid-column: 1 / -1; }
  .ls-frame p { margin: 0; font-size: 12px; color: var(--ink-2); grid-column: 1 / -1; }
  .ls-meter { font: 600 13px/1 var(--mono); }
  .ls-meter b { color: var(--success); } .ls-meter b.bad { color: var(--danger); }
  .ls-scale { display: grid; gap: 6px; width: 100%; max-width: 320px; }
  .ls-scale div { display: grid; grid-template-columns: 76px 1fr; align-items: center; gap: 10px; font: 500 12px/1 var(--mono); color: var(--ink-2); }
  .ls-scale i { display: block; height: 14px; border-radius: 4px; background: var(--accent); }
  .ls-scale i.pair { background: var(--focus); }
  .ls-lead { width: 100%; max-width: 300px; background: var(--surface); border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 14px; transition: gap 300ms; }
  .ls-lead .bal { transition: padding 300ms var(--ease-out); }
  .ls-lead[data-v=lead] .bal { padding-block: 22px; }
  .ls-lead small { font-size: 12px; color: var(--ink-2); display: block; }
  .ls-lead .bal b { font-size: 34px; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .ls-lead .row { display: flex; justify-content: space-between; font-size: 14px; } .ls-lead .row span:last-child { color: var(--ink-2); }
  .ls-lead .acts { display: flex; gap: 8px; } .ls-lead .acts span { flex: 1; text-align: center; background: var(--surface-2); border-radius: 10px; padding: 8px; font-size: 13px; font-weight: 500; }
  .ls-len { width: 100%; display: grid; gap: 10px; justify-items: center; }
  .ls-len p { margin: 0; font-size: 15px; line-height: 1.6; max-width: var(--ch); width: 100%; transition: max-width 150ms; }
  .ls-len .lab b { font-variant-numeric: tabular-nums; }
  .ls-tb-wrap { width: 100%; display: grid; justify-items: center; gap: 10px; }
  .ls-tb { container-type: inline-size; width: var(--w); max-width: 100%; background: var(--surface-2); border: 1px solid var(--line); border-radius: 14px; padding: 6px; }
  .ls-tb .in { display: flex; gap: 8px; }
  .ls-tb button { flex: none; height: 40px; min-width: 40px; border: 0; border-radius: 10px; background: var(--surface); display: grid; place-items: center; font-size: 13px; font-weight: 500; padding: 0 10px; color: var(--ink); }
  .ls-tb button.more { display: none; }
  .ls-tb[data-v=remove] { container-name: tb; }
  @container tb (max-width: 300px) { .ls-tb .secondary { display: none; } .ls-tb button.more { display: grid; } }
  .ls-tb[data-v=shrink] .in { gap: clamp(1px, calc((var(--wn) - 300) * 0.08px), 8px); }
  .ls-tb[data-v=shrink] button { padding: 0 clamp(2px, calc((var(--wn) - 260) * 0.2px), 10px); min-width: 0; }
  .ls-dash { width: 100%; max-width: 300px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 18px; }
  .ls-dash, .ls-dash * { transition: margin 300ms var(--ease-out), padding 300ms var(--ease-out); }
  .ls-dash h5 { margin: 0; font-size: 16px; line-height: 24px; }
  .ls-dash .c { background: var(--surface); border-radius: 12px; }
  .ls-dash small { display: block; font-size: 12px; line-height: 16px; color: var(--ink-2); }
  .ls-dash b { display: block; font-size: 24px; line-height: 32px; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
  .ls-dash b em { font-style: normal; font-size: 12px; font-weight: 500; color: var(--success); margin-left: 6px; letter-spacing: 0; }
  .ls-bars { display: flex; gap: 3px; align-items: end; height: 16px; }
  .ls-bars i { flex: 1; border-radius: 2px; background: var(--line); }
  .ls-dash[data-v=random] { padding: 14px; }
  .ls-dash[data-v=random] h5 { margin-bottom: 19px; }
  .ls-dash[data-v=random] .c { padding: 16px 14px 19px; }
  .ls-dash[data-v=random] .c + .c { margin-top: 13px; }
  .ls-dash[data-v=random] .c:nth-child(3) { margin-top: 15px; }
  .ls-dash[data-v=random] small { margin-bottom: 5px; }
  .ls-dash[data-v=random] .ls-bars { margin-top: 11px; }
  .ls-dash[data-v=three] { padding: 16px; }
  .ls-dash[data-v=three] h5 { margin-bottom: 32px; }
  .ls-dash[data-v=three] .c { padding: 16px; }
  .ls-dash[data-v=three] .c + .c { margin-top: 16px; }
  .ls-dash[data-v=three] small { margin-bottom: 8px; }
  .ls-dash[data-v=three] .ls-bars { margin-top: 8px; }
  .ls-used { margin: 0; font: 500 12px/1.6 var(--mono); color: var(--ink-2); text-align: center; max-width: 300px; }
  .ls-used span { color: var(--success); } .ls-used span.off { color: var(--danger); font-weight: 700; }
  .ls-pad { width: 100%; max-width: 340px; display: grid; gap: 16px; --fs: 16px; }
  .ls-pad .row { display: grid; gap: 8px; justify-items: start; }
  .ls-pad .cap { font-size: 12px; color: var(--ink-2); font-weight: 500; }
  .ls-pad .row > div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .ls-pad .btn { font-family: inherit; font-size: var(--fs); font-weight: 600; line-height: 1.5; border: 0; background: var(--ink); color: var(--surface); white-space: nowrap; }
  .ls-pad .chip { font-size: calc(var(--fs) * 0.8125); line-height: 1.5; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); white-space: nowrap; }
  .ls-pad .fixed .btn { padding: 12px 16px; border-radius: 8px; }
  .ls-pad .fixed .chip { padding: 6px 12px; }
  .ls-pad .em .btn { padding: 0.5em 1em; border-radius: 0.5em; }
  .ls-pad .em .chip { padding: 0.375em 0.75em; }
  .ls-pad .read { font: 500 11px/1.4 var(--mono); color: var(--ink-2); }
  .ls-gridf { width: 274px; box-sizing: border-box; max-width: 100%; border-radius: 14px; border: 1px solid var(--line); background-color: var(--surface-2); background-size: 8px 8px; background-position: 0 0; }
  .ls-gridf.on { background-image: linear-gradient(to right, color-mix(in oklch, var(--danger) 22%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--danger) 22%, transparent) 1px, transparent 1px); }
  .ls-gridf .c { background: color-mix(in oklch, var(--surface) 88%, transparent); border-radius: 8px; outline: 1px solid var(--line); }
  .ls-gridf, .ls-gridf * { transition: padding 400ms var(--ease-out), margin 400ms var(--ease-out); }
  .ls-gridf small { display: block; font-size: 12px; line-height: 16px; color: var(--ink-2); }
  .ls-gridf b { display: block; font-size: 24px; line-height: 32px; letter-spacing: -0.02em; }
  .ls-gridf[data-v=drawn] { padding: 13px; }
  .ls-gridf[data-v=drawn] .c { padding: 15px 15px 19px; }
  .ls-gridf[data-v=drawn] small { margin-bottom: 5px; }
  .ls-gridf[data-v=drawn] .ls-bars { margin-top: 11px; }
  .ls-gridf[data-v=snapped] { padding: 16px; }
  .ls-gridf[data-v=snapped] .c { padding: 16px; }
  .ls-gridf[data-v=snapped] small { margin-bottom: 8px; }
  .ls-gridf[data-v=snapped] .ls-bars { margin-top: 8px; }
  .ls-audit { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; width: 100%; max-width: 274px; font: 500 12px/1.5 var(--mono); }
  .ls-audit li { display: flex; justify-content: space-between; gap: 8px; color: var(--ink-2); }
  .ls-audit li b { color: var(--success); } .ls-audit li b.off { color: var(--danger); }
  .ls-scan { position: absolute; border-radius: 6px; background: color-mix(in oklch, var(--accent) 26%, transparent); pointer-events: none; }
  .ls-scan.fade { background: linear-gradient(color-mix(in oklch, var(--accent) 26%, transparent) 40%, transparent); }
  .ls-read { margin: 0; font: 500 12px/1.6 var(--mono); color: var(--ink-2); text-align: center; } .ls-read b { color: var(--success); } .ls-read b.off { color: var(--danger); }
  .ls-ctl { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  .ls-help { position: relative; width: 100%; max-width: 343px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 16px; padding: 16px 20px 20px; font-size: 13px; line-height: 20px; color: var(--ink-2); }
  :root[data-view="web"] .ls-help { max-width: 440px; }
  .ls-help h5 { margin: 0 0 12px; font-size: 18px; line-height: 24px; letter-spacing: -0.01em; color: var(--ink); }
  .ls-help p { margin: 0 0 8px; } .ls-help p:last-of-type { margin: 0; }
  .ls-help .ans { color: var(--ink); font-weight: 600; }
  .ls-help .ans.first { font-size: 16px; line-height: 24px; margin-bottom: 12px; }
  .ls-rows { width: 100%; max-width: 343px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 16px; padding: 8px 16px; }
  .ls-rows small { display: block; font-size: 12px; line-height: 16px; color: var(--ink-2); padding: 8px 0; }
  .ls-rows ul { list-style: none; margin: 0; padding: 0; }
  .ls-rows li { font-size: 15px; line-height: 24px; padding: 10px 0; border-top: 1px solid var(--line); }
  .ls-rows li b { font-weight: 600; } .ls-rows li span { transition: opacity 250ms var(--ease-out), filter 250ms var(--ease-out); }
  .ls-rows.cover li span { opacity: 0.35; filter: blur(4px); }
  .ls-halfw { width: 100%; max-width: 720px; container-type: inline-size; }
  .ls-half { position: relative; display: grid; gap: 16px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 18px; padding: 16px; overflow: hidden; }
  .ls-half .m { border-radius: 12px; background: var(--accent-soft); padding: 16px; display: grid; gap: 8px; align-content: start; justify-items: start; }
  .ls-half .m h5 { margin: 0; font-size: 20px; line-height: 26px; letter-spacing: -0.01em; }
  .ls-half .m p { margin: 0; font-size: 14px; line-height: 20px; color: var(--ink-2); }
  .ls-half .m .go { margin-top: 8px; background: var(--ink); color: var(--surface); font-weight: 600; font-size: 14px; line-height: 20px; padding: 10px 16px; border-radius: 10px; }
  .ls-half .x { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-content: start; }
  .ls-half .x div { background: var(--surface); border-radius: 10px; padding: 10px 12px; font-size: 14px; line-height: 20px; font-weight: 600; }
  .ls-half .x small { display: block; font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ink-2); }
  .ls-split { display: none; width: 100%; max-width: 720px; grid-template-columns: 4fr 1fr; gap: 4px; font: 500 12px/1.6 var(--mono); color: var(--ink-2); }
  .ls-split span::before { content: ""; display: block; height: 6px; border-radius: 3px; background: var(--accent); margin-bottom: 4px; } .ls-split span + span::before { background: var(--line); }
  @container (min-width: 520px) {
    .ls-half { gap: 24px; padding: 24px; grid-template-columns: 2fr 1fr; } .ls-half[data-v=right] { grid-template-columns: 1fr 1fr; }
    .ls-half .x { grid-template-columns: 1fr; } .ls-half .m { padding: 24px; }
    .ls-half .m h5 { font-size: 24px; line-height: 32px; }
    .ls-split { display: grid; }
  }
  .ls-long { position: relative; width: 100%; max-width: 300px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 16px; padding: 20px; }
  .ls-long .g { display: grid; gap: 5px; margin-bottom: 14px; } .ls-long .g:last-of-type { margin-bottom: 0; }
  .ls-long .g u { display: block; height: 5px; border-radius: 3px; background: color-mix(in oklch, var(--ink) 14%, transparent); }
  .ls-long .g u:nth-child(2) { width: 94%; } .ls-long .g u:nth-child(3) { width: 58%; }
  .ls-long h6 { margin: 20px 0 8px; font-size: 14px; line-height: 20px; }
  .ls-long .ph { height: 44px; border-radius: 8px; margin: 18px 0 14px; background: var(--accent-soft); display: grid; place-items: center; color: var(--ink-2); font-size: 12px; font-weight: 500; }
  .ls-check { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink-2); min-height: 32px; }
  `,
  demos: [
    {
      key: 'white-space', f: 'space',
      t: 'Leave 30 to 50% empty',
      n: 'The crammed screen fills edge to edge and reads as noise. Same content with margins, fewer tiles and space between groups, and the eye has <b>somewhere to start</b>. The meter is a rough 8 px grid count.',
      h: `<div class="stack-v"><div class="ls-frame" data-v="crammed"><h5 data-fill>Weekend picks</h5><p data-fill>Three places we think you'll love.</p>${[30, 60, 90, 150, 200, 260, 320, 20, 110].map((h, i) => `<span data-fill class="t${i > 1 ? ' x' : ''}" style="--h:${h}"></span>`).join('')}</div><span class="ls-meter">Empty: <b>0%</b></span><span class="seg-slot"></span></div>`,
      i(el) {
        const f = $(el, '.ls-frame'), m = $(el, '.ls-meter b');
        const measure = () => { const v = emptyShare(f); m.textContent = v + '%'; m.classList.toggle('bad', v < 30 || v > 60); };
        $(el, '.seg-slot').replaceWith(DD.seg([['crammed', 'Crammed'], ['airy', 'With room']], 'crammed', v => { f.dataset.v = v; setTimeout(measure, 340); }, 'Layout'));
        new ResizeObserver(measure).observe(f);
      },
    },
    {
      key: 'spacing-steps', f: 'space',
      t: 'Two steps up doubles the gap',
      n: 'One scale for every margin, padding and gap. Each blue bar is <b>exactly twice</b> the orange bar two steps below it, so "at least 2x" just means two steps bigger.',
      h: `<div class="ls-scale">${[1, 2, 3, 4, 6, 8, 12, 16].map((n, i) => `<div>--space-${n}<i class="${[2, 4, 6].includes(i) ? 'pair' : ''}" style="width:${n * 4 * 3.5}px;max-width:100%"></i></div>`).join('')}</div>`,
      i() {},
    },
    {
      key: 'main-element', f: 'space',
      t: 'Most room for the main element',
      n: 'With every gap the same, nothing leads. Give the balance <b>2x the space</b> of any other gap and it becomes the first thing you see, without making it bigger or brighter.',
      h: `<div class="stack-v"><div class="ls-lead" data-v="lead"><div class="bal"><small>Balance</small><b>£4,218.40</b></div><div class="acts"><span>Send</span><span>Request</span><span>Top up</span></div><div class="row"><span>Coffee, Ritual</span><span>−£3.40</span></div><div class="row"><span>Salary</span><span>+£2,840</span></div></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.ls-lead'); $(el, '.seg-slot').replaceWith(DD.seg([['lead', 'Room for the lead'], ['even', 'Even gaps']], 'lead', v => b.dataset.v = v, 'Spacing')); },
    },
    {
      wide: true,
      key: 'line-length', f: 'space',
      t: 'Lines of 45 to 75 characters',
      n: 'Drag the measure. Short lines break the eye\'s rhythm, very long ones make it hard to find the next line. Around <b>65ch</b> is the comfortable middle; CSS can cap it with <code>max-width: 65ch</code>.',
      h: `<div class="ls-len"><label class="lab" style="width:100%;max-width:420px">Line length: <b class="v">65</b>ch <span class="ok"></span><input type="range" min="25" max="110" value="65"></label><p style="--ch:65ch">Good spacing is mostly invisible. You notice it only when it's wrong: a paragraph that runs the width of a wide screen, a card whose padding is smaller than the gap between cards, a headline jammed against its button. Fix the measure first, then the gaps, then the sizes.</p></div>`,
      i(el) {
        const r = $(el, 'input'), p = $(el, 'p'), v = $(el, '.v'), ok = $(el, '.ok');
        r.oninput = () => { const n = +r.value; v.textContent = n; p.style.setProperty('--ch', n + 'ch'); ok.textContent = n < 45 ? '· too short' : n > 75 ? '· too long' : '· comfortable'; ok.style.color = n < 45 || n > 75 ? 'var(--danger)' : 'var(--success)'; };
        r.oninput();
      },
    },
    {
      wide: true,
      key: 'remove-first', f: 'space',
      t: 'Remove one element before shrinking gaps',
      n: 'Narrow the toolbar. "Squeeze" keeps every button and cuts the gaps until it\'s one cluttered strip. "Move to More" uses a container query to put <b>secondary actions behind a menu</b> and keeps 8 px gaps.',
      h: `<div class="ls-tb-wrap"><label class="lab" style="width:100%;max-width:420px">Width <b class="v">420</b>px<input type="range" min="180" max="420" value="420"></label><div class="ls-tb" data-v="remove" style="--w:420px;--wn:420"><div class="in"><button type="button">Reply</button><button type="button">Forward</button><button type="button" class="secondary">Archive</button><button type="button" class="secondary">Label</button><button type="button" class="secondary">Snooze</button><button type="button" class="more" aria-label="More">${icon.more}</button></div></div><span class="seg-slot"></span></div>`,
      i(el) {
        const tb = $(el, '.ls-tb'), r = $(el, 'input'), v = $(el, '.v');
        r.max = r.value = Math.min(420, Math.max(300, Math.floor(el.clientWidth || 420)));
        const start = () => { v.textContent = r.value; tb.style.setProperty('--w', r.value + 'px'); tb.style.setProperty('--wn', r.value); };
        start();
        r.oninput = () => { v.textContent = r.value; tb.style.setProperty('--w', r.value + 'px'); tb.style.setProperty('--wn', r.value); };
        $(el, '.seg-slot').replaceWith(DD.seg([['remove', 'Move to More'], ['shrink', 'Squeeze']], 'remove', x => tb.dataset.v = x, 'When narrow'));
      },
    },
    {
      key: 'three-gaps', f: 'space',
      t: 'About three gap sizes per screen',
      n: '13 px here, 15 px there, 19 px under the cards: nothing is wrong, yet it looks cheap. Map every gap to <b>tight (8), item (16) or section (32)</b> and the same cards look designed. The line below counts the sizes actually in use; red ones are off the grid.',
      h: `<div class="stack-v"><div class="ls-dash" data-v="random"><h5>This week</h5><div class="cs">${[['Revenue', '$48.2k', '+12%'], ['Active users', '1,284', '+4%'], ['New signups', '312', '+9%']].map(([l, v, d]) => `<div class="c"><small>${l}</small><b>${v}<em>${d}</em></b><span class="ls-bars" data-skip>${[5, 8, 6, 10, 7, 12, 9, 14, 11, 16].map(x => `<i style="height:${x}px"></i>`).join('')}</span></div>`).join('')}</div></div><p class="ls-used" aria-live="polite"></p><span class="seg-slot"></span></div>`,
      i(el) {
        const d = $(el, '.ls-dash'), out = $(el, '.ls-used');
        const props = ['marginTop', 'marginBottom', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'];
        const measure = () => {
          const set = new Set();
          [d, ...$$(d, '*')].filter(n => !n.closest('[data-skip]')).forEach(n => {
            const s = getComputedStyle(n);
            props.forEach(p => { const v = Math.round(parseFloat(s[p])); if (v > 0) set.add(v); });
          });
          const list = [...set].sort((a, b) => a - b);
          out.innerHTML = `${list.length} sizes in use: ` + list.map(v => `<span class="${v % 4 ? 'off' : ''}">${v}</span>`).join(', ');
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['random', 'Random gaps'], ['three', 'Three values']], 'random', v => { d.dataset.v = v; setTimeout(measure, 340); }, 'Spacing'));
        measure();
      },
    },
    {
      key: 'padding-em', f: 'space',
      t: 'Padding follows the type',
      n: 'Drag the text size. With a fixed <code>12px 16px</code> the small button looks puffy and the big one squeezed. With <b><code>0.5em 1em</code></b> the padding grows with the text, so every size keeps the same shape.',
      h: `<div class="ls-pad"><label class="lab">Text size <b class="v">16</b>px<input type="range" min="12" max="24" value="16"></label><div class="row fixed"><span class="cap">Fixed padding: 12px 16px</span><div><button type="button" class="btn">Save changes</button><span class="chip">Design</span></div></div><div class="row em"><span class="cap">Padding in em: 0.5em 1em</span><div><button type="button" class="btn">Save changes</button><span class="chip">Design</span></div><span class="read"></span></div></div>`,
      i(el) {
        const w = $(el, '.ls-pad'), r = $(el, 'input'), v = $(el, '.v'), read = $(el, '.read'), b = $(el, '.em .btn');
        r.oninput = () => {
          w.style.setProperty('--fs', r.value + 'px'); v.textContent = r.value;
          const s = getComputedStyle(b), f = x => +parseFloat(x).toFixed(1);
          read.textContent = `${r.value}px text → ${f(s.paddingTop)} × ${f(s.paddingLeft)} padding`;
        };
        r.oninput();
      },
    },
    {
      key: 'grid-check', f: 'space',
      t: 'The 8 px grid check',
      n: 'Turn the grid on. The card as drawn has 13, 15, 19, 5 and 11 px gaps, so its edges and text miss the lines. <b>Snap to the scale</b> (4, 8, 16, 24…) and every edge lands on the grid.',
      h: `<div class="stack-v"><div class="ls-gridf on" data-v="drawn"><div class="c"><small>Revenue</small><b>$48.2k</b><span class="ls-bars">${[5, 8, 6, 10, 7, 12, 9, 14, 11, 16].map(x => `<i style="height:${x}px"></i>`).join('')}</span></div></div><ul class="ls-audit" aria-live="polite"></ul><label class="ls-check"><input type="checkbox" checked> Show 8 px grid</label><span class="seg-slot"></span></div>`,
      i(el) {
        const f = $(el, '.ls-gridf'), list = $(el, '.ls-audit');
        const rows = [['Outer padding', f, 'paddingTop'], ['Card padding, top', $(el, '.c'), 'paddingTop'], ['Card padding, bottom', $(el, '.c'), 'paddingBottom'], ['Label to figure', $(el, 'small'), 'marginBottom'], ['Figure to chart', $(el, '.ls-bars'), 'marginTop']];
        const measure = () => {
          list.innerHTML = rows.map(([l, n, p]) => { const v = Math.round(parseFloat(getComputedStyle(n)[p])); return `<li><span>${l}</span><b class="${v % 4 ? 'off' : ''}">${v} px</b></li>`; }).join('');
        };
        $(el, '.ls-check input').onchange = e => f.classList.toggle('on', e.target.checked);
        $(el, '.seg-slot').replaceWith(DD.seg([['drawn', 'As drawn'], ['snapped', 'Snapped']], 'drawn', v => { f.dataset.v = v; setTimeout(measure, 440); }, 'Card'));
        measure();
      },
    },
    {
      key: 'first-two-lines', f: 'space',
      t: 'Key message in the first two lines',
      n: 'The tint shows where a scanning eye goes: <b>twice across the top, then down the left edge</b>. With the answer last, it\'s missed. Move it first and the same scan picks it up. The line number is counted from the text on screen.',
      h: `<div class="stack-v"><div class="ls-help"></div><p class="ls-read" aria-live="polite"></p><div class="ls-ctl"><span class="seg-slot"></span><button type="button" class="btn small quiet again">Scan again</button></div></div>`,
      i(el) {
        const box = $(el, '.ls-help'), out = $(el, '.ls-read');
        const ans = first => `<p class="ans${first ? ' first' : ''}">Yes, until 8 pm the day before.</p>`;
        const why = ['We plan each route the evening before, so every van leaves with the shortest trip and the fewest stops.', 'Drivers load in street order. Moving one box after that means unpacking half of the shelf behind it.', 'Our kitchen also cooks to the count for each day, and we would rather not throw good food away.'].map(t => `<p>${t}</p>`).join('');
        let v = 'last';
        const draw = play => {
          if (!box.offsetWidth) return;
          const ps = $$(box, 'p'), lines = ps.flatMap(p => textLines(p, box).map(l => ({ ...l, a: p.classList.contains('ans') })));
          const W = box.clientWidth - 40, [a, b] = lines, end = lines[lines.length - 1], n = lines.findIndex(l => l.a) + 1;
          drawScan(box, [
            { x: 16, y: a.y - 1, w: W * 0.94, h: a.h + 2 },
            { x: 16, y: b.y - 1, w: W * 0.56, h: b.h + 2 },
            { x: 16, y: b.y + b.h + 3, w: 22, h: end.y + (end.a ? -4 : end.h) - b.y - b.h - 3, fade: true },
          ], play);
          out.innerHTML = `Answer on line ${n}: <b class="${n > 2 ? 'off' : ''}">${n > 2 ? 'outside the scan' : 'in the first sweep'}</b>`;
        };
        const show = () => { box.innerHTML = '<h5>Can I change my delivery day?</h5>' + (v === 'first' ? ans(true) + why : why + ans(false)); draw(true); };
        $(el, '.seg-slot').replaceWith(DD.seg([['last', 'Answer last'], ['first', 'Answer first']], v, x => { v = x; show(); }, 'Order'));
        $(el, '.again').onclick = () => draw(true);
        show();
        let w = box.offsetWidth;
        new ResizeObserver(() => { if (box.offsetWidth !== w) { w = box.offsetWidth; draw(false); } }).observe(box);
        document.fonts?.ready.then(() => draw(true));
      },
    },
    {
      key: 'first-two-words', f: 'space',
      t: 'Lead with the two most telling words',
      n: 'Only the first two words are clear, the way a list looks to someone scanning its left edge. Find the row about refunds. Then switch to <b>telling words first</b> and try again.',
      h: `<div class="stack-v"><div class="ls-rows cover"><small>5 results for "delivery"</small><ul></ul></div><p class="ls-read" aria-live="polite"></p><div class="ls-ctl"><span class="seg-slot"></span></div><label class="ls-check"><input type="checkbox" checked> Show only the first two words</label></div>`,
      i(el) {
        const box = $(el, '.ls-rows'), ul = $(el, 'ul'), out = $(el, '.ls-read');
        const SETS = {
          same: ['How to pause your deliveries', 'How to get a missing item refunded', 'How to change your address', 'How to split a bill with a flatmate', 'How to cancel your plan'],
          telling: ['Pause deliveries for a week', 'Refund missing items', 'Change address before Friday', 'Split bills with a flatmate', 'Cancel plan at any time'],
        };
        const show = v => {
          const starts = SETS[v].map(t => t.split(' ').slice(0, 2).join(' '));
          ul.innerHTML = SETS[v].map((t, i) => `<li><b>${starts[i]}</b> <span>${t.slice(starts[i].length + 1)}</span></li>`).join('');
          const n = new Set(starts).size;
          out.innerHTML = `5 rows, <b class="${n < 5 ? 'off' : ''}">${n === 1 ? '1 way to start' : n + ' different starts'}</b>`;
        };
        $(el, '.ls-check input').onchange = e => box.classList.toggle('cover', e.target.checked);
        $(el, '.seg-slot').replaceWith(DD.seg([['same', 'How to...'], ['telling', 'Telling words first']], 'same', show, 'Wording'));
        show('same');
      },
    },
    {
      wide: true,
      key: 'main-side-left', f: 'space',
      t: 'Main content left, extras right',
      n: 'On a wide page the left half gets <b>up to 80%</b> of the looking, so the reason to visit goes there and the small facts go right. On a phone the same choice is about order: switch it and see how far down the main thing starts.',
      h: `<div class="stack-v"><div class="ls-halfw stack-v"><div class="ls-half" data-v="right"><div class="x"><div>4.8<small>rating</small></div><div>12<small>wheels</small></div><div>Free<small>parking</small></div><div>Tue to Sun<small>opening days</small></div></div><div class="m"><h5>Throw your first bowl on Saturday</h5><p>Two hours, one teacher for six people, and we fire what you make.</p><span class="go">Book a wheel</span></div></div><div class="ls-split" aria-hidden="true"><span>left half 80%</span><span>right 20%</span></div></div><p class="ls-read" aria-live="polite"></p><span class="seg-slot"></span></div>`,
      i(el) {
        const g = $(el, '.ls-half'), m = $(el, '.m'), x = $(el, '.x'), out = $(el, '.ls-read');
        const read = () => {
          const two = getComputedStyle(g).gridTemplateColumns.split(' ').length > 1;
          const left = m.offsetLeft < g.offsetWidth / 2, px = Math.round(m.offsetTop - 16);
          out.innerHTML = two
            ? `Main block starts in the <b class="${left ? '' : 'off'}">${left ? 'left half' : 'quieter half'}</b>`
            : `Main block starts <b class="${px > 8 ? 'off' : ''}">${px} px down</b>`;
        };
        const swap = v => {
          const was = [m, x].map(n => n.getBoundingClientRect()), k = g.getBoundingClientRect().width / g.offsetWidth || 1;
          g.dataset.v = v; v === 'left' ? g.prepend(m) : g.append(m);
          if (!DD.reduce()) [m, x].forEach((n, i) => { const b = n.getBoundingClientRect(); n.animate([{ translate: `${(was[i].left - b.left) / k}px ${(was[i].top - b.top) / k}px` }, { translate: '0 0' }], { duration: 400, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }); });
          read();
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['right', 'Extras first'], ['left', 'Main first']], 'right', swap, 'Order'));
        new ResizeObserver(read).observe(g); read();
      },
    },
    {
      key: 'restart-the-scan', f: 'space',
      t: 'A break every three or four paragraphs',
      n: 'Nine paragraphs in a row: the eye crosses the top, then slides down the edge and never comes back in. A heading or a picture after every third one <b>starts a new sweep across</b>.',
      h: `<div class="stack-v"><div class="ls-long"></div><p class="ls-read" aria-live="polite"></p><div class="ls-ctl"><span class="seg-slot"></span><button type="button" class="btn small quiet again">Scan again</button></div></div>`,
      i(el) {
        const box = $(el, '.ls-long'), out = $(el, '.ls-read');
        const para = '<div class="g"><u></u><u></u><u></u></div>';
        let v = 'none';
        const draw = play => {
          if (!box.offsetWidth) return;
          const kids = $$(box, '.g, h6, .ph'), W = box.clientWidth - 40, s = [], at = n => ({ y: n.offsetTop, h: n.offsetHeight });
          const starts = kids.map((n, i) => (i === 0 || !n.matches('.g') ? i : -1)).filter(i => i >= 0);
          starts.forEach((i, j) => {
            const a = at(kids[i]), last = at(kids[(starts[j + 1] ?? kids.length) - 1]), isText = kids[i].matches('.g');
            const first = isText ? { y: a.y - 4, h: 13 } : { y: a.y - 2, h: a.h + 4 };
            s.push({ x: 16, y: first.y, w: j ? (kids[i].matches('.ph') ? W + 8 : W * 0.8) : W * 0.96, h: first.h });
            const next = isText ? { y: a.y + 10, h: 11 } : (n => ({ y: n.y - 4, h: 13 }))(at(kids[i + 1]));
            s.push({ x: 16, y: next.y, w: W * 0.5, h: next.h });
            const top = next.y + next.h + 3;
            s.push({ x: 16, y: top, w: 14, h: last.y + last.h - top, fade: true });
          });
          drawScan(box, s, play);
          const breaks = starts.length - 1;
          out.innerHTML = `9 paragraphs, <b class="${breaks ? '' : 'off'}">${breaks} breaks</b>, ${starts.length * 2} sweeps across`;
        };
        const show = () => {
          box.innerHTML = v === 'none' ? para.repeat(9) : para.repeat(3) + '<h6>Glazing takes two days</h6>' + para.repeat(3) + '<div class="ph">Photo: bowls in the kiln</div>' + para.repeat(3);
          draw(true);
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['none', 'No breaks'], ['three', 'Break every 3']], v, x => { v = x; show(); }, 'Text'));
        $(el, '.again').onclick = () => draw(true);
        show();
        let w = box.offsetWidth;
        new ResizeObserver(() => { if (box.offsetWidth !== w) { w = box.offsetWidth; draw(false); } }).observe(box);
      },
    },
  ],
});
}
