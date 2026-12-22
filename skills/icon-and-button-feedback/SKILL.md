---
name: icon-and-button-feedback
description: Button, icon and form-control micro-interactions on web and in iOS, Android and Flutter apps - instant press (0 ms) that sinks to 95-97% and springs back, blurred icon swap, toggle knob that stretches, drawn success tick, self-drawing checkbox, like pop, optimistic like that updates at once and rolls back if saving fails, confetti, gooey FAB menu, error shake, learn-more arrow, add-to-cart fly, submit button that morphs to a tick, swinging bell, touch targets, haptics. Use when polishing buttons (copy, like, save, cart, submit), taps, toggles, checkboxes, FABs, or success/error feedback. Not for animated label text (see text-and-number-motion) or drag gestures (see gesture-and-drag-motion).
---

# Icon and button feedback

Small, fast feedback on the thing someone just touched. Use the tokens from `motion-principles` (`--ease-out`, `--ease-spring`, `--dur-s`, `--blur-soft`), or the literal values in the code if they aren't defined.

Pick the pattern by what just happened:

| What happened | Pattern |
| --- | --- |
| Any button is touched | Press and spring back |
| An icon changes meaning (copy to copied, play to pause) | Blurred icon swap |
| An action succeeded | Success check in place, or Drawn success tick for a bigger moment |
| A choice is on or off | Self-drawing checkbox, or Toggle knob that stretches |
| Something saved quietly | Pulse to confirm success |
| Someone liked something | Like pop with particles |
| A tap that nearly always works shouldn't wait for the server | Instant like that rolls back |
| A big moment (publish, purchase, finish) | Confetti burst from a button |
| One button opens a few actions | Gooey plus menu |
| Input was rejected | Error shake |
| A text link points somewhere | Learn-more arrow |
| An item went into the cart | Add to cart flies into the cart |
| A form sends, waits, then succeeds | Submit button: pill, spinner, tick |
| Something new arrived | Notification bell swing |

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Press and spring back

> The button sinks the instant you touch it, not a moment later.

**Key insights**

- Sink to **95%** in about 100 ms, then spring back over 300 to 500 ms.
- The sink has to **start at 0 ms**. A delay of 120 ms feels like the button missed your tap.
- The bigger the thing, the smaller the sink: **0.95** for icon buttons, **0.97** for wide buttons and cards.
- `click` only fires on release, so a press style tied to it is always late.

**Do**

- Tie the press to `:active` or `pointerdown`.
- Show the press before you call the network.

**Don't**

- Add a delay or a timer before the press style.
- Stack it with a hover lift on the same element.

**Web:** one `:active` rule gives a fast press and a slow spring. iOS Safari needs an empty `touchstart` listener on the page once.

**Phone:** `ButtonStyle.isPressed`, `collectIsPressedAsState()` and `onTapDown` already fire on touch-down.

## Blurred icon swap

> Blur hides the moment when two icons overlap.

**Key insights**

- The old icon shrinks, blurs and fades while the new one does the reverse, in about **200 ms**.
- Both icons sit in the **same grid cell**, so the button never changes size.
- The **4px blur** is what makes two shapes read as one that changed.

**Do**

- Turn back to the first icon after about 1.5 s when the state is temporary, like Copied.
- Update the button's accessible name together with the icon.

**Don't**

- Swap icons with a hard cut.
- Let the button's width jump.

**Web:** stacked SVGs and a data attribute that flips.

**Phone:** `.contentTransition(.symbolEffect(.replace))` does this for SF Symbols. Elsewhere, cross-fade with a small scale.

## Success check

> The same swap, with a small bounce, because it's good news.

**Key insights**

- The check arrives over **300 ms** on a springy curve, slightly past its size and back.
- Turning the button **green at the same time** makes it readable from the corner of an eye.
- The bounce means something only when it's rare.

**Do**

- Save it for actions worth confirming.
- Keep a word like "Saved" next to it, or in the accessible name.

**Don't**

- Rely on green alone.
- Use the bounce for every small toggle.

**Web:** the icon swap with `cubic-bezier(0.34, 1.56, 0.64, 1)`.

**Phone:** add a light success haptic with the check.

## Drawn success tick

> First the circle closes, then the tick lands.

**Key insights**

