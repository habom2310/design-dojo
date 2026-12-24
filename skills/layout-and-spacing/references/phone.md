# Layout and spacing: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Two steps up doubles the gap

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

## Most room for the main element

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

## Lines of 45 to 75 characters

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

## Remove one element before shrinking gaps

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

## About three gap sizes per screen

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

## Padding follows the type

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

## Key message in the first two lines

```swift
// SwiftUI: the answer straight under the title, one step larger than the body
VStack(alignment: .leading, spacing: 12) {
    Text("Can I change my delivery day?").font(.title2.bold()).accessibilityAddTraits(.isHeader)
    Text("**Yes, until 8 pm the day before.** Open Deliveries and pick a new day.").font(.title3)
    Text("Changes after 8 pm move to the week after.").font(.body).foregroundStyle(.secondary)
}
```

```kotlin
// Jetpack Compose
Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
    Text("Can I change my delivery day?", style = MaterialTheme.typography.headlineSmall, modifier = Modifier.semantics { heading() })
    Text("Yes, until 8 pm the day before.", style = MaterialTheme.typography.titleMedium)
    Text("Changes after 8 pm move to the week after.", style = MaterialTheme.typography.bodyLarge)
}
```

```dart
// Flutter
Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
  Semantics(header: true, child: Text('Can I change my delivery day?', style: text.headlineSmall)),
  const SizedBox(height: 12),
  Text('Yes, until 8 pm the day before.', style: text.titleMedium),
  const SizedBox(height: 12),
  Text('Changes after 8 pm move to the week after.', style: text.bodyLarge),
])
```

In a notification the title and the first few words are all most people see: "Delivery moved to Friday", not "An update about your order".

## Lead with the two most telling words

Rows cut off at the end, so put the shared part in the section header and the difference first:

```swift
// SwiftUI
Section("Deliveries") {
    ForEach(topics) { Text($0.title).lineLimit(2) }   // "Pause for a week", "Change address"
}
Text(fileName).lineLimit(1).truncationMode(.middle)   // names that differ only at the end
```

```kotlin
// Jetpack Compose
item { Text("Deliveries", style = MaterialTheme.typography.titleSmall, modifier = Modifier.semantics { heading() }) }
items(topics) { Text(it.title, maxLines = 2, overflow = TextOverflow.Ellipsis) }
```

```dart
// Flutter
ListTile(title: Text(topic.title, maxLines: 2, overflow: TextOverflow.ellipsis))
```

## Main content left, extras right

Order on a phone, two panes on a tablet. Rows start at the leading edge, so they mirror by themselves in right-to-left languages:

```swift
// SwiftUI
@Environment(\.horizontalSizeClass) private var width

var body: some View {
    ScrollView {
        if width == .regular {
            HStack(alignment: .top, spacing: 32) {
                MainContent().frame(maxWidth: .infinity)
                Extras().frame(width: 280)
            }
        } else {
            VStack(spacing: 32) { MainContent(); Extras() }
        }
    }
}
```

```kotlin
// Jetpack Compose
BoxWithConstraints {
    if (maxWidth >= 840.dp) Row(horizontalArrangement = Arrangement.spacedBy(32.dp)) {
        MainContent(Modifier.weight(2f))
        Extras(Modifier.weight(1f))
    } else Column(verticalArrangement = Arrangement.spacedBy(32.dp)) {
        MainContent()
        Extras()
    }
}
```

```dart
// Flutter
LayoutBuilder(builder: (context, c) => c.maxWidth >= 840
  ? Row(crossAxisAlignment: CrossAxisAlignment.start, children: const [
      Expanded(flex: 2, child: MainContent()), SizedBox(width: 32), Expanded(child: Extras()),
    ])
  : const Column(children: [MainContent(), SizedBox(height: 32), Extras()]))
```

## A break every three or four paragraphs

Mark the headings as headings, so VoiceOver and TalkBack users can jump between them:

```swift
// SwiftUI
Text("Refunds take 3 to 5 days").font(.title3.bold())
    .padding(.top, 32).padding(.bottom, 8)
    .accessibilityAddTraits(.isHeader)
```

```kotlin
// Jetpack Compose
Text("Refunds take 3 to 5 days", style = MaterialTheme.typography.titleLarge,
    modifier = Modifier.padding(top = 32.dp, bottom = 8.dp).semantics { heading() })
```

```dart
// Flutter
Padding(
  padding: const EdgeInsets.only(top: 32, bottom: 8),
  child: Semantics(header: true, child: Text('Refunds take 3 to 5 days', style: text.titleLarge)),
)
```

## Touch and tablet notes

- **Phone margins:** 16 pt or dp at the screen edges is the usual minimum (iOS uses 16 or 20 pt depending on the phone, Material uses 16 dp on compact screens), inside the safe area. Backgrounds can run to the edge; content stays inside.
- **30 to 50% empty on a phone** comes mostly from margins, gaps between groups and fewer elements per screen. Phones have the least room, so "Remove one element before shrinking gaps" matters most there.
- **Text size settings:** at the largest Dynamic Type or font scale, content grows and the empty share drops. Let screens scroll rather than cutting the gaps, and use `@ScaledMetric` (SwiftUI) or `sp`-based spacing only where a gap sits right next to text.
- **Tablets:** don't stretch a phone layout across the width. Keep text at a readable width ("Lines of 45 to 75 characters"), and use the extra room for margins, a second pane (list and detail) or a grid; check portrait, landscape and split-screen widths.
- **Platform patterns that already save room:** iOS `Menu` and context menus, Android's top app bar overflow menu, bottom sheets for secondary options, and `DisclosureGroup` or expandable list items for rarely used settings.
- **Three values on a phone:** 8 / 16 / 32 (tight, item, section) covers most phone screens; tablets and desktop usually step the item and section values up (24 / 48) and keep tight at 8.
- **Padding that follows the type** matters most at large text sizes: tie control padding to the label's text style (`@ScaledMetric(relativeTo:)`, the label's `sp` size in dp, Flutter's `TextScaler`), and let gaps between sections stay fixed.
- **Touch targets:** removing gaps never shrinks a target; each tappable item stays at least 44×44 pt (iOS) or 48×48 dp (Android), and adjacent targets keep at least 8 apart.
- **Scanning on a phone** keeps the same habit in a narrow column: the top lines get read, then the start of each row. There's no quiet right half, so what counts is how far down something sits.
- **Large text settings** turn two lines into four. Keep the key message to one short sentence, so it still fits above the fold at the largest size.
