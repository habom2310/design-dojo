# Toggle knob stretch and success pulse: full code

Long versions of two small recipes from `icon-and-button-feedback`. Tokens come from `motion-principles`.

## Toggle knob that stretches while it moves

**Looks like:** when a switch flips, its round knob grows about 12% wider on the way across, like a drop of liquid being pulled, then rounds out again when it lands. A knob that slides as a rigid circle looks like a picture of a switch.

**Rule of thumb:** stretch the knob by about 12% along the direction of travel during the move (wider, never taller), peaking half-way, and back to a circle by the end. Keep the whole flip around 200–250 ms with ease-in-out, and no bounce.

```html
<button class="switch" role="switch" aria-checked="false" aria-label="Wi-Fi">
  <span class="knob"></span>
</button>
```

```css
.switch {
  --w: 44px; --h: 26px; --pad: 3px; --k: calc(var(--h) - 2 * var(--pad));
  inline-size: var(--w); block-size: var(--h); padding: var(--pad);
  border-radius: 999px; border: 0; background: oklch(80% 0 0);
  transition: background 200ms var(--ease-in-out, ease-in-out);
}
.switch[aria-checked="true"] { background: oklch(65% 0.17 150); }
.knob {
  display: block; inline-size: var(--k); block-size: var(--k); border-radius: 999px; background: white;
  transition: translate 220ms var(--ease-in-out, ease-in-out);
}
.switch[aria-checked="true"] .knob { translate: calc(var(--w) - var(--k) - 2 * var(--pad)) 0; }
/* the stretch runs while the knob travels, both directions */
.switch.is-moving .knob { animation: knob-stretch 220ms var(--ease-in-out, ease-in-out); }
@keyframes knob-stretch { 50% { scale: 1.12 1; } }
@media (prefers-reduced-motion: reduce) {
  .knob, .switch { transition-duration: 0ms; }
  .switch.is-moving .knob { animation: none; }
}
```

```js
document.querySelectorAll('.switch').forEach(sw => sw.addEventListener('click', () => {
  sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true'));
  sw.classList.remove('is-moving'); void sw.offsetWidth; sw.classList.add('is-moving');
}));
```

Native: the system switches (SwiftUI `Toggle`, Compose `Switch`, Flutter `Switch.adaptive`) already have their platform's own knob motion; iOS's knob widens while pressed. Keep them unless you're building a custom switch, and then animate the knob's width with a keyframe (SwiftUI `.keyframeAnimator`, Compose `keyframes { 1.12f at 110 }`, Flutter `TweenSequence`).

## Pulse to confirm success

**Looks like:** after a save, a soft ring spreads out from the button (or a status dot) once and fades, like a ripple, so the eye catches that it worked without a toast.

**Rule of thumb:** one pulse, not a loop. The ring grows from the element's edge to about 1.3× and fades from 40% to 0 in 400–600 ms, ease-out. Use it with a state change you can read (the label turns to "Saved", a tick appears); the pulse only draws the eye.

```css
.pulse-ok { position: relative; }
.pulse-ok::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  box-shadow: 0 0 0 0 oklch(70% 0.15 150 / 0.4);
}
.pulse-ok.is-confirmed::after { animation: ok-pulse 500ms var(--ease-out, ease-out) 1; }
@keyframes ok-pulse { to { box-shadow: 0 0 0 12px oklch(70% 0.15 150 / 0); } }
@media (prefers-reduced-motion: reduce) { .pulse-ok.is-confirmed::after { animation: none; } }
```

Re-trigger it the same way as the knob (remove the class, read `offsetWidth`, add it back). Pair it with a light success haptic in apps (see Mobile and tablet notes in the skill). In SwiftUI, `.symbolEffect(.pulse, value:)` or `.bounce` on an SF Symbol does a similar one-off; in Compose and Flutter, draw the ring behind the button with an animated radius and alpha.

## Source

Charles Liu, *"20 Ways to Make Beautiful AI Animations (In under 60 seconds)"*: https://www.facebook.com/share/r/1ENVsLhdEx/ — tips 5 "Stretch moving knobs 12%" and 8 "Pulse to confirm success". Both names were seen in the video; neither demo was caught, so the switch sizes, timings, ring size and code are this plugin's.
