# Dashboard screens: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets.

## One flat accent, a plain line chart

```swift
import Charts

Chart(days) { day in
  LineMark(x: .value("Day", day.date), y: .value("Bookings", day.total))
    .lineStyle(StrokeStyle(lineWidth: 1.5))
    .foregroundStyle(Color.primary)          // no AreaMark under it
}
.frame(height: 140)

Button("New class", action: addClass)
  .buttonStyle(.borderedProminent)           // the one place the tint shows
```

```kotlin
// Compose has no chart of its own. One path is enough for a single series.
@Composable
fun PlainLine(values: List<Float>, description: String, modifier: Modifier = Modifier) {
  val ink = MaterialTheme.colorScheme.onSurface
  Canvas(modifier.fillMaxWidth().height(140.dp).semantics { contentDescription = description }) {
    if (values.size < 2) return@Canvas
    val low = values.min()
    val range = (values.max() - low).takeIf { it > 0f } ?: 1f
    val line = Path()
    values.forEachIndexed { i, v ->
      val x = size.width * i / (values.size - 1)
      val y = size.height * (1f - (v - low) / range)
      if (i == 0) line.moveTo(x, y) else line.lineTo(x, y)
    }
    drawPath(line, ink, style = Stroke(1.5.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
  }
}
```

```dart
// fl_chart, if the project already uses it
LineChartBarData(
  spots: spots,
  isCurved: false,
  color: Theme.of(context).colorScheme.onSurface,
  barWidth: 1.5,
  dotData: const FlDotData(show: false),
  belowBarData: BarAreaData(show: false),
)
```

## The number is the hero, not its icon

```swift
VStack(alignment: .leading, spacing: 4) {
  Text("Bookings").font(.footnote).foregroundStyle(.secondary)
  Text(total, format: .currency(code: "USD").precision(.fractionLength(0)))
    .font(.title.weight(.semibold)).monospacedDigit()
    .lineLimit(1).minimumScaleFactor(0.7)
}
.accessibilityElement(children: .combine)
```

```kotlin
Column(Modifier.semantics(mergeDescendants = true) {}, verticalArrangement = Arrangement.spacedBy(4.dp)) {
  Text("Bookings", style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onSurfaceVariant)
  Text("$36,480", style = MaterialTheme.typography.headlineMedium.copy(fontFeatureSettings = "tnum"), maxLines = 1)
}
```

```dart
MergeSemantics(
  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
    Text('Bookings', style: text.labelLarge?.copyWith(color: colors.onSurfaceVariant)),
    const SizedBox(height: 4),
    Text(r'$36,480', maxLines: 1,
        style: text.headlineMedium?.copyWith(fontFeatures: const [FontFeature.tabularFigures()])),
  ]),
)
```

## One primary figure, three secondary

The main card spans the width of a phone, with the others as rows under it. In a wide window they sit side by side.

```swift
struct Overview: View {
  @Environment(\.horizontalSizeClass) private var width

  var body: some View {
    let layout = width == .regular
      ? AnyLayout(HStackLayout(alignment: .top, spacing: 12))
      : AnyLayout(VStackLayout(spacing: 12))
    layout {
      MainFigure(title: "Bookings", value: "$36,480", change: "+8.4% from last month")   // .largeTitle
      VStack(spacing: 12) {
        SmallFigure(title: "New members", value: "214", change: "+3.1%")                 // .title3, one row
        SmallFigure(title: "Returning", value: "61%", change: "+1.8 pts")
        SmallFigure(title: "Cancelled", value: "2.6%", change: "-0.4 pts")
      }
    }
  }
}
```

```kotlin
BoxWithConstraints {
  if (maxWidth >= 600.dp) {
    Row(Modifier.height(IntrinsicSize.Min), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
      MainFigure(Modifier.weight(3f).fillMaxHeight())
      Column(Modifier.weight(2f), verticalArrangement = Arrangement.spacedBy(12.dp)) { SmallFigures() }
    }
  } else {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) { MainFigure(Modifier.fillMaxWidth()); SmallFigures() }
  }
}
```

```dart
LayoutBuilder(builder: (context, box) {
  const small = Column(spacing: 12, children: [NewMembers(), Returning(), Cancelled()]);   // spacing: Flutter 3.27 or later
  return box.maxWidth >= 600
      ? const Row(crossAxisAlignment: CrossAxisAlignment.start, spacing: 12, children: [
          Expanded(flex: 3, child: MainFigure()),
          Expanded(flex: 2, child: small),
        ])
      : const Column(spacing: 12, children: [MainFigure(), small]);
})
```

## Shadow only on what floats

System menus already float with the right shadow, so only the cards need a change.

```swift
MainFigure()
  .padding(16)
  .background(Color(.secondarySystemGroupedBackground), in: .rect(cornerRadius: 12))
  .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(Color.primary.opacity(0.1), lineWidth: 1))
  // no .shadow here

Menu("Chart options", systemImage: "ellipsis") {
  Button("Export", action: export)
  Button("Compare", action: compare)
}
```

```kotlin
MaterialTheme(
  shapes = Shapes(
    extraSmall = RoundedCornerShape(6.dp),   // badges; menus use this one too
    small = RoundedCornerShape(8.dp),
    medium = RoundedCornerShape(12.dp),      // cards
  ),
) {
  OutlinedCard { MainFigure() }              // a border and no elevation
}
```

```dart
Card.outlined(
  shape: RoundedRectangleBorder(
    borderRadius: BorderRadius.circular(12),
    side: BorderSide(color: Theme.of(context).colorScheme.outlineVariant),
  ),
  child: const Padding(padding: EdgeInsets.all(16), child: MainFigure()),
)
```

## Touch and tablet notes

- **First screen:** on a phone, the main figure and its change should show without scrolling. A greeting and a banner above it push it down.
- **Tap targets:** if a figure opens its report, make the whole card or row the target, at least 44 pt on iOS and 48 dp on Android.
- **No hover on charts:** the value under a pointer needs a touch version. Let people drag across the line, and keep the last value visible when they let go.
- **Text size settings:** at large sizes, move the change under the figure instead of squeezing both onto one line.
- **Tablets:** switch to the two-column layout by window width, so a split view gets the phone layout.
- **Widgets and watch faces** have room for one figure. Use the same one that leads the dashboard.
