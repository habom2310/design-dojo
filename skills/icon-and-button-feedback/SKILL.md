---
name: icon-and-button-feedback
description: Button, icon and form-control micro-interactions on web and in iOS, Android and Flutter apps - instant press (0 ms) that sinks to 95-97% and springs back, blurred icon swap, toggle knob that stretches, drawn success tick, self-drawing checkbox, like pop, optimistic like that updates at once and rolls back if saving fails, confetti, gooey FAB menu, error shake, learn-more arrow, add-to-cart fly, submit button that morphs to a tick, swinging bell, touch targets, haptics. Use when polishing buttons (copy, like, save, cart, submit), taps, toggles, checkboxes, FABs, or success/error feedback. Not for animated label text (see text-and-number-motion) or drag gestures (see gesture-and-drag-motion).
---

# Icon and button feedback

Small, fast feedback on the thing the user just touched. Use the tokens from the `motion-principles` skill (`--ease-out`, `--ease-spring`, `--dur-s`, `--blur-soft`). If they are not defined, use the literal values shown.

Pick the recipe by intent:

| Intent | Recipe |
| --- | --- |
| Any tappable button should feel physical and instant | Press and spring back (moves on touch-down) |
| Icon changes meaning (copy → copied, play → pause) | Blurred icon swap |
| Action succeeded | Success check (in place) or drawn success tick (a moment of its own) |
| Binary choice confirmed | Self-drawing checkbox, or a toggle knob that stretches |
| Saved, quietly | Success pulse |
| Delight on a social action | Like pop |
| A tap that nearly always works shouldn't wait for the server | Instant like that rolls back |
| Big moment (publish, purchase, finish) | Confetti burst |
| One button that opens a few actions | Gooey plus reveal |
| Input rejected | Error shake |
| Text link with direction | Learn-more arrow |
| Item added to a cart or basket | Add to cart fly and badge bump |
| Form sends, waits, then succeeds | Morphing submit button |
| Something new arrived | Notification bell swing |

---

## Press and spring back

**Looks like:** the button sinks slightly under the finger, then springs back with a small bounce when released. Cheap buttons either don't move or snap straight back.

**Rule of thumb:** scale to 95% quickly on press (about 100 ms, ease-out), then return to 100% with a springy overshoot on release (about 300–500 ms at real speed).

```css
.press {
  transition: scale 400ms cubic-bezier(0.34, 1.56, 0.64, 1);   /* release: spring back */
}
.press:active {
  scale: 0.95;
  transition-duration: 100ms;                                  /* press: quick sink */
  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);
}
@media (prefers-reduced-motion: reduce) { .press, .press:active { scale: none; transition: none; } }
```

The transition values on `:active` apply while pressing and the base values apply on release, so one rule gives a fast press and a slow spring. iOS Safari only shows `:active` when the page listens for touches: add `document.addEventListener('touchstart', () => {}, { passive: true })` once.

```swift
// SwiftUI
struct PressStyle: ButtonStyle {
  func makeBody(configuration: Configuration) -> some View {
    configuration.label
      .scaleEffect(configuration.isPressed ? 0.95 : 1)
      .animation(.spring(response: 0.3, dampingFraction: 0.55), value: configuration.isPressed)
  }
}
// Button("Pay") { pay() }.buttonStyle(PressStyle())
```

```kotlin
// Jetpack Compose
val interaction = remember { MutableInteractionSource() }
val pressed by interaction.collectIsPressedAsState()
val scale by animateFloatAsState(
  targetValue = if (pressed) 0.95f else 1f,
  animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy, stiffness = Spring.StiffnessMedium),
  label = "press",
)
Button(onClick = ::pay, interactionSource = interaction,
  modifier = Modifier.graphicsLayer { scaleX = scale; scaleY = scale }) { Text("Pay") }
```

```dart
// Flutter: inside a StatefulWidget
GestureDetector(
  onTapDown: (_) => setState(() => pressed = true),
  onTapUp: (_) => setState(() => pressed = false),
  onTapCancel: () => setState(() => pressed = false),
  onTap: pay,
  child: AnimatedScale(
    scale: pressed ? 0.95 : 1,
    duration: Duration(milliseconds: pressed ? 100 : 400),
    curve: pressed ? Curves.easeOut : Curves.easeOutBack,
    child: const PayButton(),
  ),
)
```

Use it on primary buttons, cards that open, and list rows. The bigger the thing, the smaller the sink: 0.95 for icon buttons, 0.97 for wide buttons and cards (about 150 ms). Don't stack it with a hover lift on the same element; pick one.

