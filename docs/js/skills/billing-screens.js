/* billing-screens: the next charge first, no surprises, and a plain way out */
{
const { $, $$, reduce } = DD;

const slot = '<div class="seg-slot"></div>';
const svg = (d, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const WARN = svg('<path d="M12 4L2.5 20h19L12 4zM12 10v4M12 17h.01"/>'), OK = svg('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>');
const DOWN = svg('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', 18);

const box = (inner, on = '') => `<div class="bl"><div class="bl-in"${on ? ` data-${on}` : ''}>${inner}</div></div>`;
const charge = (note = 'Visa ending 4242') => `<section class="bl-card bl-charge"><p class="bl-lab">Next charge</p><p class="bl-sum">$120.00</p><p class="bl-when">May 14, 2026<span class="bl-with"> · ${note}</span></p></section>`;
const plan = '<section class="bl-card bl-plan"><div class="bl-row"><div><b>Team plan</b><p class="bl-sub">6 seats, $20 each a month</p></div><button type="button" class="bl-btn">Change plan</button></div><ul class="bl-list"><li>Unlimited projects</li><li>Shared calendars</li><li>Guest access</li><li>Priority support</li></ul></section>';
const usage = '<section class="bl-card bl-use"><div class="bl-row"><b>Storage</b><span class="bl-sub">64 of 100 GB</span></div><div class="bl-bar" role="img" aria-label="64 of 100 gigabytes used"><i></i></div></section>';

// Sections glide to their new places, so you can follow the charge to the top
function glide(root, change) {
  const parts = $$(root, '.bl-card'), was = parts.map(c => c.getBoundingClientRect());
  change();
  if (reduce()) return;
  const k = root.getBoundingClientRect().width / root.offsetWidth || 1;
  parts.forEach((c, i) => {
    const y = (was[i].top - c.getBoundingClientRect().top) / k;
    if (Math.abs(y) > 1) c.animate([{ translate: `0 ${y}px` }, { translate: '0 0' }], { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  });
}
const swap = (el, options, start, change, label) => $(el, '.seg-slot').replaceWith(DD.seg(options, start, change, label));

const BILLS = [['May 14, 2026', '$120.00', 'Upcoming', ''], ['Apr 14, 2026', '$120.00', 'Paid', 'INV-20841'], ['Mar 14, 2026', '$120.00', 'Paid', 'INV-19377'], ['Feb 14, 2026', '$100.00', 'Refunded', 'INV-18020'], ['Jan 14, 2026', '$100.00', 'Paid', 'INV-16754']];
const cell = (name, inner, k = '') => `<td role="cell" class="bl-c-${name}${k}">${inner}</td>`;
const bills = first => {
  const cols = first === 'date' ? ['date', 'sum', 'state', 'id', 'get'] : ['id', 'state', 'sum', 'date', 'get'];
  const names = { date: 'Date', sum: 'Amount', state: 'Status', id: 'Invoice', get: '<span class="vh">Download</span>' };
  const body = BILLS.filter(b => first === 'date' || b[3]).map(([date, sum, state, id]) => {
    const parts = { date, sum, state, id: id || '<span aria-hidden="true">–</span><span class="vh">No number yet</span>', get: id ? `<button type="button" class="bl-get" data-file="${date}" aria-label="Download the invoice from ${date}">${DOWN}</button>` : '' };
    return `<tr role="row"${id ? '' : ' class="is-next"'}>${cols.map(c => cell(c, parts[c])).join('')}</tr>`;
  }).join('');
  return `<table role="table" class="bl-bills" data-first="${first}" aria-label="Invoices"><thead role="rowgroup"><tr role="row">${cols.map(c => `<th role="columnheader" scope="col" class="bl-c-${c}">${names[c]}</th>`).join('')}</tr></thead><tbody role="rowgroup">${body}</tbody></table>`;
};

// Prices per seat, 6 seats, 15 of the 30 days left
const SEATS = 6, LEFT = 15, DAYS = 30, PLANS = { Starter: 12, Team: 20, Business: 32 };
const usd = n => `$${n.toFixed(2)}`;
const dueToday = name => Math.max(0, (PLANS[name] - PLANS.Team) * SEATS) * LEFT / DAYS;

DD.skill({
  slug: 'billing-screens',
  name: 'Billing screens',
  group: 'Pages',
  tagline: 'How much, when, and no surprises.',
  blurb: 'How to lay out a billing or subscription page: the next charge at the top, a warning while a card can still be replaced, invoices you find by date, the exact amount before a plan change, and a cancel link that neither shouts nor hides.',
  css: `
  .bl { container-type: inline-size; width: 100%; max-width: 560px; text-align: left; font-size: 15px; line-height: 1.4; }
  .bl-in { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 12px; background: var(--surface); border-radius: 16px; }
  .bl :is(p, ul) { margin: 0; }
  .bl-card { background: var(--surface-2); border: 1px solid var(--line); border-radius: 12px; padding: 16px; }
  .bl-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .bl-sub, .bl-lab, .bl-when { font-size: 14px; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .bl-btn { font: inherit; font-size: 14px; font-weight: 600; min-height: 44px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--field-border); background: none; color: var(--ink); white-space: nowrap; cursor: pointer; }
  .bl-btn.is-main { background: var(--ink); border-color: transparent; color: var(--bg); }
  @media (hover: hover) { .bl-btn:not(.is-main):hover { background: var(--surface); } }
  .bl .bl-sum { font-size: 39px; font-weight: 600; line-height: 1.15; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; margin-block: 2px 4px !important; }
  .bl-bar { height: 6px; margin-top: 12px; border-radius: 3px; background: var(--line); overflow: hidden; }
  .bl-bar i { display: block; width: 64%; height: 100%; border-radius: inherit; background: var(--ink-2); }
  .bl-list { display: grid; gap: 6px; padding: 14px 0 0 18px; margin-top: 14px !important; border-top: 1px solid var(--line); font-size: 14px; color: var(--ink-2); }
  .bl-in[data-lead] .bl-list { display: none; }
  .bl-in[data-lead] .bl-charge { order: -1; }
  .bl-in:not([data-lead]) .bl-charge { display: flex; flex-wrap: wrap; gap: 4px; padding-block: 12px; font-size: 14px; color: var(--ink-2); }
  .bl-in:not([data-lead]) .bl-charge > p { font-size: inherit; font-weight: 400; letter-spacing: 0; line-height: 1.4; margin: 0 !important; color: inherit; }
  .bl-in:not([data-lead]) .bl-lab::after { content: ":"; }
  .bl-in:not([data-lead]) .bl-when::before { content: "on "; }
  .bl-in:not([data-lead]) .bl-with { display: none; }

  .bl-note { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; align-items: start; border-radius: 12px; padding: 14px 16px; background: light-dark(oklch(95.5% 0.045 85), oklch(30% 0.045 80)); }
  .bl-note svg { margin-top: 1px; color: light-dark(oklch(50% 0.12 65), oklch(83% 0.13 85)); }
  .bl-note p { font-size: 14px; }
  .bl-note b { font-size: 15px; }
  .bl-note .bl-btn { grid-column: 2; justify-self: start; margin-top: 8px; }
  .bl-note.is-good { background: light-dark(oklch(95% 0.04 150), oklch(29% 0.045 150)); }
  .bl-note.is-good svg { color: light-dark(oklch(45% 0.12 150), oklch(82% 0.13 150)); }
  .bl-note.is-bad { background: light-dark(oklch(94.5% 0.03 25), oklch(30% 0.06 25)); }
  .bl-note.is-bad svg { color: light-dark(oklch(50% 0.18 27), oklch(80% 0.11 25)); }
  .bl-row .bl-btn { flex: none; }
  .bl-say { order: -2; }
  @media (prefers-reduced-motion: no-preference) {
    .bl-note, .bl-quote { animation: bl-in 200ms var(--ease-out); }
    @keyframes bl-in { from { opacity: 0; transform: translateY(4px); } }
  }
  @container (min-width: 480px) {
    .bl-in { padding: 16px; }
    .bl-note { grid-template-columns: auto minmax(0, 1fr) auto; }
    .bl-note > div { align-self: center; }
    .bl-note .bl-btn { grid-column: 3; margin: 0; align-self: center; }
    .bl-list { grid-template-columns: 1fr 1fr; }
    .bl .bl-quote { min-height: 160px; }
  }

  .bl-bills { width: 100%; border-collapse: collapse; font-size: 14px; font-variant-numeric: tabular-nums; }
  .bl-bills :is(th, td) { padding: 0 8px; text-align: start; font-weight: 400; white-space: nowrap; }
  .bl-bills th { height: 36px; font-size: 13px; color: var(--ink-2); }
  .bl-bills td { height: 48px; border-top: 1px solid var(--line); }
  .bl-bills .bl-c-sum { text-align: end; }
  .bl-bills .bl-c-state { padding-inline-start: 24px; color: var(--ink-2); }
  .bl-bills td.bl-c-id { font-family: var(--mono); font-size: 13px; color: var(--ink-2); }
  .bl-bills .bl-c-get { width: 44px; padding: 0; text-align: end; }
  .bl-bills[data-first="id"] td.bl-c-id { font-size: 14px; font-weight: 600; color: var(--ink); }
  .bl-bills[data-first="id"] td.bl-c-date { color: var(--ink-2); }
  .bl-bills[data-first="date"] td.bl-c-date { font-weight: 550; }
  .bl-bills .is-next td { color: var(--ink-2); font-weight: 400 !important; }
  .bl-get { display: inline-grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 8px; background: none; color: var(--ink-2); cursor: pointer; }
  @media (hover: hover) { .bl-get:hover { background: var(--surface); color: var(--ink); } }
  .bl-table { padding: 8px 8px 4px; }
  .bl-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 4px 8px; border-top: 1px solid var(--line); font-size: 14px; color: var(--ink-2); }
  .bl-text { font: inherit; font-size: 14px; min-height: 44px; padding: 0; border: 0; background: none; color: var(--ink); text-decoration: underline; text-decoration-color: var(--ink-2); text-underline-offset: 4px; cursor: pointer; }
  .bl-text:hover { text-decoration-color: currentColor; }
  /* Narrow: two lines a row, in the same reading order */
  @container (max-width: 479px) {
    .bl-bills, .bl-bills tbody { display: block; }
    .bl-bills thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .bl-bills tr { display: grid; grid-template-columns: auto 1fr auto 44px; column-gap: 8px; align-items: center; padding: 8px 0 8px 8px; }
    .bl-bills tbody tr + tr { border-top: 1px solid var(--line); }
    .bl-bills td { height: auto; padding: 0; border: 0; }
    .bl-bills .bl-c-get { grid-area: 1 / 4 / span 2; min-height: 44px; }
    .bl-bills .bl-c-sum { grid-area: 1 / 3; }
    .bl-bills .bl-c-state { padding: 0; font-size: 13px; }
    .bl-bills[data-first="date"] .bl-c-date { grid-area: 1 / 1 / auto / span 2; }
    .bl-bills[data-first="date"] .bl-c-state { grid-area: 2 / 3; text-align: end; }
    .bl-bills[data-first="date"] .bl-c-id { grid-area: 2 / 1 / auto / span 2; }
    .bl-bills[data-first="id"] .bl-c-id { grid-area: 1 / 1 / auto / span 2; }
    .bl-bills[data-first="id"] .bl-c-state { grid-area: 2 / 1; }
    .bl-bills[data-first="id"] .bl-c-date { grid-area: 2 / 3; font-size: 13px; text-align: end; }
  }

  .bl-plans { display: grid; gap: 8px; border: 0; margin: 0; padding: 0; }
  .bl-plans legend { padding: 0; margin-bottom: 10px; font-weight: 600; }
  .bl-pick { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 14px; border: 1px solid var(--line); border-radius: 8px; cursor: pointer; }
  .bl-pick:has(:checked) { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
  .bl-pick input { width: 18px; height: 18px; margin: 0; accent-color: var(--ink); }
  .bl-pick span:last-child { margin-inline-start: auto; }
  .bl-quote { display: grid; gap: 4px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--line); min-height: 184px; align-content: start; }
  .bl-due { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-weight: 600; }
  .bl-due b { font-size: 25px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
  .bl-quote .bl-btn { margin-top: 12px; width: 100%; }

  .bl-end { display: grid; justify-items: start; gap: 8px; padding: 0 4px; }
  .bl-alarm { width: 100%; min-height: 56px; border: 0; border-radius: 12px; font: inherit; font-size: 17px; font-weight: 700; color: white; background: oklch(54% 0.21 27); cursor: pointer; }
  .bl-maze { width: 100%; }
  .bl-maze details { border: 1px solid var(--line); border-radius: 8px; padding: 0 14px; background: var(--surface-2); }
  .bl-maze details details { margin-bottom: 14px; }
  .bl-maze summary { min-height: 48px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; list-style: none; }
  .bl-maze summary::-webkit-details-marker { display: none; }
  .bl-maze summary::after { content: "+"; color: var(--ink-2); font-size: 18px; }
  .bl-maze details[open] > summary::after { content: "\\2212"; }
  .bl-maze .bl-text { display: block; margin-bottom: 8px; }
  .bl-sheet { width: min(400px, calc(100% - 32px)); margin: auto; padding: 24px; border: 0; border-radius: 16px; background: var(--surface-3); color: var(--ink); box-shadow: 0 0 0 1px var(--line), var(--shadow-3); text-align: left; font-size: 15px; line-height: 1.45; }
  .bl-sheet::backdrop { background: rgb(0 0 0 / 0.45); }
  .bl-sheet h2 { font: 600 20px/1.3 var(--font); letter-spacing: -0.01em; }
  .bl-sheet ul { margin: 12px 0 20px; padding-left: 18px; display: grid; gap: 6px; }
  .bl-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  :root[data-view="phone"] .bl-sheet { width: 100%; max-width: none; margin: auto 0 0; border-radius: 24px 24px 0 0; padding-bottom: calc(24px + env(safe-area-inset-bottom)); }
  @media (prefers-reduced-motion: no-preference) {
    .bl-sheet[open] { animation: bl-up 300ms var(--ease-out); }
    @keyframes bl-up { from { opacity: 0; transform: translateY(24px); } }
  }
  `,
  demos: [
    {
      wide: true,
      key: 'billing-charge-first', f: 'billing',
      t: 'The next charge goes first',
      n: 'Two questions bring people here: how much, and when. With <b>Plan first</b> the answer is a small line in the middle. With <b>Charge first</b> it\'s the first thing you read, and the plan shrinks to one row.',
      h: `<div class="stack-v">${slot}${box(plan + charge() + usage)}</div>`,
      i(el) {
        const page = $(el, '.bl-in');
        swap(el, [['plan', 'Plan first'], ['charge', 'Charge first']], 'plan', v => glide(page, () => page.toggleAttribute('data-lead', v === 'charge')), 'Billing page');
      },
    },
    {
      wide: true,
      key: 'billing-card-warning', f: 'billing',
      t: 'Warn before the card fails',
      n: 'It\'s April 29 and the card ends with the month. Press <b>Skip to May 14</b> to see what happens. Then try <b>Warning</b>, update the card, and skip ahead again.',
      h: `<div class="stack-v">${slot}${box(`<div class="bl-say" role="status"></div>${charge('<span class="bl-num">Visa ending 4242</span>')}<section class="bl-card bl-row bl-pay"><div><b class="bl-num2">Visa ending 4242</b><p class="bl-sub bl-exp">Expires 04/26</p></div><button type="button" class="bl-btn" data-new>Update</button></section>`, 'lead')}<button type="button" class="btn quiet small" data-skip>Skip to May 14</button></div>`,
      i(el) {
        let warn = false, fresh = false, later = false;
        const say = $(el, '.bl-say'), skip = $(el, '[data-skip]');
        const note = (kind, icon, title, text, btn = '') => `<div class="bl-note ${kind}">${icon}<div><b>${title}</b><p>${text}</p></div>${btn}</div>`;
        const draw = () => {
          const name = fresh ? 'Mastercard ending 8210' : 'Visa ending 4242';
          $(el, '.bl-num').textContent = name; $(el, '.bl-num2').textContent = name;
          $(el, '.bl-exp').textContent = fresh ? 'Expires 09/29' : 'Expires 04/26';
          $(el, '.bl-lab').textContent = later ? (fresh ? 'Paid' : 'Payment failed') : 'Next charge';
          skip.textContent = later ? 'Back to April 29' : 'Skip to May 14';
          say.innerHTML = later
            ? (fresh ? note('is-good', OK, 'Paid on May 14', 'The new card covered it. Nothing to do.') : note('is-bad', WARN, 'Payment failed', 'Your card expired on April 30. Update it to keep your Team plan.'))
            : fresh ? note('is-good', OK, 'Card updated', 'Your May 14 charge is covered.')
            : warn ? note('', WARN, 'Your card expires before the next charge', 'It works until April 30. $120.00 is due on May 14.', '<button type="button" class="bl-btn is-main" data-new>Update card</button>') : '';
          say.hidden = !say.innerHTML;
        };
        el.addEventListener('click', e => { if (e.target.closest('[data-new]')) { fresh = true; later = false; draw(); } });
        skip.addEventListener('click', () => { later = !later; draw(); });
        swap(el, [['none', 'No warning'], ['warn', 'Warning']], 'none', v => { warn = v === 'warn'; fresh = later = false; draw(); }, 'Card about to expire');
        draw();
      },
    },
    {
      wide: true,
      key: 'billing-invoice-rows', f: 'billing',
      t: 'Invoice rows: date first, number last',
      n: 'Find the invoice from March. With <b>Number first</b> you read codes that mean nothing to you. With <b>Date first</b> your eye goes straight down the left edge.',
      h: `<div class="stack-v">${slot}${box(`<section class="bl-card bl-table"><div class="bl-rows">${bills('id')}</div><div class="bl-foot"><span>Latest 4 of 16</span><button type="button" class="bl-text">Show all</button></div></section>`)}</div>`,
      i(el) {
        const rows = $(el, '.bl-rows');
        rows.addEventListener('click', e => { const b = e.target.closest('.bl-get'); if (b) DD.toast(`Invoice from ${b.dataset.file} downloaded`); });
        $(el, '.bl-foot button').addEventListener('click', () => DD.toast('This opens all 16 invoices'));
        swap(el, [['id', 'Number first'], ['date', 'Date first']], 'id', v => { rows.innerHTML = bills(v); }, 'Invoice list');
      },
    },
    {
      wide: true,
      key: 'billing-prorated-amount', f: 'billing',
      t: 'Show today\'s charge before they confirm',
      n: 'Pick Business and confirm. With <b>Price only</b> the $36.00 shows up after you\'ve paid it. With <b>Due today</b> it\'s there first, with where it comes from. Try Starter too.',
      h: `<div class="stack-v">${slot}${box(`<section class="bl-card"><fieldset class="bl-plans"><legend>Change plan</legend>${Object.entries(PLANS).map(([name, price]) => `<label class="bl-pick"><input type="radio" name="bl-plan" value="${name}"${name === 'Team' ? ' checked' : ''}><span>${name}${name === 'Team' ? ' <span class="bl-sub">(current)</span>' : ''}</span><span class="bl-sub">$${price} a seat</span></label>`).join('')}</fieldset><div class="bl-out" aria-live="polite"></div></section>`)}</div>`,
      i(el) {
        const out = $(el, '.bl-out'), radios = $$(el, '.bl-pick input'), uid = `bl-plan-${Math.random().toString(36).slice(2, 7)}`;
        radios.forEach(r => { r.name = uid; });
        let quote = false;
        const draw = () => {
          const name = radios.find(r => r.checked)?.value || 'Team', month = PLANS[name] * SEATS, due = dueToday(name);
          if (name === 'Team') { out.innerHTML = `<div class="bl-quote"><p class="bl-sub">Your plan now: 6 seats, ${usd(month)} a month. Next charge on May 14.</p></div>`; return; }
          const up = due > 0;
          out.innerHTML = quote
            ? `<div class="bl-quote"><p class="bl-due"><span>Due today</span><b>${usd(due)}</b></p><p class="bl-sub">${up ? `${usd(month - PLANS.Team * SEATS)} more a month, for the ${LEFT} of ${DAYS} days left` : 'You keep Team until May 14'}</p><p class="bl-sub">Then ${usd(month)} a month from May 14</p><button type="button" class="bl-btn is-main">${up ? `Pay ${usd(due)} and switch` : 'Switch on May 14'}</button></div>`
            : `<div class="bl-quote"><p class="bl-due"><span>${name}</span><b>${usd(month)}</b></p><p class="bl-sub">a month for 6 seats</p><button type="button" class="bl-btn is-main">Confirm</button></div>`;
          $(out, 'button').addEventListener('click', () => {
            out.innerHTML = `<div class="bl-quote">${quote
              ? `<div class="bl-note is-good">${OK}<div><b>${up ? `You\'re on ${name}` : `${name} starts on May 14`}</b><p>${up ? `${usd(due)} paid, as shown. ` : 'Nothing was charged today. '}Next charge: ${usd(month)} on May 14.</p></div></div>`
              : `<div class="bl-note is-bad">${WARN}<div><b>${up ? `Your card was charged ${usd(due)}` : `${name} is set`}</b><p>${up ? 'Nothing on the page said so before you pressed Confirm.' : 'The page didn\'t say when it starts, or what happens to the days you\'ve paid for.'}</p></div></div>`}</div>`;
          });
        };
        radios.forEach(r => r.addEventListener('change', draw));
        swap(el, [['price', 'Price only'], ['due', 'Due today']], 'price', v => { quote = v === 'due'; draw(); }, 'Before confirming');
        radios.find(r => r.value === 'Business').checked = true;
        draw();
      },
    },
    {
      wide: true,
      key: 'billing-cancel-link', f: 'billing',
      t: 'Cancel is a plain link',
      n: 'Try to cancel each way. The <b>red button</b> is the loudest thing on the page. <b>Buried</b> takes three steps to find. The <b>plain link</b> is quiet, in the open, and says what happens before anything does.',
      h: `<div class="stack-v">${slot}${box(`${charge()}<div class="bl-end"></div>`, 'lead')}<dialog class="bl-sheet" aria-label="Cancel Team plan"><h2>Cancel your Team plan?</h2><ul><li>It stays on until May 14</li><li>You can still download your invoices</li><li>You can resume any time</li></ul><div class="bl-duo"><button type="button" class="bl-btn" data-keep>Keep plan</button><button type="button" class="bl-btn" data-stop>Cancel plan</button></div></dialog></div>`,
      i(el) {
        const end = $(el, '.bl-end'), sheet = $(el, 'dialog');
        const link = '<button type="button" class="bl-text" data-ask>Cancel subscription</button>';
        const ways = {
          loud: '<button type="button" class="bl-alarm" data-ask>CANCEL SUBSCRIPTION</button>',
          buried: `<div class="bl-maze"><details><summary>Account settings</summary><details><summary>Advanced</summary><details><summary>Danger zone</summary>${link}</details></details></details></div>`,
          link,
        };
        let way = 'loud', off = false;
        const draw = () => {
          $(el, '.bl-lab').textContent = off ? 'No more charges' : 'Next charge';
          $(el, '.bl-sum').textContent = off ? '$0.00' : '$120.00';
          $(el, '.bl-when').textContent = off ? 'Team stays on until May 14, 2026' : 'May 14, 2026 · Visa ending 4242';
          end.innerHTML = off ? '<button type="button" class="bl-btn" data-back>Resume plan</button>' : ways[way];
        };
        end.addEventListener('click', e => {
          if (e.target.closest('[data-ask]')) sheet.showModal();
          if (e.target.closest('[data-back]')) { off = false; draw(); $(end, 'button, summary')?.focus(); }
        });
        sheet.addEventListener('click', e => {
          if (e.target === sheet || e.target.closest('[data-keep]')) sheet.close();
          if (e.target.closest('[data-stop]')) { sheet.close(); off = true; draw(); $(end, '[data-back]').focus(); }
        });
        swap(el, [['loud', 'Red button'], ['buried', 'Buried'], ['link', 'Plain link']], 'loud', v => { way = v; off = false; draw(); }, 'Cancel');
        draw();
      },
    },
  ],
});
}
