---
name: layout-and-spacing
description: White space and layout spacing for web and iOS, Android and Flutter apps - leave 30 to 50% of a screen empty, a spacing scale where two steps up doubles the gap, give the most important element the most room (2x any other gap), keep text lines 45 to 75 characters by narrowing the column (readable width on tablets), remove an element before shrinking the gaps when space runs out, about three spacing values per screen (tight, item, section), padding that follows the font size (em, ScaledMetric, sp), and an 8px grid check that flags one-off gaps like 13, 15 or 19px. Use when designing or reviewing page layouts, app screens, dashboards, articles, settings, cards or toolbars that feel crowded, cramped, stretched too wide or "cheap" for no clear reason. Not for grouping by proximity (see ux-laws), font sizes and line height (see typography) or hero section fixes (see landing-page-sections).
---

# Layout and spacing

A screen where every pixel is filled gives the eye nowhere to start. White space is not left-over room: it is what tells people where to look first, which things belong together and how far to read before the next line. Sections 1 to 5 are about how much of it to leave, where to put the most of it, and what to do when the room runs out. Sections 6 to 8 are about keeping the gaps consistent: random gaps (13px here, 15px there, 19px under the cards) make a layout look cheap even when nobody can say why.

| Rule | Number to aim for |
| --- | --- |
| Leave part of the screen empty | 30 to 50% of the screen |
| Space around a group vs inside it | At least 2x (the rule itself is in `ux-laws`, section 7) |
| Room around the most important element | At least 2x any other gap |
| Line length for text | 45 to 75 characters |
| Out of room | Remove one element before you shrink the gaps |
| Different gap sizes on one screen | About 3: tight, item, section |
| Padding inside buttons, chips, tags | In em, about 0.5em by 1em, so it follows the font size |
| Every margin, padding and gap | A multiple of 8 (4 for small steps); nothing like 13 or 15px |

This skill owns the spacing scale (`--space-N` is N × 4px); `landing-page-sections` and the other skills use the same tokens. Font sizes and line heights come from `typography`; colours from `color-and-palettes`.

---

## 1. Leave 30 to 50% of the screen empty

**Looks like:** a grid of tiles that fills the frame edge to edge ("empty 0%") reads as noise; the same content with margins, gaps and air around the main block reads at once, because the eye has somewhere to start.

**Rule of thumb:** on any one screen, roughly a third to a half of the area should hold nothing: no text, no image, no filled box. Below 30% the screen feels crammed; far above 50% on a content screen usually means the content is too small or too spread out. A section's background colour counts as empty; a card's filled surface counts as filled.

How to get there, in order:

1. Add outer margins before anything else (see section 2 for sizes).
2. Put space between groups instead of dividers and borders (see `ux-laws`, section 7, and `landing-page-sections`, "Stop boxing everything in").
3. Narrow text columns (section 4); a full-width paragraph fills a lot of area for little gain.
4. If it is still under 30%, cut (section 5).

Rough check in the browser console: it marks the boxes of the words themselves, plus images, controls and small filled boxes, on an 8px grid, and reports the empty share of the viewport.

```js
// Paste in the console. A rough estimate, not a precise measure.
(() => {
  const cell = 8, W = innerWidth, H = innerHeight;
  const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
  const filled = new Uint8Array(cols * rows);
  const mark = (r) => {
    const x0 = Math.max(0, Math.floor(r.left / cell)), x1 = Math.min(cols, Math.ceil(r.right / cell));
    const y0 = Math.max(0, Math.floor(r.top / cell)),  y1 = Math.min(rows, Math.ceil(r.bottom / cell));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) filled[y * cols + x] = 1;
  };
  const shown = (el) => {
    const s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0;
  };

  // Text: the line boxes of the words, not their containers.
  const range = document.createRange();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => n.textContent.trim() && n.parentElement && shown(n.parentElement)
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  });
  for (let n; (n = walker.nextNode()); ) {
    range.selectNodeContents(n);
    for (const r of range.getClientRects()) mark(r);
  }

  // Images, controls, and filled or bordered boxes smaller than half the screen
  // (a full-width section background counts as empty space).
  const media = /^(img|svg|video|canvas|picture|iframe|input|select|textarea|button)$/i;
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el)) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    const painted = s.backgroundImage !== 'none' || s.backgroundColor !== 'rgba(0, 0, 0, 0)'
      || parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none';
    if (media.test(el.tagName) || (painted && r.width * r.height < 0.5 * W * H)) mark(r);
  }

  const used = filled.reduce((a, b) => a + b, 0) / filled.length;
  console.log(`Empty: about ${Math.round(100 * (1 - used))}% of the viewport (aim for 30–50%)`);
})();
```

