---
name: hover-depth-effects
description: Hover and pointer effects that add depth on the web, and what to do instead on touch screens and in apps - subtle card hover scale (2% in 150 ms, not 5% in 300 ms), 3D card tilt with moving glare, avatar group lift, card stack fan-out with a spring, animated glowing/shimmer border, 3D card flip that lifts halfway, and iPad/tablet pointer hover. Use when making cards, pricing tiers, credit-card previews, avatar rows, galleries, flashcards or featured/AI surfaces feel tactile on hover, mouse move or tap, or when a hover effect flickers at the edge (hover the parent, move the child). Not for button or icon press feedback (see icon-and-button-feedback).
---

# Hover depth effects

Hover effects respond to the pointer, stay subtle and settle back smoothly. Fingers can't hover, so keep them inside `@media (hover: hover) and (pointer: fine)`: on a phone, `:hover` sticks after a tap until you tap somewhere else. Skip hover motion on things people use all day, like inbox rows. Easing and duration tokens come from `motion-principles`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Hover scale: 2% in 150 ms

> Hover is a hint, not an event.

**Key insights**

- **2% over 150 ms** follows the pointer. 5% over 300 ms lags behind it and pushes into the neighbours.
- The bigger the surface, the smaller the scale: **1.01** for a wide panel, **1.02** for a card, up to 1.05 only for an avatar or icon button.
- A soft shadow or border change does the rest of the work.

**Do**

- Ease out in both directions.
- Keep the same small scale across a whole grid of cards.

**Don't**

- Grow a card until its text looks blurry.
- Let the scale stick after a tap on a touch screen.

**Web:** `scale: 1.02` inside the hover media query.

**Phone:** use a press sink instead (95 to 97% while pressed, see `icon-and-button-feedback`). On iPad with a pointer, `.hoverEffect(.lift)` is the native version.

## 3D tilt with glare

> The card leans toward your pointer, and the light follows.

**Key insights**

- Tilt up to about **10°**. Past 12° it's a gimmick and the text gets hard to read.
- The **glare** is what sells the depth: a soft highlight under the pointer.
- It eases back to flat over about 400 ms when you leave.

**Do**

- Save it for one featured card, like a credit card or a membership.
- Follow the pointer directly and ease only the way back.

**Don't**

- Tilt a whole grid.
- Use a phone's motion sensors. iOS asks for permission, and it rarely earns it.

**Web:** set two CSS variables on `pointermove` and let CSS do the rotation.

**Phone:** skip the tilt. A press and spring gives the card life, or a slow idle shimmer.

## Avatar group lift

> Lift one face and its neighbours rise a little too.

**Key insights**

- The hovered face rises **8px** and grows 8%. Its neighbours rise **half as much**, so the row moves like fabric.
- `:has()` reaches the face before the hovered one, and `+` reaches the one after, so no script is needed.
- The motion should say something: show the person's name.

**Do**

- Pair the lift with a tooltip that names the person.
- Let the hovered face sit on top of the others.

**Don't**

- Lift the whole row at once.
- Hide the names behind hover alone.

**Web:** pure CSS with `:has()` and `+`.

**Phone:** tap the group to open a list of everyone in it.

## Card stack fan-out

> A tight pile that opens like a hand of cards.

**Key insights**

- The middle card stays put while the others **spread around it**.
- A small **overshoot** suits it, because fanning out is a moment and not everyday interface.
- At rest the cards sit close, so the fan is a surprise.

**Do**

- Show three cards, five at most.
- Use a real spring (stiffness 300, damping 20) when you have a motion library.

**Don't**

- Put the only way to reach a card inside the fan.
- Fan several stacks on one page.

**Web:** one rotation and offset per card, all triggered by hovering the stack.

**Phone:** fan out on tap, or show the cards already fanned.

## Animated glowing border

> A ring of light that moves, on one surface only.

**Key insights**

- Two copies of one spinning gradient: a **crisp 1px ring** on top and a **blurred copy** behind it as the glow.
- A registered `@property` angle is what lets CSS animate a gradient smoothly.
- Give the glow a **different speed** from the ring, and it feels organic instead of mechanical.

**Do**

- Use it for one featured or AI surface per screen.
- Pause it when someone has asked for less motion.

**Don't**

- Put it on every card.
- Let the glow sit under text people have to read.

**Web:** a conic gradient with a mask that keeps only the border.

**Phone:** this isn't a hover effect, so it works on touch. Pause it in Low Power Mode where you can detect that.

## Flashcard flip that lifts halfway

> Pick the card up, then turn it over.

**Key insights**

- The card turns 180° in about 600 ms and grows to **108% at the midpoint**.
- That lift comes when the card is **edge-on**, which hides how thin it is and gives the turn weight.
- `backface-visibility` only hides the far side from the eye. Screen readers need `aria-hidden` swapped too.

**Do**

- Flip on tap, with the whole card as the target.
- Put the rotation on the card and the lift on its wrapper.

**Don't**

- Flip on hover.
- Make the same card swipeable unless a swipe means something else.

**Web:** a real button with two faces. Switch instantly under reduced motion.

**Phone:** `rotation3DEffect` with a scale keyframe in SwiftUI gives the same turn and lift.

## Hover the parent, move the child

> A card that runs from your pointer will flicker.

**Key insights**

- When the hovered element moves itself, its edge slides out from under the pointer. It loses hover, drops back and **starts again**.
- A parent that **never moves** keeps the hit area still.
- It applies to every lift, scale and tilt here.

**Do**

- Put `:hover` on the outer box and move the box inside it.
- Test with the pointer right on the bottom edge.

**Don't**

- Translate the element that has the `:hover` rule.
- Hide the problem with a longer transition.

**Web:** `.card:hover .card-inner { translate: 0 -8px }`.

**Phone:** there's no hover, so there's nothing to fix. The same idea keeps a press target still while its contents shrink.
