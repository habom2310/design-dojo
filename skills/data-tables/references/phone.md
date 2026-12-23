# Data tables: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A real table belongs on a tablet, a desktop build or a phone on its side. On an upright phone, start from the two-line row in `small-screen-layouts`.

## Numbers right, text left

```swift
// iPad and Mac (iOS 17, macOS 14 or later). The header follows its column by itself.
Table(invoices) {
  TableColumn("Customer", value: \.customer)
  TableColumn("Amount") { invoice in
    Text(invoice.amount, format: .currency(code: "USD")).monospacedDigit()
  }
  .alignment(.numeric)
  TableColumn("Status") { StatusBadge($0.status) }
}
```

```kotlin
// Compose has no table. Header and rows share the same weights, so the columns line up.
@Composable
fun InvoiceRow(invoice: Invoice, modifier: Modifier = Modifier) {
  Row(modifier.fillMaxWidth().padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
    Text(invoice.customer, Modifier.weight(2f), maxLines = 1, overflow = TextOverflow.Ellipsis)
    Text(
      invoice.amountText,
      Modifier.weight(1f),
      textAlign = TextAlign.End,
      style = LocalTextStyle.current.copy(fontFeatureSettings = "tnum"),
    )
  }
}
```

```dart
DataTable(
  columns: const [
    DataColumn(label: Text('Customer')),
    DataColumn(label: Text('Amount'), numeric: true),   // right-aligns the header and the cells
  ],
  rows: [
    for (final i in invoices)
      DataRow(cells: [
        DataCell(Text(i.customer)),
        DataCell(Text(i.amountText,
            style: const TextStyle(fontFeatures: [FontFeature.tabularFigures()]))),
      ]),
  ],
)
```

## One hairline between rows

`List` and `Table` on iOS already draw one line per row. On a Mac, `Table` adds stripes unless you turn them off.

```swift
#if os(macOS)
InvoiceTable().alternatingRowBackgrounds(.disabled)   // macOS 14 or later
#endif
```

```kotlin
LazyColumn {
  itemsIndexed(invoices, key = { _, it -> it.id }) { index, invoice ->
    InvoiceRow(invoice, Modifier.clickable { onOpen(invoice) })      // pressed and hovered fills included
    if (index < invoices.lastIndex) {
      HorizontalDivider(Modifier.padding(start = 16.dp), color = MaterialTheme.colorScheme.outlineVariant)
    }
  }
}
```

```dart
DataTable(
  dividerThickness: 1,
  showCheckboxColumn: false,
  dataRowColor: WidgetStateProperty.resolveWith((states) =>
      states.contains(WidgetState.hovered) || states.contains(WidgetState.pressed)
          ? Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05)
          : null),
  columns: columns,
  rows: [
    for (final i in invoices)
      DataRow(onSelectChanged: (_) => open(i), cells: cellsFor(i)),   // the callback makes the row respond
  ],
)
```

## Three row heights

Set a **minimum** height, so rows still grow with the text size setting.

```swift
enum Density: String, CaseIterable {
  case compact, standard, comfortable
  var height: CGFloat { switch self { case .compact: 44; case .standard: 48; case .comfortable: 56 } }
}

@AppStorage("density") private var density: Density = .standard

List(invoices) { InvoiceRow(invoice: $0) }
  .environment(\.defaultMinListRowHeight, density.height)
```

```kotlin
enum class Density(val height: Dp) { Default(48.dp), Comfortable(56.dp) }

InvoiceRow(invoice, Modifier.heightIn(min = density.height).clickable { onOpen(invoice) })
```

Android's touch minimum is 48 dp, so there's no compact step for a finger. Add `Compact(40.dp)` only for desktop windows used with a mouse.

```dart
DataTable(
  dataRowMinHeight: 48,
  dataRowMaxHeight: double.infinity,   // the default stops at 48 and clips large text
  columns: columns,
  rows: rows,
)
```

## Pinned header and first column

SwiftUI's `Table` keeps its header in place and has no pinned columns, so put the name first and keep the column count low. Compose: keep the pinned cell outside the part that scrolls, and give every row the same scroll state.

```kotlin
val sideways = rememberScrollState()

LazyColumn {
  stickyHeader {
    Row(Modifier.background(MaterialTheme.colorScheme.surface)) {
      HeaderCell("Customer", Modifier.width(140.dp))
      Row(Modifier.horizontalScroll(sideways)) { columns.forEach { HeaderCell(it.title, Modifier.width(it.width)) } }
    }
  }
  items(invoices, key = { it.id }) { invoice ->
    Row {
      NameCell(invoice.customer, Modifier.width(140.dp))
      Row(Modifier.horizontalScroll(sideways)) { columns.forEach { ValueCell(it, invoice, Modifier.width(it.width)) } }
    }
  }
}
```

