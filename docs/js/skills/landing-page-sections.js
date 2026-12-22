/* landing-page-sections: from a generic AI hero to one that looks chosen */
{
const { $, $$, reduce, fine, restart } = DD;
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const FIXES = [
  ['eyebrow', 'No eyebrow badge'], ['boxes', 'No boxes'], ['dots', 'No status dots'], ['primary', 'One primary action'],
  ['leading', 'Tight leading'], ['sky', 'Backdrop that fits'], ['grain', 'Grain'], ['live', 'Live figures'],
];

DD.skill({
  slug: 'landing-page-sections',
  name: 'Landing page sections',
  group: 'Pages',
  tagline: 'From a generic AI hero to one that looks chosen.',
  blurb: 'Drop the eyebrow badge and the status dots, stop boxing everything in, keep one primary action, tighten the headline, swap the glow orb for a backdrop that fits the product, add grain, make the product shot look live, stagger the entrance and give the shot a gentle 3D tilt.',
  css: `
  .lp { position: relative; isolation: isolate; width: 100%; border-radius: 24px; overflow: hidden; padding: 28px 20px 0; display: grid; justify-items: center; text-align: center; gap: 14px; color: white; perspective: 1400px;
    background: radial-gradient(40% 40% at 25% 30%, oklch(65% .2 50 / .6), transparent), radial-gradient(40% 40% at 75% 60%, oklch(60% .2 30 / .5), transparent), oklch(15% .01 270); }
  .lp[data-sky] { background: radial-gradient(120% 60% at 50% 100%, oklch(0.78 0.12 60) 0%, transparent 60%), linear-gradient(to bottom in oklch, oklch(0.22 0.06 260), oklch(0.38 0.08 250) 55%, oklch(0.70 0.10 60)); }
  .lp::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background-image: ${NOISE}; opacity: 0; mix-blend-mode: overlay; }
  .lp[data-grain]::before { opacity: 0.09; }
  .lp .eb { font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 999px; border: 1px solid rgb(255 255 255 / .3); background: rgb(255 255 255 / .08); }
  .lp[data-eyebrow] .eb { display: none; }
  .lp h4 { margin: 0; font-size: clamp(30px, 7vw, 46px); line-height: 1.35; letter-spacing: -0.01em; font-weight: 700; max-width: 16ch; text-wrap: balance; }
  .lp[data-leading] h4 { line-height: 1.02; letter-spacing: -0.035em; }
  .lp p.lede { margin: 0; font-size: 15px; max-width: 34ch; opacity: .85; }
  .lp .acts { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
  .lp .acts span { padding: 12px 18px; border-radius: 999px; font-weight: 600; font-size: 14px; background: white; color: oklch(20% .03 260); }
  .lp .acts span.sec { background: white; }
  .lp[data-primary] .acts span.sec { background: transparent; color: white; padding-inline: 6px; }
  .lp[data-primary] .acts span.sec::after { content: " →"; }
  .lp .acts span.third { background: rgb(255 255 255 / .15); color: white; }
  .lp[data-primary] .acts span.third { display: none; }
  .lp .shot { width: 100%; max-width: 420px; margin-top: 10px; background: oklch(18% .02 260 / .85); border-radius: 16px 16px 0 0; padding: 14px; text-align: left; display: grid; gap: 10px; border: 1px solid rgb(255 255 255 / .12); border-bottom: 0;
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform 600ms var(--ease-out); transform-origin: 50% 100%; }
  .lp .kpis { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .lp .kpi, .lp .site { border: 1px solid rgb(255 255 255 / .14); border-radius: 10px; padding: 8px 10px; background: rgb(255 255 255 / .04); }
  .lp[data-boxes] .kpi, .lp[data-boxes] .site { border-color: transparent; background: none; padding-inline: 0; }
  .lp[data-boxes] .sites { gap: 0; } .lp[data-boxes] .site + .site { border-top: 1px solid rgb(255 255 255 / .08); border-radius: 0; }
  .lp .kpi small { display: block; font-size: 11px; opacity: .65; } .lp .kpi b { font-size: 22px; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
  .lp .sites { display: grid; gap: 6px; font-size: 13px; }
  .lp .site { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .lp .site span:last-child { font-variant-numeric: tabular-nums; opacity: .75; }
  .lp .dot { width: 8px; height: 8px; border-radius: 50%; background: oklch(75% .2 145); box-shadow: 0 0 8px oklch(75% .2 145); display: inline-block; margin-right: 6px; }
  .lp[data-dots] .dot { display: none; }
  .lp .site.extra { display: none; } .lp[data-live] .site.extra { display: flex; }
  .lp-fixes { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; max-width: 560px; }
  .lp-fixes button { border: 1px solid var(--line); background: var(--surface-2); border-radius: 999px; padding: 6px 12px; font-size: 13px; min-height: 36px; cursor: pointer; }
  .lp-fixes button[aria-pressed=true] { background: var(--accent); color: var(--on-accent); border-color: transparent; }
  .lp-st { width: 100%; max-width: 320px; display: grid; gap: 10px; justify-items: center; text-align: center; padding: 10px 0; }
  .lp-st > * { margin: 0; }
  .lp-st.go > * { opacity: 0; translate: 0 12px; animation: lp-rise 520ms var(--ease-out) forwards; animation-delay: calc(var(--i) * var(--gap, 100ms)); }
  .lp-st[data-v=once].go > * { animation-delay: 0ms; }
  @keyframes lp-rise { to { opacity: 1; translate: 0 0; } }
  .lp-st h5 { font-size: 28px; line-height: 1.05; letter-spacing: -0.03em; }
  .lp-st p { font-size: 14px; color: var(--ink-2); }
  .lp-st .b { background: var(--ink); color: var(--bg); padding: 10px 18px; border-radius: 999px; font-weight: 600; font-size: 14px; }
  .lp-st .img { width: 100%; height: 90px; border-radius: 14px; background: linear-gradient(135deg in oklch, oklch(80% .1 200), oklch(60% .15 260)); }
  @media (prefers-reduced-motion: reduce) { .lp-st.go > * { animation: none; opacity: 1; translate: none; } .lp .shot { transition: none; } }
  `,
  demos: [
    {
      wide: true,
      key: 'hero-fixes', f: 'pages',
      t: 'Fix a generic hero, one rule at a time',
      n: 'This starts as the typical generated hero: badge, glow orbs, boxed cards, green dots, two equal buttons and loose leading. Tap each fix, or "All fixes" for the after. On a computer, move the pointer over it for the <b>4° tilt</b> on the product shot; the text never moves.',
      h: `<div class="stack-v"><div class="lp"><span class="eb">✨ Now with AI</span><h4>Know tomorrow's solar output today</h4><p class="lede">Forecasts for every panel you run, updated every 15 minutes from live weather.</p><div class="acts"><span>Start free</span><span class="sec">See a demo</span><span class="third">Pricing</span></div><div class="shot" aria-hidden="true"><div class="kpis"><div class="kpi"><small>Output tomorrow</small><b class="v1">836 MWh</b></div><div class="kpi"><small>Above average</small><b class="v2">6.9%</b></div></div><div class="sites"><div class="site"><span><i class="dot"></i>Harlow Fields</span><span>212 MWh</span></div><div class="site"><span><i class="dot"></i>Brook Farm</span><span>188 MWh</span></div><div class="site"><span><i class="dot"></i>Ashby Roofs</span><span>97 MWh</span></div><div class="site extra"><span><i class="dot"></i>Kestrel Depot</span><span>64 MWh</span></div></div></div></div><div class="ctl-row"><span class="seg-slot"></span></div><div class="lp-fixes" role="group" aria-label="Fixes">${FIXES.map(([k, t]) => `<button type="button" data-f="${k}" aria-pressed="false">${t}</button>`).join('')}</div></div>`,
      i(el) {
        const hero = $(el, '.lp'), shot = $(el, '.shot'), btns = $$(el, '.lp-fixes button');
        const set = (k, on) => { hero.toggleAttribute('data-' + k, on); $(el, `[data-f="${k}"]`).setAttribute('aria-pressed', String(on)); };
        $(el, '.lp-fixes').onclick = e => { const b = e.target.closest('button'); if (b) set(b.dataset.f, b.getAttribute('aria-pressed') !== 'true'); };
        $(el, '.seg-slot').replaceWith(DD.seg([['before', 'Generic'], ['after', 'All fixes']], 'before', v => FIXES.forEach(([k]) => set(k, v === 'after')), 'Hero'));
        let a = 836, p = 6.9, id;
        const tick = () => { if (!hero.hasAttribute('data-live')) return; a += Math.round((Math.random() - 0.55) * 10); p = Math.max(0, +(p + (Math.random() - 0.5) * 0.6).toFixed(1)); $(el, '.v1').textContent = a + ' MWh'; $(el, '.v2').textContent = p.toFixed(1) + '%'; };
        if (!reduce()) new IntersectionObserver(([e]) => { clearInterval(id); if (e.isIntersecting) id = setInterval(tick, 2500); }).observe(hero);
        if (fine() && !reduce()) {
          hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; shot.style.setProperty('--ry', `${x * 8}deg`); shot.style.setProperty('--rx', `${-y * 6}deg`); });
          hero.addEventListener('pointerleave', () => { shot.style.setProperty('--rx', '0deg'); shot.style.setProperty('--ry', '0deg'); });
        }
      },
    },
    {
      key: 'hero-stagger', f: 'pages',
      t: 'Stagger the entrance, headline first',
      n: 'The order things arrive is the order people read: headline, subhead, button, then the product shot, <b>100 ms apart</b>, 520 ms each. All at once, nothing leads.',
      h: `<div class="stack-v"><div class="lp-st go" data-v="stagger"><h5 style="--i:0">Your money, sorted by Friday</h5><p style="--i:1">Bills, savings and spending in one calm view.</p><span class="b" style="--i:2">Get started</span><div class="img" style="--i:3"></div></div><div class="ctl-row"><button class="btn quiet small" type="button">Replay</button><span class="seg-slot"></span></div></div>`,
      i(el) {
        const st = $(el, '.lp-st');
        $(el, '.btn').onclick = () => restart(st, 'go');
        $(el, '.seg-slot').replaceWith(DD.seg([['stagger', 'Staggered'], ['once', 'All at once']], 'stagger', v => { st.dataset.v = v; restart(st, 'go'); }, 'Entrance'));
      },
    },
  ],
});
}
