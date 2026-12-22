# Five-token audit (console check)

Paste this into the browser console on any page. It reads the computed styles of every visible element and prints one table per token set from the five-token pass in `SKILL.md`. It changes nothing on the page.

What each table means:

- **Spacing off the 4px grid:** paddings, margins and gaps that aren't a multiple of 4 (1px and 2px hairlines are ignored). Snap each to the nearest step of the scale in `layout-and-spacing`.
- **Font sizes:** every size in use and how many elements use it. More than five or six sizes, or near neighbours like 15 and 16, means the type scale in `typography` isn't being followed.
- **Colours:** every text and background colour in use. Expect the five roles plus a few states; a long tail of one-off greys usually means hard-coded values.
- **Nested radius:** rounded boxes inside rounded boxes whose radius isn't the parent's radius minus the gap between them (within 2px). The fix is in `visual-polish-details`, section 1.
- **Shadows:** every distinct `box-shadow`. More than two (one resting, one floating) means depth is being guessed.

```js
(() => {
  const els = [...document.querySelectorAll('body *')].filter(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  });
  const px = v => parseFloat(v) || 0;
  const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList[0] ? '.' + el.classList[0] : '');
  const tally = () => new Map();
  const add = (m, k, el) => { const e = m.get(k) || { count: 0, example: name(el) }; e.count++; m.set(k, e); };

  const offGrid = [], sizes = tally(), colours = tally(), shadows = tally(), radius = [];
  const sides = ['padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'row-gap', 'column-gap'];

  for (const el of els) {
    const cs = getComputedStyle(el);
    for (const p of sides) {
      const v = Math.abs(px(cs.getPropertyValue(p)));
      if (v > 2 && Math.abs(v - Math.round(v / 4) * 4) > 0.5) offGrid.push({ element: name(el), property: p, value: v, snapTo: Math.round(v / 4) * 4 });
    }
    if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
      add(sizes, cs.fontSize, el);
      add(colours, 'text ' + cs.color, el);
    }
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') add(colours, 'background ' + cs.backgroundColor, el);
    if (cs.boxShadow !== 'none') add(shadows, cs.boxShadow, el);

    // Nested radius: a rounded child that sits in its rounded parent's top-left corner.
    const parent = el.parentElement, rc = px(cs.borderTopLeftRadius);
    if (parent && rc > 0) {
      const ps = getComputedStyle(parent), rp = px(ps.borderTopLeftRadius);
      if (rp > 0) {
        const a = parent.getBoundingClientRect(), b = el.getBoundingClientRect();
        const gap = Math.max(b.left - a.left, b.top - a.top);   // both edges close: it sits in the corner
        if (gap >= 0 && gap <= rp) {
          const want = Math.max(0, rp - gap);
          if (Math.abs(rc - want) > 2) radius.push({ child: name(el), parent: name(parent), parentRadius: rp, gap: Math.round(gap), childRadius: rc, shouldBe: Math.round(want) });
        }
      }
    }
  }

  const rows = m => [...m].sort((a, b) => b[1].count - a[1].count).map(([value, e]) => ({ value, ...e }));
  console.log(`Spacing off the 4px grid: ${offGrid.length}`); console.table(offGrid.slice(0, 50));
  console.log(`Font sizes in use: ${sizes.size} (aim for 5 or 6)`); console.table(rows(sizes));
  console.log(`Colours in use: ${colours.size}`); console.table(rows(colours));
  console.log(`Nested radius that ignores the padding: ${radius.length}`); console.table(radius.slice(0, 50));
  console.log(`Different shadows: ${shadows.size} (aim for 2)`); console.table(rows(shadows));
})();
```

Margins set to `auto` show up as their computed size, so a centred block can appear in the spacing table; skip those. Icons and images sitting in a corner with a radius on purpose (an avatar in a card) can show up in the radius table; skip anything that isn't a box inside a box.
