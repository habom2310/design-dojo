/* layout-and-spacing: empty space, spacing scale, room for the lead, line length, remove before shrinking */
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

DD.skill({
  slug: 'layout-and-spacing',
  name: 'Layout and spacing',
  group: 'Type and layout',
  tagline: 'Room is the cheapest way to say "start here".',
  blurb: 'Leave a third to a half of the screen empty, take every gap from one scale where two steps doubles it, give the main element the most room, keep lines 45 to 75 characters, and remove something before you shrink the gaps.',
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
  .ls-lead { width: 100%; max-width: 300px; background: var(--surface-2); border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 14px; transition: gap 300ms; }
  .ls-lead .bal { transition: padding 300ms var(--ease-out); }
  .ls-lead[data-v=lead] .bal { padding-block: 22px; }
  .ls-lead small { font-size: 12px; color: var(--ink-2); display: block; }
  .ls-lead .bal b { font-size: 34px; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .ls-lead .row { display: flex; justify-content: space-between; font-size: 14px; } .ls-lead .row span:last-child { color: var(--ink-2); }
  .ls-lead .acts { display: flex; gap: 8px; } .ls-lead .acts span { flex: 1; text-align: center; background: var(--surface); border-radius: 10px; padding: 8px; font-size: 13px; font-weight: 500; }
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
  `,
  demos: [
    {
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
      t: 'Two steps up doubles the gap',
      n: 'One scale for every margin, padding and gap. Each blue bar is <b>exactly twice</b> the orange bar two steps below it, so "at least 2x" just means two steps bigger.',
      h: `<div class="ls-scale">${[1, 2, 3, 4, 6, 8, 12, 16].map((n, i) => `<div>--space-${n}<i class="${[2, 4, 6].includes(i) ? 'pair' : ''}" style="width:${n * 4 * 3.5}px;max-width:100%"></i></div>`).join('')}</div>`,
      i() {},
    },
    {
      t: 'Most room for the main element',
      n: 'With every gap the same, nothing leads. Give the balance <b>2x the space</b> of any other gap and it becomes the first thing you see, without making it bigger or brighter.',
      h: `<div class="stack-v"><div class="ls-lead" data-v="lead"><div class="bal"><small>Balance</small><b>£4,218.40</b></div><div class="acts"><span>Send</span><span>Request</span><span>Top up</span></div><div class="row"><span>Coffee, Ritual</span><span>−£3.40</span></div><div class="row"><span>Salary</span><span>+£2,840</span></div></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.ls-lead'); $(el, '.seg-slot').replaceWith(DD.seg([['lead', 'Room for the lead'], ['even', 'Even gaps']], 'lead', v => b.dataset.v = v, 'Spacing')); },
    },
    {
      wide: true,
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
      t: 'Remove one element before shrinking gaps',
      n: 'Narrow the toolbar. "Squeeze" keeps every button and cuts the gaps until it\'s one cluttered strip. "Move to More" uses a container query to put <b>secondary actions behind a menu</b> and keeps 8 px gaps.',
      h: `<div class="ls-tb-wrap"><label class="lab" style="width:100%;max-width:420px">Width <b class="v">420</b>px<input type="range" min="180" max="420" value="420"></label><div class="ls-tb" data-v="remove" style="--w:420px;--wn:420"><div class="in"><button type="button">Reply</button><button type="button">Forward</button><button type="button" class="secondary">Archive</button><button type="button" class="secondary">Label</button><button type="button" class="secondary">Snooze</button><button type="button" class="more" aria-label="More">${icon.more}</button></div></div><span class="seg-slot"></span></div>`,
      i(el) {
        const tb = $(el, '.ls-tb'), r = $(el, 'input'), v = $(el, '.v');
        r.oninput = () => { v.textContent = r.value; tb.style.setProperty('--w', r.value + 'px'); tb.style.setProperty('--wn', r.value); };
        $(el, '.seg-slot').replaceWith(DD.seg([['remove', 'Move to More'], ['shrink', 'Squeeze']], 'remove', x => tb.dataset.v = x, 'When narrow'));
      },
    },
  ],
});
}