### Move on touch-down: 0 ms, not 120 ms

**Looks like:** the button starts to sink the instant the finger lands. When it waits even a tenth of a second, the screen feels like it's lagging behind you.

**Rule of thumb:** start the press state on touch-down with no delay. The sink can last 100 ms, but it must *start* at 0 ms.

- Drive the press state from `:active` or `pointerdown`, never from `click` (which only fires on release) and never from the end of async work.
- No `transition-delay` and no `setTimeout` before the press style.
- Start the visual feedback before you call the network; show the result when it comes back.
- `touch-action: manipulation` on tappable things stops double-tap zoom from holding taps back on older mobile browsers.

```js
// Custom controls without :active (canvas, SVG, div buttons)
el.addEventListener('pointerdown', () => el.classList.add('is-pressed'));
for (const t of ['pointerup', 'pointercancel', 'pointerleave'])
  el.addEventListener(t, () => el.classList.remove('is-pressed'));
```

SwiftUI `ButtonStyle.isPressed`, Compose `collectIsPressedAsState()` and Flutter `onTapDown` (all in the snippets above) already fire on touch-down. Inside a scrolling list, iOS and Android may hold the highlight back for a moment to tell a tap from a scroll; keep that platform behaviour rather than fighting it.

## Blurred icon swap

Stack both icons in the same cell. The outgoing icon shrinks, blurs and fades; the incoming one does the reverse. About 200 ms, ease-out. The blur (the small blur of `motion-principles`, rule 4) is what hides the moment where the two shapes overlap.

```html
<button class="icon-swap" aria-label="Copy" data-state="idle">
  <svg class="icon icon-a" aria-hidden="true"><!-- copy icon --></svg>
  <svg class="icon icon-b" aria-hidden="true"><!-- check icon --></svg>
</button>
```

```css
.icon-swap { display: grid; place-items: center; }
.icon-swap .icon {
  grid-area: 1 / 1;
  transition: opacity 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
              filter 200ms cubic-bezier(0.2, 0.8, 0.2, 1),
              transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.icon-swap .icon-b,
.icon-swap[data-state="done"] .icon-a {
  opacity: 0; filter: blur(4px); transform: scale(0.25);
}
.icon-swap[data-state="done"] .icon-b { opacity: 1; filter: none; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .icon-swap .icon { transition: opacity 120ms linear; transform: none !important; filter: none !important; }
}
```

```js
btn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(text);
  btn.dataset.state = 'done';
  btn.setAttribute('aria-label', 'Copied');
  setTimeout(() => { btn.dataset.state = 'idle'; btn.setAttribute('aria-label', 'Copy'); }, 1500);
});
```

## Success check

Same recipe as the icon swap, with a slightly longer entry (about 300 ms) and the springy curve `cubic-bezier(0.34, 1.56, 0.64, 1)` for a gentle overshoot. Optionally fade the button background to the success colour at the same time:

```css
.btn[data-state="done"] { background: var(--success, oklch(70% 0.15 150)); transition: background 300ms; }
.btn[data-state="done"] .icon-b { transition-duration: 300ms; transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1); }
```

## Drawn success tick: circle first, then the tick

**Looks like:** after a payment or upload, a circle draws itself around an empty centre, and only then the tick strokes in. The order tells a small story: the work closes, then it's confirmed.

**Rule of thumb:** about 470 ms in total. The circle takes roughly the first 280 ms (ease-in-out), the tick the last 190 ms (ease-out), starting as the circle closes.

```html
<div class="success" role="status">
  <svg class="tick" viewBox="0 0 52 52" aria-hidden="true">
    <circle cx="26" cy="26" r="24" pathLength="1" />
    <path d="M15 27l7 7 15-16" pathLength="1" />
  </svg>
  <span class="visually-hidden">Payment complete</span>
</div>
```

```css
.tick { width: 52px; height: 52px; fill: none; stroke: var(--success, oklch(65% 0.16 150));
  stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.tick circle { transform: rotate(-90deg); transform-origin: center; transform-box: fill-box; }  /* start at 12 o'clock */
.tick circle, .tick path { stroke-dasharray: 1; stroke-dashoffset: 1; }
.success.is-shown circle { animation: draw 280ms cubic-bezier(0.65, 0, 0.35, 1) forwards; }
.success.is-shown path { animation: draw 190ms cubic-bezier(0.2, 0.8, 0.2, 1) 280ms forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .success.is-shown circle, .success.is-shown path { animation: none; stroke-dashoffset: 0; }
}
```

