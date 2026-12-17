---
name: oklch-color-and-dark-mode
description: Colour and theming rules for web and iOS/Android/Flutter apps - the 60-30-10 split (two base colours plus one spark accent, three accents max, blur test), ready-made four-colour app palettes, OKLCH palettes, one-hue shade ramps and gradients, eased scrims, greys from one hue tinted toward the brand, on-brand status colours, tinted shadows, alpha borders, and dark mode where closer layers are lighter (Apple elevated sheets, Material surfaces). Use when choosing a palette, brand shades, colour combo, accent or third colour, tokens, theme, dark mode, greys or shadows, or when a screen looks cheap, busy or muddy or one colour's shades clash. Not for animated colour effects (see hover-depth-effects).
---

# Colour: OKLCH, proportion and dark mode

---

## 1. Build palettes in OKLCH, not HSL

In HSL, "50% lightness" looks far brighter for yellow than for blue, so palettes built by changing only the hue look uneven. OKLCH is perceptual: the same `L` looks equally light whatever the hue.

`oklch(L C H)`:
- **L** lightness, 0%–100%.
- **C** chroma (colourfulness), roughly 0–0.37; most UI colours sit at 0.05–0.2.
- **H** hue angle, 0–360.

Keep L and C fixed and change only H to get a balanced set (tags, avatars, chart series):

```css
:root { --tone-l: 70%; --tone-c: 0.15; }
.tag { background: oklch(var(--tone-l) var(--tone-c) var(--h)); }
.tag.red    { --h: 25; }
.tag.amber  { --h: 75; }
.tag.green  { --h: 150; }
.tag.teal   { --h: 195; }
.tag.blue   { --h: 255; }
.tag.violet { --h: 300; }
```

A tonal scale for one brand hue: keep H, step L, and lower C near the very light and very dark ends (high chroma at extreme lightness falls out of gamut):

```css
:root {
  --brand-h: 260;
  --brand-50:  oklch(97% 0.02 var(--brand-h));
  --brand-100: oklch(93% 0.04 var(--brand-h));
  --brand-300: oklch(80% 0.10 var(--brand-h));
  --brand-500: oklch(62% 0.17 var(--brand-h));
  --brand-700: oklch(45% 0.14 var(--brand-h));
  --brand-900: oklch(28% 0.08 var(--brand-h));
}
```

**One hue per colour family.** When several shades of one colour sit together (a light blue button, a blue selected row, a blue chip) and look fine alone but off together, their hues differ. Keep H identical across the family and change only L, with chroma in a fixed step. A five-shade formula (hue 235, L 0.930 down by 0.103 per shade, C up by 0.02 per darker shade), its contrast table, a console check that finds the shade that drifted, and a prompt for generating a ramp are in [references/shade-ramps.md](references/shade-ramps.md).

Derive states with relative colour syntax instead of hand-picking:

```css
.btn:hover  { background: oklch(from var(--brand-500) calc(l - 0.06) c h); }
.btn:active { background: oklch(from var(--brand-500) calc(l - 0.1) c h); }
```

Check text contrast after choosing L; OKLCH makes it predictable (similar L means similar contrast) but does not guarantee WCAG ratios.

## 2. Interpolate gradients in OKLCH

By default gradients mix in sRGB, which drags complementary colours through grey. Add `in oklch`:

```css
.hero { background: linear-gradient(90deg in oklch, blue, orange); }
.ring { background: conic-gradient(in oklch, oklch(75% 0.18 300), oklch(80% 0.15 120), oklch(75% 0.18 300)); }
```

Use `in oklch longer hue` to go the long way round the colour wheel for rainbow-like sweeps. Also works in `color-mix(in oklch, a, b)`.

## 3. Alpha borders

Use a see-through border instead of a solid hex so it sits naturally on any background, including coloured or image cards.

```css
:root { --border: rgb(0 0 0 / 0.12); }
@media (prefers-color-scheme: dark) { :root { --border: rgb(255 255 255 / 0.12); } }
.card { border: 1px solid var(--border); }
```

The same idea works for dividers, input outlines and subtle hover backgrounds (`rgb(0 0 0 / 0.04)`).

## 4. Dark mode depth: lighter means closer

A dark theme is not the light theme flipped. Inverting light mode turns white cards on a pale grey page into near-black cards on a near-white-turned-black page, and every layer ends up the same flat dark. Shadows barely show on dark backgrounds either, so a dark theme needs its own rule for depth: **the closer a layer sits to the user, the lighter its background.**

Think in three layers:

