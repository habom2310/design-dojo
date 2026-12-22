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
  tagline: 'From a generic AI page to one that looks chosen.',
  blurb: 'Name the outcome in the headline, use one real quote as proof and let feature cards show the product. Then drop the eyebrow badge and the status dots, stop boxing everything in, keep one primary action, tighten the headline, swap the glow orb for a backdrop that fits the product, add grain, make the product shot look live, stagger the entrance and give the shot a gentle 3D tilt.',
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
  .lp-pg { container-type: inline-size; width: 100%; max-width: 700px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 20px; padding: 28px 24px; min-height: 270px; display: grid; align-content: center; text-align: left; }
  .lp-pg > div { display: grid; gap: 14px; justify-items: start; } .lp-pg > div[hidden] { display: none; }
  .lp-pg > div { animation: lp-in 260ms var(--ease-out); } @keyframes lp-in { from { opacity: 0; } }
  .lp-pg :is(h4, h5, p, ul, figure, blockquote) { margin: 0; padding: 0; }
  .lp-pg h4 { font-size: 32px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 700; max-width: 15ch; text-wrap: balance; }
  .lp-pg p { font-size: 15px; line-height: 1.5; color: var(--ink-2); max-width: 40ch; }
  .lp-pg .cta { background: var(--ink); color: var(--bg); padding: 12px 18px; border-radius: 999px; font-weight: 600; font-size: 14px; }
  .lp-pg small { font-size: 13px; color: var(--ink-2); }
  .lp-pg .slop { justify-items: center; text-align: center; }
  .lp-pg .slop h4 { background: linear-gradient(90deg, oklch(58% .22 295), oklch(62% .22 350)); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .lp-pg s { text-decoration-thickness: 2px; text-decoration-color: var(--danger); }
  .lp-logos { display: flex; flex-wrap: wrap; gap: 14px 22px; justify-content: center; opacity: .55; font-weight: 700; font-size: 15px; letter-spacing: -0.02em; }
  .lp-pg blockquote { font-size: 21px; line-height: 1.4; letter-spacing: -0.01em; max-width: 30ch; text-wrap: pretty; }
  .lp-pg blockquote mark { background: none; color: inherit; font-weight: 650; }
  .lp-by { display: flex; gap: 12px; align-items: center; font-size: 14px; line-height: 1.4; }
  .lp-by i { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 600; font-size: 13px; background: var(--accent-soft); }
  .lp-by span span { color: var(--ink-2); }
  .lp-parts { display: flex; flex-wrap: wrap; gap: 6px; }
  .lp-parts button { border: 1px solid var(--line); background: transparent; border-radius: 999px; padding: 6px 12px; font-size: 13px; min-height: 44px; cursor: pointer; }
  .lp-parts button[aria-pressed=true] { background: var(--ink); color: var(--bg); border-color: transparent; }
  .lp-pg [data-p] { border-radius: 4px; transition: box-shadow 200ms var(--ease-out), background 200ms var(--ease-out); }
  .lp-pg [data-p].on { background: var(--accent-soft); box-shadow: 0 0 0 4px var(--accent-soft); }
  .lp-pg .lp-feats { display: grid; gap: 20px; width: 100%; list-style: none; justify-items: stretch; }
  .lp-feats li { display: grid; gap: 6px; align-content: start; }
  .lp-feats h5 { font-size: 16px; line-height: 1.3; letter-spacing: -0.01em; font-weight: 600; }
  .lp-feats p { font-size: 14px; }
  .lp-peek { background: var(--surface); border-radius: 14px; padding: 14px; min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 13px; line-height: 1.35; margin-bottom: 4px; }
  .lp-peek b { font-size: 16px; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .lp-peek .ok { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; white-space: nowrap; } .lp-peek .ok svg { width: 16px; height: 16px; color: var(--accent); }
  .lp-gen li { background: var(--surface); border-radius: 14px; padding: 16px; }
  .lp-gen i { width: 32px; height: 32px; border-radius: 50%; color: white; display: grid; place-items: center; } .lp-gen i svg { width: 16px; height: 16px; }
  @container (min-width: 540px) {
    .lp-pg h4 { font-size: 42px; }
    .lp-gen { grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .lp-show { grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .lp-show li:first-child { grid-column: span 2; }
    .lp-show .lp-peek { min-height: 96px; }
    .lp-show li + li .lp-peek { flex-direction: column; align-items: flex-start; justify-content: center; }
  }
  @media (prefers-reduced-motion: reduce) { .lp-pg > div { animation: none; } .lp-st.go > * { animation: none; opacity: 1; translate: none; } .lp .shot { transition: none; } }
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
    {
      key: 'outcome-headline', f: 'pages',
      t: 'Say the outcome, and for whom',
      n: 'Switch between the two, then tap <b>Strike the filler</b> on the first one: cross out every word that would fit any product and see what is left. The second says what you end up with, and who it is for.',
      h: `<div class="stack-v"><div class="lp-pg"><div class="slop" data-s="filler"></div><div data-s="outcome" hidden><h4>Send the quote before you leave the job.</h4><p>Quoting for plumbers and electricians, from your phone.</p><span class="cta">Start free</span><small>No card needed. Cancel any time.</small></div></div><div class="ctl-row"><span class="seg-slot"></span><button class="btn quiet small strike" type="button" aria-pressed="false">Strike the filler</button></div></div>`,
      i(el) {
        const slop = $(el, '[data-s=filler]'), strike = $(el, '.strike');
        const draw = on => {
          const x = t => on ? `<s>${t}</s>` : t;
          slop.innerHTML = `<h4>${x('Supercharge')} your quotes ${x('with AI')}</h4><p>The ${x('all-in-one platform')} to ${x('streamline, automate and scale')} your business ${x('seamlessly')}.</p><span class="cta">Get started</span>`;
          slop.classList.toggle('struck', on);
          strike.setAttribute('aria-pressed', String(on)); strike.textContent = on ? 'Undo' : 'Strike the filler';
        };
        draw(false);
        strike.onclick = () => draw(strike.getAttribute('aria-pressed') !== 'true');
        $(el, '.seg-slot').replaceWith(DD.seg([['filler', 'Adjectives'], ['outcome', 'Outcome']], 'filler', v => { $$(el, '[data-s]').forEach(d => { d.hidden = d.dataset.s !== v; }); strike.hidden = v !== 'filler'; }, 'Headline'));
      },
    },
    {
      key: 'one-real-quote', f: 'pages',
      t: 'One real quote beats a big number',
      n: 'Switch to <b>One quote</b> and tap Name, Role and Result to find the three parts that make it checkable. This customer is an example: on a real page, only use words a real customer said and agreed to share.',
      h: `<div class="stack-v"><div class="lp-pg"><div class="slop" data-s="count"><p>Trusted by <b>10,000+</b> happy users worldwide</p><div class="lp-logos" aria-hidden="true"><span>Nimbly</span><span>ACORN</span><span>vertex</span><span>Loopo</span><span>Brightly</span></div></div><div data-s="quote" hidden><blockquote>Quotes went from <mark data-p="result">two evenings a week to 20 minutes</mark>. I send them from the van.</blockquote><div class="lp-by"><i aria-hidden="true">RO</i><span><b data-p="name">Rhea Osman</b><br><span data-p="role">Owner, Osman Plumbing</span></span></div><div class="lp-parts" role="group" aria-label="Parts of the quote"><button type="button" data-k="name" aria-pressed="false">Name</button><button type="button" data-k="role" aria-pressed="false">Role</button><button type="button" data-k="result" aria-pressed="false">Result</button></div></div></div><div class="ctl-row"><span class="seg-slot"></span></div></div>`,
      i(el) {
        $(el, '.lp-parts').onclick = e => {
          const b = e.target.closest('button'); if (!b) return;
          const on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', String(on));
          $(el, `[data-p="${b.dataset.k}"]`).classList.toggle('on', on);
        };
        $(el, '.seg-slot').replaceWith(DD.seg([['count', 'Big number'], ['quote', 'One quote']], 'count', v => $$(el, '[data-s]').forEach(d => { d.hidden = d.dataset.s !== v; }), 'Proof'));
      },
    },
    {
      wide: true,
      key: 'show-the-product', f: 'pages',
      t: 'Show the product, not adjectives',
      n: 'Fast, Secure and Easy could sit on any site. Switch to <b>Product</b>: each card holds one small piece of the real screen, and its title says what it does for you.',
      h: `<div class="stack-v"><div class="lp-pg"><div data-s="words"><ul class="lp-feats lp-gen"><li><i style="background:oklch(55% .18 255)">${DD.icon.play}</i><h5>Fast</h5><p>Lightning speed for every task.</p></li><li><i style="background:oklch(52% .13 155)">${DD.icon.check}</i><h5>Secure</h5><p>Security you can count on.</p></li><li><i style="background:oklch(52% .2 300)">${DD.icon.heart}</i><h5>Easy</h5><p>Simple, intuitive and friendly.</p></li></ul></div><div data-s="product" hidden><ul class="lp-feats lp-show"><li><div class="lp-peek" aria-hidden="true"><span>Swap kitchen mixer tap<br><small>Parts and 1 hour</small></span><b>£145.00</b></div><h5>A photo becomes a priced line</h5><p>Take a picture of the job and check the price before it is added.</p></li><li><div class="lp-peek" aria-hidden="true"><span>Quote 118</span><span class="ok">Opened 14:02</span></div><h5>See when they open it</h5><p>Call while it is on their screen.</p></li><li><div class="lp-peek" aria-hidden="true"><b>£240</b><span class="ok">${DD.icon.check} Deposit paid</span></div><h5>Get the deposit with the yes</h5><p>They accept and pay in one step.</p></li></ul></div></div><div class="ctl-row"><span class="seg-slot"></span></div></div>`,
      i(el) {
        $(el, '.seg-slot').replaceWith(DD.seg([['words', 'Adjectives'], ['product', 'Product']], 'words', v => $$(el, '[data-s]').forEach(d => { d.hidden = d.dataset.s !== v; }), 'Feature cards'));
      },
    },
  ],
});
}