In design files and native apps, take a screenshot and squint, or blur it: you should see clear patches of background between the blocks, not one even grey.

---

## 2. A spacing scale where two steps up doubles the gap

**Looks like:** gaps that come from a short list of sizes, so the 2x rules in this skill and in `ux-laws` are easy to follow without measuring.

**Rule of thumb:** use one scale for every margin, padding and gap. On this scale, two steps up roughly doubles the gap (8 → 16, 12 → 24, 16 → 32, 24 → 48, 32 → 64), so "at least 2x" means "at least two steps bigger".

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  /* Screen margins grow with the screen */
  --page-margin: var(--space-4);                 /* phones: 16px */
}
@media (min-width: 600px)  { :root { --page-margin: var(--space-6); } }   /* tablets: 24px */
@media (min-width: 1024px) { :root { --page-margin: var(--space-12); } }  /* desktop: 48px or more */

.page { padding-inline: max(var(--page-margin), env(safe-area-inset-left)); }
```

- **Inside vs between groups:** a label and its field might sit `--space-2` apart, field to field `--space-4` or `--space-6`, section to section `--space-12`. Why and how to group is `ux-laws`, section 7 (proximity).
- **One-off values are a smell.** A 13px or 22px gap usually means a guess; snap it to the nearest step. Section 8 has a console check that finds them.
- **Tailwind:** the default spacing scale already uses these steps (`gap-2`, `gap-4`, `gap-8`, `p-12`); stick to them and skip arbitrary values like `gap-[22px]`.

Native apps use the same numbers in points (iOS) or dp (Android):

```swift
// SwiftUI: a scale, plus spacing that grows with the text size setting where it sits next to text
enum Space { static let s2: CGFloat = 8, s4: CGFloat = 16, s6: CGFloat = 24, s8: CGFloat = 32, s12: CGFloat = 48 }

struct GroupedScreen: View {
    @ScaledMetric(relativeTo: .body) private var groupGap: CGFloat = 24
    var body: some View {
        VStack(alignment: .leading, spacing: groupGap) { /* groups */ }
            .padding(.horizontal, Space.s4)
    }
}
```

```kotlin
// Jetpack Compose
object Space { val s2 = 8.dp; val s4 = 16.dp; val s6 = 24.dp; val s8 = 32.dp; val s12 = 48.dp }

Column(
    modifier = Modifier.padding(horizontal = Space.s4),
    verticalArrangement = Arrangement.spacedBy(Space.s6),
) { /* groups */ }
```

```dart
// Flutter
abstract class Space { static const s2 = 8.0, s4 = 16.0, s6 = 24.0, s8 = 32.0, s12 = 48.0; }

