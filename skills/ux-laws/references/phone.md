# UX laws for screens: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Closure: let the next card peek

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

## Figure-ground: dim what's behind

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

## Parkinson's law: fill in what you know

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

## Proximity: space by group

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

## Hick's law: trim the crowded toolbar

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
```

## Touch and tablet notes

- **Closure:** on phones, size carousel cards at about 75 to 85% of the screen width; on tablets, show two or three cards plus a peek. Never rely on swipe alone: add page dots or a "See all" for VoiceOver and TalkBack users, who move through cards one by one.
- **Figure-ground:** use the system sheet or dialog, which dims the background for you. On iPad, a popover or form sheet over a dimmed background replaces a full-screen sheet; keep the dimming so the two layers stay clear.
- **Banner blindness:** the slot under the navigation bar and cards between feed items get skipped most on phones; put status next to the action or in the screen header.
- **Parkinson's law:** on phones every keystroke costs more. Set content types so iOS offers the saved email and the code from Messages, and Android's autofill service offers saved details; open the number pad for numbers.
- **Connectedness:** on narrow phones, a horizontal stepper with labels gets cramped past four steps; show "Step 2 of 5" with a progress line, or stack the steps vertically.
- **Choice overload:** on phones, show one recommended option fully and the others as compact rows; on tablets the three-column plan layout fits in landscape, two columns in portrait.
- **Proximity:** phones have less room, so shrink both gaps together and keep the ratio (for example 4 and 16 instead of 8 and 24) rather than cutting only the outer one. At the largest text sizes, check the groups still read apart; on tablets in landscape, the extra width can put groups side by side in columns instead of stacking them.
- **Hick's law:** a phone's bottom toolbar fits about five labelled tools at 48 dp each; put the rest in a More sheet, not a second scrolling row of icons. Keep labels on at every text size (let them wrap or shorten rather than drop to icon only), and on iPad, where a keyboard is often attached, show shortcuts in menus and the ⌘ key overlay.
- **Touch targets:** every card, step and option stays at least 44×44 pt (iOS) or 48×48 dp (Android).
