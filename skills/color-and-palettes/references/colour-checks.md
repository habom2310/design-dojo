# Colour checks for the browser console

Two rough checks for the proportion rules in `color-and-palettes`, "60-30-10 instead of thirds". Paste them into the console on a finished page.

## Count accent elements

```js
((accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()) => {
  const probe = Object.assign(document.createElement('i'), { style: `color:${accent}` });
  document.body.append(probe);
  const rgb = getComputedStyle(probe).color; probe.remove();
  const hits = [...document.querySelectorAll('body *')].filter(el => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) return false;
    const cs = getComputedStyle(el);
    const inherited = el.parentElement && getComputedStyle(el.parentElement).color === rgb;
    return cs.backgroundColor === rgb || cs.borderTopColor === rgb && cs.borderTopWidth !== '0px'
      || cs.fill === rgb || cs.stroke === rgb || (cs.color === rgb && !inherited);
  });
  hits.forEach(el => el.style.outline = '2px dashed magenta');
  console.log(hits.length, 'accent elements on screen', hits);
})();
```

It outlines each hit in magenta. Aim for three or fewer per screen; text that inherits the accent from its parent is counted once.

## Measure the 60-30-10 split

Paste into the browser console on a finished page to estimate how much of the visible screen each role covers. It samples a grid of points and reads the topmost background or text colour at each one.

```js
(() => {
  const roles = ['--color-main', '--color-second', '--color-loud'];
  const probe = document.createElement('i');
  document.body.append(probe);
  const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
  const css = getComputedStyle(document.documentElement);
  const target = Object.fromEntries(roles.map(r => [toRgb(css.getPropertyValue(r).trim()), r]));
  const bgOf = (el) => {
    for (; el; el = el.parentElement) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
    }
    return getComputedStyle(document.documentElement).backgroundColor;
  };
  const counts = Object.fromEntries(roles.map(r => [r, 0]));
  let total = 0;
  for (let y = 4; y < innerHeight; y += 8) for (let x = 4; x < innerWidth; x += 8) {
    const el = document.elementFromPoint(x, y);
    if (!el) continue;
    total++;
    const role = target[bgOf(el)];
    if (role) counts[role]++;
  }
  probe.remove();
  console.table(Object.fromEntries(roles.map(r => [r, Math.round(100 * counts[r] / total) + '%'])));
})();
```

It counts backgrounds only (text in a colour adds visual weight the numbers won't show), so treat it as a rough guide: aim for main clearly the largest, loud in single digits.