Native versions (SwiftUI `trim`, Compose `PathMeasure`, Flutter `PathMetric`) are in [references/drawn-tick.md](references/drawn-tick.md). Save this for moments that deserve it (payment done, upload finished); a small inline action still wants the quicker icon swap.

## Toggle knob stretch and success pulse

- **Toggle:** the switch's knob widens about 12% half-way across, then lands round (220 ms, ease-in-out, no bounce).
- **Success pulse:** one soft ring spreads from the button and fades (about 500 ms), next to a readable "Saved" state. Never loop it.

Full code, native notes and reduced motion: [references/toggle-and-pulse.md](references/toggle-and-pulse.md).

## Self-drawing checkbox

The box fill scales in first, then the tick draws itself stroke by stroke with `stroke-dashoffset`.

```html
<label class="check">
  <input type="checkbox" />
  <span class="box" aria-hidden="true">
    <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" pathLength="1" /></svg>
  </span>
  Notify me
</label>
```

```css
.check { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
.check input { position: absolute; opacity: 0; }
.check .box {
  width: 18px; height: 18px; border-radius: 5px; display: grid; place-items: center;
  border: 1.5px solid rgb(0 0 0 / 0.25); position: relative; overflow: hidden;
}
.check .box::before {           /* the fill */
  content: ""; position: absolute; inset: 0; background: var(--accent, #111);
  transform: scale(0); border-radius: inherit;
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.check svg { width: 12px; height: 12px; position: relative; fill: none; stroke: #fff;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.check path { stroke-dasharray: 1; stroke-dashoffset: 1;
  transition: stroke-dashoffset 250ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.check input:checked + .box::before { transform: scale(1); }
.check input:checked + .box path { stroke-dashoffset: 0; transition-delay: 120ms; }
.check input:focus-visible + .box { outline: 2px solid var(--accent, #111); outline-offset: 2px; }
```

`pathLength="1"` lets you use `1` as the dash length for any path, so you never measure it.

## Like pop with particles

The heart scales 0.8 → 1.2 → 1 over about 300 ms while 6–10 dots fly out at random angles and fade over about 500 ms.

```js
function likeBurst(button) {
  button.querySelector('.heart').animate(
    [{ transform: 'scale(0.8)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
    { duration: 300, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
  );
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = 8;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'like-dot';
    button.appendChild(dot);
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 16 + Math.random() * 10;
    dot.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0.4)`, opacity: 0 }
      ],
      { duration: 500, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
    ).onfinish = () => dot.remove();
  }
}
```

```css
.like { position: relative; }
.like-dot { position: absolute; left: 50%; top: 50%; width: 4px; height: 4px;
  border-radius: 50%; background: oklch(65% 0.22 15); pointer-events: none; }
```

## Instant like that rolls back (optimistic UI)

**Looks like:** you tap the heart and it fills and counts 128 → 129 straight away, while the save happens quietly behind it. If the save fails, the heart empties, the count goes back to 128 and a short message says why.

**Rule of thumb:** change the screen on the tap, send the request after, and keep the last saved state so you can put it back. Use it only when the action nearly always works and is easy to undo: like, save, follow, mute, mark as read, reorder. Never for payments, bookings, sending a message as "delivered", or deleting for good. Those wait for the server (see the morphing submit button).

```html
<button class="like" type="button" aria-pressed="false" aria-label="Like, 128 so far">
  <span class="heart" aria-hidden="true">♥</span> <span class="count">128</span>
</button>
<p role="status" class="like-status"></p>
```

```js
// save(on) returns a promise that rejects when the server says no
function optimisticLike(button, status, save) {
  const count = button.querySelector('.count');
  let saved = { on: button.getAttribute('aria-pressed') === 'true', n: Number(count.textContent) };
  let shown = saved, sending = false;
  const paint = () => {
    button.setAttribute('aria-pressed', String(shown.on));
    button.setAttribute('aria-label', `Like, ${shown.n} so far`);
    count.textContent = shown.n;
  };
  button.addEventListener('click', () => {
    const on = !shown.on;
    shown = on === saved.on ? saved : { on, n: saved.n + (on ? 1 : -1) };
    status.textContent = '';
    paint();                                   // 1. the screen changes now
    sync();                                    // 2. the server hears about it after
  });
  async function sync() {
    if (sending) return;                       // one request at a time, so quick taps can't cross over
    sending = true;
    while (shown.on !== saved.on) {
      const attempt = shown;
      try { await save(attempt.on); saved = attempt; }
      catch {
        if (shown.on === saved.on) break;      // already tapped back to what is saved
        shown = saved; paint();                // 3. put back the last saved state
        status.textContent = "Couldn't save that. Tap to try again.";
      }
    }
    sending = false;
  }
}
```

```swift
// SwiftUI
func toggleLike() {
  let before = (liked, count)
  liked.toggle(); count += liked ? 1 : -1
  isSaving = true                              // ignore taps while saving: .allowsHitTesting(!isSaving)
  Task { @MainActor in
    defer { isSaving = false }
    do { try await api.setLiked(liked) }
    catch { withAnimation(.easeOut(duration: 0.2)) { (liked, count) = before }; message = "Couldn't save that." }
  }
}
```

Play the like pop on the tap, not when the server answers. Make the rollback quiet: a plain 200 ms change back with no shake or particles, because the person did nothing wrong. Don't show "Saving…" next to the heart; the only message worth showing is the failure.

## Confetti burst from a button

Easiest: the `canvas-confetti` library with its origin set to the button's position.

```js
import confetti from 'canvas-confetti';

