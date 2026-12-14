---
name: text-and-number-motion
description: Recipes for animating text and numbers on web and in iOS, Android and Flutter apps - digits that roll into place when a value changes (balances, prices, counters), blurred cross-fade when a label changes ("Pay" to "Done"), staggered word/letter reveal for headlines, shimmering loading text ("Thinking...", "Searching..."), and words that dissolve when an input is cleared. Use for counters, prices, stats, dashboards, wallet or balance screens, button or status labels that change, hero headlines, AI thinking indicators, and search or input clear buttons. Not for skeleton loaders (see overlay-and-loading-transitions) or shimmering borders (see hover-depth-effects).
---

# Text and number motion

Text should change without jumping or flashing. The common ingredients: opacity, a 4–6 px blur, a few pixels of vertical travel, and a 30–120 ms stagger. Timing and easing tokens come from the `motion-principles` skill.

---

## Number pop-in (rolling digits)

When a figure changes (65.08 → 77.05), each changed digit rolls in from below, blurred and transparent, one after another.

Rules:
- One span per character, and `font-variant-numeric: tabular-nums` so widths never jump.
- Only animate digits that actually changed.
- About 350 ms per digit, 30–50 ms between digits.

```css
.num { font-variant-numeric: tabular-nums; display: inline-flex; }
.num .d { display: inline-block; }
@keyframes digit-in {
  from { opacity: 0; transform: translateY(60%); filter: blur(4px); }
  to   { opacity: 1; transform: none; filter: none; }
}
.num .d.changed { animation: digit-in 350ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i) * 40ms); }
@media (prefers-reduced-motion: reduce) { .num .d.changed { animation: none; } }
```

```js
function setNumber(el, next) {
  const prev = el.dataset.value ?? '';
  el.dataset.value = next;
  el.setAttribute('aria-label', next);
  el.innerHTML = '';
  let k = 0;
  [...next].forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'd';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = ch;
    if (prev[i] !== ch) { s.classList.add('changed'); s.style.setProperty('--i', k++); }
    el.appendChild(s);
  });
}
```

**Hero figures roll slower.** For the one big number on a screen (an account balance, a cart total going from $486 to $529), stagger the changed digits about 100 ms apart instead of 40 ms, so the eye can follow the roll left to right. Keep 30–50 ms for small counters and table cells, where a slow roll gets in the way.

```css
.num.is-hero .d.changed { animation-duration: 450ms; animation-delay: calc(var(--i) * 100ms); }
```

Native apps:

```swift
// SwiftUI (iOS 17+): the system rolls each changed digit
Text(balance, format: .currency(code: "USD"))
  .monospacedDigit()
  .contentTransition(.numericText(value: balance))
// change it inside withAnimation(.snappy) { balance = 529 }
```

```kotlin
// Jetpack Compose: one AnimatedContent per character, staggered by position
Row {
  text.forEachIndexed { i, ch ->
    AnimatedContent(
      targetState = ch,
      transitionSpec = {
        (slideInVertically(tween(350, delayMillis = i * 100)) { it / 2 } + fadeIn(tween(350, delayMillis = i * 100))) togetherWith
          (slideOutVertically(tween(150)) { -it / 2 } + fadeOut(tween(150)))
      },
      label = "digit",
    ) { Text(it.toString(), style = style.copy(fontFeatureSettings = "tnum")) }
  }
}
```

In Flutter, wrap each character in an `AnimatedSwitcher` with a `SlideTransition` plus `FadeTransition`, keyed by the character, and set `fontFeatures: [FontFeature.tabularFigures()]` on the style.

Library option: **NumberFlow** (`@number-flow/react`, `number-flow` web component) does this out of the box, including formatting and locale.

## Text state swap

A label changes state ("Pay now" → "Processing" → "Transaction completed") with a soft blur between old and new text, and the button resizes smoothly instead of snapping.

- Old text: to opacity 0, `blur(4px)`, up 4 px, about 150 ms.
- New text: from `blur(4px)` and 4 px down to sharp, about 250 ms.
- Animate the container's width so the button grows or shrinks with the text.

Vanilla (measures the new width and animates it):

```js
async function swapLabel(button, nextText) {
  const label = button.querySelector('.label');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const from = button.getBoundingClientRect().width;

  await label.animate(
    [{ opacity: 1, filter: 'blur(0)', transform: 'none' },
     { opacity: 0, filter: reduce ? 'none' : 'blur(4px)', transform: reduce ? 'none' : 'translateY(-4px)' }],
    { duration: 150, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }
  ).finished;

  label.textContent = nextText;
  const to = button.getBoundingClientRect().width;
  button.animate([{ width: from + 'px' }, { width: to + 'px' }],
    { duration: 250, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  label.animate(
    [{ opacity: 0, filter: reduce ? 'none' : 'blur(4px)', transform: reduce ? 'none' : 'translateY(4px)' },
     { opacity: 1, filter: 'blur(0)', transform: 'none' }],
    { duration: 250, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
  );
}
```

React + Motion:

```jsx
<motion.button layout transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={label}
      initial={{ opacity: 0, filter: 'blur(4px)', y: 4 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      exit={{ opacity: 0, filter: 'blur(4px)', y: -4, transition: { duration: 0.15 } }}
    >
      {label}
    </motion.span>
  </AnimatePresence>
</motion.button>
```

