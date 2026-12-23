# Billing screens: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets.

**Check first who does the billing.** A subscription bought through the App Store or Google Play is changed and cancelled in the store. Your screen then shows the state and links there. The full page below is for plans you bill yourself.

## The next charge goes first

```swift
List {
  Section {
    VStack(alignment: .leading, spacing: 4) {
      Text("Next charge").font(.subheadline).foregroundStyle(.secondary)
      Text(next.amount, format: .currency(code: next.currency))
        .font(.largeTitle.weight(.semibold)).monospacedDigit()
        .lineLimit(1).minimumScaleFactor(0.7)
      Text("\(next.date.formatted(date: .abbreviated, time: .omitted)) · \(card.brand) ending \(card.last4)")
        .font(.subheadline).foregroundStyle(.secondary)
    }
    .accessibilityElement(children: .combine)
  }
  Section {
    NavigationLink { ChangePlan() } label: {
      LabeledContent("Team plan", value: "6 seats")
    }
  }
  // usage, payment method, invoices, cancel
}
.navigationTitle("Billing")
```

```kotlin
@Composable
fun NextCharge(amount: String, date: String, card: String) {
  OutlinedCard(Modifier.fillMaxWidth()) {
    Column(
      Modifier.padding(16.dp).semantics(mergeDescendants = true) {},
      verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
      val muted = MaterialTheme.colorScheme.onSurfaceVariant
      Text("Next charge", style = MaterialTheme.typography.bodyMedium, color = muted)
      Text(amount, style = MaterialTheme.typography.displaySmall.copy(fontFeatureSettings = "tnum"), maxLines = 1)
      Text("$date · $card", style = MaterialTheme.typography.bodyMedium, color = muted)
    }
  }
}
```

```dart
MergeSemantics(
  child: Column(crossAxisAlignment: CrossAxisAlignment.start, spacing: 4, children: [   // spacing: Flutter 3.27 or later
    Text('Next charge', style: text.bodyMedium?.copyWith(color: colors.onSurfaceVariant)),
    Text(amount, maxLines: 1,
        style: text.displaySmall?.copyWith(fontFeatures: const [FontFeature.tabularFigures()])),
    Text('$date · $card', style: text.bodyMedium?.copyWith(color: colors.onSurfaceVariant)),
  ]),
)
```

## Warn before the card fails

```swift
/// The card works until the end of its expiry month.
func failsBeforeCharge(month: Int, year: Int, nextCharge: Date, calendar: Calendar = .current) -> Bool {
  guard let start = calendar.date(from: DateComponents(year: year, month: month)),
        let firstBadDay = calendar.date(byAdding: .month, value: 1, to: start) else { return false }
  return nextCharge >= firstBadDay
}

Section {
  Label {
    VStack(alignment: .leading, spacing: 4) {
      Text("Your card expires before the next charge").font(.headline)
      Text("It works until April 30. $120.00 is due on May 14.").font(.subheadline)
    }
  } icon: { Image(systemName: "exclamationmark.triangle.fill").foregroundStyle(.orange) }
  Button("Update card") { editingCard = true }
}
```

```kotlin
fun failsBeforeCharge(expiry: YearMonth, nextCharge: LocalDate) = nextCharge > expiry.atEndOfMonth()

Surface(color = MaterialTheme.colorScheme.tertiaryContainer, shape = MaterialTheme.shapes.medium) {
  Row(Modifier.padding(16.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
    Icon(Icons.Outlined.Warning, contentDescription = null)
    Column {
      Text("Your card expires before the next charge", style = MaterialTheme.typography.titleSmall)
      Text("It works until April 30. $120.00 is due on May 14.", style = MaterialTheme.typography.bodyMedium)
      Button(onClick = onUpdateCard, Modifier.padding(top = 8.dp)) { Text("Update card") }
    }
  }
}
```

