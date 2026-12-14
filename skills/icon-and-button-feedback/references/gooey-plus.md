# Gooey plus reveal: full code

Long version of a recipe from `icon-and-button-feedback`. Tokens come from `motion-principles`.

```html
<svg width="0" height="0" style="position:absolute">
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
    <feColorMatrix in="blur" mode="matrix"
      values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
  </filter>
</svg>

<div class="fab" data-open="false">
  <div class="fab-blobs" aria-hidden="true">  <!-- filtered layer: shapes only -->
    <span class="blob main"></span>
    <span class="blob" style="--i:0"></span>
    <span class="blob" style="--i:1"></span>
    <span class="blob" style="--i:2"></span>
  </div>
  <div class="fab-icons">                     <!-- unfiltered layer: crisp icons + real buttons -->
    <button class="fab-toggle" aria-expanded="false" aria-label="Add">+</button>
    <button class="fab-action" style="--i:0" aria-label="Image">🖼</button>
    <button class="fab-action" style="--i:1" aria-label="File">📄</button>
    <button class="fab-action" style="--i:2" aria-label="Folder">📁</button>
  </div>
</div>
```

```css
.fab { position: relative; width: 56px; height: 56px; }
.fab-blobs { position: absolute; inset: -80px; filter: url(#goo); pointer-events: none; }
.fab-blobs .blob, .fab-icons > * {
  position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; margin: -22px;
  border-radius: 50%;
}
.fab-blobs .blob { background: var(--fab, #111); }
.fab-blobs .main, .fab-toggle { width: 56px; height: 56px; margin: -28px; }
.fab-icons { position: absolute; inset: 0; }
.fab-icons > * { background: transparent; border: 0; color: #fff; display: grid; place-items: center; }

.fab-blobs .blob:not(.main), .fab-action {
  transition: transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1);
  transition-delay: calc(var(--i) * 40ms);
}
.fab-action { opacity: 0; pointer-events: none; transition-property: transform, opacity; }
.fab[data-open="true"] .blob:not(.main),
.fab[data-open="true"] .fab-action {
  transform: translateY(calc(-64px * (var(--i) + 1)));
}
.fab[data-open="true"] .fab-action { opacity: 1; pointer-events: auto; }
.fab-toggle { transition: transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1); font-size: 24px; }
.fab[data-open="true"] .fab-toggle { transform: rotate(45deg); }
```

Keep icons and real buttons on the unfiltered layer, otherwise the goo filter blurs them. Increase `stdDeviation` for a stretchier "liquid" look; raise the `20` / lower the `-8` for a tighter edge.