Padding(
  padding: const EdgeInsets.symmetric(horizontal: Space.s4),
  child: Column(children: [groupA, const SizedBox(height: Space.s6), groupB]),
)
```

---

## 3. Give the most important element the most room

**Looks like:** on a dashboard, the balance sits in a wide band of air and everything else is spaced normally, so it is the first thing anyone sees. When every block gets the same gap, nothing leads.

**Rule of thumb:** decide the one thing each screen is for (the headline and its button, the key figure, the photo, the current step). The space around it should be at least 2x any other gap on the screen. Size and colour help, but room is the cheapest way to say "start here".

```css
/* Ordinary blocks 32px apart; the main element gets 64px above and below. */
.screen > * + *   { margin-top: var(--space-8); }
.screen > .lead   { margin-block: var(--space-16); }   /* margins collapse in block flow, so 64 wins over 32 */
```

```css
/* In a grid or flex column, where margins add to the gap instead of collapsing: */
.screen       { display: flex; flex-direction: column; gap: var(--space-8); }
.screen .lead { padding-block: var(--space-8); }        /* 32 gap + 32 padding = 64 on each side */
```

- **Only one per screen.** If two things both get the most room, neither leads; pick one.
- **Room inside counts too.** A key figure in a card with generous padding (`--space-8` or more) beats the same figure squeezed into a tight one.
- **Check:** list the gaps on the screen from largest to smallest. The largest should sit around the main element and be at least double the next one.

```swift
// SwiftUI: 32 between blocks, 64 around the main one
VStack(spacing: 32) {
    header
    balance.padding(.vertical, 32)   // 32 spacing + 32 padding
    recentActivity
    shortcuts
}
```

```kotlin
// Jetpack Compose
Column(verticalArrangement = Arrangement.spacedBy(32.dp)) {
    Header()
    Balance(Modifier.padding(vertical = 32.dp))
    RecentActivity()
    Shortcuts()
}
```

```dart
// Flutter
Column(children: [
  header,
  const SizedBox(height: 64),
  balance,
  const SizedBox(height: 64),
  recentActivity,
  const SizedBox(height: 32),
  shortcuts,
])
```

---

## 4. Keep lines of text 45 to 75 characters

**Looks like:** a paragraph that runs the full width of a laptop screen makes the eye lose its place on the way back to the next line; the same text in a narrower column is easy to read, with the spare width left as margin or used for something else.

**Rule of thumb:** body text reads best at 45 to 75 characters per line, spaces included (Robert Bringhurst, *The Elements of Typographic Style*; about 66 is his ideal for a single column). When text runs long, narrow the column; don't stretch it to fill the width, and don't make the font bigger to fill it.

```css
/* ch is the width of the "0"; most body fonts fit a few more letters per line than this number.
   Start at 60ch, count the characters on one full line, and adjust. */
.prose { max-width: 60ch; }

/* Article layout: text in a readable centre column, wide items can break out */
.article {
  display: grid;
  grid-template-columns: 1fr min(60ch, 100% - 2 * var(--page-margin)) 1fr;
}
.article > *       { grid-column: 2; }
.article > .wide   { grid-column: 1 / -1; }   /* images, tables, code */
```

- **Use the spare width:** a side column (table of contents, notes, images), a second pane, or simply margin. Not a wider paragraph.
- **Too short is a problem too:** below about 45 characters, lines break too often and the text looks ragged. Multi-column card text and narrow sidebars are where this happens; give them fewer, wider columns.
- **Phones:** a phone column at body size often holds only 35 to 45 characters. That is fine; don't shrink the text to squeeze more in.
- **Short UI text** (labels, buttons, table cells) doesn't need this rule; it is for paragraphs.

Native apps:

```swift
// UIKit: let the system pick a readable width
label.leadingAnchor.constraint(equalTo: view.readableContentGuide.leadingAnchor).isActive = true
label.trailingAnchor.constraint(equalTo: view.readableContentGuide.trailingAnchor).isActive = true

// SwiftUI: cap the text column and centre it (about 600 pt holds roughly 65–75 characters at 17 pt)
Text(article.body)
    .frame(maxWidth: 600, alignment: .leading)
    .frame(maxWidth: .infinity)
