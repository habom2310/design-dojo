# Landing page sections: web

HTML, CSS and JS for each pattern in [SKILL.md](../SKILL.md), under the same headings.

## Say the outcome, and for whom

**Looks like:** "Supercharge your quotes with AI", centred in gradient text, becomes "Send the quote before you leave the job." in plain ink, with "Quoting for plumbers and electricians, from your phone." under it.

**Rule of thumb:** the headline is what the customer has at the end, and the line under it says what the product is and who it's for. Strike out every adjective and every verb that would fit any product (supercharge, streamline, seamless, all-in-one, powerful). If nothing is left, the line had no message yet. Then set it in one plain colour: gradient text decorates words that should carry themselves.

- **Swap test:** put a competitor's name on the page. If the headline still works, it isn't about your product.
- **Make it concrete:** a moment, a time or an amount beats a quality. "Before you leave the job" beats "faster". Only promise what the product really does.
- **Left aligned** reads quicker once there's a product shot to sit beside it.
- **Remove a doubt at the button** with one short true line, such as "No card needed. Cancel any time."

```html
<!-- before -->
<h1 class="gradient-text">Supercharge your quotes with AI</h1>
<p>The all-in-one platform to streamline and scale your business.</p>

<!-- after: outcome, then what it is and for whom -->
<h1>Send the quote before you leave the job.</h1>
<p class="lede">Quoting for plumbers and electricians, from your phone.</p>
<a class="btn-primary" href="/start">Start free</a>
<p class="reassure">No card needed. Cancel any time.</p>
```

```css
.hero    { text-align: start; }
.hero h1 { color: var(--text); max-width: 14ch; text-wrap: balance; }
.reassure { font-size: 0.875rem; color: var(--text-muted); }
```

Native apps: the same two lines head a welcome screen and the first line of the store listing. Use the platform's large title style in the normal label colour (`.font(.largeTitle.bold())`, `MaterialTheme.typography.displaySmall`, `textTheme.displaySmall`), and keep it to three lines at the default text size.

## One real quote beats a big number

**Looks like:** "Trusted by 10,000+ users" over a row of grey logos is replaced by one sentence from a customer, with their name, their job and a figure in it.

**Rule of thumb:** proof is something a visitor could check. A round user count and unnamed logos can't be, so they read as filler. One quote needs three things: a **name**, a **role and company**, and a **result with a unit** (hours, days, money, a count). "Great tool, love it" has none.

- **Only real quotes.** Never make one up, and never let generated copy fill the gap. Get the person's permission for the words, name and photo. No customers yet? Leave the section out, or show the product instead.
- **Get the number by asking** "What did this take before, and what does it take now?"
- **Weight the result, not the praise.** The figure can be bolder; the quote marks stay small.
- A logo row can stay when the companies are real customers who agreed, best next to a quote from one of them.

```html
<figure class="quote">
  <blockquote>
    <p>Quotes went from <strong>two evenings a week to 20 minutes</strong>. I send them from the van.</p>
  </blockquote>
  <figcaption>
    <img src="/people/customer.jpg" alt="" width="40" height="40">
    <span><b>Full name</b><br>Role, Company</span>
  </figcaption>
</figure>
```

```css
.quote { margin: 0; max-width: 44ch; }
.quote blockquote { margin: 0; font-size: 1.25rem; line-height: 1.45; text-wrap: pretty; }
.quote strong { font-weight: 650; }
.quote figcaption { display: flex; gap: 12px; align-items: center; margin-top: 16px; font-size: 0.875rem; }
.quote img { border-radius: 50%; object-fit: cover; }
```

```jsx
// React: a quote missing its name, role or company doesn't render
function Quote({ children, name, role, company, photo }) {
  if (!name || !role || !company) return null;
  return (
    <figure className="quote">
      <blockquote><p>{children}</p></blockquote>
      <figcaption>
        {photo && <img src={photo} alt="" width="40" height="40" />}
        <span><b>{name}</b><br />{role}, {company}</span>
      </figcaption>
    </figure>
  );
}
```

Native apps: on a paywall, one quote above the price does more than a carousel of five-star cards. Group it so screen readers read the quote and the name as one item.

## Show the product, not adjectives

**Looks like:** three matching cards with a coloured icon and one word each (Fast, Secure, Easy) become three cards that each hold a small working piece of the product, titled with what it does for you: a quote line with its price, an "Opened 14:02" receipt, a deposit marked paid.

**Rule of thumb:** each feature card answers "what will I see on my screen?" Replace the icon with a cropped piece of the real interface holding believable data, and replace the adjective with a verb and a result. If a card has nothing to show, it's a sentence, not a feature: move it to the text or drop it.

| Instead of | Write | Show |
| --- | --- | --- |
| Fast | A photo becomes a priced line | The line item with its price |
| Secure | Only your team sees costs | The share dialog with who can view |
| Easy | See when they open it | The "Opened 14:02" row |