publishBtn.addEventListener('click', () => {
  publishBtn.animate([{ transform: 'scale(0.96)' }, { transform: 'scale(1)' }], { duration: 160 });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = publishBtn.getBoundingClientRect();
  confetti({
    particleCount: 60, spread: 70, startVelocity: 30, ticks: 120,
    origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight }
  });
});
```

No library: create 20–30 small spans, give each a random angle, distance and rotation, and animate them with the Web Animations API over 700–1000 ms. Use an ease-out for the burst and an ease-in on the fall so it feels like gravity. Remove the spans on finish.

## Gooey plus reveal

A round "+" turns into "×" while small round action buttons squeeze out of it like drops of liquid. The trick is an SVG "goo" filter: blur everything, then crush the alpha channel so soft overlaps become one blobby shape.

**Rule of thumb:** keep the crisp icons and real buttons on a layer above the filtered blobs, stagger the actions 40 ms apart with a springy 450 ms move, and turn the "+" 45° into "×".

Full HTML (the SVG filter, the blob layer and the button layer) and CSS are in [references/gooey-plus.md](references/gooey-plus.md).

## Error shake

Side-to-side shake that dies down, plus a red border. About 400 ms.

```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  15% { transform: translateX(-8px); }
  30% { transform: translateX(8px); }
  45% { transform: translateX(-6px); }
  60% { transform: translateX(6px); }
  80% { transform: translateX(-3px); }
}
.field.is-error { border-color: oklch(60% 0.2 25); animation: shake 400ms cubic-bezier(0.36, 0.07, 0.19, 0.97); }
@media (prefers-reduced-motion: reduce) { .field.is-error { animation: none; } }
```

```js
function shake(el) {
  el.classList.remove('is-error');
  void el.offsetWidth;            // restart the animation
  el.classList.add('is-error');
}
```

Always pair the shake with a visible text message and `aria-invalid="true"`; motion alone is not an error message.

## Learn-more arrow hover

The arrow's shaft draws in and the head slides right about 3 px. About 200 ms.

```html
<a class="learn-more" href="#">Learn more
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path class="shaft" d="M2 8h10" pathLength="1" />
    <path class="head" d="M8 4l4 4-4 4" />
  </svg>
</a>
```

```css
.learn-more svg { fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; vertical-align: -2px; }
.learn-more .shaft { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 200ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.learn-more .head { transform: translateX(-3px); transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.learn-more:hover .shaft, .learn-more:focus-visible .shaft { stroke-dashoffset: 0; }
.learn-more:hover .head, .learn-more:focus-visible .head { transform: translateX(0); }
```

## Add to cart: fly to the cart, then bump the badge

**Looks like:** a small copy of the product image lifts off the card, travels along a curved arc into the cart icon and shrinks as it goes. When it lands, the cart's count badge bumps up and settles. About 500 ms for the flight.

**Rule of thumb:** an arc, not a straight line (why: `motion-principles`, "Move along an arc"). Move X at a steady pace and Y with an ease-in (gravity, the one place ease-in belongs), on two nested elements, and the path curves by itself. Bump the badge only when the item lands, so cause and effect read in order.

```js
// the core of it: two easings on two nested elements make the arc
outer.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }],
  { duration: 500, easing: 'linear', fill: 'forwards' });
