# Small-screen layouts: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets.

## Table to cards on a phone

SwiftUI's `Table` shows only its first column when the width is compact, so give phones a list row of their own.

```swift
struct OrdersView: View {
  @Environment(\.horizontalSizeClass) private var width
  let orders: [Order]

  var body: some View {
    if width == .compact {
      List(orders) { order in
        VStack(alignment: .leading, spacing: 8) {
          HStack {
            Text(order.item).font(.headline)
            Spacer()
            StatusBadge(order.status)
          }
          LabeledContent("Customer", value: order.customer)
          LabeledContent("Due", value: order.due, format: .dateTime.day().month())
          LabeledContent("Total", value: order.total, format: .currency(code: "USD"))
        }
      }
    } else {
      Table(orders) {
        TableColumn("Order", value: \.item)
        TableColumn("Status") { StatusBadge($0.status) }
        TableColumn("Customer", value: \.customer)
      }
    }
  }
}
```

```kotlin
BoxWithConstraints {
  if (maxWidth < 600.dp) {
    LazyColumn(
      contentPadding = PaddingValues(16.dp),
      verticalArrangement = Arrangement.spacedBy(12.dp),
    ) { items(orders, key = { it.id }) { OrderCard(it) } }
  } else {
    OrderTable(orders)   // header row plus rows with Modifier.weight columns
  }
}
```

```dart
LayoutBuilder(builder: (context, box) => box.maxWidth < 600
  ? ListView.separated(
      padding: const EdgeInsets.all(16),
      itemCount: orders.length,
      separatorBuilder: (_, __) => const SizedBox(height: 12),
      itemBuilder: (_, i) => OrderCard(orders[i]),
    )
  : OrderTable(orders));   // DataTable or your own grid
```

## Big numbers stay on one line

```swift
Text(value, format: .currency(code: "USD").notation(.compactName))   // short form: iOS 18 or later
  .font(.system(.title, weight: .semibold))
  .monospacedDigit()
  .lineLimit(1)
  .minimumScaleFactor(0.6)   // shrinks before it would cut off
```

```kotlin
// Foundation 1.8 or later: the text picks the largest size that fits on one line
BasicText(
  text = value,
  maxLines = 1,
  autoSize = TextAutoSize.StepBased(minFontSize = 18.sp, maxFontSize = 30.sp),
  style = MaterialTheme.typography.headlineMedium.copy(fontFeatureSettings = "tnum"),
)
```

```dart
FittedBox(
  fit: BoxFit.scaleDown,
  alignment: AlignmentDirectional.centerStart,
  child: Text(value, maxLines: 1, style: const TextStyle(
    fontSize: 30, fontFeatures: [FontFeature.tabularFigures()])),
)
```

## 44px for thumbs, dense for a mouse

On phones there's nothing to switch: targets are always full size. It matters for apps that also run on a desktop.

```swift
#if os(macOS)
let controlHeight: CGFloat = 28
#else
let controlHeight: CGFloat = 44
#endif

Button("Edit", action: edit).frame(minWidth: controlHeight, minHeight: controlHeight)
```

```kotlin
// Material components already reserve 48 dp. For your own clickable:
Text("Edit", Modifier.minimumInteractiveComponentSize().clickable(onClick = onEdit))
```

```dart
// Dense on desktop, full size on phones and tablets
MaterialApp(theme: ThemeData(visualDensity: VisualDensity.adaptivePlatformDensity))
```

## Bottom bar that hides nothing

Let the framework measure the bar, and the list ends above it by itself.

```swift
List(orders) { OrderRow(order: $0) }
  .safeAreaInset(edge: .bottom) {
    CheckoutBar(total: total)
      .padding(16)
      .background(.bar)          // the background runs under the home indicator
  }
```

```kotlin
Scaffold(bottomBar = { CheckoutBar(total) }) { inner ->
  LazyColumn(contentPadding = inner) {   // padding inside the list, so rows still scroll under the bar
    items(orders, key = { it.id }) { OrderRow(it) }
  }
}
```

A custom bar needs `Modifier.navigationBarsPadding()` on its content; `NavigationBar` and `BottomAppBar` add it themselves.

```dart
Scaffold(
  body: ListView.builder(
    padding: const EdgeInsets.only(bottom: 16),
    itemCount: orders.length,
    itemBuilder: (_, i) => OrderRow(orders[i]),
  ),
  bottomNavigationBar: Material(           // colour runs to the edge
    child: SafeArea(child: CheckoutBar(total: total)),
  ),
)
```

## Touch and tablet notes

- **Widths to test:** 375 pt first, then 320 (an older small iPhone, or a tablet app in a narrow split), then the largest phone, then landscape.
- **Tablets:** switch by the width the app has right now. A tablet in split screen can be as narrow as a phone and should get the cards and the phone bar.
- **Wide tablets:** a bottom bar stretched across a landscape tablet puts its buttons far from both thumbs. Use a side rail for navigation, and put the action next to what it acts on.
- **Text size settings:** at the largest sizes a label and its value no longer fit side by side. Let the value drop under the label (`ViewThatFits`, `FlowRow`, `Wrap`).
- **Keyboard:** when it opens, a checkout bar should ride above it or step aside, never cover the field being typed in.
- **Mouse on a tablet:** keep touch sizes when a mouse or trackpad is connected; people switch back and forth.