```

```kotlin
// Jetpack Compose
Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.TopCenter) {
    Text(article.body, modifier = Modifier.widthIn(max = 600.dp).padding(horizontal = 16.dp))
}
```

```dart
// Flutter
Center(
  child: ConstrainedBox(
    constraints: const BoxConstraints(maxWidth: 600),
    child: Text(article.body),
  ),
)
```

Check the cap at the largest text size setting: lines then hold fewer characters, which is fine, but the column must never clip the text.

---

## 5. Out of room? Remove one element before you shrink the gaps

**Looks like:** a toolbar that keeps every button on a small screen by cutting the gaps to 2px reads as one cluttered strip; the same toolbar with two buttons moved into a "More" menu keeps its spacing and stays easy to tap.

**Rule of thumb:** when things don't fit, first take one element away (remove it, merge it, or move it behind a menu or a disclosure). Shrinking every gap keeps all the clutter and loses the grouping that made the screen readable. Only when nothing more can go, shrink the gaps, and shrink them together so the 2x ratios hold.

What to remove first:

1. Decoration: icons that repeat their label, dividers that the spacing already does, background shapes.
2. Repetition: a heading that says what the page title already says, helper text that repeats the label, a second button that does what the first one does.
3. Secondary actions: move them into a "More" menu, an overflow menu or a details disclosure.
4. Rarely used content: put it on its own screen or behind "Show more".

```css
/* Toolbar: below 420px, secondary buttons move into the More menu instead of the gaps shrinking */
.toolbar { container-type: inline-size; display: flex; gap: var(--space-2); }
.toolbar .more { display: none; }

@container (max-width: 420px) {
  .toolbar .secondary { display: none; }       /* the same actions are inside the More menu */
  .toolbar .more      { display: inline-flex; }
}
```

- **Floors:** don't go below `--space-2` (8px) between separate tappable items, or `--space-4` (16px) for the screen margin on phones.
- **When you must shrink:** step every gap down together (for example 8 / 24 / 48 to 4 / 16 / 32), never only the big ones, or the groups melt into each other.
- **Keep it reachable:** whatever moves behind a menu must still be one or two taps away and reachable by keyboard and screen reader.

```swift
// SwiftUI: show the full row if it fits, otherwise the trimmed one with a More menu
ViewThatFits(in: .horizontal) {
    HStack(spacing: 8) { share; duplicate; archive; delete }
    HStack(spacing: 8) {
        share
        Menu { duplicate; archive; delete } label: { Image(systemName: "ellipsis.circle") }
    }
}
```

```kotlin
// Jetpack Compose: keep one or two actions in the top bar, put the rest in the overflow menu
TopAppBar(
    title = { Text("Notes") },
    actions = {
        IconButton(onClick = onShare) { Icon(Icons.Default.Share, contentDescription = "Share") }
        IconButton(onClick = { menuOpen = true }) { Icon(Icons.Default.MoreVert, contentDescription = "More") }
        DropdownMenu(expanded = menuOpen, onDismissRequest = { menuOpen = false }) {
            DropdownMenuItem(text = { Text("Duplicate") }, onClick = onDuplicate)
            DropdownMenuItem(text = { Text("Archive") }, onClick = onArchive)
        }
    },
)
```

```dart
// Flutter: choose the layout by the width you actually have
LayoutBuilder(builder: (context, constraints) {
  return constraints.maxWidth > 420 ? const FullToolbar() : const CompactToolbarWithMenu();
})
```
---

## 6. About three spacing values per screen

**Looks like:** a stack of dashboard cards where the label sits 5px above the figure, the chart 11px below it, the cards 13px apart in one place and 15px in another, and 19px of padding at the bottom. Nothing is badly wrong, but the eye reads it as sloppy. The same cards with 8px inside each group, 16px between cards and as card padding, and 32px between sections look designed.

**Rule of thumb:** pick three steps from the scale for each screen and use only those for layout gaps:

| Role | What it separates | Compact screen | Roomy screen |
| --- | --- | --- | --- |
| Tight | Things inside one group: label and value, title and subtitle, icon and text | 8 (`--space-2`) | 8 to 12 |
| Item | Items in a list, cards from each other, a card's padding | 16 (`--space-4`) | 24 (`--space-6`) |
| Section | Groups of items from each other, the page header from the content | 32 (`--space-8`) | 48 to 64 |

The same three work in a chat thread: 8 between bubbles from the same person, 16 when the sender changes or around a date label, 32 above the message box. (Some teams call the middle value "default".)

Each role is at least two steps (2x) above the one before, so grouping by proximity comes for free (`ux-laws`, section 7). Two exceptions don't count toward the three: the extra room around the one element the screen is for (section 3), and the padding inside controls, which follows the font size (section 7).

```css
/* Name the roles once per screen or layout, then use only these three. */
.screen {
  --gap-tight:   var(--space-2);   /*  8: inside a group */
  --gap-item:    var(--space-4);   /* 16: between items, card padding */
  --gap-section: var(--space-8);   /* 32: between sections */

  display: grid;
  gap: var(--gap-section);
}
.section     { display: grid; gap: var(--gap-item); }
.card        { padding: var(--gap-item); display: grid; gap: var(--gap-tight); }

