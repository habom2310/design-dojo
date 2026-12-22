---
name: ux-laws
description: Named UX laws as screen rules for web and iOS, Android and Flutter apps - closure (next carousel card peeks a third), figure-ground (dim behind a dialog to 2.5:1), banner blindness (key info shouldn't look like ads), Parkinson's law (prefill and autofill), connectedness (join flow steps with a line), choice overload (lead with three options), proximity (gaps between groups 2x those inside), Hick's law (3 to 5 labelled tools, one accent, the rest behind More). Use when designing or reviewing carousels, modals, forms, checkout, pricing, cards, footers, posters, toolbars or crowded menus. Not for scrim colour (see color-and-palettes), white space or line length (see layout-and-spacing), sheet animation (see overlay-and-loading-transitions) or single text fields (see form-input-fields).
---

# UX laws for screens

Each law below is a habit of how people see and decide, with the screen rule it leads to and code that follows the rule. They are about layout and flow, not motion: timings and scrim colours come from `motion-principles` and `color-and-palettes`.

| Law | Screen rule | Number to aim for |
| --- | --- | --- |
| Closure | Let the next card peek | Next card about 30% visible, not 0% |
| Figure-ground | Dim what's behind the focus | Background content down to about 2.5:1 contrast |
| Banner blindness | Important things must not look like ads | No banner-shaped promo boxes for key info |
| Parkinson's law | Fill in what you already know | 30 keystrokes down to about 7 |
| Connectedness | Connect the steps of a flow | One line through every step |
| Choice overload | Show fewer options up front | About 3, with one recommended |
| Proximity | Space by group, not evenly | Gap between groups at least 2x the gap inside one |
| Hick's law | Show fewer equal choices at once | 3 to 5 labelled tools, one accent, the rest behind More |

---

## 1. Closure: let the next card peek

**Looks like:** a horizontal row of cards where the next card is cut off at the edge, about a third of it showing, instead of the row ending exactly at the screen edge.

**Rule of thumb:** people complete shapes they can only partly see. A card that is 0% visible says "nothing more here"; one that is about 32% visible says "swipe for more". Size cards so the last visible one is cut, never so the row happens to end on a card boundary.

```css
.peek-row {
  display: grid;
  grid-auto-flow: column;
  /* about 1.3 cards per view on phones: the next card shows about 30% */
  grid-auto-columns: 75%;
  gap: 12px;
  padding-inline: 16px;
  scroll-padding-inline: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
}
.peek-row > * { scroll-snap-align: start; }

@media (min-width: 768px) {
  .peek-row { grid-auto-columns: calc((100% - 3 * 12px) / 3.3); } /* 3 cards plus a peek */
}
```

Pair it with the masked scroll edges in `visual-polish-details` so the cut edge fades rather than slicing a card. Keep the row reachable without swiping: arrow buttons on desktop, and a "See all" link for keyboard and screen reader users.

Native apps:

```swift
// SwiftUI (iOS 17+): cards take 75% of the width, so the next one peeks
ScrollView(.horizontal) {
  LazyHStack(spacing: 12) {
    ForEach(items) { item in
      CardView(item: item)
        .containerRelativeFrame(.horizontal) { width, _ in width * 0.75 }
    }
  }
  .scrollTargetLayout()
}
.scrollTargetBehavior(.viewAligned)
.contentMargins(.horizontal, 16)
```

```kotlin
// Jetpack Compose
HorizontalPager(
  state = rememberPagerState { items.size },
  contentPadding = PaddingValues(start = 16.dp, end = 80.dp), // leaves room for the peek
  pageSpacing = 12.dp,
) { page -> Card(items[page]) }
```

```dart
// Flutter: each page fills 75% of the view, the next one peeks
PageView.builder(
  controller: PageController(viewportFraction: 0.75),
  padEnds: false,
  itemCount: items.length,
  itemBuilder: (context, i) => Padding(
    padding: const EdgeInsets.only(left: 16),
    child: CardView(item: items[i]),
  ),
)
```

---

## 2. Figure-ground: dim what's behind the focus

**Looks like:** when a dialog, sheet or menu opens, the page behind it darkens so far that its text is still visible but plainly in the background.

**Rule of thumb:** the eye sorts a screen into one figure and its ground. If the content behind a dialog keeps its full contrast (dark text on white is about 17.4:1), it competes with the dialog. Dim it until that text sits near 2.5:1: readable enough to show where you are, too faint to pull the eye. On a light page, a black scrim at about 68% opacity gets there.

```css
dialog::backdrop,
.scrim {
  /* dark text on white: about 17.4:1 before, about 2.5:1 behind this */
  background: rgb(0 0 0 / 0.68);
  backdrop-filter: blur(2px); /* optional: a slight blur pushes it further back */
}
```

```html
<dialog id="confirm">…</dialog>
<script>
  document.getElementById('confirm').showModal(); // ::backdrop, focus trap and inert page for free
</script>
```

Check the number on your own colours: measure the contrast of body text behind the scrim. A dark theme needs a darker or more opaque scrim because the page is already dark, and the dialog itself should be a lighter layer than the page (see `dark-mode-and-theming`). Fade the scrim in with the dialog using the tokens in `overlay-and-loading-transitions`.

Native apps: iOS sheets and alerts, Material dialogs and `ModalBottomSheet`, and Flutter's `showDialog` and `showModalBottomSheet` all dim the background already. Use them, and only darken the scrim if the content behind still competes:

```dart
showModalBottomSheet(
  context: context,
  barrierColor: Colors.black.withOpacity(0.6),
  builder: (_) => const FilterSheet(),
);
```

```kotlin
ModalBottomSheet(
  onDismissRequest = onClose,
  scrimColor = Color.Black.copy(alpha = 0.6f),
) { FilterSheet() }
```

---

## 3. Banner blindness: don't make important things look like ads

**Looks like:** the key message (a shipping cut-off, a plan change, a required step) sits inside the content in the page's own type and layout, not in a bright, boxed, banner-shaped strip.

**Rule of thumb:** people have learned to skip anything shaped and placed like an ad: wide strips across the top, boxes in the side rail, loud colours, stock photos, animated borders. If something matters, make it look like content.

- Put it where people are already reading: next to the field, price or button it affects.
- Use the page's own text styles and a quiet tint or icon, not a full-width coloured bar with an image.
- Don't animate it or give it a close button that makes it feel dismissible like a promo.
- Keep real promotions visually different from system messages, so people don't learn to ignore both.

```html
<!-- Inline, next to what it affects -->
<p class="field-note" id="ship-note">
  <svg aria-hidden="true">…</svg>
  Order by 2 pm for delivery tomorrow.
</p>
<button aria-describedby="ship-note">Place order</button>
```

```css
.field-note {
  display: flex; gap: 6px; align-items: center;
  font: inherit;               /* same type as the content */
  color: var(--text-secondary);
  margin-block: 8px 12px;
}
```

On phones, the top banner slot under the navigation bar and full-width cards between feed items are the places people skip most; put critical status in the screen's own header or next to the action instead.

---

## 4. Parkinson's law: fill in what you already know

**Looks like:** a checkout or sign-up form where the email, name, address and one-time code fill themselves, and the person only confirms. The same task that took 30 keystrokes takes about 7.

**Rule of thumb:** work expands to fill the time it's given; a form expands to fill the patience people bring. Never ask for what the device, the account or an earlier step already knows. Prefill, autofill, look up and default; ask only for what is left.

```html
<form autocomplete="on">
  <input name="email" type="email" autocomplete="email" inputmode="email">
  <input name="name" autocomplete="name">
  <input name="postcode" autocomplete="postal-code" inputmode="numeric">
  <!-- one field for the whole address, filled by the browser or a lookup -->
  <input name="address" autocomplete="street-address">
  <select name="country" autocomplete="country"></select>
  <input name="code" autocomplete="one-time-code" inputmode="numeric">
</form>
```

- Set the right `autocomplete` token on every field; it is what lets the browser and password manager fill it.
- Default the country from the locale, the delivery address from the account, and "billing same as delivery" to on.
- Use `inputmode` so the right keyboard opens, and accept spaces and dashes in card and phone numbers instead of rejecting them.
- Prefer Apple Pay, Google Pay or a saved payment method to typing a card.

Native apps:

```swift
// SwiftUI
TextField("Email", text: $email)
  .textContentType(.emailAddress)
  .keyboardType(.emailAddress)
TextField("Code", text: $code)
  .textContentType(.oneTimeCode)   // offers the code from Messages
```

```kotlin
// Jetpack Compose (Compose UI 1.8+ autofill)
TextField(
  state = emailState,
  modifier = Modifier.semantics { contentType = ContentType.EmailAddress },
  keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email),
)
```

```dart
// Flutter
AutofillGroup(
  child: Column(children: [
    TextField(autofillHints: const [AutofillHints.email], keyboardType: TextInputType.emailAddress),
    TextField(autofillHints: const [AutofillHints.postalCode], keyboardType: TextInputType.number),
    TextField(autofillHints: const [AutofillHints.oneTimeCode], keyboardType: TextInputType.number),
  ]),
)
```

---

## 5. Connectedness: connect the steps of a flow

**Looks like:** checkout or onboarding steps shown as dots or numbers joined by one line, with the done part of the line filled in, so the steps read as one journey rather than separate screens.

**Rule of thumb:** things joined by a line are seen as one group, more strongly than things that are only close together or the same colour. Join the steps; fill the line up to the current step; mark the current step in text too, not only by colour.

```html
<ol class="stepper">
  <li data-state="done">Cart</li>
  <li data-state="done">Delivery</li>
  <li aria-current="step">Payment</li>
  <li>Review</li>
</ol>
```

```css
.stepper {
  --dot: 12px;
  display: flex; justify-content: space-between;
  list-style: none; padding: 0; margin: 0;
  counter-reset: step;
}
.stepper li {
  position: relative; flex: 1;
  display: grid; justify-items: center; gap: 8px;
  font-size: 0.875rem; color: var(--text-secondary);
}
.stepper li::before {               /* the dot */
  content: ""; width: var(--dot); height: var(--dot);
  border-radius: 50%; background: var(--line);
  position: relative; z-index: 1;
}
.stepper li:not(:first-child)::after { /* the line joining it to the step before */
  content: ""; position: absolute;
  top: calc(var(--dot) / 2 - 1px); right: 50%; width: 100%; height: 2px;
  background: var(--line);
}
.stepper li[data-state="done"]::before,
.stepper li[data-state="done"]::after,
.stepper li[aria-current="step"]::before,
.stepper li[aria-current="step"]::after { background: var(--accent); }
.stepper li[aria-current="step"] { color: var(--text-primary); font-weight: 600; }

@media (prefers-reduced-motion: no-preference) {
  .stepper li::after { transition: background-color 300ms ease-out; }
}
```

The same idea works for anything that belongs together: a timeline of order updates, linked filters, a parent row and its children. Use a line before reaching for a box.

---

## 6. Choice overload: show fewer options up front

**Looks like:** a plan picker or product grid that leads with about three options, one marked as recommended, and a "Compare all plans" or "Show more" link for the rest.

**Rule of thumb:** more choice can mean fewer decisions. In the classic jam study, a table with fewer flavours led to about 30% of visitors buying, against about 3% at the table with many. Later studies show the effect is real but depends on context, so treat it as a default to test, not a law of nature: lead with a small, curated set, make one the default, and let people expand.

```html
<section class="plans">
  <article class="plan">Starter …</article>
  <article class="plan plan--recommended" aria-label="Pro, recommended">Pro …</article>
  <article class="plan">Team …</article>
</section>
<details class="more-plans">
  <summary>Compare all 8 plans</summary>
  <!-- full table -->
</details>
```

- Three to four visible choices for plans, sizes or shipping speeds; filters and search for anything longer.
- Pre-select the most common option so "do nothing" is a good choice.
- Hide rarely used settings behind "Advanced" instead of showing every switch.

---

## 7. Proximity: space by group, not evenly

**Looks like:** an event poster where the performers sit together, the date sits right on top of its time, and the venue sits with its address, with clear air between those three clusters. The evenly spaced version of the same poster reads as one long list.

**Rule of thumb:** things that sit close together are seen as belonging together. Even gaps tell people every line belongs with every other line, so the whole thing reads as one block. Keep the space inside a group tight (a date and its time, a label and its field, a title and its subtitle) and make the space between groups at least twice that. Then the structure shows at a glance, before anyone reads a word. It works the same on forms, cards, footers, menus and slides.

Use two spacing tokens, not one, and let the outer one be at least double the inner one:

```css
:root {
  --space-in: 8px;    /* inside a group: date + time, label + field */
  --space-out: 24px;  /* between groups: at least 2x --space-in (3x is fine) */
}

.stack { display: grid; gap: var(--space-out); }   /* the groups */
.group { display: grid; gap: var(--space-in); }    /* lines inside one group */
```

```html
<!-- Event poster or event card -->
<article class="stack">
  <div class="group">
    <h2>Two Pianos</h2>
    <p>Name One · Name Two</p>
  </div>
  <div class="group">
    <p>Saturday 20 February</p>
    <p>Concert 19:30</p>
  </div>
  <div class="group">
    <p>Venue name</p>
    <p>14 Water Row</p>
  </div>
</article>
```

```css
/* A form: label hugs its own field, fields stand apart, sections stand further apart */
.field   { display: grid; gap: 6px; }                 /* label to field */
.fields  { display: grid; gap: 20px; }                /* field to field: 3x */
.section + .section { margin-top: 40px; }             /* section to section: 2x again */
```

- **Check:** squint or blur the screenshot. You should count the groups, not the lines. If everything blurs into one grey slab, the gaps are too even.
- **Fix the label gap first:** a label equally far from the field above and below it is the most common proximity bug in forms. It should be clearly closer to its own field (see `form-input-fields`).
- **Space before lines:** use the gap to group before adding dividers or boxes. A divider or border is a stronger signal (connectedness and common region); keep it for when space alone isn't enough.
- **Headings belong to what follows:** more space above a heading than below it, so it groups with its own content, not the section before.
- **Footers and menus:** link columns tight inside, wide gutters between columns; in a list menu, group related actions and separate the groups with a larger gap.

Native apps: nest a tight stack inside a loose one.

```swift
// SwiftUI
VStack(alignment: .leading, spacing: 24) {          // between groups
  VStack(alignment: .leading, spacing: 4) {         // inside a group
    Text("Saturday 20 February").font(.headline)
    Text("Concert 19:30").foregroundStyle(.secondary)
  }
  VStack(alignment: .leading, spacing: 4) {
    Text("Venue name").font(.headline)
    Text("14 Water Row").foregroundStyle(.secondary)
  }
}
```

```kotlin
// Jetpack Compose
Column(verticalArrangement = Arrangement.spacedBy(24.dp)) {   // between groups
  Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {  // inside a group
    Text("Saturday 20 February", style = MaterialTheme.typography.titleMedium)
    Text("Concert 19:30", style = MaterialTheme.typography.bodyMedium)
  }
  Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
    Text("Venue name", style = MaterialTheme.typography.titleMedium)
    Text("14 Water Row", style = MaterialTheme.typography.bodyMedium)
  }
}
```

```dart
// Flutter (3.27+ has Column.spacing; on older versions use SizedBox gaps)
Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  spacing: 24, // between groups
  children: [
    Column(crossAxisAlignment: CrossAxisAlignment.start, spacing: 4, children: [
      Text('Saturday 20 February', style: Theme.of(context).textTheme.titleMedium),
      Text('Concert 19:30'),
    ]),
    Column(crossAxisAlignment: CrossAxisAlignment.start, spacing: 4, children: [
      Text('Venue name', style: Theme.of(context).textTheme.titleMedium),
      const Text('14 Water Row'),
    ]),
  ],
)
```

iOS grouped lists (`List` with `Section`) and Material list subheaders already group by space; use them before building your own.

For a spacing scale that makes the 2x rule easy, how much of a screen to leave empty, and how much room the main element gets, see `layout-and-spacing`.

---

## 8. Hick's law: trim the crowded toolbar

**Looks like:** a photo editor whose bar shows four labelled tools (Crop, Adjust, Filters, Text), one of them in the accent colour, and a More button for the other eight, instead of twelve identical grey icons in a row. "Find the crop tool" takes a glance, not a hunt.

**Rule of thumb:** the more equal choices you show, the longer people take to pick one. Decision time grows with the log of the count (about `b × log2(n + 1)`), so every doubling of equal options adds another step of hesitation: 1, 2, 4, 8, 12 icons climb like a staircase. The fix is not fewer features, it is fewer *equal* choices at once. Six fixes, in the order to try them:

1. **Keep the 3 to 5 tools people use every day** in the bar. Count from usage data if you have it; otherwise ask what the screen is for and keep only what serves that.
2. **Give one action the accent.** The main thing people came to do (Export, Save, Send) gets the filled accent button; everything else stays quiet. One loud choice is not one of twelve.
3. **Put a word under every icon.** An icon alone has to be decoded; a label is read. Labels also fix the "which one is crop?" hunt.
4. **Move rare tools behind More.** They stay one tap away, but they stop competing with the daily ones.
5. **Group what is left by job,** with a gap or a thin divider between groups (Edit tools / Insert tools), so people pick a group first and then a tool, two small choices instead of one big one. Space the groups apart as in Proximity above.
6. **Give experts shortcuts.** Keyboard shortcuts, a command palette (⌘K) or long-press menus let frequent users skip the choice entirely; show the shortcut in the tooltip or menu so people learn it.

```html
<div class="toolbar" role="toolbar" aria-label="Edit photo">
  <div class="tool-group" role="group" aria-label="Edit">
    <button class="tool" aria-keyshortcuts="C"><svg aria-hidden="true">…</svg><span>Crop</span></button>
    <button class="tool" aria-keyshortcuts="A"><svg aria-hidden="true">…</svg><span>Adjust</span></button>
    <button class="tool" aria-keyshortcuts="F"><svg aria-hidden="true">…</svg><span>Filters</span></button>
  </div>
  <div class="tool-group" role="group" aria-label="Insert">
    <button class="tool" aria-keyshortcuts="T"><svg aria-hidden="true">…</svg><span>Text</span></button>
    <button class="tool" aria-haspopup="menu" aria-expanded="false"><svg aria-hidden="true">…</svg><span>More</span></button>
  </div>
  <button class="tool tool--primary">Export</button>
</div>
```

```css
.toolbar {
  display: flex; align-items: center;
  gap: 16px;                       /* between groups: at least 2x the gap inside one */
  padding: 6px 8px;
  border-radius: 16px;
  background: var(--surface);
}
.tool-group { display: flex; gap: 4px; }
.tool-group + .tool-group { padding-left: 16px; border-left: 1px solid var(--line); }

.tool {
  display: grid; justify-items: center; gap: 2px;
  min-width: 48px; min-height: 48px;  /* touch target */
  padding: 6px 8px;
  border: 0; border-radius: 10px;
  background: transparent; color: var(--text-secondary);
  font-size: 11px; font-weight: 500;  /* the word under the icon */
}
.tool svg { width: 20px; height: 20px; }
.tool:hover, .tool[aria-pressed="true"] { background: var(--surface-2); color: var(--text-primary); }

.tool--primary {                       /* the one accented action */
  margin-left: auto;
  grid-auto-flow: column; align-items: center;
  padding-inline: 16px;
  background: var(--accent); color: var(--on-accent);
  font-size: 14px; font-weight: 600;
}
```

```js
// Shortcuts for experts: one key per daily tool, ignored while typing in a field
const keys = { c: 'crop', a: 'adjust', f: 'filters', t: 'text' };
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, [contenteditable]')) return;
  const tool = keys[e.key.toLowerCase()];
  if (tool) { e.preventDefault(); selectTool(tool); }
});
```

- **Check:** count the equal-looking things in the bar. More than five, or more than one in the accent colour, and Hick's law is costing people time. A quick test: ask someone to find a named tool and watch for the pause.
- **Choice overload vs Hick's law:** choice overload (section 6) is about whether people choose at all and how they feel afterwards; Hick's law is how long one pick takes. Both point the same way: fewer equal options up front, the rest one step away.
- **It only applies to equal choices.** A clear default, a highlighted main action or a familiar spot cuts the time even when the count stays the same, which is why fixes 2 and 3 help as much as cutting.
- For a bar that has to shrink on small screens, see the toolbar in `layout-and-spacing`: secondary tools move into More instead of the gaps shrinking.

Native apps: use the platform's own toolbar and overflow menu, which already label, group and collapse.

```swift
// SwiftUI: daily tools in the bottom bar with labels, the rest in a More menu
.toolbar {
  ToolbarItemGroup(placement: .bottomBar) {
    Button { crop() } label: { Label("Crop", systemImage: "crop") }
      .keyboardShortcut("c", modifiers: [])
    Button { adjust() } label: { Label("Adjust", systemImage: "slider.horizontal.3") }
    Button { filters() } label: { Label("Filters", systemImage: "camera.filters") }
    Menu {
      Button("Rotate", systemImage: "rotate.right") { rotate() }
      Button("Erase", systemImage: "eraser") { erase() }
      Button("Markup", systemImage: "pencil.tip") { markup() }
    } label: { Label("More", systemImage: "ellipsis.circle") }
    Spacer()
    Button("Export") { export() }.buttonStyle(.borderedProminent) // the one accent
  }
}
.labelStyle(.titleAndIcon)
```

```kotlin
// Jetpack Compose: a labelled bottom bar plus an overflow menu
var showMore by remember { mutableStateOf(false) }
BottomAppBar(
  actions = {
    ToolButton(Icons.Default.Crop, "Crop", onClick = onCrop)
    ToolButton(Icons.Default.Tune, "Adjust", onClick = onAdjust)
    ToolButton(Icons.Default.FilterVintage, "Filters", onClick = onFilters)
    Box {
      ToolButton(Icons.Default.MoreHoriz, "More") { showMore = true }
      DropdownMenu(expanded = showMore, onDismissRequest = { showMore = false }) {
        DropdownMenuItem(text = { Text("Rotate") }, onClick = onRotate)
        DropdownMenuItem(text = { Text("Erase") }, onClick = onErase)
      }
    }
  },
  floatingActionButton = { ExtendedFloatingActionButton(onClick = onExport) { Text("Export") } },
)

@Composable
fun ToolButton(icon: ImageVector, label: String, onClick: () -> Unit) {
  Column(
    Modifier.sizeIn(minWidth = 48.dp, minHeight = 48.dp).clickable(onClick = onClick).padding(4.dp),
    horizontalAlignment = Alignment.CenterHorizontally,
  ) {
    Icon(icon, contentDescription = null)
    Text(label, style = MaterialTheme.typography.labelSmall)
  }
}
```

```dart
// Flutter: labelled tools, a PopupMenuButton for the rest, one filled action
BottomAppBar(
  child: Row(children: [
    _Tool(icon: Icons.crop, label: 'Crop', onTap: crop),
    _Tool(icon: Icons.tune, label: 'Adjust', onTap: adjust),
    _Tool(icon: Icons.filter_vintage, label: 'Filters', onTap: filters),
    PopupMenuButton<String>(
      tooltip: 'More tools',
      onSelected: runTool,
      itemBuilder: (_) => const [
        PopupMenuItem(value: 'rotate', child: Text('Rotate')),
        PopupMenuItem(value: 'erase', child: Text('Erase')),
      ],
      child: const _ToolLabel(icon: Icons.more_horiz, label: 'More'),
    ),
    const Spacer(),
    FilledButton(onPressed: export, child: const Text('Export')),
  ]),
)
// Add CallbackShortcuts / Shortcuts with SingleActivator(LogicalKeyboardKey.keyC) for keyboard users.

---

## Mobile and tablet notes

- **Closure:** on phones, size carousel cards at about 75 to 85% of the screen width; on tablets, show two or three cards plus a peek. Never rely on swipe alone: add page dots or a "See all" for VoiceOver and TalkBack users, who move through cards one by one.
- **Figure-ground:** use the system sheet or dialog, which dims the background for you. On iPad, a popover or form sheet over a dimmed background replaces a full-screen sheet; keep the dimming so the two layers stay clear.
- **Banner blindness:** the slot under the navigation bar and cards between feed items get skipped most on phones; put status next to the action or in the screen header.
- **Parkinson's law:** on phones every keystroke costs more. Set content types so iOS offers the saved email and the code from Messages, and Android's autofill service offers saved details; open the number pad for numbers.
- **Connectedness:** on narrow phones, a horizontal stepper with labels gets cramped past four steps; show "Step 2 of 5" with a progress line, or stack the steps vertically.
- **Choice overload:** on phones, show one recommended option fully and the others as compact rows; on tablets the three-column plan layout fits in landscape, two columns in portrait.
- **Proximity:** phones have less room, so shrink both gaps together and keep the ratio (for example 4 and 16 instead of 8 and 24) rather than cutting only the outer one. At the largest text sizes, check the groups still read apart; on tablets in landscape, the extra width can put groups side by side in columns instead of stacking them.
- **Hick's law:** a phone's bottom toolbar fits about five labelled tools at 48 dp each; put the rest in a More sheet, not a second scrolling row of icons. Keep labels on at every text size (let them wrap or shorten rather than drop to icon only), and on iPad, where a keyboard is often attached, show shortcuts in menus and the ⌘ key overlay.
- **Touch targets:** every card, step and option stays at least 44×44 pt (iOS) or 48×48 dp (Android).
