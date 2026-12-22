---
name: gesture-and-drag-motion
description: Touch and drag motion for apps and mobile web - follow the finger 1:1 while held, rubber band at the edges (a 200 px pull stretches about 86 px), momentum after a flick, pull to refresh that resists the finger, drag to reorder where the row lifts to 105% and others make room, swipe-away cards that tilt and flick off, haptics, accessible alternatives to dragging. Use when building sliders, pull-to-refresh, throwable carousels, overscroll, reorderable lists, swipe to dismiss or any gesture-driven surface on the web, iOS (SwiftUI), Android (Compose) or Flutter. Not for tap or press feedback (see icon-and-button-feedback) or mouse hover (see hover-depth-effects).
---

# Gesture and drag motion

When a finger moves something, it should feel like it has weight: it glides when flicked, resists past its edge, lifts when picked up, and the things around it make room. Easing and duration tokens come from `motion-principles`.

On iOS, Android and Flutter, start from the platform's own pull-to-refresh and reorderable list. They already have the right feel, haptics and accessibility. Build the gesture yourself for the web, or when the design needs something the platform control can't do.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Follow the finger 1:1 while it's held

> The knob belongs exactly under the finger.

**Key insights**

- While the finger is down, there is **no transition**. Even a 200 ms ease makes the knob trail behind, as if on a leash.
- Animate only **after release**: settle, spring back or glide.
- Every other gesture here starts from this rule.

**Do**

- Set the position on every move event.
- Switch the transition off on pointer down and back on at release.

**Don't**

- Tween toward the finger to "smooth" it.
- Rebuild a slider when a native one will do.

**Web:** pointer events with `setPointerCapture`, or a plain `<input type="range">`.

**Phone:** set the offset in `DragGesture.onChanged` with no `withAnimation`, `snapTo` in Compose, `setState` from `onPanUpdate` in Flutter.

## Pull to refresh that resists

> The list should feel heavy, like you're pulling a spring.

**Key insights**

- The list moves about **35%** of the finger's distance: 100px of finger, 35px of list.
- Past a **64px** trigger it refreshes, and it rests at **48px** while the spinner turns.
- It eases back out when you let go early.

**Do**

- Turn the spinner with the pull, so the finger is driving it.
- Offer a second way to refresh, like a button.

**Don't**

- Move the list 1:1 with the finger. It feels loose.
- Trigger on a small pull that could be an ordinary scroll.

**Web:** only for phone-sized web apps, and add a refresh button for mouse and keyboard.

**Phone:** use `.refreshable`, `PullToRefreshBox` or `RefreshIndicator`. They already resist and spring.

## Drag to reorder: lift, then make room

> Pick it up, and the others step aside.

**Key insights**

- The picked-up row grows to **105%** with a deeper shadow, so it looks lifted off the page.
- The others slide out of the way over about **200 ms**. The row you hold follows with no delay.
- Opening a gap shows where the row will land before you let go.

**Do**

- Give each row a visible handle, or start on a long press of 300 to 500 ms.
- Add move up and move down buttons for keyboards and screen readers.

**Don't**

- Block page scrolling on the whole row. Only the handle needs it.
- Swap rows with a jump.

**Web:** `touch-action: none` on the handle, and FLIP for the rows that move.

**Phone:** `.onMove` in SwiftUI and `ReorderableListView` in Flutter. Compose needs a small library for the drag. Add a light haptic on pick-up and drop.

## Swipe-away cards

> It sticks to your finger, leans, and lets go when you mean it.

**Key insights**

- The card tilts up to about **12°**, tied to how far it has moved.
- Release looks at **distance and speed**: past 35% of the width, or a quick flick, sends it off.
- Anything less springs back to the middle.

**Do**

- Follow the finger exactly and animate only the ending.
- Give every card a button that does the same thing.

**Don't**

- Make a swipe the only way to dismiss.
- Start a swipe within about 20px of an iPhone's left edge, where it means "go back".

**Web:** `touch-action: pan-y`, so the page still scrolls up and down.

**Phone:** list rows have their own swipe actions (`.swipeActions`, `SwipeToDismissBox`, `Dismissible`). Build this tilting throw for stacks of cards.

## Momentum and rubber band carousel

> Let go, and it keeps going.

**Key insights**

- Speed fades by the same share every millisecond. At **0.998**, a flick glides about **500 times** its speed: 2 px/ms goes about 1000px.
- Measure speed over the last **100 ms** before release, not over the whole drag.
- A finger that lands on a gliding strip **stops it right there**.

**Do**

- Hand the leftover speed to the rubber band when the glide hits an edge.
- Ignore the click that ends a drag.

**Don't**

- Rebuild scrolling. `overflow: auto` with `scroll-snap-type` already has momentum.
- Stop the content dead when the finger lifts.

**Web:** build it only for things that aren't scroll containers, like canvases, maps and card stacks.

**Phone:** `ScrollView`, `LazyRow` and `ListView` do this for you. For custom drags use the predicted end, a decay animation or a `FrictionSimulation`.

## How far a rubber band stretches

> The further you pull, the less it gives.

**Key insights**

- A **200px** pull past the end of a 393 pt wide screen moves the content about **86px**. Three times that pull only reaches 179px.
- It never stops completely and never passes the size of the view. That's how a finger learns "this is the end".
- Without it, content stops dead and the app feels frozen.

**Do**

- Use the constant **0.55** with the size of the view.
- Spring back with the finger's speed and a damping around 1.

**Don't**

- Use a constant share like 35% for edges. It never gets stiffer.
- Bounce past the edge on the way back.

**Web:** one short function, used while dragging and when a glide hits an edge.

**Phone:** iOS scroll views do it, and Android has its own stretch effect. Only custom drags need the formula.