- **Crop to one thing.** One row or one control at readable size (12px text or more), not a whole dashboard shrunk to a thumbnail.
- **Build it in HTML when you can,** so it's sharp, follows dark mode and can be read. Mark it `aria-hidden="true"` when the title already says the same thing.
- **Cards don't have to match.** Give the most important feature two columns, and let the others be smaller.
- **Drop "Learn more"** under every card unless there really is a page with more; then name it ("How deposits work").

```html
<ul class="features">
  <li class="feature wide">
    <div class="peek" aria-hidden="true"><span>Swap kitchen mixer tap</span><b>£145.00</b></div>
    <h3>A photo becomes a priced line</h3>
    <p>Take a picture of the job and check the price before it's added.</p>
  </li>
  <li class="feature">…</li>
  <li class="feature">…</li>
</ul>
```

```css
.features { display: grid; gap: 16px; padding: 0; list-style: none; }
.feature  { display: grid; gap: 8px; align-content: start; }
.peek     { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 96px;
            padding: 16px; border-radius: 16px; background: var(--surface-2); font-variant-numeric: tabular-nums; }
@media (min-width: 720px) {
  .features { grid-template-columns: repeat(4, 1fr); }
  .feature.wide { grid-column: span 2; }
}
```

Native apps: on onboarding pages, render the real component with sample data (the same `QuoteRow` the app uses) instead of an illustration. It never goes out of date and it teaches the interface before the first tap.

## Stagger the entrance, headline first

**Looks like:** instead of the whole hero fading in at once, the headline arrives first, then the subhead, then the buttons, then the product shot rises in last.

**Rule of thumb:** the order of the entrance is the order you want people to read. 80–120 ms between hero blocks (big blocks sit at the top of the stagger scale in `motion-principles`, rule 7), 400–600 ms each, ease-out, 8–16 px of rise. Whole sequence done in under about 1 s.

```css
.hero > * {
  opacity: 0; translate: 0 12px;
  animation: rise 520ms var(--ease-out, cubic-bezier(.2,.8,.2,1)) forwards;
  animation-delay: calc(var(--i, 0) * 100ms);
}
@keyframes rise { to { opacity: 1; translate: 0 0; } }
@media (prefers-reduced-motion: reduce) {
  .hero > * { animation: none; opacity: 1; translate: none; }
}
```

```html
<h1 style="--i:0">…</h1><p class="lede" style="--i:1">…</p>
<div class="actions" style="--i:2">…</div><figure class="product-shot" style="--i:3">…</figure>
```

## Drop the eyebrow badge unless it says something new

**Looks like:** the small pill above the headline ("✦ Day-ahead forecasting for utility-scale solar") is gone, and the headline starts the page.

**Rule of thumb:** keep an eyebrow only when it carries news or a fact the headline doesn't (a launch, "New: API v2", a funding round, a category people search for). If it repeats the headline in smaller words, delete it. Never more than one.

```html
<!-- before -->
<span class="eyebrow">✦ Day-ahead forecasting for utility-scale solar</span>
<h1>Know tomorrow's output before the sun does.</h1>

<!-- after: the subhead already says what it is -->
<h1>Know tomorrow's output <em>before the sun does.</em></h1>
<p class="lede">Sundog turns weather models and your plant's own history into an hour-by-hour forecast…</p>
```

## Stop boxing everything in

**Looks like:** before, there is a border around the nav button, the secondary button, every stat card, the sidebar, the chart and even a big outlined ring behind the hero. After, the same layout reads cleaner with almost no outlines.

**Rule of thumb:** group with spacing and a slight change of surface, not with lines. Keep a border only where it is the only thing separating two surfaces of the same colour (an input, the edge of a product shot on a matching background). When you do need one, make it faint (see "alpha borders" in `color-and-palettes`).

```css
/* before */
.stat, .sidebar, .chart, .btn-secondary, .nav-cta { border: 1px solid #333; }

/* after: surfaces step up in lightness, gaps do the grouping */
.panel   { background: oklch(0.20 0.01 260); border-radius: 16px; }
.stat    { background: transparent; padding: 12px 0; }          /* no box at all */
.stats   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.product-shot { box-shadow: 0 0 0 1px oklch(1 0 0 / 0.06); }    /* one hairline at the outer edge only */
```

## Remove decorative status dots

**Looks like:** the green dots in front of every sidebar item ("● Mesa Verde Flats", "● Kettle Basin") disappear and nothing is lost.

**Rule of thumb:** a dot is a status, so it must mean something and differ between items (online vs offline, new vs read). If every item has the same dot, it's decoration: remove it. Show state with words or one icon on the items that differ (see `launch-checklist` on saying status in words, not colour alone).

```css
/* only the item that needs attention gets a marker, and it has a label */
.site[data-status="offline"]::after { content: "Offline"; font-size: 12px; color: var(--warn-text); }
```

## One clear primary action

**Looks like:** before, two similar pill buttons sit side by side and nothing stands out. After, the headline is a step larger, the primary button is bigger and filled, and the second action is a plain text link with an arrow ("See how it works →").

**Rule of thumb:** one filled button per screen. The second action is a text link or a quiet ghost button, never a twin: two buttons of the same size and weight compete for the same click. Give the headline a clear size step over everything else (at least 2× the subhead), so the eye lands headline → button.