| Layer | Examples | Dark mode | Light mode |
| --- | --- | --- | --- |
| Background | page, app shell | darkest | light grey or white |
| Cards | grouped lists, panels, tiles | a step lighter | white, often with a soft shadow |
| Pop-ups | sheets, dialogs, menus, popovers, toasts | lightest | white with a stronger shadow |

Light mode shows depth mostly with shadow; dark mode shows it mostly with lightness. That's why the two themes need separate tokens rather than one inverted from the other.

```css
:root {
  /* light: depth from shadow */
  --surface-0: oklch(96.5% 0.004 270);   /* page, pale grey */
  --surface-1: oklch(100% 0 0);          /* cards, white */
  --surface-3: oklch(100% 0 0);          /* pop-ups, white */
  --shadow-1: 0 1px 2px rgb(0 0 0 / 0.06);
  --shadow-3: 0 12px 32px rgb(0 0 0 / 0.14);
  --border: rgb(0 0 0 / 0.08);
}
:root[data-theme="dark"] {
  /* dark: depth from lightness */
  --surface-0: oklch(18% 0.005 270);     /* page (about #141417) */
  --surface-1: oklch(22% 0.006 270);     /* cards */
  --surface-2: oklch(26% 0.007 270);     /* raised cards, sidebars */
  --surface-3: oklch(30% 0.008 270);     /* menus, popovers, dialogs, sheets */
  --shadow-1: none;
  --shadow-3: 0 12px 32px rgb(0 0 0 / 0.5);
  --border: rgb(255 255 255 / 0.10);
}
body    { background: var(--surface-0); }
.card   { background: var(--surface-1); border: 1px solid var(--border); box-shadow: var(--shadow-1); }
.menu,
.dialog,
.sheet  { background: var(--surface-3); box-shadow: var(--shadow-3); }
```

Keep a tiny, consistent chroma and hue in the greys (as above) so the dark theme feels intentional rather than flat black. Steps of about 4% L are visible without looking banded.

### Elevated context: the whole stack moves up when something opens on top

Apple's dark mode uses two sets of background colours, *base* and *elevated*. When a sheet, popover or modal opens, everything inside it switches to the elevated set, so the sheet's own page, cards and inner fields all sit one step lighter than the screen behind it. The sheet reads as closer without needing a heavy shadow, and its inner cards still stand out from the sheet itself.

Do the same on the web by re-pointing the tokens inside any overlay. Components keep using `--surface-0/1/2`; the overlay changes what those mean:

```css
:root[data-theme="dark"] [data-elevated],
:root[data-theme="dark"] dialog,
:root[data-theme="dark"] [popover] {
  --surface-0: oklch(26% 0.007 270);  /* the sheet's own background */
  --surface-1: oklch(30% 0.008 270);  /* cards inside the sheet */
  --surface-2: oklch(34% 0.009 270);  /* fields and rows inside those cards */
}
dialog, [popover], .sheet { background: var(--surface-0); }
```

```html
<div class="sheet" data-elevated>
  <h2>Software update</h2>
  <div class="card">A new version is ready to install.</div>
</div>
```

Stacked overlays (a menu opened from inside a dialog) can nest another `[data-elevated]` step, but two levels is usually enough.

### Reference: Apple's iOS background layers

Handy when a design should feel at home next to iOS, or as a sanity check for your own steps. Base values are from Apple's published system colours; the elevated values are the ones commonly reported for iOS and match Apple's gray scale, so check Apple Design Resources if you need them exact.

| Role | Light | Dark, base | Dark, elevated |
| --- | --- | --- | --- |
| Background (`systemBackground`) | `#FFFFFF` | `#000000` | `#1C1C1E` |
| Cards / grouped content (`secondarySystemBackground`) | `#F2F2F7` | `#1C1C1E` | `#2C2C2E` |
| Content inside cards (`tertiarySystemBackground`) | `#FFFFFF` | `#2C2C2E` | `#3A3A3C` |

For grouped screens like iOS Settings the light theme flips the first two (`systemGroupedBackground` is `#F2F2F7` and the cards are white), while dark mode still steps from black to `#1C1C1E` to `#2C2C2E`. In the web tokens above, prefer a near-black page over pure `#000000` unless you are targeting OLED and true-black on purpose.

### Checklist for a dark theme

- Page darkest, cards lighter, pop-ups lightest; never the same grey for two layers that overlap.
- Anything opened on top switches to the elevated set.
- Borders are light alpha (`rgb(255 255 255 / 0.08–0.12)`), not dark lines.
- Text still meets contrast on the lightest surface, not only on the page.
- Test with the overlay open over a busy screen; if the sheet blends in, raise its step before adding shadow.

## 5. Every grey from one hue

