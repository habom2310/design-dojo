---
name: text-and-number-motion
description: Recipes for animating text and numbers on web and in iOS, Android and Flutter apps - digits that roll into place when a value changes (balances, prices, counters), blurred cross-fade when a label changes ("Pay" to "Done"), staggered word/letter reveal for headlines, shimmering loading text ("Thinking...", "Searching..."), and words that dissolve when an input is cleared. Use for counters, prices, stats, dashboards, wallet or balance screens, button or status labels that change, hero headlines, AI thinking indicators, and search or input clear buttons. Not for skeleton loaders (see overlay-and-loading-transitions) or shimmering borders (see hover-depth-effects).
---

# Text and number motion

Text should change without jumping or flashing. The ingredients are always the same: opacity, a 4 to 6px blur, a few pixels of travel, and a 30 to 120 ms stagger. Timing and easing tokens come from `motion-principles`.

**How to use it:** find the pattern below and follow its do and don't. Then open the code for the screen you're building: [web](references/web.md) for sites and web apps, [phone](references/phone.md) for iPhone, iPad and Android apps. Both files use the same headings as this one.

## Rolling digits on a price

> Only the digits that changed should move.

**Key insights**

- Each changed digit rolls up through a blur, **30 to 50 ms** after the one before, about 350 ms each.
- **Tabular numbers** give every digit the same width, so the price never wobbles.
- Digits that stay the same stay still, which shows people what changed.

**Do**

- Split the number into one span per character.
- Keep the whole value in the accessible name.

**Don't**

- Roll the entire number when one digit changed.
- Read every digit out to screen readers.

**Web:** `font-variant-numeric: tabular-nums`, or the NumberFlow library.

**Phone:** `.contentTransition(.numericText())` with `.monospacedDigit()` in SwiftUI, an `AnimatedContent` per character in Compose.

## A slower roll for hero figures

> The one big number can take its time.

**Key insights**

- About **450 ms per digit, 100 ms apart**, so the eye can follow it from left to right.
- That pace suits **one number per screen**: a balance or a cart total.
- The same roll in a table cell gets in the way.

**Do**

- Roll it when the value changes while people are looking.
- Show the final value right away under reduced motion.

**Don't**

- Count up from zero every time the page opens.
- Slow down small counters to match.

**Web:** the rolling digits code with a longer stagger.

**Phone:** the same numeric transition with a slower animation. Announce only the final value.

## Label state swap

> From "Pay" to "Done" with no empty button in between.

**Key insights**

- The old label blurs out in about **150 ms** while the new one arrives over **250 ms**. They overlap.
- The button **eases to its new width** instead of snapping.
- A blank beat, even a short one, looks like a glitch.

**Do**

- Measure the new width first, then animate to it.
- Announce the change with `aria-live="polite"` when it matters.

**Don't**

- Fix the button's width around one label. Large text settings will break it.
- Swap several times a second.

**Web:** a copy of the old label lies on top while the new one comes in. In React, `mode="popLayout"`.

**Phone:** `.contentTransition` and `AnimatedContent` do the overlap. Let the button size itself to its text.

## Staggered text reveal

> Motion order should match reading order.

**Key insights**

- Headline, then body, then button, each **100 ms** behind the last.
- Every line rises **8px** out of a small blur.
- Word by word, use **30 to 50 ms**. Any slower and people wait for the sentence.

**Do**

- Use it once, when the screen first appears.
- Keep the full sentence in `aria-label` when you split words.

**Don't**

- Reveal long paragraphs word by word.
- Hold back the main button until everything has arrived.

**Web:** one keyframe with a delay per line.

**Phone:** a per-line delay on the same transition. Keep it short, since a phone shows it all at once.

## Shimmer text for loading

> Light passing over the words says "still working".

**Key insights**

- One bright band crosses the letters every **1.5 s**.
- It names what's happening ("Searching the web"), which a **spinner can't**.
- Wider gradient stops give the band softer edges.

**Do**

- Use `role="status"` so the label is announced.
- Swap the two greys on dark themes.

**Don't**

- Shimmer more than one line at a time.
- Keep it running after the work is done.

**Web:** a gradient clipped to the text with `background-clip: text`. It stays plain grey under reduced motion.

**Phone:** a moving gradient as a mask over the text, inside the safe area.

## Input clear with a dissolve

> The words lift off, and the field is already free.

**Key insights**

- Each word blurs away **30 ms** after the one before.
- The real input is **empty and focused at once**. The dissolving words are only a copy on top.
- So people can type straight away and never wait for the effect.

**Do**

- Match the copy's font, padding and alignment exactly.
- Skip the copy under reduced motion.

**Don't**

- Delay the clear until the animation ends.
- Use it on long text. It suits a search box.

**Web:** an overlay with one span per word, marked `aria-hidden`.

**Phone:** use the system clear button. The dissolve is a web touch.