Put `aria-live="polite"` on a wrapper if the state change is important for screen reader users.

## Staggered text reveal

A greeting or headline ("Morning, Charles") fades up, and the second line trails just behind the first.

```css
.reveal > * { opacity: 0; animation: line-in 500ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
.reveal > :nth-child(2) { animation-delay: 100ms; }   /* 80–120 ms behind */
.reveal > :nth-child(3) { animation-delay: 200ms; }
@keyframes line-in {
  from { opacity: 0; transform: translateY(8px); filter: blur(4px); }
  to   { opacity: 1; transform: none; filter: none; }
}
@media (prefers-reduced-motion: reduce) {
  .reveal > * { animation: none; opacity: 1; }
}
```

For word-by-word reveals, split into spans and use a 30–50 ms stagger instead; keep the original string in `aria-label` on the parent.

## Shimmer text (loading label)

A soft light sweep moves across "Searching the web…" or "Thinking…".

```css
.shimmer {
  background: linear-gradient(90deg,
    var(--shimmer-base, #8a8a8a) 40%,
    var(--shimmer-hi, #ffffff) 50%,
    var(--shimmer-base, #8a8a8a) 60%);
  background-size: 200% 100%;
  -webkit-background-clip: text; background-clip: text;
  color: transparent;
  animation: shimmer 1.5s linear infinite;
}
@keyframes shimmer { from { background-position: 100% 0; } to { background-position: -100% 0; } }
@media (prefers-reduced-motion: reduce) {
  .shimmer { animation: none; color: var(--shimmer-base, #8a8a8a); background: none; }
}
```

Wider gradient stops (e.g. 30% / 50% / 70%) give softer edges. On dark themes swap the base and highlight values. Pair it with `role="status"` so the label is announced.

## Input clear with dissolve

Clearing a text field makes the words dissolve away one by one, each with a soft shadow, instead of vanishing.

Approach: copy the text into an overlay positioned over the input (same font, padding and alignment), one span per word, clear the real input immediately, then animate the overlay words out.

```css
.input-wrap { position: relative; }
.dissolve { position: absolute; inset: 0; pointer-events: none; display: flex; align-items: center;
  padding: inherit; font: inherit; white-space: pre; overflow: hidden; }
.dissolve span { display: inline-block; text-shadow: 0 2px 8px rgb(0 0 0 / 0.25); }
```

```js
function clearWithDissolve(input) {
  const wrap = input.parentElement;
  const overlay = document.createElement('div');
  overlay.className = 'dissolve';
  const cs = getComputedStyle(input);
  overlay.style.padding = cs.padding;
  overlay.style.font = cs.font;
  input.value.split(/(\s+)/).forEach((part, i) => {
    const s = document.createElement('span');
    s.textContent = part;
    overlay.appendChild(s);
  });
  wrap.appendChild(overlay);
  input.value = '';
  input.focus();

  const words = [...overlay.children];
  const anims = words.map((w, i) => w.animate(
    [{ opacity: 1, filter: 'blur(0)', transform: 'none', textShadow: '0 2px 8px rgb(0 0 0 / 0.25)' },
     { opacity: 0, filter: 'blur(4px)', transform: 'translateY(-6px)', textShadow: '0 2px 8px rgb(0 0 0 / 0)' }],
    { duration: 300, delay: i * 30, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }
  ));
  Promise.all(anims.map(a => a.finished)).then(() => overlay.remove());
}
```

Skip the overlay when `prefers-reduced-motion: reduce` is set and just clear the input.

---

## Mobile and tablet notes

- **Text size settings:** labels that swap or roll must survive larger text (Dynamic Type on iOS, font scale on Android, `textScaler` in Flutter). Never hard-code a button's width around one label; let it size to its content and animate that size.
- **Tabular digits everywhere:** SwiftUI `.monospacedDigit()`, Compose `fontFeatureSettings = "tnum"`, Flutter `FontFeature.tabularFigures()`, so a rolling number never shifts sideways.
- **Announce the final value, once:** iOS `UIAccessibility.post(notification: .announcement, argument:)` or an `.accessibilityValue`, Android `liveRegion` semantics in Compose, Flutter `SemanticsService.announce`. Don't announce every digit.
- **Loading text on phones:** prefer a shimmer label or skeleton to a bare spinner for waits over about a second; keep it within the safe area so it isn't hidden behind the notch or home indicator.

## Sources and confidence

- Charles Liu, *"20 High Craft Transitions AI Won't Do Unless You Ask"* (credits Jakub Antalik as inspiration): https://www.facebook.com/share/r/19kuNJJZxB/
  - Seen directly in the reel's demos: text state swaps (#3).
  - From Facebook's automatic summary of the reel (names seen on screen, details not verified frame by frame): number pop-in (#2), input clear with dissolve (#11), text reveal (#13), shimmer text (#14).

- Motion Ui Interface (@motion_ui_interface), *"Premium apps aren't faster. They move better."*: https://www.facebook.com/share/r/1DyLF9Jn5u/
  - From the creator's caption: 03 "Rolling number: digits roll into place, 100 ms apart".
  - From Facebook's automatic summary: "rolls, don't jump", with digits going from $486 to $529. The reel's frames could not be played in the browser used to read it.

The build steps and exact numbers are this plugin's interpretation of the demos, meant as starting points.
