# Ready-made four-colour palettes

Five starter palettes for app UI, two light and three dark, from janm_ux's reel *"Amazing color combos for your next UI"*. Each is four colours in fixed roles. They are a starting point: drop one in, check it against the rules in `SKILL.md` (section 9, "Four-colour palettes for app UI"), then tune.

## The four roles

| Role | Light palette | Dark palette | Share |
| --- | --- | --- | --- |
| `--bg` | near-white page background, tinted toward the accent | near-black page background, tinted toward the accent | ~60% |
| `--contrast` | near-black **ink**: headings, body text, icons | a slightly lighter **shade**: cards, chips, tab bar (text is white) | ~30% |
| `--action` | the one colour for the primary button, active tab, selected chip, key label | same | ~10% |
| `--glow` | a neighbouring hue for ambience: a hero glow, a second data series, a small badge | same | a few touches |

Note the swap in the second role. In the light palettes the dark colour is the text; cards are white or a lighter tint of `--bg`. In the dark palettes the second colour is a surface one step up from the background (section 4: closer layers are lighter) and the text is plain white.

## The five palettes

Hex values are from the creator's caption. OKLCH values are converted here, rounded.

| Palette | `--bg` | `--contrast` | Accent 1 | Accent 2 |
| --- | --- | --- | --- | --- |
| **Mocha Cream** (light) | Oat Cream `#F3ECE4` · `oklch(95% 0.013 71)` | Espresso `#2B211C` · `oklch(26% 0.018 48)` | Terracotta `#C0502A` · `oklch(57% 0.153 39)` | Mocha Mousse `#A47864` · `oklch(61% 0.063 45)` |
| **Digital Lavender** (light) | Lavender Mist `#F2F0FA` · `oklch(96% 0.013 295)` | Midnight Ink `#1B1830` · `oklch(23% 0.046 288)` | Electric Violet `#7B5CFF` · `oklch(60% 0.230 286)` | Bubblegum `#FF7EB3` · `oklch(75% 0.166 356)` |
| **Acid Lime** (dark) | Carbon `#0A0C0A` · `oklch(15% 0.005 145)` | Moss Shade `#1C2420` · `oklch(25% 0.014 164)` | Acid Lime `#C8FF4D` · `oklch(93% 0.206 125)` | Aqua Glow `#2DE2C4` · `oklch(82% 0.144 178)` |
| **Molten Amber** (dark) | Charcoal `#0C0906` · `oklch(14% 0.009 72)` | Smoke Shade `#231A12` · `oklch(23% 0.021 63)` | Molten Amber `#FFB23F` · `oklch(82% 0.153 73)` | Ember Red `#FF5A36` · `oklch(68% 0.207 34)` |
| **Velvet Orchid** (dark) | Night Violet `#0B0614` · `oklch(14% 0.032 300)` | Amethyst Shade `#1E1430` · `oklch(22% 0.054 298)` | Ultra Violet `#9D4EFF` · `oklch(61% 0.247 299)` | Orchid Pink `#E07FC0` · `oklch(72% 0.143 341)` |

What the numbers show:
- **The neutrals carry the accent's hue.** Lavender Mist, Midnight Ink and Electric Violet all sit at hue 286 to 295; Charcoal, Smoke Shade and Molten Amber at 63 to 73. Only the chroma differs (about 0.01 to 0.05 for the neutrals). That is section 5's "every grey from one hue", applied to the background and text.
- **The dark shade is a small step.** Each dark `--contrast` is about 8 to 11 points of OKLCH lightness above its background, a contrast of only 1.1 to 1.2 to 1. Enough to read as a card, not enough to look like a second colour.
- **The two accents are neighbours, not opposites.** Accent 2 sits 40 to 70 degrees of hue from accent 1 (violet to pink, lime to aqua, amber to ember, ultra violet to orchid). Mocha Cream instead pairs terracotta with a muted twin of itself. Neighbours keep the screen calm; the contrast comes from accent against neutral.

## Which accent is the action, and its text colour

Pick the action colour by contrast, not by caption order. In the reel's Velvet Orchid mockup the pink, listed second, is the one on the button.

| Palette | Action colour | Button text | Contrast | Notes |
| --- | --- | --- | --- | --- |
| Mocha Cream | Terracotta | white | 4.7:1 | Mocha Mousse is 3.3:1 on Oat Cream: icons and large text only |
| Digital Lavender | Electric Violet | white | 4.4:1 | just under 4.5, so make the button label large text (19px bold or 24px), which needs only 3:1. Bubblegum is 2.1:1 on Lavender Mist: fills and glows only, never text |
| Acid Lime | Acid Lime | Carbon | 16.7:1 | white on lime is 1.2:1; always dark text |
| Molten Amber | Molten Amber | Charcoal | 11.1:1 | Ember Red takes dark text too (6.4:1; white is 3.1:1) |
| Velvet Orchid | Orchid Pink | Night Violet | 7.6:1 | Ultra Violet is borderline both ways (white 4.2:1, dark 4.7:1); use it for glow, rings and the orb |

As text on the background: every dark-palette accent reads as a label (Ultra Violet lowest at 4.7:1). On the light palettes only Terracotta (4.1:1) and Electric Violet (3.9:1) work as text, and only as large text (24px, or 19px bold).