**Looks like:** text, borders, dividers and button fills that feel like one family. A cool slate text colour next to a warm beige divider and a neutral grey button is a common sign of a generated UI.

**Rule of thumb:** pick one hue for all neutrals (usually the brand hue or the background's tint) and give every grey the same H and a small, steady chroma. Only L changes.

```css
:root {
  --gray-h: 70;          /* warm; use the brand hue for a branded tint */
  --gray-c: 0.012;
  --gray-50:  oklch(97% var(--gray-c) var(--gray-h));
  --gray-200: oklch(88% var(--gray-c) var(--gray-h));
  --gray-400: oklch(70% var(--gray-c) var(--gray-h));
  --gray-600: oklch(50% var(--gray-c) var(--gray-h));
  --gray-800: oklch(30% var(--gray-c) var(--gray-h));
  --gray-950: oklch(18% var(--gray-c) var(--gray-h));
}
```

Search the stylesheet for stray `#ccc`, `gray`, `slate-*` or `zinc-*` values mixed with `stone-*` and swap them for this scale. On a tinted section, derive the greys from the section's own hue.

**Tint toward the brand, a little.** A pure neutral like `#18181B` (`oklch(21% 0.006 286)`) next to a teal accent feels pasted together. Pull a few percent of the accent's hue into the neutrals and the surfaces start to belong to it: `#16201F` is about the same lightness with a trace of teal in it (`oklch(23% 0.014 189)`, labelled "4% teal" in the post). Nobody reads it as teal; the screen just feels on purpose. Warm brands get warm greys, cool brands cool ones.

```css
:root {
  --accent-h: 183;                                   /* teal #14B8A6 = oklch(70% 0.12 183) */
  --accent: oklch(70% 0.12 var(--accent-h));
  /* neutrals: the accent's hue, almost no chroma */
  --surface-0: oklch(23% 0.014 var(--accent-h));     /* about #16201F */
  --surface-1: oklch(27% 0.014 var(--accent-h));
  --text-2:    oklch(70% 0.012 var(--accent-h));
}
```

Keep the chroma tiny (about 0.01 to 0.02 in dark themes). Past that the greys read as coloured, and the accent loses its job of being the only colour on screen.

## 6. Eased gradients for fades

**Looks like:** a dark scrim behind a hero title (or a fade at the edge of an image) that melts away with no visible edge. A two-stop linear fade leaves a hard line where it stops.

**Rule of thumb:** use several stops that follow an ease curve instead of a straight line from opaque to clear.

```css
.hero::after {
  content: ""; position: absolute; inset: 0 0 auto; height: 60%;
  background: linear-gradient(
    to bottom,
    oklch(15% 0.02 60 / 0.75) 0%,
    oklch(15% 0.02 60 / 0.68) 12%,
    oklch(15% 0.02 60 / 0.52) 28%,
    oklch(15% 0.02 60 / 0.33) 45%,
    oklch(15% 0.02 60 / 0.16) 62%,
    oklch(15% 0.02 60 / 0.05) 80%,
    oklch(15% 0.02 60 / 0) 100%
  );
}
```

Keep the scrim colour as a darker version of the image's own tone (not pure black) so the fade doesn't look grey. Check text contrast at its lightest point.

## 7. Semantic colours in your palette

**Looks like:** success and error states that still read as green and red but sit in the same mood as the rest of the screen, instead of bright default `#22c55e` and `#ef4444` pasted on top.

**Rule of thumb:** keep the hue that carries the meaning; match L and C to your own palette.

```css
:root {
  --ui-l: 52%; --ui-c: 0.13;                       /* taken from the brand colour */
  --success: oklch(var(--ui-l) var(--ui-c) 140);
  --danger:  oklch(var(--ui-l) var(--ui-c) 28);
  --warning: oklch(calc(var(--ui-l) + 18%) var(--ui-c) 80);
  --info:    oklch(var(--ui-l) var(--ui-c) 245);
}
.toast.success { background: var(--success); }
.toast.error   { background: var(--danger); }
```

When the project already has a design system, use its tokens for every colour, including states, rather than adding new hex values. Never rely on colour alone to carry the state: pair it with an icon and words (see `launch-checklist`).

## 8. Tint shadows with the surface colour

**Looks like:** a card on a coloured background whose shadow looks like a deeper shade of that background. A black or grey shadow on a coloured surface looks dirty.

**Rule of thumb:** make the shadow from the background's hue, darker and a little more saturated, at low alpha.

```css
.section-plum { --bg-h: 330; background: oklch(45% 0.15 var(--bg-h)); }
.section-plum .card {
  box-shadow:
    0 1px 2px  oklch(25% 0.12 var(--bg-h) / 0.35),
    0 8px 24px oklch(25% 0.12 var(--bg-h) / 0.30);
}
```

With relative colour syntax you can derive it from any background token: `oklch(from var(--section-bg) calc(l - 0.25) calc(c + 0.02) h / 0.3)`. On white or very light grey, a neutral shadow is fine.


## 9. Colour proportion: 60-30-10

A palette is not only which colours, but how much of each. Give one colour most of the screen, a second colour a clear supporting share, and keep the third, loudest colour rare. **60% main, 30% second, 10% loud.** The 10% does the work: because it's scarce, the eye goes straight to it.

| Role | Share of what you see | Where it goes |
| --- | --- | --- |
| Main (60%) | most of the area | page and hero background, large surfaces |
| Second (30%) | a clear supporting share | headline text, a product panel or image backdrop, nav, a band or footer section, secondary buttons |
| Loud (10%) | small and rare | the primary call to action, a "new" or discount badge, a price tag, one highlighted word, a small spark or icon |

Count by visible area, not by how many tokens use a colour. A full-bleed background in the main colour can be most of the 60 on its own, while the loud colour may appear on only three or four small things.

Three hero sections shown in the post, as worked examples:

| Feel | Main 60% | Second 30% | Loud 10% | Loud used on |
| --- | --- | --- | --- | --- |
| Calm product site (sparkling tea) | butter cream | forest green `#1E3B2F` | hot pink `#FF3EA5` | "Shop" button, "new" badge, price tag, one script word in the headline |
| Bold event poster (summer festival) | cobalt blue | snow white | acid lime `#D6FF3D` | "early bird" sticker, ticket button, date highlights |
| Dark SaaS app (notes app) | midnight black | electric blue `#2F6BFF` | sunset orange | "Try free" and "Get started" buttons, a small label |

The three hex values in code were read from the post; the other colours are named only, so choose your own values for those.

Notice the third row: in a dark theme the main 60% is the dark surface, and the rules from section 4 still apply inside it.

### As tokens

Name tokens by role, not by hue, so the proportion survives a rebrand:

```css
:root {
  /* main 60% */
  --color-main:       oklch(94% 0.03 85);    /* butter cream */
  --color-on-main:    oklch(30% 0.05 160);   /* text on main */
  /* second 30% */
  --color-second:     #1E3B2F;               /* forest green */
  --color-on-second:  oklch(94% 0.03 85);
  /* loud 10% */
  --color-loud:       #FF3EA5;               /* hot pink */
  --color-on-loud:    oklch(20% 0.02 350);   /* dark text reads better than white on hot pink */
}

.hero            { background: var(--color-main); color: var(--color-on-main); }
.hero h1         { color: var(--color-second); }
.hero .product   { background: var(--color-second); color: var(--color-on-second); border-radius: 999px 999px 24px 24px; }
.hero h1 em      { color: var(--color-loud); font-style: italic; }   /* one loud word */
.btn-primary     { background: var(--color-loud); color: var(--color-on-loud); }
.btn-secondary   { background: transparent; color: var(--color-second); border: 1px solid currentColor; }
.badge-new       { background: var(--color-loud); color: var(--color-on-loud); }
```

```html
<section class="hero">
  <span class="badge-new">New flavour</span>
  <h1>Calm, but make it <em>fizzy.</em></h1>
  <p>Cold-brewed green tea with real fruit. No sugar, no crash.</p>
  <a class="btn-primary" href="/shop">Shop the box</a>
  <a class="btn-secondary" href="/stores">Find a store</a>
  <div class="product"><img src="can.png" alt="Yuzu mint can"></div>
</section>
```

Rules of thumb:
- **One loud colour, used for the one thing you want clicked or noticed.** If the loud colour also decorates dividers, icons and headings, it stops being loud.
- **Secondary buttons never use the loud colour.** Outline or text style in the second colour keeps the primary call to action alone.
- **Pick the loud colour for contrast with the main one**, ideally across the colour wheel (warm on cool, bright on dark): pink on cream and green, lime on blue, orange on near-black.
- **Very bright accents need dark text.** Acid lime and hot pink are light colours; check contrast before putting white text on them, and use the accent as a fill or a large word rather than small body text.
- **Status colours sit outside the budget.** Error red and success green appear only when needed and should not compete with the loud colour in the resting state.

### The same split on a dark app

In a product UI the three roles are usually two neutrals and one accent, not three hues:

| Role | Dark dashboard example | Share |
| --- | --- | --- |
| Main | page background, darkest neutral | 60% |
| Second | cards and sidebar, a lighter neutral (section 4's surface step) | 30% |
| Loud | one accent, here teal: the "New report" button and the latest bar in the chart | 10% |

The accent goes only where an action or the newest data is. Everything else, including icons, chart bars and borders, stays in the neutrals.

### Same weight looks cheap

Two colours that match can share a screen. The trouble starts when a third colour arrives at the **same size** as the other two. A finance app with a dark body, teal cards and an orange header is split roughly 40/30/30: three colours shouting at equal volume, and the screen looks cheap.

The fix is not a new colour but a smaller one. Shrink the third colour to about 10%: the header goes back to the neutral surface and orange survives only as a small "+2.4%" pill on the balance card. Same three colours, now one of them is clearly the accent.

```css
/* before: the third colour fills a whole region */
.app-header { background: oklch(77% 0.165 70); }        /* amber #F59E0B, about 30% of the screen */

/* after: third colour shrunk to one small, meaningful element */
.app-header { background: var(--surface-1); }
.trend-pill {
  background: oklch(77% 0.165 70);
  color: oklch(25% 0.05 70);                             /* dark text on a light accent */
  padding: 2px 10px; border-radius: 999px; font-weight: 600;
}
```

Rule of thumb: when a design feels loud, look for the colour with the most area that isn't the main one. If two colours have about the same share, make one of them small.

### Count your accent: three elements max

Proportion is about area, but count matters too. Mark every element that uses the accent colour. **If it's on more than three things, nothing stands out.**

A music player example: title, heart, progress bar, shuffle, previous, play and next all in teal is **7 accent elements**, and the eye has nowhere to land. Turn the title white, the heart and transport icons grey, and keep teal on the play button and the progress bar: **2 accent elements**, and the one control that matters reads first.

```css
/* the accent is reserved for what the user should look at or press first */
.player__title,
.player__icon      { color: var(--text-1); }       /* white / near white */
.player__icon--soft{ color: var(--text-2); }       /* grey for shuffle, repeat, like */
.player__play      { background: var(--accent); color: var(--on-accent); }
.player__progress  { accent-color: var(--accent); }
```

Paste into the console to count accent-coloured elements on screen:

```js
((accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()) => {
  const probe = Object.assign(document.createElement('i'), { style: `color:${accent}` });
  document.body.append(probe);
  const rgb = getComputedStyle(probe).color; probe.remove();
  const hits = [...document.querySelectorAll('body *')].filter(el => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) return false;
    const cs = getComputedStyle(el);
    const inherited = el.parentElement && getComputedStyle(el.parentElement).color === rgb;
    return cs.backgroundColor === rgb || cs.borderTopColor === rgb && cs.borderTopWidth !== '0px'
      || cs.fill === rgb || cs.stroke === rgb || (cs.color === rgb && !inherited);
  });
  hits.forEach(el => el.style.outline = '2px dashed magenta');
  console.log(hits.length, 'accent elements on screen', hits);
})();
```

It outlines each hit in magenta. Aim for three or fewer per screen; text that inherits the accent from its parent is counted once.

### The blur test

Squint at the screen, or blur it: **you should see three flat zones**, a big main area, a clear second area, and a small spot of accent. If the blurred screen shows a scatter of colours (a different colour per settings icon, a pink button beside a blue one, rainbow toggles), the palette has more than three roles and none of them wins.

```css
/* toggle on in DevTools, or bind to a dev-only key */
html.blur-test body { filter: blur(14px) saturate(1.1); }
```

```js
// dev only: press B to toggle the blur test
addEventListener('keydown', e => {
  if (e.key === 'b' && !e.target.closest('input, textarea, [contenteditable]'))
    document.documentElement.classList.toggle('blur-test');
});
```

When it fails, recolour the extra hues into the neutrals (icon tiles go grey, the second button becomes an outline) until the blur shows 60, 30 and 10 again. Category colours that carry meaning, like chart series or tags, can stay, but keep them at section 1's even lightness and small in area.
### Building the palette: two colours, then a spark

A quick way to reach a 60-30-10 palette is to build it in two steps. First find two colours that already look good together: that pair is the brand and does all the reading. Then add a third colour whose only job is emphasis. Two colours look tidy; the third is what people remember. It is the same idea as "Same weight looks cheap" above, seen from the building side: the third colour earns its place by staying small.

1. **Choose the base pair.** One colour for the big surface, one for headlines and text. A pair from one hue family (light and dark of the same colour) is the safest, because the spark is then the only other hue on the page.
2. **Choose the spark far from both.** High chroma, a hue well away from the base pair, and a clearly different lightness from the colour it sits on. Acid green on clay red, coral on navy, yellow on pink.
3. **Spend the spark on three or four small things.** One word of the headline, the primary button, one badge or sticker, one graphic touch (an arrow, a glow behind the product). Nothing else.
4. **Swap the spark to change the mood.** Keep the base pair and try other sparks; the same layout reads energetic, trustworthy or playful depending on that one colour.

Three worked examples from the post. Each shows the hero with only the base pair first, then again with the spark added:

| Brand | Base pair (main / text) | Spark | Spark used on | Mood the post names |
| --- | --- | --- | --- | --- |
| Running club | clay red `#C15334` / bone white `#F2E8DC` | acid green `#B6FF2E` | second headline word, round "new" badge, primary button, a hand-drawn arrow | unstoppable |
| Fintech card | midnight navy `#0A0D20` / ice blue `#DCEBFF` | hot coral `#FF5C7A` | last headline word, "open an account" and "get the app" buttons, a small status pill, a soft glow behind the card | bold and trustworthy |
| Ice cream | bubblegum pink `#FB8696` / cherry red `#BB1229` | lemon yellow `#FFF540` | middle headline word, starburst price badge, primary button | bursts with joy |

Two of the three base pairs are one hue at two lightnesses (navy and ice blue, pink and cherry), which is why each spark stands out so clearly.

```css
:root {
  --base-bg:  #0A0D20;   /* midnight navy: the big surface */
  --base-ink: #DCEBFF;   /* ice blue: headlines and text */
  --spark:    #FF5C7A;   /* hot coral: emphasis only */
}

/* Trying sparks: keep lightness and chroma, turn the hue away from the base.
   Set --spark-turn to 120-200 and compare. Needs relative colour syntax. */
@supports (color: oklch(from red l c h)) {
  :root[data-try-spark] {
    --spark: oklch(from var(--base-bg) 0.72 0.2 calc(h + var(--spark-turn, 150)));
  }
}

.hero           { background: var(--base-bg); color: var(--base-ink); position: relative; isolation: isolate; }
.hero h1 .spark { color: var(--spark); }                        /* one word */
.btn-primary    { background: var(--spark); color: var(--base-bg); }
.btn-secondary  { background: transparent; color: var(--base-ink); border: 1px solid currentColor; }

/* sticker or price badge */
.badge-burst {
  display: grid; place-items: center;
  inline-size: 6rem; aspect-ratio: 1;
  background: var(--spark); color: var(--base-bg);
  font-weight: 800; text-align: center; rotate: -8deg;
  clip-path: polygon(50% 0%, 60% 11%, 75% 7%, 78% 22%, 93% 25%, 89% 40%, 100% 50%, 89% 60%,
    93% 75%, 78% 78%, 75% 93%, 60% 89%, 50% 100%, 40% 89%, 25% 93%, 22% 78%, 7% 75%,
    11% 60%, 0% 50%, 11% 40%, 7% 25%, 22% 22%, 25% 7%, 40% 11%);
}

/* soft glow of the spark behind the product image */
.hero .product { position: relative; }
.hero .product::before {
  content: ""; position: absolute; inset: -15%; z-index: -1;
  background: radial-gradient(closest-side, color-mix(in oklch, var(--spark) 45%, transparent), transparent);
  filter: blur(24px);
}
```

```html
<section class="hero">
  <h1>Money that <span class="spark">moves.</span></h1>
  <p>One card for spending, saving and sending.</p>
  <a class="btn-primary" href="/signup">Open an account</a>
  <a class="btn-secondary" href="/plans">See plans</a>
  <div class="product"><img src="card.png" alt="Vault card"></div>
  <span class="badge-burst">2 for £6</span>
</section>
```

Check contrast before you ship it:
- **Text on the spark:** use whichever base colour reads better. On the coral above, navy gives about 6.5:1 and white only about 3:1. Lime and lemon need dark text.
- **The spark as a headline word:** fine as large display type when the sentence still reads without it. Lemon on bubblegum pink is only about 2:1, so in that hero it works as a loud word next to cherry-red words, not for anything people must read.
- **The base pair itself:** the post's pairs are tuned for big display type (clay red and bone white about 3.8:1, cherry on pink about 2.8:1). Put body text on a higher-contrast pair, such as the dark base colour on a light panel.

### Four-colour palettes for app UI

Product screens usually need one more colour than 60-30-10 names: a quiet second accent for ambience. A ready-made app palette is four colours in fixed roles:

| Role | Light theme | Dark theme |
| --- | --- | --- |
| Background (~60%) | near-white, tinted toward the accent | near-black, tinted toward the accent |
| Contrast (~30%) | near-black ink for all text and icons | a shade one small step lighter, for cards, chips and tab bar; text is white |
| Action (~10%) | primary button, active tab, selected chip, key labels | same |
| Glow (a few touches) | a neighbouring hue for a hero glow, a second data series, one badge | same |

How the good ones are built:
- **Neutrals share the accent's hue** at very low chroma (about 0.01 to 0.05 in OKLCH), so background, ink and accent read as one family.
- **The dark card shade is a small step**: about 8 to 11 points of OKLCH lightness above the background, never a second colour.
- **The two accents are neighbours** 40 to 70 degrees apart on the hue wheel (violet and pink, lime and aqua, amber and ember), or one accent and its muted twin. Contrast comes from accent against neutral, not accent against accent.
- **Choose the action accent by contrast**, then the text on it. Bright accents (lime, amber, pink on dark) take the background colour as text; mid-tone ones (terracotta, violet on light) take white. The other accent becomes the glow.

Five tested starters with hex and OKLCH values, contrast checks, a `data-palette` token set and a sample screen are in [references/palettes.md](references/palettes.md): Mocha Cream and Digital Lavender (light), Acid Lime, Molten Amber and Velvet Orchid (dark). Load that file when someone asks for a ready-made palette, colour combo or theme to start from.

### Quick check: measure the split

Paste into the browser console on a finished page to estimate how much of the visible screen each role covers. It samples a grid of points and reads the topmost background or text colour at each one.

```js
(() => {
  const roles = ['--color-main', '--color-second', '--color-loud'];
  const probe = document.createElement('i');
  document.body.append(probe);
  const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
  const css = getComputedStyle(document.documentElement);
  const target = Object.fromEntries(roles.map(r => [toRgb(css.getPropertyValue(r).trim()), r]));
  const bgOf = (el) => {
    for (; el; el = el.parentElement) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
    }
    return getComputedStyle(document.documentElement).backgroundColor;
  };
  const counts = Object.fromEntries(roles.map(r => [r, 0]));
  let total = 0;
  for (let y = 4; y < innerHeight; y += 8) for (let x = 4; x < innerWidth; x += 8) {
    const el = document.elementFromPoint(x, y);
    if (!el) continue;
    total++;
    const role = target[bgOf(el)];
    if (role) counts[role]++;
  }
  probe.remove();
  console.table(Object.fromEntries(roles.map(r => [r, Math.round(100 * counts[r] / total) + '%'])));
})();
```

It counts backgrounds only (text in a colour adds visual weight the numbers won't show), so treat it as a rough guide: aim for main clearly the largest, loud in single digits.

## Mobile and tablet notes

- **OKLCH is for designing, not shipping, in native apps.** iOS, Android and Flutter take sRGB or Display P3 values. Build the palette in OKLCH, then export hex (or P3) tokens: Xcode asset catalog colours, Compose `Color(0xFF...)` in a `ColorScheme`, Flutter `ColorScheme`. Keep the OKLCH source next to the tokens so changes stay consistent.
- **Light and dark pairs:** give every token both appearances (asset catalog "Any / Dark", `darkColorScheme()` in Compose, `ThemeData` with `brightness: Brightness.dark` in Flutter) instead of computing dark mode at runtime.
- **Elevation in dark mode:** iOS lightens sheets and pop-ups through its elevated background colours; Material 3 uses tonal surface roles (`surfaceContainerLowest` to `surfaceContainerHighest`). Both follow section 4's rule that closer layers are lighter.
- **Dynamic colour:** Android 12+ can recolour Material apps from the wallpaper. Decide whether your brand accent opts out, and keep the 60-30-10 balance either way.
- **System bars:** match the status and navigation bars to the top and bottom surfaces. Mobile web: `<meta name="theme-color" content="#fff" media="(prefers-color-scheme: light)">` plus a dark one.

---

## Sources and confidence

Charles Liu, *"10 Niche Design Hacks (In under 50 seconds)"*: https://www.facebook.com/share/r/1CuFzCVHUr/ — tips 2 (alpha borders), 3 (OKLCH palettes), 4 (OKLCH gradients) and 8 (dark mode depth). Tip names were seen in the reel's on-screen list and the rules and CSS come from the creator's own caption. The tonal scale, relative-colour states and surface tokens above are this plugin's expansion of those rules.

Charles Liu, *dark mode layers reel* ("is your dark mode just your light mode flipped?", IB: Dan Liu): https://www.facebook.com/share/r/19H14ADfyG/ — the three-layer rule (backgrounds darkest, cards lighter, pop-ups and sheets brighter so they read as closer) and the point that dark mode isn't an inversion. Seen in the reel's demo (an iOS Settings screen switching between Background, Cards and Pop-ups) and on-screen captions; the creator's caption confirms it. The Apple colour values were behind a "comment for the prompt" offer, so they come from Apple's Human Interface Guidelines instead (base and elevated sets: https://developer.apple.com/design/human-interface-guidelines/dark-mode). The light-mode tokens, elevated CSS and checklist are this plugin's expansion.

Charles Liu, *"17 Design Polish Tips to Give Claude (Before you publish)"*: https://www.facebook.com/share/r/1A5gPBmDXP/ — tips 4 (all shades the same hue), 6 (eased gradients), 10 (use my design system) and 16 (tint shadows on color). Demos for 4, 6 and 10 were seen in the reel (mixed greys on a coffee card; a scrim fade with a hard line; green and red checkout states reshaded to the page's palette). Tip 16 is known only by its name from the on-screen list and the platform's automatic summary; its rule and CSS here are this plugin's reading of that name.

UIUXMaestro (Facebook page), *"Color tips to enhance your hero Section"*, made by quanovaai: https://www.facebook.com/share/r/18x3fjECGz/ — the 60-30-10 rule (section 9). Seen in the reel: the three palettes with their names and shares, the hex values for forest green, hot pink, acid lime and electric blue, the three hero mockups, and where the loud colour lands in each. The rule itself is in the creator's caption ("60% main color, 30% second, 10% loud. The 10% does the work."), and the narration (eyes go to the pink, the lime stops the scroll, the dark app looks finished) comes from Facebook's automatic summary. The role tokens, rules of thumb and console check are this plugin's expansion.

Design Motion (Facebook page), *"Two colors that match. Then a third one shows up at the same size, and the whole screen looks cheap."*: https://www.facebook.com/share/r/1D65cSWVgF/ — the dark-app version of 60-30-10, "same weight looks cheap" (shrink the third colour to 10%), "count your accent, three max", tinted greys (`#18181B` with 0% tint against `#16201F` with 4% teal) and the blur test (three flat zones). Seen in the reel: all five slides (a dashboard, a finance app going from 40/30/30 to 60/30/10, a music player going from 7 to 2 accent elements, a before/after grey slider with warm and cool options, and a blurred settings screen before and after), their on-screen titles and captions, and the hex values quoted here. The caption sums it up as "a ratio, a count and a blur test". The reel ends by promoting a paid plugin; nothing from that part is used. The CSS, console snippets and the inherited-colour rule in the counter are this plugin's expansion.

SmartDuke Technologies (smartduke.studio), *"POV: Two colours look good. The third one makes the design unforgettable"*: https://www.facebook.com/share/r/1JpG25nx9w/ — the two-colours-then-a-spark method in section 9. Seen in the reel: the three palettes with names and swatches, each hero mockup before and after the spark, and where the spark lands. Hex values for clay red, bone white, acid green, ice blue and hot coral were read on screen; midnight navy, bubblegum pink, cherry red and lemon yellow come from Facebook's automatic summary (on-screen swatches and the summary differ by one digit on a few, for example acid green). The mood words come from the narration via the summary. The method steps, tokens, spark trial, badge and glow CSS and contrast notes are this plugin's expansion.

janm_ux, *"Amazing color combos for your next UI"*: https://www.facebook.com/share/r/1ESRWMvmdo/ — the five four-colour palettes in `references/palettes.md` and the four-role structure in section 9. Palette names, light or dark labels and hex values come from the creator's caption; the swatches and the app mockup in four of the five palettes were seen in the reel, which is where the role of each colour was read. The OKLCH analysis (shared hue, small shade step, neighbouring accents), contrast checks, tokens and sample screen are this plugin's expansion.

Charles Liu, *"Design rule in 10 seconds"* (one hue, vary shades; IB: Dan Liu and Josh Puckett): https://www.facebook.com/share/r/1CbgmZWAhH/ — the one-hue-per-family rule in section 1 and the shade formula in `references/shade-ramps.md`. Seen in the reel (muted): the side-by-side Gmail sidebars labelled "Colors have different hues" and "Colors have the same hue", and the "Shade formula" card with L 0.930, 0.827, 0.724, 0.621, 0.518, hue 235° ("keep this consistent!"), lightness −0.103 and chroma +0.02 per darker shade. The rule is in the creator's caption ("if your blues each look fine alone but off together, check their hue"); the narration comes from Facebook's automatic summary. The starting chroma of 0.03, hex values, contrast table, console check, prompt and native notes are this plugin's.