await inner.animate([{ transform: 'translateY(0) scale(1)' }, { transform: `translateY(${dy}px) scale(0.15)` }],
  { duration: 500, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)', fill: 'forwards' }).finished;
badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
  { duration: 250, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
```

Full function (clone, measure, clean up, reduced motion, accessible count) in [references/cart-and-submit.md](references/cart-and-submit.md). The flying copy is decoration only: the cart button's accessible name carries the count ("Cart, 3 items") and a polite live region says "Added to cart". Under reduced motion, skip the flight and keep the badge update.

## Morphing submit button: pill, spinner, tick

**Looks like:** after you press Submit, the wide pill shrinks into a circle (260 px wide down to 64 px), the label fades, a spinner turns inside it, and when the request succeeds the spinner becomes a tick. It is one shape changing the whole time, not a button swapped for a separate spinner.

**Rule of thumb:** keep the same element and change its shape, so the eye never loses it. Reserve the button's full width in the layout so nothing around it shifts while it shrinks. On failure, grow back to the pill and show the error by the field.

```css
.morph-submit {
  --h: 64px; width: 260px; height: var(--h); border-radius: calc(var(--h) / 2);
  overflow: hidden; white-space: nowrap;
  transition: width 350ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 300ms;
}
.morph-submit:not([data-state="idle"]) { width: var(--h); }    /* loading and done */
.morph-submit[data-state="done"] { background: var(--success, oklch(68% 0.15 150)); }
```

Full HTML, CSS (label fade, delayed spinner, tick that draws itself), the submit handler with `aria-busy` and a status message, and a SwiftUI version are in [references/cart-and-submit.md](references/cart-and-submit.md).

## Notification bell swing

**Looks like:** when a new notification arrives, the bell swings from its top like a real bell, about 24° each way, each swing smaller than the last, and comes to rest in about 760 ms.

**Rule of thumb:** pivot from the top of the bell, not its centre, and let the swings die down. Ring once per new notification, never on a loop.

```css
.bell { transform-origin: 50% 8%; }          /* the hanging point */
.bell.is-ringing { animation: bell-swing 760ms ease-in-out; }
@keyframes bell-swing {
  12% { rotate: 24deg; }  27% { rotate: -24deg; }  42% { rotate: 16deg; }
  57% { rotate: -10deg; } 72% { rotate: 6deg; }    86% { rotate: -2deg; }
}
@media (prefers-reduced-motion: reduce) { .bell.is-ringing { animation: none; } }
```

```js
function ring(bell) {
  bell.classList.remove('is-ringing');
  void bell.offsetWidth;                 // restart if it is already ringing
  bell.classList.add('is-ringing');
}
```

SwiftUI (iOS 18+): `Image(systemName: "bell").symbolEffect(.wiggle, value: unreadCount)` gives a system bell wiggle. The swing is a cue, not the message: update the unread count and the button's accessible name ("Notifications, 2 unread") at the same time.

---

## Mobile and tablet notes

- **Touch targets:** at least 44×44 pt on iOS and 48×48 dp on Android, even when the icon is 20 px. Pad the button, not the icon (hit-area recipe in `visual-polish-details`).
- **No hover on touch:** the learn-more arrow and any hover-only reveal must show their final state by default on touch screens (`@media (hover: none)`). The press-and-spring recipe is the touch equivalent of a hover cue.
- **Haptics:** pair success, like and toggle moments with a light haptic: SwiftUI `.sensoryFeedback(.success, trigger:)` (iOS 17+), Android `view.performHapticFeedback(HapticFeedbackConstants.CONFIRM)` (Android 11+), Flutter `HapticFeedback.lightImpact()`. Web: `navigator.vibrate` works on Android Chrome only.
- **Platform conventions:** a floating action button is an Android (Material) pattern. On iOS, put the main action in the navigation bar or toolbar, or use a menu, instead of the gooey FAB.
- **Reduced motion:** iOS `@Environment(\.accessibilityReduceMotion)`, Flutter `MediaQuery.disableAnimationsOf(context)`, Android "Remove animations" (animator duration scale 0). Keep the state change, drop the bounce.
- **Add to cart on phones:** the cart often sits in a bottom tab bar, so the item drops down to it rather than up. Shorten the flight to about 400 ms when the distance is short, and pair the badge bump with a light haptic in native apps.
- **Morphing submit on phones:** the 64 px circle is still a comfortable target. If the button is full width, make its slot `width: 100%` and let the circle shrink to the centre.
- **Instant like on a weak signal:** phones drop requests often. Retry once in the background before rolling back, and give the light haptic on the tap only, never on the rollback.
- **Notification bell:** don't ring for a notification the system already showed as a banner while the app was open, or one event gives two alerts.