## Tokens

One set of role tokens, five palettes behind a `data-palette` attribute. Components only ever use the role names, so switching palette is one attribute.

```css
:root,
[data-palette="mocha-cream"] {
  color-scheme: light;
  --bg: #F3ECE4;  --contrast: #2B211C;
  --action: #C0502A;  --on-action: #FFFFFF;
  --glow: #A47864;
}
[data-palette="digital-lavender"] {
  color-scheme: light;
  --bg: #F2F0FA;  --contrast: #1B1830;
  --action: #7B5CFF;  --on-action: #FFFFFF;
  --glow: #FF7EB3;
}
[data-palette="acid-lime"] {
  color-scheme: dark;
  --bg: #0A0C0A;  --contrast: #1C2420;
  --action: #C8FF4D;  --on-action: #0A0C0A;
  --glow: #2DE2C4;
}
[data-palette="molten-amber"] {
  color-scheme: dark;
  --bg: #0C0906;  --contrast: #231A12;
  --action: #FFB23F;  --on-action: #0C0906;
  --glow: #FF5A36;
}
[data-palette="velvet-orchid"] {
  color-scheme: dark;
  --bg: #0B0614;  --contrast: #1E1430;
  --action: #E07FC0;  --on-action: #0B0614;
  --glow: #9D4EFF;
}

/* Derived roles: the same for all five. In light palettes --contrast is ink,
   in dark palettes it is the card surface. */
[data-palette], :root {
  --text:   light-dark(var(--contrast), #FFFFFF);
  --muted:  color-mix(in oklch, var(--text) 62%, var(--bg));
  --card:   light-dark(color-mix(in oklch, var(--bg) 40%, white), var(--contrast));
  --line:   color-mix(in oklch, var(--text) 12%, transparent);
}
```

`light-dark()` picks its first value when `color-scheme` is light and its second when it is dark (supported in current Chrome, Safari and Firefox). Without it, write `--text`, `--card` and `--muted` out inside each palette block.

## A screen using the roles

The reel shows the same calm-focus app in each palette. This is that layout rebuilt from the roles above:

```html
<main class="app" data-palette="acid-lime">
  <header class="hero"><div class="orb" aria-hidden="true"></div></header>
  <p class="label">Calm score</p>
  <p class="score">81</p>
  <div class="chips">
    <button class="chip">Sleep 53</button>
    <button class="chip" aria-pressed="true">Focus 90</button>
    <button class="chip">Unwind 100</button>
  </div>
  <article class="card">
    <p class="label">Focus · Next block</p>
    <h2>Deep work at 14:00?</h2>
    <p class="muted">Holds a steady 60 bpm pulse for 50 minutes.</p>
    <button class="btn-primary">Start deep focus</button>
  </article>
</main>
```

```css
.app       { background: var(--bg); color: var(--text); padding: 1.5rem; border-radius: 2.5rem; }
.hero      { position: relative; block-size: 12rem; display: grid; place-items: center;
             background: radial-gradient(60% 80% at 50% 100%, color-mix(in oklch, var(--glow) 35%, transparent), transparent); }
.orb       { inline-size: 6rem; aspect-ratio: 1; border-radius: 50%;
             background: radial-gradient(circle at 35% 30%, white, color-mix(in oklch, var(--glow) 40%, var(--bg)) 70%);
             box-shadow: 0 0 3rem color-mix(in oklch, var(--glow) 45%, transparent); }
.label     { color: var(--action); font-weight: 600; font-size: 0.875rem; }
.score     { font-size: 3.5rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.muted     { color: var(--muted); }
.card      { background: var(--card); border: 1px solid var(--line); border-radius: 1.5rem; padding: 1.25rem; }
.chip      { background: var(--card); color: var(--text); border: 1.5px solid var(--line); border-radius: 999px; padding: 0.4rem 0.9rem; }
.chip[aria-pressed="true"] { border-color: var(--action); color: var(--action); }
.btn-primary { background: var(--action); color: var(--on-action); font-weight: 700;
               inline-size: 100%; padding: 0.9rem; border: 0; border-radius: 999px; }
```

Where each role lands, as seen in the reel's mockups:
- **Action:** the primary button, the selected chip's ring and label, small labels ("Calm score", "Focus · Next block"), the score's trend arrow, the active tab icon. Nothing large.
- **Glow:** the light behind the hero orb and one unselected chip. Ambience, never an action.
- **Contrast:** in dark palettes the cards, chips and floating tab bar; in light palettes all text and icons.
- **Background:** everything else.

## Sources and confidence

janm_ux, *"Amazing color combos for your next UI"*: https://www.facebook.com/share/r/1ESRWMvmdo/ — the five palettes, their names, light or dark labels and hex values come from the creator's caption. The swatch strips and the focus-app mockup were seen in the reel for Mocha Cream, Digital Lavender, Acid Lime and Velvet Orchid; Molten Amber was not caught on screen, so its role mapping follows the others. Where each colour lands on the mockup was read from those frames. The OKLCH values, contrast ratios, role names, tokens and rebuilt layout are this plugin's own.