```dart
// two_dimensional_scrollables, from the Flutter team
TableView.builder(
  pinnedRowCount: 1,
  pinnedColumnCount: 1,
  columnCount: columns.length,
  rowCount: invoices.length + 1,
  columnBuilder: (c) => TableSpan(extent: FixedTableSpanExtent(c == 0 ? 140 : 110)),
  rowBuilder: (_) => const TableSpan(extent: FixedTableSpanExtent(48)),
  cellBuilder: (context, at) => TableViewCell(
    child: ColoredBox(color: Theme.of(context).colorScheme.surface, child: cellFor(at.row, at.column)),
  ),
)
```

## Missing gets a dash, not a blank

```swift
if let due = invoice.due {
  Text(due, format: .dateTime.month().day())
} else {
  Text("–").foregroundStyle(.tertiary).accessibilityLabel("No due date")
}
```

```kotlin
if (invoice.due != null) Text(formatDay(invoice.due))
else Text(
  "–",
  Modifier.clearAndSetSemantics { contentDescription = "No due date" },
  color = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.6f),
)
```

```dart
invoice.due != null
    ? Text(formatDay(invoice.due!))
    : Text('–', semanticsLabel: 'No due date',
        style: TextStyle(color: Theme.of(context).disabledColor))
```

In a card or on a detail screen, skip the line altogether when there's no value.

## One line per row

```swift
struct NameCell: View {
  @Environment(\.dynamicTypeSize) private var size
  let name: String

  var body: some View {
    Text(name)
      .lineLimit(size.isAccessibilitySize ? 2 : 1)
      .truncationMode(.tail)          // .middle for file names
      .help(name)                     // a tooltip for a pointer on iPad and Mac
  }
}

Text(amount, format: .currency(code: "USD")).fixedSize()   // a number never gets cut
```

```kotlin
Row {
  Text(invoice.customer, Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
  Text(invoice.amountText, maxLines = 1, softWrap = false)   // no weight: measured first, keeps its full width
}
```

```dart
Row(children: [
  Expanded(child: Text(invoice.customer, maxLines: 1, overflow: TextOverflow.ellipsis)),
  const SizedBox(width: 12),
  Text(invoice.amountText, softWrap: false),
])
```

## Status as a shape, not a coloured pill

```swift
enum Status: String {
  case todo = "To do", doing = "In progress", done = "Done"
  var symbol: String {
    switch self {
    case .todo: "circle"
    case .doing: "circle.lefthalf.filled"
    case .done: "checkmark.circle"
    }
  }
}

HStack(spacing: 12) {
  Image(systemName: task.status.symbol)
    .foregroundStyle(.secondary)
    .accessibilityLabel(task.status.rawValue)
  HStack(alignment: .bottom, spacing: 2) {
    ForEach(1...3, id: \.self) { bar in
      RoundedRectangle(cornerRadius: 1)
        .frame(width: 3, height: CGFloat(2 + bar * 3))
        .opacity(bar <= task.priority ? 1 : 0.25)
    }
  }
  .foregroundStyle(.secondary)
  .accessibilityElement()
  .accessibilityLabel("Priority \(task.priority) of 3")
  Text(task.title).lineLimit(1)
}
```

```kotlin
Row(
  Modifier.fillMaxWidth().heightIn(min = 48.dp).clickable { onOpen(task) }.padding(horizontal = 16.dp),
  verticalAlignment = Alignment.CenterVertically,
  horizontalArrangement = Arrangement.spacedBy(12.dp),
) {
  Icon(
    painterResource(task.status.icon),           // your own three vectors, one per status
    contentDescription = task.status.label,
    Modifier.size(20.dp),
    tint = MaterialTheme.colorScheme.onSurfaceVariant,
  )
  Text(task.title, Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
}
```

```dart
ListTile(
  leading: Icon(
    switch (task.status) {
      Status.todo => Icons.circle_outlined,
      Status.doing => Icons.contrast,
      Status.done => Icons.check_circle_outline,
    },
    semanticLabel: task.status.label,
    color: Theme.of(context).colorScheme.onSurfaceVariant,
  ),
  title: Text(task.title, maxLines: 1, overflow: TextOverflow.ellipsis),
  onTap: () => open(task),
)
```

Write the word next to the shape on the detail screen and in the filter. That's where people learn what the shapes mean.

## Touch and tablet notes

- **Phones held upright:** three columns is about the limit at 375 pt: a name, an amount and a status. More than that is a job for cards or a pinned name column.
- **Tablets:** use the table when the app's own window is wide enough. In a narrow split view, go back to the list.
- **No hover:** nothing may be reachable by hover alone. The pressed fill replaces the row highlight, and opening the row replaces the tooltip.
- **Sideways scroll and the back gesture:** a table that starts at the screen edge competes with the edge swipe. A pinned first column helps, since swipes there don't scroll sideways.
- **Text size settings:** let rows grow. At the largest sizes switch to the stacked layout even on a tablet.
- **iPad with a trackpad, Android with a mouse:** hover and tooltips come back, so test the table with a pointer as well.
- **Keyboards on tablets:** try the table with a hardware keyboard. Arrow keys should move from row to row, and the row that has focus should look like a hovered one.