- About **470 ms** in all: 280 ms for the circle, 190 ms for the tick.
- The **order** tells a small story: the work is finished, then it's confirmed.
- `pathLength="1"` lets one dash value fit a path of any size.

**Do**

- Use it for payments and finished uploads.
- Start the circle at 12 o'clock.

**Don't**

- Draw both strokes at once.
- Use it for small inline actions. The icon swap is quicker.

**Web:** `stroke-dashoffset` on two paths, the second one delayed.

**Phone:** `trim` in SwiftUI, `PathMeasure` in Compose, `PathMetric` in Flutter. Code in [drawn-tick](references/drawn-tick.md).

## Toggle knob that stretches

> The knob squashes a little, like something soft being pushed.

**Key insights**

- It widens by about **12%** halfway across and is round again when it lands.
- **220 ms**, ease-in-out, no bounce.
- It stretches in both directions, on and off.

**Do**

- Keep a real checkbox or switch underneath.
- Change the track colour during the same 220 ms.

**Don't**

- Leave the knob stretched at either end.
- Rebuild the system switch in a native app.

**Web:** a short keyframe on the knob's width while it travels. Code in [toggle-and-pulse](references/toggle-and-pulse.md).

**Phone:** use the system switch, which already has its own feel, and add a light haptic.

## Pulse to confirm success

> One soft ring says "got it", then leaves.

**Key insights**

- A single ring grows **12px** and fades over about **500 ms**.
- It runs **once**, so it confirms without nagging.
- It sits next to a readable "Saved". The ring is the cue and the word is the message.

**Do**

- Use it for quiet saves, like settings.
- Start it when the save has really finished.

**Don't**

- Loop it.
- Use it as the only sign that something worked.

**Web:** a pseudo-element with a scale and fade. Code in [toggle-and-pulse](references/toggle-and-pulse.md).

**Phone:** an overlay ring with the same numbers, plus a light haptic.

## Self-drawing checkbox

> The box fills, then the tick writes itself.

**Key insights**

- The fill grows from the middle in **180 ms**, and the tick starts about **120 ms** in.
- Drawing the stroke feels like a pen, where a fade feels like a light switch.
- The real checkbox stays underneath, so keyboards and screen readers work as usual.

**Do**

- Make the whole row the target, label included.
- Let it uncheck faster than it checks.

**Don't**

- Replace the input with a plain `div`.
- Slow it down in long lists people tick through.

**Web:** `stroke-dashoffset` driven by `:checked`.

**Phone:** iOS uses switches and row ticks more than checkboxes. In Compose, Material's checkbox already draws its tick.

## Like pop with particles

> Squash, overshoot, settle, and a few dots fly out.

**Key insights**

- The heart goes **0.8, 1.2, 1** over about 300 ms.
- **6 to 10 dots** fly out at random angles and fade within 500 ms.
- The squash first is what gives the pop its energy.

**Do**

- Pop only when someone likes, not when they take it back.
- Keep only the colour change under reduced motion.

**Don't**

- Add dots to everyday actions like save or filter.
- Leave the dots in the page after they fade.

**Web:** the Web Animations API with a few spans that remove themselves.

**Phone:** a symbol bounce plus a light haptic is often enough.

## Instant like that rolls back

> Answer the tap now and check with the server after.

**Key insights**

- The heart fills and the count moves **on the tap**, while the save runs behind it.
- Keep the **last saved state**, so a failed save can go back quietly and say why.
- It fits only actions that nearly always work and are easy to undo: like, save, follow, mark as read.

**Do**

- Roll back with a plain 200 ms change and one short message.
- Retry once before you roll back on a phone.

**Don't**

- Use it for payments, bookings or permanent deletes.
- Shake or flash on failure. The person did nothing wrong.

**Web:** update state first, then send the request, and ignore answers that arrive out of order.

**Phone:** phones drop requests often. Give the haptic on the tap only, never on the rollback.

## Confetti burst from a button

> The celebration comes from the thing you pressed.

**Key insights**

- Pieces burst **from the button itself**, not the middle of the screen.
- They leave fast (ease-out) and fall like something with weight (ease-in).
- About **60 pieces**, once. Rarity is what makes it feel earned.

**Do**

- Keep it for a real milestone: published, paid, finished.
- Skip it under reduced motion and show the success state.