/* A roomier page changes the three values, not the rules. */
.screen.roomy { --gap-item: var(--space-6); --gap-section: var(--space-12); }
```

- **Count before you tweak.** If a screen uses six different gap sizes, the fix is to map each one to tight, item or section, not to nudge one more pixel. The check in section 8 lists every size in use.
- **Card padding equals the gap between cards** (both are "item") unless the cards hold big content; then padding can go one step up, never down.
- **Tailwind:** pick three of `gap-2`, `gap-4`, `gap-8` (or `gap-3`, `gap-6`, `gap-12`) per screen and stick to them.

```swift
// SwiftUI: three roles, used everywhere on the screen
enum Gap { static let tight: CGFloat = 8, item: CGFloat = 16, section: CGFloat = 32 }

VStack(alignment: .leading, spacing: Gap.section) {
    header
    VStack(spacing: Gap.item) { ForEach(metrics) { MetricCard($0).padding(Gap.item) } }
}
```

```kotlin
// Jetpack Compose
object Gap { val tight = 8.dp; val item = 16.dp; val section = 32.dp }

Column(verticalArrangement = Arrangement.spacedBy(Gap.section)) {
    Header()
    Column(verticalArrangement = Arrangement.spacedBy(Gap.item)) { metrics.forEach { MetricCard(it, Modifier.padding(Gap.item)) } }
}
```

```dart
// Flutter
abstract class Gap { static const tight = 8.0, item = 16.0, section = 32.0; }

Column(children: [
  header,
  const SizedBox(height: Gap.section),
  for (final m in metrics) Padding(padding: const EdgeInsets.only(bottom: Gap.item), child: MetricCard(m)),
])
```

---

## 7. Padding follows the type

**Looks like:** a small chip and a large button that share the same `padding: 12px 16px`. The chip looks puffy and the big button looks squeezed. With padding set in em, each one gets padding in proportion to its own text, and both look right.

**Rule of thumb:** padding inside anything that wraps a line of text (buttons, chips, tags, badges, inputs, segmented controls) scales with that text's font size: about **0.5em top and bottom, 1em left and right** (vertical is half the horizontal). Then a size change only touches `font-size`, and the padding, the radius and the height follow. Layout gaps between things stay on the fixed scale (sections 2 and 6); only padding that hugs text follows the type.

```css
.btn {
  font-size: var(--btn-text, 1rem);   /* 16px → 8 × 16 padding */
  padding: 0.5em 1em;
  border-radius: 0.5em;
  line-height: 1.5;                    /* 16px text → 24 line + 16 padding = 40px tall */
}
.btn.small { --btn-text: 0.875rem; }   /* 14px → 7 × 14 */
.btn.large { --btn-text: 1.125rem; }   /* 18px → 9 × 18 */

.chip  { font-size: 0.8125rem; padding: 0.375em 0.75em; border-radius: 999px; }