```css
.hero h1  { font-size: clamp(2.5rem, 6vw, 4.5rem); }
.lede     { font-size: clamp(1rem, 1.4vw, 1.125rem); }
.btn-primary { padding: 14px 24px; font-weight: 600; border-radius: 999px; }
.link-arrow { padding: 14px 8px; color: var(--text-muted); text-decoration: none; }
.link-arrow::after { content: " →"; transition: margin-left 150ms var(--ease-out); }
.link-arrow:hover::after { margin-left: 4px; }
```

## Tight leading, spacing that grows down the page

**Looks like:** red measuring marks show the gaps between headline, subhead, buttons and product shot (for example 35, 30, 44 and 84 px). The fix tightens the headline's line height and gives each gap a step on a clear scale.

**Rule of thumb:** big display type wants line-height around 1.0–1.1 (body text keeps about 1.6; every level is in `typography`). Gaps grow as you move down and out: headline → subhead smallest, subhead → buttons larger, buttons → product shot largest (for example 16, 32, 80 px). Take every value from one spacing scale; two gaps that differ by a few pixels look like a mistake.

```css
/* Spacing tokens are the scale from `layout-and-spacing` (--space-N is N × 4px). */
.hero h1      { line-height: 1.05; letter-spacing: -0.02em; margin-block-end: var(--space-4); }
.hero .lede   { line-height: 1.5; max-width: 52ch; margin-block-end: var(--space-8); }
.hero .actions{ margin-block-end: var(--space-20); }
```

Tight tracking on big type is covered in `visual-polish-details`, "Big type, tighter letter spacing"; font sizes and line heights for every text level are in `typography`.

## Replace the generic glow with a backdrop that fits

**Looks like:** two soft orange orbs on near-black become a dusk sky: deep navy at the top fading to a warm horizon behind the product shot, which suits a solar-forecast product.

**Rule of thumb:** the blurred glow orb is the most common AI hero background. Pick a backdrop that says something about the product: a sky for weather or energy, paper for writing tools, a map for logistics. A gradient is fine; it just shouldn't be the default purple or orange blob. Plain is fine too: with no backdrop at all, spend the one accent colour on the product shot and the primary button, and nowhere else on the screen.

```css
.hero {
  background:
    radial-gradient(120% 60% at 50% 100%, oklch(0.78 0.12 60) 0%, transparent 60%), /* warm horizon */
    linear-gradient(to bottom in oklch, oklch(0.22 0.06 260), oklch(0.38 0.08 250) 55%, oklch(0.70 0.10 60));
}
```

Mix gradients in OKLCH so they don't go grey in the middle (see `color-and-palettes`).

## Add grain to smooth gradients

**Looks like:** the same sky picks up a fine film-like noise, so it reads as a surface instead of a flat vector fill, and colour bands on cheap screens disappear.

**Rule of thumb:** a 3–6% opacity noise layer over the gradient, not over text. Use a small tiled image or an inline SVG `feTurbulence`; don't animate it.

```css
.hero { position: relative; isolation: isolate; }
.hero::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: 0.05;
  mix-blend-mode: overlay;
}
```

## Make the product shot look live

**Looks like:** the dashboard in the hero stops being a frozen screenshot: its figures tick by small amounts (836 → 829 → 825 MWh, 6.9% → 7.9%) and it shows a fuller list (a fourth site appears), so it reads as a real product in use.

**Rule of thumb:** use real-looking, specific data, and let one or two numbers change gently every few seconds with the digit roll from `text-and-number-motion`. Small changes only; a hero that keeps jumping pulls attention from the headline. Stop it when the shot is off screen and under reduced motion.

```js
const fig = document.querySelector('[data-live="energy"]');
let v = 836;
const tick = () => { v += Math.round((Math.random() - 0.5) * 10); fig.textContent = v; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  let id;
  new IntersectionObserver(([e]) => {
    clearInterval(id);
    if (e.isIntersecting) id = setInterval(tick, 2500);
  }).observe(fig);
}
```

Mark changing figures `aria-hidden` or `aria-live="off"` so screen readers aren't read a new number every few seconds.

## A gentle 3D parallax on the product shot

**Looks like:** as the cursor moves over the hero, the product shot tilts slightly toward it in 3D and the headline stays still, so the page has depth without moving the text.

**Rule of thumb:** tilt only the product shot, at most 4–6° (less than a hover card, because it's big), with perspective around 1200–1600 px and a short smoothing so it trails the cursor. Text never moves. Ease back to flat when the pointer leaves. For a card-sized tilt with glare, use the recipe in `hover-depth-effects`.

```css
.hero { perspective: 1400px; }
.product-shot { transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform 600ms var(--ease-out); will-change: transform; }
```

```js
const hero = document.querySelector('.hero'), shot = hero.querySelector('.product-shot');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (fine && !reduce) {
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    shot.style.setProperty('--ry', `${x * 8}deg`);   // ±4°
    shot.style.setProperty('--rx', `${-y * 6}deg`);  // ±3°
  });
  hero.addEventListener('pointerleave', () => { shot.style.setProperty('--rx', '0deg'); shot.style.setProperty('--ry', '0deg'); });
}
```