**Don't**

- Celebrate a saved setting.
- Let the pieces cover the next thing people need to press.

**Web:** `canvas-confetti` with its origin set to the button, or 20 to 30 spans.

**Phone:** a short particle burst from the button's position, with a success haptic.

## Gooey plus menu

> Drops of liquid squeeze out of one button.

**Key insights**

- An SVG **blur plus a contrast filter** makes nearby circles melt into each other.
- The icons sit on a **second layer without the filter**, so they stay sharp.
- Actions leave **40 ms** apart on a 450 ms spring, and the plus turns 45° into a cross.

**Do**

- Keep it to 3 to 5 actions.
- Close it with Escape, a tap outside or the cross.

**Don't**

- Put real buttons inside the filter.
- Use it for menus people open all day.

**Web:** an SVG filter with a blob layer and a button layer. Code in [gooey-plus](references/gooey-plus.md).

**Phone:** a floating button is an Android habit. On iOS, use a toolbar button or a menu.

## Error shake

> A quick head shake: no, not that.

**Key insights**

- **8px** side to side, dying down within about **400 ms**.
- The shake gets attention. The **message under the field** does the explaining.
- Shaking the field, not the page, points at what needs fixing.

**Do**

- Set `aria-invalid="true"` and show text that says how to fix it.
- Keep what the person typed.

**Don't**

- Shake without a message.
- Shake while someone is still typing.

**Web:** one keyframe animation, restarted for each failed try.

**Phone:** pair it with an error haptic. A wrong passcode is the place people already expect it.

## Learn-more arrow

> The arrow grows a shaft and leans forward.

**Key insights**

- On hover or focus the shaft draws in and the head moves **3px**, in about 200 ms.
- A small forward move says "this goes somewhere" better than an underline that fades in.
- Keyboard focus gets the same motion as the pointer.

**Do**

- Use it for text links that lead to a page.
- Reserve the space, so the text doesn't shift.

**Don't**

- Put it on buttons that act in place.
- Hide the arrow completely on touch screens.

**Web:** a transition on the SVG line and head, under `:hover` and `:focus-visible`.

**Phone:** there's no hover, so show the finished arrow, or the usual chevron on a list row.

## Add to cart flies into the cart

> Watch it land, then see the number change.

**Key insights**

- A copy of the photo flies on an **arc** in about **500 ms**: sideways at a steady pace, down with an ease-in.
- The badge **bumps to 130%** only when the item lands, so cause and effect read in order.
- The copy is decoration. The cart's accessible name carries the real count.

**Do**

- Shrink the photo as it nears the cart.
- Say "Added to cart" in a polite live region.

**Don't**

- Bump the badge while the photo is still flying.
- Make people wait for the flight before they can add another.

**Web:** clone the image, measure both ends, animate two nested elements. Code in [cart-and-submit](references/cart-and-submit.md).

**Phone:** the cart often sits in a bottom bar, so the item drops down. Shorten it to about 400 ms and add a light haptic.

## Submit button: pill, spinner, tick

> One shape the whole way, so your eye never loses it.

**Key insights**

- The pill shrinks into a **64px circle**, a spinner turns inside it, and the spinner becomes a tick.
- It's the **same element** throughout, not a button swapped for a loader.
- The slot keeps the button's full width, so **nothing around it moves**.

**Do**

- Grow back into the pill on failure and show the error by the field.
- Set `aria-busy` and announce the result.

**Don't**

- Show the tick before the server has said yes.
- Let the button be pressed twice.

**Web:** animate the width of one small element. Code in [cart-and-submit](references/cart-and-submit.md).

**Phone:** let a full-width button shrink to its centre. 64px is still an easy target.

## Notification bell swing

> A bell swings from its top, not its middle.

**Key insights**

- The pivot sits at the **hanging point**, about 8% from the top.
- **24°** each way at first, each swing smaller, at rest after about **760 ms**.
- It rings **once** for each new notification.

**Do**

- Update the count and the accessible name at the same time.
- Restart the swing if another one arrives midway.

**Don't**

- Loop it until someone looks.
- Ring for something the phone already showed as a banner.

**Web:** keyframes with `transform-origin: 50% 8%`.

**Phone:** `.symbolEffect(.wiggle)` gives a system bell on iOS 18 and later.