/* Optional: keep the result on the 4px grid (section 8). round() is in all current browsers. */
@supports (padding: round(1em, 4px)) {
  .btn { padding: round(0.5em, 4px) round(1em, 4px); }
}
```

- **Space below a heading follows the heading.** A 40px screen title with 8px under it crowds the list that follows, though 8px is fine under a 16px label. Give a heading about 0.5em below it, snapped to the scale (24px under a 40px title, 16px under a 24px one), and keep that gap smaller than the space above the heading so it still belongs to what follows.
- **Cards follow their biggest text too.** A card that holds a 32px figure needs a step more padding than a card of 14px list rows; going up one step on the scale (16 → 24) when the type goes up a step is a good start.
- **Text size settings:** with em on the web, padding grows when people raise their browser's font size, so the label never touches the edge.

Native apps: tie the padding to the same text style the label uses, so it grows with Dynamic Type or the font scale.

```swift
// SwiftUI: padding scales with the label's text style
struct TypePaddedButton: View {
    let title: String
    @ScaledMetric(relativeTo: .body) private var padV: CGFloat = 8
    @ScaledMetric(relativeTo: .body) private var padH: CGFloat = 16
    var body: some View {
        Text(title).font(.body.weight(.semibold))
            .padding(.vertical, padV).padding(.horizontal, padH)
            .background(.tint, in: .rect(cornerRadius: padV))
    }
}
```

```kotlin
// Jetpack Compose: 1em of the label's font size, in dp (follows the font scale)
@Composable
fun TypePaddedButton(text: String, onClick: () -> Unit, style: TextStyle = MaterialTheme.typography.labelLarge) {
    val em = with(LocalDensity.current) { style.fontSize.toDp() }
    Button(onClick = onClick, contentPadding = PaddingValues(horizontal = em, vertical = em * 0.5f)) {
        Text(text, style = style)
    }
}
```

```dart
// Flutter: padding from the scaled font size
final style = Theme.of(context).textTheme.labelLarge!;
final em = MediaQuery.textScalerOf(context).scale(style.fontSize!);
FilledButton(
  style: FilledButton.styleFrom(padding: EdgeInsets.symmetric(horizontal: em, vertical: em / 2)),
  onPressed: onPressed,
  child: Text(label, style: style),
)
```

Touch targets still win: if em padding leaves a control under 44 pt (iOS) or 48 dp (Android), keep the visible padding and grow the hit area (`visual-polish-details`, section 17).

---

## 8. The 8px grid check

**Looks like:** two dashboard cards 13px apart under a 16px top padding, with 15px and 19px gaps further down. Turn on an 8px grid overlay and nothing lands on a line. Snap each value to the scale and every edge sits on the grid.

**Rule of thumb:** every margin, padding and gap is a multiple of 8, with 4 and 12 allowed for small steps (that is exactly the `--space-N` scale). Fixed heights follow the same grid: icons 16, 20 or 24; controls 32, 40 or 48; list rows 48, 56 or 64. Line heights in multiples of 4 (14/20, 16/24, 24/32) keep text on it too (sizes live in `typography`). Anything else, like 13, 15, 19 or 22, is a guess: snap it to the nearest step.

Check a page in the browser console. It lists every margin, padding and gap that is off the 4px grid, which step it should snap to, and how many different sizes the page uses (section 6 aims for about three, plus the em padding inside controls, which it skips):

```js
// Paste in the console. Set root to one screen or section to check just that part.
(() => {
  const root = document.querySelector('main') || document.body;
  const scale = [4, 8, 12, 16, 24, 32, 48, 64, 80, 96];
  const props = ['marginTop', 'marginBottom', 'paddingTop', 'paddingRight', 'paddingBottom',
    'paddingLeft', 'rowGap', 'columnGap'];   // left and right margins skipped: auto centring shows up there
  const snap = (v) => scale.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '')
    + [...el.classList].slice(0, 2).map((c) => '.' + c).join('');
  const sizes = new Set(), off = [];
  for (const el of root.querySelectorAll('*')) {
    if (!el.getClientRects().length) continue;
    const s = getComputedStyle(el);
    const control = el.matches('button, input, select, textarea, [role="button"], .chip, .tag, .badge');
    for (const p of props) {
      if (control && p.startsWith('padding')) continue;   // follows the type (section 7)
      const v = Math.round(parseFloat(s[p]) * 100) / 100;
      if (!(v > 0)) continue;
      sizes.add(v);
      if (v % 4) off.push({ element: name(el), property: p, px: v, snapTo: snap(v) });
    }
  }
  console.table(off.slice(0, 50));
  console.log(`${off.length} values off the grid. ${sizes.size} sizes in use: ${[...sizes].sort((a, b) => a - b).join(', ')}`);
})();
```

- **Design files:** set the nudge amount to 8, add an 8px layout grid, and bind auto layout gaps and padding to spacing variables so nobody types 13.
- **CSS in code:** the cheapest guard is a lint rule that only lets `var(--space-*)` (and `0`, `auto`, em in controls) through for margin, padding and gap; `stylelint-declaration-strict-value` can do this.
- **Visual check:** overlay a grid and look at the edges.

```css
/* Toggle with a class on <body> while you review. */
.show-grid { background-image:
  linear-gradient(to right, rgb(255 0 0 / .12) 1px, transparent 1px),
  linear-gradient(to bottom, rgb(255 0 0 / .12) 1px, transparent 1px);
  background-size: 8px 8px; }