```dart
// Day 0 of the next month is the last day of this one.
bool failsBeforeCharge(int month, int year, DateTime nextCharge) =>
    nextCharge.isAfter(DateTime(year, month + 1, 0, 23, 59, 59));

if (failsBeforeCharge(card.expMonth, card.expYear, nextCharge))
  MaterialBanner(
    leading: const Icon(Icons.warning_amber_rounded),
    content: const Text(r'Your card expires before the next charge. It works until April 30. $120.00 is due on May 14.'),
    actions: [FilledButton(onPressed: updateCard, child: const Text('Update card'))],
  )
```

## Invoice rows: date first, number last

```swift
ForEach(invoices.prefix(5)) { invoice in
  HStack(spacing: 12) {
    VStack(alignment: .leading, spacing: 2) {
      Text(invoice.date, format: .dateTime.month(.abbreviated).day().year())
      Text(invoice.number).font(.footnote.monospaced()).foregroundStyle(.secondary)
    }
    Spacer()
    VStack(alignment: .trailing, spacing: 2) {
      Text(invoice.amount, format: .currency(code: invoice.currency)).monospacedDigit()
      Text(invoice.status).font(.footnote).foregroundStyle(.secondary)
    }
    ShareLink(item: invoice.pdf) { Image(systemName: "square.and.arrow.down").frame(width: 44, height: 44) }
      .buttonStyle(.borderless)
      .accessibilityLabel("Save the invoice from \(invoice.date.formatted(date: .long, time: .omitted))")
  }
}
```

```kotlin
ListItem(
  headlineContent = { Text(invoice.date) },
  supportingContent = { Text(invoice.number, fontFamily = FontFamily.Monospace) },
  trailingContent = {
    Row(verticalAlignment = Alignment.CenterVertically) {
      Column(horizontalAlignment = Alignment.End) {
        Text(invoice.amount, style = MaterialTheme.typography.bodyLarge.copy(fontFeatureSettings = "tnum"))
        Text(invoice.status)
      }
      IconButton(onClick = { download(invoice) }) {
        Icon(Icons.Outlined.Download, contentDescription = "Download the invoice from ${invoice.date}")
      }
    }
  },
)
```

```dart
ListTile(
  title: Text(invoice.date),
  subtitle: Text(invoice.number),
  trailing: Row(mainAxisSize: MainAxisSize.min, children: [
    Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.end, children: [
      Text(invoice.amount, style: const TextStyle(fontFeatures: [FontFeature.tabularFigures()])),
      Text(invoice.status),
    ]),
    IconButton(
      icon: const Icon(Icons.download_outlined),
      tooltip: 'Download the invoice from ${invoice.date}',
      onPressed: () => download(invoice),
    ),
  ]),
)
```

## Show today's charge before they confirm

The amount and the button stay at the bottom of the sheet while the plans scroll.

```swift
.sheet(isPresented: $changingPlan) {
  NavigationStack {
    PlanPicker(selection: $plan)
      .navigationTitle("Change plan")
      .safeAreaInset(edge: .bottom) {
        VStack(alignment: .leading, spacing: 8) {
          LabeledContent("Due today") {
            Text(quote?.dueToday ?? 0, format: .currency(code: "USD")).font(.title2.weight(.semibold)).monospacedDigit()
          }
          .redacted(reason: quote == nil ? .placeholder : [])
          Text(quote?.renewalText ?? " ").font(.footnote).foregroundStyle(.secondary)   // Then $192.00 a month from May 14
          Button(quote?.buttonTitle ?? "Getting the amount") { confirm(quote) }         // Pay $36.00 and switch
            .buttonStyle(.borderedProminent).controlSize(.large).disabled(quote == nil)
        }
        .padding().background(.bar)
      }
  }
  .task(id: plan) { quote = nil; quote = try? await billing.quote(for: plan) }           // cancels the last request
}
```

