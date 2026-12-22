/* text-and-number-motion: rolling digits, label swaps, reveals, shimmer, dissolve */
{
const { $, $$, restart, reduce } = DD;

function setNumber(el, next) {
  const prev = el.dataset.value ?? '';
  el.dataset.value = next; el.setAttribute('aria-label', next); el.innerHTML = '';
  let k = 0;
  [...next].forEach((ch, i) => {
    const s = document.createElement('span'); s.className = 'd'; s.setAttribute('aria-hidden', 'true'); s.textContent = ch;
    if (prev[i] !== ch) { s.classList.add('changed'); s.style.setProperty('--i', k++); }
    el.appendChild(s);
  });
}

function swapLabel(button, nextText) {
  const label = button.querySelector('.label');
  const r = reduce(), from = button.getBoundingClientRect().width;
  const ghost = label.cloneNode(true);
  ghost.setAttribute('aria-hidden', 'true');
  Object.assign(ghost.style, { position: 'absolute', left: label.offsetLeft + 'px', top: label.offsetTop + 'px' });
  button.appendChild(ghost);
  ghost.animate([{ opacity: 1, filter: 'blur(0)', transform: 'none' }, { opacity: 0, filter: r ? 'none' : 'blur(4px)', transform: r ? 'none' : 'translateY(-4px)' }],
    { duration: 150, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }).finished.then(() => ghost.remove());
  label.textContent = nextText;
  const to = button.getBoundingClientRect().width;
  button.animate([{ width: from + 'px' }, { width: to + 'px' }], { duration: 250, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  label.animate([{ opacity: 0, filter: r ? 'none' : 'blur(4px)', transform: r ? 'none' : 'translateY(4px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
    { duration: 250, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' });
}

function clearWithDissolve(input) {
  const wrap = input.parentElement, overlay = document.createElement('div');
  overlay.className = 'dissolve';
  const cs = getComputedStyle(input);
  overlay.style.padding = cs.padding; overlay.style.font = cs.font;
  input.value.split(/(\s+)/).forEach(part => { const s = document.createElement('span'); s.textContent = part; overlay.appendChild(s); });
  wrap.appendChild(overlay); input.value = ''; input.focus();
  const anims = [...overlay.children].map((w, i) => w.animate(
    [{ opacity: 1, filter: 'blur(0)', transform: 'none', textShadow: '0 2px 8px rgb(0 0 0 / 0.25)' },
     { opacity: 0, filter: 'blur(4px)', transform: 'translateY(-6px)', textShadow: '0 2px 8px rgb(0 0 0 / 0)' }],
    { duration: reduce() ? 1 : 300, delay: reduce() ? 0 : i * 30, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }));
  Promise.all(anims.map(a => a.finished)).then(() => overlay.remove());
}

DD.skill({
  slug: 'text-and-number-motion',
  name: 'Text and number motion',
  group: 'Text and data',
  tagline: 'Rolling digits, label swaps, shimmer text, inputs that dissolve.',
  blurb: 'Only the digits that change roll in, left to right. Labels cross over with no blank beat and the button resizes with them. Loading text shimmers, and a cleared search dissolves word by word.',
  css: `
  .num { font-variant-numeric: tabular-nums; display: inline-flex; overflow: hidden; }
  .num .d { display: inline-block; }
  @keyframes digit-in { from { opacity: 0; transform: translateY(60%); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
  .num .d.changed { animation: digit-in 350ms cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: calc(var(--i) * 40ms); }
  .num.is-hero .d.changed { animation-duration: 450ms; animation-delay: calc(var(--i) * 100ms); }
  .tn-price { display: grid; justify-items: center; gap: 12px; }
  .tn-price .amt { font-size: 44px; font-weight: 650; letter-spacing: -0.03em; line-height: 1; display: flex; align-items: baseline; }
  .tn-price .amt small { font-size: 15px; font-weight: 500; color: var(--ink-2); letter-spacing: 0; margin-left: 4px; }
  .tn-wallet { background: var(--ink); color: var(--bg); border-radius: 22px; padding: 22px; width: min(100%, 280px); display: grid; gap: 6px; }
  .tn-wallet .lab { color: inherit; opacity: .7; }
  .tn-wallet .num { font-size: 40px; font-weight: 650; letter-spacing: -0.04em; line-height: 1.05; }
  .tn-wallet .btn { justify-self: start; margin-top: 8px; background: var(--accent); }
  .tn-swap { position: relative; display: inline-flex; align-items: center; justify-content: center; overflow: hidden; white-space: nowrap; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; font-weight: 600; cursor: pointer; background: var(--ink); color: var(--bg); }
  .tn-swap.on { background: var(--surface); color: var(--ink); }
  .reveal > * { opacity: 0; animation: line-in 500ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
  .reveal > :nth-child(2) { animation-delay: 100ms; } .reveal > :nth-child(3) { animation-delay: 200ms; }
  @keyframes line-in { from { opacity: 0; transform: translateY(8px); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
  .tn-rev { display: grid; gap: 6px; max-width: 280px; }
  .tn-rev h4 { margin: 0; font-size: 26px; line-height: 1.1; letter-spacing: -0.02em; } .tn-rev p { margin: 0; color: var(--ink-2); font-size: 15px; }
  .tn-rev .btn { justify-self: start; margin-top: 8px; }
  .shimmer { background: linear-gradient(90deg, var(--shimmer-base) 40%, var(--shimmer-hi) 50%, var(--shimmer-base) 60%); background-size: 200% 100%;
    -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 1.5s linear infinite; }
  @keyframes shimmer { from { background-position: 100% 0; } to { background-position: -100% 0; } }
  .tn-think { --shimmer-base: light-dark(#8a8a93, #7a7a85); --shimmer-hi: light-dark(#18181b, #ffffff); font-size: 18px; font-weight: 500; }
  .input-wrap { position: relative; width: min(100%, 300px); display: flex; align-items: center; }
  .input-wrap input { width: 100%; min-height: 48px; font-size: 16px; padding: 0 48px 0 14px; border: 1px solid var(--field-border); border-radius: 12px; background: var(--surface-2); color: var(--ink); }
  .input-wrap .clear { position: absolute; right: 4px; width: 40px; height: 40px; border: 0; background: none; color: var(--ink-2); border-radius: 10px; cursor: pointer; display: grid; place-items: center; }
  .dissolve { position: absolute; inset: 0; pointer-events: none; display: flex; align-items: center; white-space: pre; overflow: hidden; color: var(--ink); }
  .dissolve span { display: inline-block; text-shadow: 0 2px 8px rgb(0 0 0 / 0.25); }
  @media (prefers-reduced-motion: reduce) { .num .d.changed { animation: none; } .reveal > * { animation: none; opacity: 1; } .shimmer { animation: none; color: var(--shimmer-base); background: none; } }`,
  demos: [
    {
      short: 'Rolling price',
      key: 'rolling-digits', f: 'numbers',
      t: 'Rolling digits on a price',
      n: 'Switch the billing period: only the digits that change roll up through a blur, <b>40 ms apart</b>, with tabular numbers so the width never jiggles.',
      h: `<div class="tn-price"><span class="amt"><span>£</span><span class="num">12</span><small>/mo</small></span><span class="seg-slot"></span></div>`,
      i(el) {
        const num = $(el, '.num'); num.dataset.value = '12';
        const p = { m: ['12', '/mo'], y: ['120', '/yr'] };
        let cur = 'm';
        const go = v => { cur = v; setNumber(num, p[v][0]); $(el, 'small').textContent = p[v][1]; };
        $(el, '.seg-slot').replaceWith(DD.seg([['m', 'Monthly'], ['y', 'Yearly']], 'm', go, 'Billing'));
      },
    },
    {
      key: 'hero-roll', f: 'numbers',
      t: 'A slower roll for hero figures',
      n: 'A balance is the one number on the screen, so it rolls slower: <b>450 ms per digit, 100 ms apart</b>, which you can follow by eye.',
      h: `<div class="tn-wallet"><span class="lab">Balance</span><span class="num is-hero">£2,480.00</span><button class="btn small" type="button">Add £75.50</button></div>`,
      i(el) {
        const num = $(el, '.num'); let v = 2480;
        num.dataset.value = num.textContent;
        $(el, '.btn').onclick = () => { v += 75.5; setNumber(num, '£' + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })); };
      },
    },
    {
      key: 'label-swap', f: 'numbers',
      t: 'Label state swap',
      n: 'The old label leaves from a copy laid over it while the new one arrives, so there is <b>no blank beat</b>, and the button eases to its new width in 250 ms.',
      h: `<button class="tn-swap" type="button"><span class="label">Follow</span></button>`,
      i(el) {
        const b = $(el, '.tn-swap'); let on = false;
        b.onclick = () => { on = !on; b.classList.toggle('on', on); swapLabel(b, on ? 'Following' : 'Follow'); };
      },
    },
    {
      key: 'text-stagger', f: 'numbers',
      t: 'Staggered text reveal',
      n: 'Headline, then body, then button, each <b>100 ms</b> behind the last, rising 8 px out of a blur. Reading order and motion order match.',
      h: `<div class="stack-v"><div class="tn-rev reveal"><h4>Your week, sorted.</h4><p>Three meetings moved, two tasks done, one hour freed on Thursday.</p><a class="btn small" href="#text-and-number-motion" onclick="return false">See the plan</a></div><button class="btn quiet small" type="button">Replay</button></div>`,
      i(el) { const r = $(el, '.reveal'); $(el, '.btn.quiet').onclick = () => restart(r, 'reveal'); },
    },
    {
      key: 'text-shimmer', f: 'loading',
      t: 'Shimmer text for loading',
      n: 'A bright band sweeps through the letters every 1.5 s using a clipped gradient. It says "working" without a spinner. Under reduced motion it stays plain grey.',
      h: `<span class="shimmer tn-think">Thinking about your question…</span>`,
    },
    {
      key: 'clear-dissolve', f: 'inputs',
      t: 'Input clear with a dissolve',
      n: 'Tap the clear button: each word lifts and blurs away <b>30 ms after the one before</b>, while the field is already empty and focused for typing.',
      h: `<div class="input-wrap"><input type="search" aria-label="Search" value="warm minimal living room ideas"><button class="clear" type="button" aria-label="Clear search">${DD.icon.x}</button></div>`,
      i(el) {
        const inp = $(el, 'input');
        $(el, '.clear').onclick = () => { if (!inp.value) inp.value = 'warm minimal living room ideas'; else clearWithDissolve(inp); };
      },
    },
  ],
});
}
