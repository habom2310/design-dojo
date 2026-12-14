# Add to cart and morphing submit: full code

Long versions of two recipes from `icon-and-button-feedback`. Tokens come from `motion-principles`.

## Add to cart: fly to the cart, then bump the badge

```js
async function flyToCart(img, cartIcon, badge, cartButton) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    const from = img.getBoundingClientRect();
    const to = cartIcon.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    // outer moves X, inner moves Y and shrinks: two easings make an arc
    const outer = document.createElement('div');
    const inner = img.cloneNode();
    inner.alt = '';
    Object.assign(outer.style, { position: 'fixed', left: from.left + 'px', top: from.top + 'px',
      width: from.width + 'px', height: from.height + 'px', zIndex: 1000, pointerEvents: 'none' });
    Object.assign(inner.style, { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' });
    outer.setAttribute('aria-hidden', 'true');
    outer.appendChild(inner);
    document.body.appendChild(outer);

    const ms = 500;
    outer.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }],
      { duration: ms, easing: 'linear', fill: 'forwards' });
    await inner.animate(
      [{ transform: 'translateY(0) scale(1)', opacity: 1 },
       { transform: `translateY(${dy}px) scale(0.15)`, opacity: 0.6 }],
      // ease-in on Y: barely moves at first, then drops fast, which bends the path
      { duration: ms, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)', fill: 'forwards' }
    ).finished;
    outer.remove();
  }

  const count = Number(badge.textContent || 0) + 1;
  badge.textContent = count;
  cartButton.setAttribute('aria-label', `Cart, ${count} item${count === 1 ? '' : 's'}`);
  document.getElementById('cart-status').textContent = 'Added to cart';   // role="status" element
  badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
    { duration: 250, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
}
```

If the cart sits above the product, the same ease-in makes the copy drift sideways first and then rise into the cart. For an arc that bulges upward before falling into a cart below, swap the Y easing for an ease-out with overshoot such as `cubic-bezier(0.3, -0.6, 0.7, 1)`.

## Morphing submit button: pill, spinner, tick

```html
<div class="morph-slot">                      <!-- holds the 260px space -->
  <button class="morph-submit" data-state="idle" type="submit">
    <span class="label">Submit</span>
    <svg class="spinner" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" pathLength="1" /></svg>
    <svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" pathLength="1" /></svg>
  </button>
</div>
<p class="visually-hidden" role="status" id="submit-status"></p>
```

```css
.morph-slot { width: 260px; display: flex; justify-content: center; }
.morph-submit {
  --h: 64px;
  display: grid; place-items: center; overflow: hidden; white-space: nowrap;
  width: 260px; height: var(--h); border-radius: calc(var(--h) / 2);
  border: 0; background: var(--accent, #111); color: #fff; font: inherit;
  transition: width 350ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 300ms;
}
.morph-submit > * { grid-area: 1 / 1; transition: opacity 150ms, transform 200ms; }
.morph-submit svg { width: 24px; height: 24px; fill: none; stroke: currentColor;
  stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }

.morph-submit:not([data-state="idle"]) { width: var(--h); }
.morph-submit:not([data-state="idle"]) .label { opacity: 0; transform: scale(0.9); }

.spinner circle { stroke-dasharray: 0.7 0.3; }
.morph-submit[data-state="loading"] .spinner {
  opacity: 1; transition-delay: 200ms;           /* appears once the shrink is mostly done */
  animation: morph-spin 800ms linear infinite;
}

.tick path { stroke-dasharray: 1; stroke-dashoffset: 1;
  transition: stroke-dashoffset 300ms cubic-bezier(0.2, 0.8, 0.2, 1) 100ms; }
.morph-submit[data-state="done"] { background: var(--success, oklch(68% 0.15 150)); }
.morph-submit[data-state="done"] .tick { opacity: 1; }
.morph-submit[data-state="done"] .tick path { stroke-dashoffset: 0; }

@keyframes morph-spin { to { transform: rotate(1turn); } }
@media (prefers-reduced-motion: reduce) {
  .morph-submit { transition: background-color 150ms; }       /* change shape instantly */
  .morph-submit[data-state="loading"] .spinner { animation-duration: 2s; }
}
```

```js
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('.morph-submit');
  const status = document.getElementById('submit-status');
  btn.dataset.state = 'loading';
  btn.setAttribute('aria-busy', 'true');
  btn.disabled = true;
  status.textContent = 'Sending…';
  try {
    await send(new FormData(form));          // your request
    btn.dataset.state = 'done';
    status.textContent = 'Sent';
  } catch {
    btn.dataset.state = 'idle';               // grows back to the pill
    btn.disabled = false;
    status.textContent = 'Could not send. Try again.';
  } finally {
    btn.removeAttribute('aria-busy');
  }
});
```

Animating `width` is fine here: it is one small element in a slot of fixed size, so nothing else reflows.

SwiftUI (iOS 17+):

```swift
struct MorphSubmit: View {
  enum Phase { case idle, loading, done }
  @State private var phase: Phase = .idle
  var action: () async throws -> Void

  var body: some View {
    Button {
      guard phase == .idle else { return }
      Task {
        withAnimation(.snappy(duration: 0.35)) { phase = .loading }
        do {
          try await action()
          withAnimation(.snappy) { phase = .done }
        } catch {
          withAnimation(.snappy) { phase = .idle }
        }
      }
    } label: {
      ZStack {
        Text("Submit").opacity(phase == .idle ? 1 : 0)
        ProgressView().tint(.white).opacity(phase == .loading ? 1 : 0)
        Image(systemName: "checkmark").fontWeight(.bold).opacity(phase == .done ? 1 : 0)
      }
      .foregroundStyle(.white)
      .frame(width: phase == .idle ? 260 : 64, height: 64)
      .background(phase == .done ? Color.green : Color.accentColor, in: Capsule())
    }
    .disabled(phase != .idle)
    .sensoryFeedback(.success, trigger: phase == .done)
  }
}
```

## Sources and confidence

Motion Ui Interface (@motion_ui_interface), *"Six details that make apps feel smooth"*: https://www.facebook.com/share/r/193ZjfYuLh/. The arc, the 500 ms flight, the badge bump and the 260 to 64 px morph are from the creator's caption; the demos were not seen. The code is this plugin's build.