```kotlin
val quote by produceState<Quote?>(null, plan) { value = null; value = billing.quote(plan) }

Column(Modifier.navigationBarsPadding().padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
  Row(Modifier.fillMaxWidth().semantics { liveRegion = LiveRegionMode.Polite }, Arrangement.SpaceBetween) {
    Text("Due today", style = MaterialTheme.typography.titleMedium)
    Text(quote?.dueToday ?: "…", style = MaterialTheme.typography.headlineSmall.copy(fontFeatureSettings = "tnum"))
  }
  Text(quote?.renewalText.orEmpty(), color = MaterialTheme.colorScheme.onSurfaceVariant, minLines = 1)
  Button(onClick = { quote?.let(onConfirm) }, enabled = quote != null, modifier = Modifier.fillMaxWidth()) {
    Text(quote?.buttonTitle ?: "Getting the amount")
  }
}
```

```dart
FutureBuilder<Quote>(
  key: ValueKey(plan),              // a new plan starts over instead of showing the old amount
  future: quoteFuture,              // set where the plan changes, not in build
  builder: (context, snap) {
    final quote = snap.data;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, spacing: 8, children: [
      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
        const Text('Due today'),
        Semantics(liveRegion: true, child: Text(quote?.dueToday ?? '…', style: text.headlineSmall)),
      ]),
      Text(quote?.renewalText ?? ''),
      FilledButton(
        onPressed: quote == null ? null : () => confirm(quote),
        child: Text(quote?.buttonTitle ?? 'Getting the amount'),
      ),
    ]);
  },
)
```

## Cancel is a plain link

```swift
// A plan you bill yourself
Section {
  Button("Cancel subscription") { asking = true }.foregroundStyle(.primary)     // no destructive role on the page
}
.confirmationDialog("Cancel your Team plan?", isPresented: $asking, titleVisibility: .visible) {
  Button("Cancel plan", role: .destructive) { Task { await cancelAtPeriodEnd() } }
  Button("Keep plan", role: .cancel) { }
} message: {
  Text("It stays on until May 14. You can still download your invoices, and you can resume any time.")
}

// A plan bought in the App Store (import StoreKit)
Button("Manage subscription") { managing = true }
  .manageSubscriptionsSheet(isPresented: $managing)
```

```kotlin
TextButton(onClick = { asking = true }) { Text("Cancel subscription", color = MaterialTheme.colorScheme.onSurface) }

if (asking) AlertDialog(
  onDismissRequest = { asking = false },
  title = { Text("Cancel your Team plan?") },
  text = { Text("It stays on until May 14. You can still download your invoices, and you can resume any time.") },
  dismissButton = { TextButton(onClick = { asking = false }) { Text("Keep plan") } },
  confirmButton = { TextButton(onClick = { asking = false; onCancelPlan() }) { Text("Cancel plan") } },
)

// A plan bought on Google Play
val uri = "https://play.google.com/store/account/subscriptions?sku=$productId&package=${context.packageName}".toUri()
context.startActivity(Intent(Intent.ACTION_VIEW, uri))
```

```dart
TextButton(
  onPressed: () async {
    final stop = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Cancel your Team plan?'),
        content: const Text('It stays on until May 14. You can still download your invoices, and you can resume any time.'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Keep plan')),
          TextButton(onPressed: () => Navigator.pop(context, true), child: const Text('Cancel plan')),
        ],
      ),
    );
    if (stop ?? false) await cancelAtPeriodEnd();
  },
  child: const Text('Cancel subscription'),
)
```

## Touch and tablet notes

- **Store rules come first.** Apps sold through a store often may not take card payments for digital plans, and the rules differ by country. Check them before you build a card form into the app.
- **App store plan changes** show the store's own price sheet. Don't add your own sum next to it, because the store works it out differently.
- **Tap targets:** the cancel line and each download are at least 44 pt on iOS and 48 dp on Android, even though they look small.
- **Keep them apart:** leave at least 24 pt between the last invoice and the cancel line, so a scroll that ends in a tap doesn't open it.
- **A push message** suits an expiring card. Send one, and open the card form straight from it.
- **Text size settings:** at large sizes, let the invoice amount move under the date instead of cutting either one.
- **Tablets:** keep the column at 560 to 720 pt and centred. A charge card stretched across a tablet puts the amount far from its date.