```

Native code: the scale lives in one `Space` or `Gap` type (sections 2 and 6), so a literal number in a padding or spacing call is the thing to catch in review. A rough search for literals that are not a multiple of 4:

```sh
# Swift, Kotlin and Dart sources: padding/spacing calls with a number that is off the 4 grid
grep -rnoE "(padding|spacing|spacedBy|SizedBox|EdgeInsets[.a-zA-Z]*)\([^)]*[0-9]+(\.[0-9]+)?" Sources app lib 2>/dev/null \
  | awk -F'[^0-9.]+' '{ if ($NF % 4 != 0) print }'
```

On iOS and Android the grid is in points and dp, not physical pixels; the system turns 8 pt into 16 or 24 pixels on high-density screens.

---

## Mobile and tablet notes

- **Phone margins:** 16 pt or dp at the screen edges is the usual minimum (iOS uses 16 or 20 pt depending on the phone, Material uses 16 dp on compact screens), inside the safe area. Backgrounds can run to the edge; content stays inside.
- **30 to 50% empty on a phone** comes mostly from margins, gaps between groups and fewer elements per screen. Phones have the least room, so section 5 (remove before shrinking) matters most there.
- **Text size settings:** at the largest Dynamic Type or font scale, content grows and the empty share drops. Let screens scroll rather than cutting the gaps, and use `@ScaledMetric` (SwiftUI) or `sp`-based spacing only where a gap sits right next to text.
- **Tablets:** don't stretch a phone layout across the width. Keep text at a readable width (section 4), and use the extra room for margins, a second pane (list and detail) or a grid; check portrait, landscape and split-screen widths.
- **Platform patterns that already save room:** iOS `Menu` and context menus, Android's top app bar overflow menu, bottom sheets for secondary options, and `DisclosureGroup` or expandable list items for rarely used settings.
- **Three values on a phone:** 8 / 16 / 32 (tight, item, section) covers most phone screens; tablets and desktop usually step the item and section values up (24 / 48) and keep tight at 8.
- **Padding that follows the type** matters most at large text sizes: tie control padding to the label's text style (`@ScaledMetric(relativeTo:)`, the label's `sp` size in dp, Flutter's `TextScaler`), and let gaps between sections stay fixed.
- **Touch targets:** removing gaps never shrinks a target; each tappable item stays at least 44×44 pt (iOS) or 48×48 dp (Android), and adjacent targets keep at least 8 apart.
