---
name: motion-principles
description: Shared timing, easing, spring and reduced-motion tokens for any animation on web (CSS/JS) and in SwiftUI, Compose and Flutter apps - UI motion under 300 ms, ease-out for entering and leaving, ease-in-out for moves, custom curves over CSS keywords, exits 20% shorter, one motion per event, when not to animate (arrow-key moves, UI used all day), no bounce on everyday UI, springs at damping 0.8, interruptible motion, arcs that lift at the peak, details settling 50 ms late, overlapping state swaps, clip and mask reveals, will-change against 1px shake, 60-120 fps. Use when adding, tuning or reviewing animation, when motion feels cheap, choppy, linear, laggy or slow, or when asked about duration, easing, springs, interrupting or reduced motion. Not a recipe for a specific component.
---

# Motion principles for crafted UI

These defaults make small transitions feel designed instead of generic. Apply them before you reach for a recipe in the other motion skills (`icon-and-button-feedback`, `text-and-number-motion`, `hover-depth-effects`, `overlay-and-loading-transitions`).

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Core rules

1. **Ease out for anything entering or leaving the screen, ease-in-out for moves.** Ease-out starts fast, so the UI reacts the instant the user acts: a toast after "Add to cart", a menu closing, a sheet dismissed. Ease-in starts slowly, so the same 250 ms reads as lag before anything happens; keep it for physics (a falling confetti piece, the drop of an item flying into a cart), never for UI the user just triggered. Something already on screen that moves from A to B speeds up and slows down (`ease-in-out`), because it starts from rest and stops at rest. `linear` is for progress bars and loops only.
2. **Small things move fast, and most UI stays under 300 ms.** 150–250 ms for icons, hovers, toggles, menus and selects: a select that opens in 180 ms feels faster than the same select at 400 ms. Only things that travel far (panels, sheets, cards opening into a page, text blocks) get 300–450 ms. A tool people work in all day goes faster still: see "Know when not to animate".
3. **Exits are about 20% shorter than entries** (a 250 ms entry leaves in 200 ms). The user already knows what is leaving. Go as low as half for tiny things like tooltips, never longer than the entry.
4. **Soft = opacity + small blur + a few pixels of movement.** A `blur(4px)` plus 4–8 px of travel is what separates a "crafted" transition from a plain opacity fade. Keep travel small; big slides feel cheap. Even 2 px of blur fixes a cross-fade that still feels off, such as two icons swapping where you briefly see both.
5. **No bounce on everyday UI.** Menus, buttons, rows, settings and dialogs settle without overshoot. Keep a visible bounce for moments that mean something (a card fanning out, a success state, a like), and use the springy curve or a real spring only there.
6. **One motion per event.** When a container moves in, its contents ride with it; don't also fade or stagger what's inside. Details and code in "One motion per event" below.
7. **Stagger by item size, and cap it.** Small items (digits, words, one-line menu and list rows, avatars) 30–50 ms apart; tall rows, cards and a cluster of 3–5 actions fanning out about 70 ms (Motion's `stagger(0.07)`); a few big hero blocks 80–120 ms. Past that it feels slow. Cascade only the first 6 to 8 items and let the rest arrive with the last one. Stagger is for things that appear on their own, never for the contents of a moving container (rule 6). Component recipes: list rows in `overlay-and-loading-transitions`, hero blocks in `landing-page-sections`, digits and words in `text-and-number-motion`.
8. **Always respect reduced motion.** Wrap movement and blur in `prefers-reduced-motion: no-preference` and fall back to a short opacity change.
9. **Animate cheap properties.** Prefer `transform`, `opacity`, `filter` and `clip-path`. Avoid animating `width`, `height`, `top`, `left` unless you use FLIP or a layout animation library.

## Tokens (copy into your stylesheet)

```css
:root {
  /* Easing */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);      /* anything entering or leaving */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);           /* gravity and falls only, not UI exits */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* moves from A to B */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* gentle overshoot, special moments only */

  /* Durations */
  --dur-xs: 150ms;  /* tooltips, exits of tiny things */
  --dur-s: 200ms;   /* icons, hovers */
  --dur-m: 300ms;   /* success states, skeleton reveal */
  --dur-l: 450ms;   /* panels, text blocks */

  /* The soft look */
  --blur-soft: 4px;
  --lift: 4px;
  --stagger: 40ms;
}
```

Spring equivalent in Motion (Framer Motion): `{ type: "spring", stiffness: 300, damping: 20 }`.

## Custom curves, not the CSS keywords

> The curve decides whether the same 250 ms feels quick or slow.

**Key insights**

- **Ease-out** starts fast, so the interface answers the moment someone acts. Ease-in starts slow, and the same duration reads as lag.
- The keywords (`ease`, `ease-in-out`) are mild compromises, which is why default motion looks default.
- Things that **enter or leave** use ease-out. Things that move from A to B on screen use **ease-in-out**, because they start and stop at rest.
- One curve per job across the product is what makes it feel consistent.

**Do**

- Use `--ease-out` for menus, toasts and sheets, and `--ease-in-out` for moves.
- For a more dramatic move, compare the default with `cubic-bezier(0.77, 0, 0.175, 1)` and judge by eye.

**Don't**

- Use ease-in for anything a person just triggered. Keep it for falling things.
- Use `linear` outside progress bars and loops.

**Web:** keep the curves as CSS variables and use them by name, never as bare keywords.

**Phone:** `.easeOut` in SwiftUI, `LinearOutSlowInEasing` in Compose and `Curves.easeOutCubic` in Flutter are the same idea.

## Soft enter, soft exit

> A fade alone looks cheap. Add a little blur and a few pixels.

**Key insights**

- Three small things together: opacity, a **4px blur** and **4 to 8px** of travel.
- Exits run about **20% shorter** than entries (250 ms in, 200 ms out), because the person already knows what is leaving.
- Even 2px of blur fixes a cross-fade where you briefly see both icons.
- Small items stagger **30 to 50 ms** apart, big blocks 80 to 120 ms.

**Do**

- Ease out in both directions.
- Stagger only the first 6 to 8 items and let the rest arrive with the last one.

**Don't**

- Slide things in from far away. Big travel feels cheap.
- Make the exit longer than the entry.

**Web:** two keyframes, one class each, with the delay set from an index on each child.

**Phone:** combine `.opacity` with a small `.offset` in a SwiftUI transition; in Compose, `fadeIn() + slideInVertically { it / 20 }`.

## Springs that turn around mid-move

> People change their mind halfway. The drawer should too.

**Key insights**

- A damping ratio of **0.8** goes about **1.5%** past its mark and settles: 4.5px on a 300px slide. Damping 1 stops dead, and 0.5 starts to bounce.
- An interrupted move starts from where the thing is **now**, and a spring also keeps its speed.
- CSS transitions turn around for free. `@keyframes` animations don't: they restart from the first frame.
- An `isAnimating` flag that swallows taps is what makes a drawer feel stuck.

**Do**

- Use the 0.8 spring for things that travel: sheets, cards, drawers.
- Keep position and speed in one place, and change only the target.

**Don't**

- Block input while something moves.
- Give everyday menus and buttons a visible bounce.

**Web:** transitions for anything that toggles, or a small spring loop when speed has to carry over.

**Phone:** SwiftUI and Compose springs already retarget and keep their speed. In Flutter, start the simulation from the current value and velocity.

## Move along an arc, not a straight line

> Thrown things curve. Straight diagonals look mechanical.

**Key insights**

- Bend the path by about **32px** at its middle, more for long trips.
- Two nested elements with **two different curves** make the arc: one moves sideways, the other up or down.
- At the peak the item grows to about **1.3x** with a bigger, softer shadow, so it reads as picked up and set down.

**Do**

- Bend only diagonal trips, like a photo into an album or an item into a cart.
- Cross-fade at the destination when someone has asked for less motion.

**Don't**

- Bend the path so much that it loops.
- Put the lift on the element that travels. Nest it, so the curves don't fight.

**Web:** nested elements, or `offset-path` where you need an exact route.

**Phone:** drive x and y with two animations in SwiftUI or Compose. In Flutter, follow a quadratic Bézier.

## Overlap the old and new states

> There should never be a moment with nothing there.

**Key insights**

- Fading out and then fading in leaves a **blank beat**, and people read it as a flicker.
- Both states share one spot and cross over for most of the time.
- In React, `mode="wait"` causes that gap. `popLayout` lets the new element take its place right away.

**Do**

- Stack both states in one grid cell so nothing shifts.
- Start the new state before the old one has gone.

**Don't**

- Wait for the exit to finish before you start the entry.
- Let the two states push each other around while they swap.

**Web:** `grid-area: 1 / 1` on both states, one transition each.

**Phone:** `.contentTransition`, `AnimatedContent` and `AnimatedSwitcher` overlap by default, so use them as they are.

## Reveal with a clip, not a fade

> Uncover it. Don't pass through a half-visible mess.

**Key insights**

- Fading a label's colour goes through **muddy in-between frames**. A clip has none.
- Draw the labels **twice**, dark and light, and clip the light copy to the moving pill. Each letter turns white exactly where the pill covers it.
- New content can appear from behind a growing `clip-path` in the same way.

**Do**

- Hide the clipped copy from screen readers and keep the real buttons in the first layer.
- Move the pill and the clip with the same duration and curve.

**Don't**

- Cross-fade two blocks of text on top of each other.
- Rebuild a native segmented control just for this.

**Web:** animate `clip-path: inset()` on the light copy.

**Phone:** a `.mask` with the moving capsule in SwiftUI, `clipRect` in Compose, a custom clipper in Flutter.

## Details settle a beat after the main object

> The badge follows the card, as if on a short string.

**Key insights**

- Delay small attached parts by about **50 ms**. At 100 ms or more it looks broken.
- When everything stops on the same frame, the card looks stamped out of one piece.
- Use the same curve for both, only later.

**Do**

- Let badges, icons and shadows arrive just behind the thing they belong to.
- Keep it to one follower.

**Don't**

- Delay anything people need to press.
- Chain several details one after another.

**Web:** `transition-delay: 50ms` on the detail.

**Phone:** `.delay(0.05)` on the badge in SwiftUI, `delayMillis = 50` in Compose.

## Fade overlapping things as one group

> Fade the picture, not the pieces.

**Key insights**

- Half-transparent items **show through each other**, and the overlaps turn into darker patches.
- Opacity on the **parent** flattens the group first, then fades the result.
- The same goes for disabled states: dim the whole control.

**Do**

- Put opacity on the wrapper.
- If items must stagger, stagger only their movement.

**Don't**

- Fade each avatar, stacked card or logo shape on its own.
- Mix parent and child opacity in the same animation.

**Web:** `opacity` on the parent is enough, with no extra markup.

**Phone:** `.compositingGroup()` before `.opacity` in SwiftUI, `graphicsLayer { alpha }` on the row in Compose, one `Opacity` around the row in Flutter.

## One motion per event

> If the panel moves, its links are already moving.

**Key insights**

- A second animation inside a moving panel adds **waiting, not polish**.
- Links that ride in with the panel are ready the moment it lands.
- Stagger is for lists that appear on their own in an empty space, such as search results.

**Do**

- Animate the surface once: sidebar, sheet or dialog.
- Leave what's inside it still.

**Don't**

- Cascade menu items after a drawer opens.
- Fade in a dialog's fields one by one.

**Web:** put the transition on the container only.

**Phone:** one `.transition(.move(edge: .leading))` on the sidebar in SwiftUI, one `AnimatedVisibility` around the drawer in Compose.

## Know when not to animate

**Key insights**

- A highlight moved by the **arrow keys** jumps straight to the next row. Someone pressing five times a second shouldn't wait for a slide.
- Rows people touch hundreds of times a day get an **instant** colour change.
- Once one tooltip is open, the next one shows at once.
- In a tool people work in all day, what's left gets shorter: about **80 ms** for a button's hover, **150 ms** at most for anything that opens, and no overshoot.

**Do**

- Save hover motion for things people meet now and then, like a pricing card.

**Don't**

- Animate anything a keyboard moves.

## Keep motion smooth: 24 fps is the floor, 60 is the goal

**Key insights**

- Under about **24 frames a second** motion reads as choppy, and choppy motion makes the whole page feel unfinished.
- Interface motion should run at the display's own rate, **60 fps or more**. Video loops need 24 at least, ideally 30 or 60.
- `transform`, `opacity` and `filter` skip layout and paint, so they stay smooth.

**Do**

- Drive JS motion with `requestAnimationFrame` or the Web Animations API.
- Replace GIFs with a muted, looping `<video>`.

**Don't**

- Move things with `setInterval` and a fixed step.
- Animate `width`, `height`, `top` or `left`.

## Stop the one-pixel shake: `will-change: transform`

**Key insights**

- A card that jumps by one pixel at the start or end of a move is being handed between the page and the **graphics card**.
- `will-change: transform` keeps it on its own layer the whole time.
- Every layer costs memory, so this goes on the few elements that shake.

**Do**

- For rare animations, add it just before and remove it after.

**Don't**

- Put it on everything.
- Look for it in native apps. They already draw animations on the graphics card.

## Review checklist

- [ ] Every animated property is `transform`, `opacity`, `filter` or `clip-path` (or uses FLIP/layout animation).
- [ ] Entries and exits use `--ease-out` (exits about 20% shorter), moves use `--ease-in-out`; `--ease-in` appears only for gravity-like falls; nothing uses `linear` except progress and loops.
- [ ] Content inside a sliding panel, drawer, sheet or dialog does not animate in on its own.
- [ ] Diagonal travel bends on an arc; small attached details settle ~50 ms after their parent.
- [ ] State swaps overlap (no blank beat); colour changes under a moving shape use a clip, not a colour fade.
- [ ] Nothing small takes longer than ~250 ms, most UI stays under 300 ms; nothing at all blocks input longer than ~450 ms.
- [ ] Keyboard-driven highlights and rows used all day change instantly; only the first tooltip in a group animates.
- [ ] Curves are named tokens or tuned `cubic-bezier()` values, not the bare CSS keywords.
- [ ] One element replacing another in place uses `popLayout` (or a stacked swap), so nothing jumps.
- [ ] Anything that shakes by a pixel while moving has `will-change: transform`, and only those elements do.
- [ ] Everyday UI has no bounce; overshoot is used on at most one or two meaningful moments per screen.
- [ ] Things that travel use a spring around damping 0.8 (about 1.5% overshoot), not a dead stop or a wobble.
- [ ] Every animation can be reversed mid-move from where it is; no input waits for an animation to finish.
- [ ] `prefers-reduced-motion: reduce` removes movement and blur.
- [ ] Animations hold 60 fps in DevTools; video loops are 24 fps or more.
- [ ] Overlapping items fade through a parent's opacity, not each child's.
- [ ] In apps, the platform's reduce-motion setting is read and respected.
- [ ] Re-triggering works (remove the class, force reflow with `el.offsetWidth`, re-add) or the Web Animations API is used.
