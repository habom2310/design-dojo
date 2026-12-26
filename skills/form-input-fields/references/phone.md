# Form input fields: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Shared setup

The same rules with the platform's own text field. The search box and the prompt box are further down.

```swift
// SwiftUI
struct EmailField: View {
  @Binding var email: String
  @FocusState private var focused: Bool
  @State private var touched = false
  var error: String? { touched && !email.contains("@") ? "Enter a valid email" : nil }

  var body: some View {
    VStack(alignment: .leading, spacing: 6) {
      Text("Email").font(.subheadline.weight(.medium))            // 1. label outside
      TextField("name@example.com", text: $email)
        .keyboardType(.emailAddress)                              // 6. right keyboard
        .textContentType(.emailAddress)                           //    autofill
        .textInputAutocapitalization(.never)
        .autocorrectionDisabled()
        .focused($focused)
        .padding(.horizontal, 12)
        .frame(minHeight: 44)                                     // 2. 44 pt
        .overlay(RoundedRectangle(cornerRadius: 8)
          .stroke(error != nil ? .red : .secondary, lineWidth: 1))  // 4. visible border
        .overlay(RoundedRectangle(cornerRadius: 10)
          .stroke(.teal, lineWidth: 2).padding(-3).opacity(focused ? 1 : 0)) // 3. ring
        .onChange(of: focused) { _, isFocused in if !isFocused { touched = true } } // 5. on blur
      if let error { Label(error, systemImage: "exclamationmark.circle")
          .font(.footnote).foregroundStyle(.red) }
    }
  }
}
```

```kotlin
// Jetpack Compose
var email by remember { mutableStateOf("") }
var touched by remember { mutableStateOf(false) }
val error = touched && !email.contains("@")

OutlinedTextField(
  value = email,
  onValueChange = { email = it },
  label = { Text("Email") },                 // stays visible, moves to the outline
  placeholder = { Text("name@example.com") },
  isError = error,
  supportingText = { if (error) Text("Enter a valid email") },
  singleLine = true,
  keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email, imeAction = ImeAction.Next),
  modifier = Modifier
    .fillMaxWidth()
    .onFocusChanged { if (!it.isFocused && email.isNotEmpty()) touched = true }
)
```

Material's outlined field already keeps its label visible, is 56 dp tall, thickens its outline on focus and shows the error under the field, so rules 1 to 4 come built in; add the blur timing and keyboard type yourself.

```dart
// Flutter
Focus(
  onFocusChange: (hasFocus) { if (!hasFocus) setState(() => touched = true); },
  child: TextFormField(
    decoration: InputDecoration(
      labelText: 'Email',
      hintText: 'name@example.com',
      floatingLabelBehavior: FloatingLabelBehavior.always, // label never hides
      border: const OutlineInputBorder(),
      focusedBorder: const OutlineInputBorder(
        borderSide: BorderSide(color: Colors.teal, width: 2)),
      errorText: touched && !email.contains('@') ? 'Enter a valid email' : null,
    ),
    keyboardType: TextInputType.emailAddress,
    autofillHints: const [AutofillHints.email],
    autocorrect: false,
    onChanged: (v) => setState(() => email = v),
  ),
)
```

Wrap sign-in fields in an `AutofillGroup` in Flutter so the password manager offers to save them.

## Make search look like search

The system search bar brings the rounded shape, the magnifier, the × and the way out. Write a hint that names what's in there.

```swift
// SwiftUI
NavigationStack {
  InvoiceList(results: results)
    .searchable(text: $query, prompt: "Invoices, people, files")
    .textInputAutocapitalization(.never)
    .autocorrectionDisabled()
}
```

```kotlin
// Jetpack Compose, Material 3
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AppSearch(query: String, onQuery: (String) -> Unit, open: Boolean, onOpen: (Boolean) -> Unit,
              results: @Composable ColumnScope.() -> Unit) {
  SearchBar(
    inputField = {
      SearchBarDefaults.InputField(
        query = query, onQueryChange = onQuery, onSearch = onQuery,
        expanded = open, onExpandedChange = onOpen,
        placeholder = { Text("Invoices, people, files") },
        leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
        trailingIcon = {
          if (query.isNotEmpty()) IconButton(onClick = { onQuery("") }) {
            Icon(Icons.Default.Close, contentDescription = "Clear search")
          }
        },
      )
    },
    expanded = open, onExpandedChange = onOpen,
    content = results,
  )
}
```

```dart
// Flutter: SearchBar is a pill by default
SearchBar(
  controller: controller,
  focusNode: searchFocus,
  hintText: 'Invoices, people, files',
  leading: const Icon(Icons.search),
  trailing: [
    if (controller.text.isNotEmpty)
      IconButton(icon: const Icon(Icons.close), tooltip: 'Clear search', onPressed: clear),
  ],
  onChanged: onQuery,
)
```

## Search from any page with one key

Only for a tablet or phone with a keyboard attached. In SwiftUI, a button with a shortcut also shows up when someone holds ⌘.

```swift
@FocusState private var searching: Bool

TextField("Invoices, people, files", text: $query).focused($searching)
Button("Search", systemImage: "magnifyingglass") { searching = true }
  .keyboardShortcut("k", modifiers: .command)
```

```kotlin
// On the screen's root
Modifier.onPreviewKeyEvent { e ->
  if (e.type == KeyEventType.KeyDown && e.isCtrlPressed && e.key == Key.K) { searchFocus.requestFocus(); true } else false
}
```

```dart
CallbackShortcuts(
  bindings: {
    const SingleActivator(LogicalKeyboardKey.keyK, meta: true): searchFocus.requestFocus,      // iPad
    const SingleActivator(LogicalKeyboardKey.keyK, control: true): searchFocus.requestFocus,   // Android
  },
  child: Focus(autofocus: true, child: app),
)
```

## Results while you type

The same 180 ms wait. In SwiftUI and Compose, a new letter cancels the search that was waiting or running, so a late answer can't win.

```swift
// SwiftUI
List(results) { row in
  NavigationLink(value: row) {
    VStack(alignment: .leading) {
      Text(marked(row.title, query))
      Text(row.detail).font(.footnote).foregroundStyle(.secondary)
    }
  }
}
.scrollDismissesKeyboard(.immediately)
.overlay { if searched && results.isEmpty { ContentUnavailableView.search(text: query) } }
.task(id: query) {
  guard !query.isEmpty else { results = []; searched = false; return }
  try? await Task.sleep(for: .milliseconds(180))
  guard !Task.isCancelled else { return }
  let found = await api.search(query)
  guard !Task.isCancelled else { return }
  results = found; searched = true
}

func marked(_ text: String, _ query: String) -> AttributedString {
  var out = AttributedString(text)
  if let range = out.range(of: query, options: .caseInsensitive) {
    out[range].backgroundColor = Color.accentColor.opacity(0.2)
  }
  return out
}
```

```kotlin
// Jetpack Compose
LaunchedEffect(query) {
  if (query.isBlank()) { results = emptyList(); return@LaunchedEffect }
  delay(180)
  results = api.search(query)
}

fun marked(text: String, query: String, tint: Color) = buildAnnotatedString {
  append(text)
  val i = text.indexOf(query, ignoreCase = true)
  if (query.isNotEmpty() && i >= 0) addStyle(SpanStyle(background = tint), i, i + query.length)
}
```

```dart
// Flutter
Timer? _wait;
int _latest = 0;

void onQuery(String q) {
  _wait?.cancel();
  final mine = ++_latest;
  if (q.trim().isEmpty) { setState(() => results = []); return; }
  _wait = Timer(const Duration(milliseconds: 180), () async {
    final found = await api.search(q);
    if (mounted && mine == _latest) setState(() => results = found);   // a newer search has started
  });
}
```

Cancel the timer in `dispose()`. Set `keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag` on the results list.

## Escape clears, then closes

`.searchable` already splits it: × clears, Cancel closes. In Compose, Back closes the open search bar, and the × above clears it. In Flutter, a full-screen search needs both by hand:

```dart
void clear() { controller.clear(); onQuery(''); searchFocus.requestFocus(); }

Row(children: [
  Expanded(child: searchBar),                                   // with the × from above
  TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
])
```

With a keyboard attached, give Escape the same two steps as on the web.

## Prompt box that grows, toolbar that stays

The range of lines is built in. Fix the box to the bottom of the screen and let it ride on the keyboard. The next three patterns use the same box.

```swift
// SwiftUI
struct PromptBox: View {
  @Binding var text: String
  var answering: Bool
  var canSend: Bool
  var onPress: () -> Void
  @FocusState private var typing: Bool

  var body: some View {
    VStack(alignment: .leading, spacing: 4) {
      TextField("Ask about your invoices", text: $text, axis: .vertical)
        .lineLimit(1...6)                                   // then it scrolls
        .focused($typing)
        .padding(.horizontal, 10).padding(.vertical, 8)
      HStack(spacing: 4) {
        Button("Add a file", systemImage: "plus") { }
          .labelStyle(.iconOnly).frame(width: 44, height: 44)
        Spacer()
        SendButton(answering: answering, canSend: canSend) { if !answering { typing = false }; onPress() }
      }
    }
    .padding(6)
    .background(.background, in: .rect(cornerRadius: 24))
    .overlay(RoundedRectangle(cornerRadius: 24).stroke(.secondary))
    .overlay(RoundedRectangle(cornerRadius: 27).stroke(.tint, lineWidth: 2).padding(-3).opacity(typing ? 1 : 0))
    .contentShape(.rect(cornerRadius: 24))
    .onTapGesture { typing = true }
  }
}

// On the chat screen:
messages.safeAreaInset(edge: .bottom) { PromptBox(/* … */).padding(12) }
```

```kotlin
// Jetpack Compose
var focused by remember { mutableStateOf(false) }
Column(
  Modifier
    .imePadding()                                            // sits on the keyboard
    .padding(12.dp)
    .border(if (focused) 2.dp else 1.dp, if (focused) colorScheme.primary else colorScheme.outline, RoundedCornerShape(24.dp))
    .padding(6.dp)
) {
  BasicTextField(
    value = text, onValueChange = onText,
    minLines = 1, maxLines = 6,
    textStyle = typography.bodyLarge.copy(color = colorScheme.onSurface),
    cursorBrush = SolidColor(colorScheme.primary),
    modifier = Modifier.fillMaxWidth().padding(horizontal = 10.dp, vertical = 8.dp).onFocusChanged { focused = it.isFocused },
    decorationBox = { field ->
      Box { if (text.isEmpty()) Text("Ask about your invoices", color = colorScheme.onSurfaceVariant); field() }
    },
  )
  Row(verticalAlignment = Alignment.CenterVertically) {
    IconButton(onClick = onAdd) { Icon(Icons.Default.Add, contentDescription = "Add a file") }
    Spacer(Modifier.weight(1f))
    SendButton(answering, canSend, onPress)
  }
}
```

`colorScheme` and `typography` stand for `MaterialTheme.colorScheme` and `MaterialTheme.typography`.

```dart
// Flutter: a Scaffold already lifts its body above the keyboard
Column(children: [
  Expanded(child: messages),
  SafeArea(
    child: Container(
      margin: const EdgeInsets.all(12),
      padding: const EdgeInsets.all(6),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        border: Border.all(width: focus.hasFocus ? 2 : 1, color: focus.hasFocus ? colors.primary : colors.outline),
      ),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        TextField(
          controller: controller, focusNode: focus,
          minLines: 1, maxLines: 6,
          textInputAction: TextInputAction.newline,
          decoration: const InputDecoration.collapsed(hintText: 'Ask about your invoices'),
        ),
        Row(children: [
          IconButton(icon: const Icon(Icons.add), tooltip: 'Add a file', onPressed: addFile),
          const Spacer(),
          SendButton(answering: answering, canSend: canSend, onPressed: press),
        ]),
      ]),
    ),
  ),
])
```

In Compose and Flutter the outline itself gets thicker on focus, as Material's own fields do. The text inside has no outline of its own.

## Send wakes up with the first letter

```swift
var canSend: Bool {
  let hasText = !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
  return (hasText || !files.isEmpty) && files.allSatisfy(\.done)
}
```

```kotlin
val canSend = (text.isNotBlank() || files.isNotEmpty()) && files.all { it.done }
```

```dart
bool get canSend => (controller.text.trim().isNotEmpty || files.isNotEmpty) && files.every((f) => f.done);
// controller.addListener(() => setState(() {})) in initState, so the button hears every change
```

Pass it to the button under "Send turns into Stop". Material's filled button has its own quiet look when it's disabled; the SwiftUI one draws it.

## Files upload inside the box

The ring is a circle drawn up to the progress. Put the chips in a row that scrolls sideways, above the text.

```swift
// SwiftUI: the ring round the file's icon
ZStack {
  Circle().stroke(.quaternary, lineWidth: 2.5)
  Circle().trim(from: 0, to: file.progress)
    .stroke(.tint, style: .init(lineWidth: 2.5, lineCap: .round))
    .rotationEffect(.degrees(-90))
  Text(file.kind).font(.caption2.weight(.semibold))
}
.frame(width: 36, height: 36)
.accessibilityElement()
.accessibilityLabel(file.name)
.accessibilityValue(file.done ? file.size : "Uploading \(Int(file.progress * 100)) percent")
```

```kotlin
// Jetpack Compose
LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
  items(files, key = { it.id }) { file ->
    Row(
      Modifier.height(48.dp).background(colorScheme.surfaceContainerHigh, RoundedCornerShape(14.dp)).padding(start = 6.dp),
      verticalAlignment = Alignment.CenterVertically,
    ) {
      Box(contentAlignment = Alignment.Center) {
        if (!file.done) CircularProgressIndicator(progress = { file.progress }, Modifier.size(36.dp), strokeWidth = 2.5.dp)
        Text(file.kind, style = typography.labelSmall)
      }
      Column(Modifier.padding(start = 8.dp)) {
        Text(file.name, style = typography.labelLarge, maxLines = 1)
        Text(file.note, style = typography.bodySmall)        // "Uploading 68%", "2.1 MB" or "Didn't upload"
      }
      if (file.failed) TextButton(onClick = { onRetry(file) }) { Text("Retry") }
      IconButton(onClick = { onRemove(file) }) { Icon(Icons.Default.Close, contentDescription = "Remove ${file.name}") }
    }
  }
}
```

```dart
// Flutter: the ring round the file's icon
SizedBox.square(
  dimension: 36,
  child: Stack(alignment: Alignment.center, children: [
    if (!file.done)
      Positioned.fill(child: CircularProgressIndicator(value: file.progress, strokeWidth: 2.5)),
    Text(file.kind, style: Theme.of(context).textTheme.labelSmall),
  ]),
)
```

For the picker itself use the system's: `PhotosPicker` and `.fileImporter` in SwiftUI, `ActivityResultContracts.PickVisualMedia` and `OpenMultipleDocuments` on Android. They need no permission to the whole library.

## Send turns into Stop

```swift
// SwiftUI
struct SendButton: View {
  var answering: Bool, canSend: Bool
  var action: () -> Void
  @State private var turning = false
  private var awake: Bool { answering || canSend }
  @Environment(\.accessibilityReduceMotion) private var calm

  var body: some View {
    Button(action: action) {
      Image(systemName: answering ? "stop.fill" : "arrow.up")
        .font(.system(size: 16, weight: .bold))
        .contentTransition(.symbolEffect(.replace))
        .foregroundStyle(awake ? AnyShapeStyle(.white) : AnyShapeStyle(.secondary))
        .frame(width: 36, height: 36)
        .background(awake ? AnyShapeStyle(.tint) : AnyShapeStyle(.quaternary), in: .circle)
        .frame(width: 44, height: 44).contentShape(.circle)       // the target
        .animation(.easeOut(duration: 0.15), value: awake)
    }
    .buttonStyle(.plain)
    .disabled(!awake)
    .overlay {
      if answering {
        Circle().trim(from: 0, to: calm ? 1 : 0.28)
          .stroke(.tint, style: .init(lineWidth: 2, lineCap: .round))
          .rotationEffect(.degrees(turning && !calm ? 360 : 0))
          .animation(calm ? nil : .linear(duration: 1).repeatForever(autoreverses: false), value: turning)
          .onAppear { turning = true }.onDisappear { turning = false }
          .allowsHitTesting(false)
      }
    }
    .accessibilityLabel(answering ? "Stop" : "Send")
  }
}

// Stopping cancels the task that reads the answer:
answerTask = Task { for try await words in api.ask(question) { answer += words } }
answerTask?.cancel()
```

```kotlin
// Jetpack Compose
@Composable
fun SendButton(answering: Boolean, canSend: Boolean, onPress: () -> Unit) {
  Box(Modifier.size(48.dp), contentAlignment = Alignment.Center) {
    if (answering) CircularProgressIndicator(Modifier.size(44.dp), strokeWidth = 2.dp)
    FilledIconButton(onClick = onPress, enabled = answering || canSend, modifier = Modifier.size(36.dp)) {
      Crossfade(answering, label = "send") { on ->
        Icon(
          if (on) Icons.Default.Stop else Icons.Default.ArrowUpward,
          contentDescription = if (on) "Stop" else "Send",
        )
      }
    }
  }
}

// Stopping cancels the job that reads the answer:
job = scope.launch { api.ask(question).collect { answer += it } }
job?.cancel()
```

```dart
// Flutter
class SendButton extends StatelessWidget {
  const SendButton({super.key, required this.answering, required this.canSend, required this.onPressed});
  final bool answering, canSend;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) => SizedBox.square(
    dimension: 48,
    child: Stack(alignment: Alignment.center, children: [
      if (answering) const Positioned.fill(child: Padding(
        padding: EdgeInsets.all(1), child: CircularProgressIndicator(strokeWidth: 2))),
      IconButton.filled(
        tooltip: answering ? 'Stop' : 'Send',
        onPressed: answering || canSend ? onPressed : null,
        icon: AnimatedSwitcher(
          duration: const Duration(milliseconds: 200),
          child: Icon(answering ? Icons.stop : Icons.arrow_upward, key: ValueKey(answering)),
        ),
      ),
    ]),
  );
}

// Stopping cancels the subscription that reads the answer:
answer = api.ask(question).listen((words) => setState(() => reply += words));
answer?.cancel();
```

In all three, ignore a press that comes less than half a second after Send, and close the connection when you cancel, so the server can stop too.

## Touch and tablet notes

- **Zoom:** the 16px rule is about iOS Safari and web views on iPhone and iPad. Native text fields don't zoom, but keep body-size text (17 pt iOS, 16 sp Android) so fields stay readable.
- **Touch targets:** fields at least 44 pt (iOS) or 48 dp (Android) tall, and tapping the label should focus the field (it does on the web with `for`/`id`).
- **Keyboard covering fields:** on phones the keyboard can hide the focused field and its error. Scroll the field into view on focus; use the Next/Return key (`enterkeyhint="next"`, `ImeAction.Next`, `TextInputAction.next`) to move between fields.
- **Text size settings:** labels and errors must wrap, not clip, at the largest Dynamic Type and font scale settings; don't give fields a fixed height, use a minimum.
- **Focus ring on touch:** a tapped field shows the ring too, which is right; it tells people which field the keyboard is typing into.
- **Errors for screen readers:** VoiceOver and TalkBack read the label, value and the described-by error; make sure the error appears in the accessibility tree (Compose `supportingText` and Flutter `errorText` do this).
- **Tablets:** in landscape, keep fields at a readable width (about 360 to 480 px) rather than stretching them across the screen; two short fields (first and last name) can sit side by side.
- **Search on a phone:** keep it in one place on every screen. If there's only room for an icon, tapping it should open the box with the keyboard already up.
- **Prompt box on a phone:** leave room for at least two lines of the conversation above the box while the keyboard is up. If there isn't any, as in landscape, stop growing at three lines.
- **Prompt box on a tablet:** keep it about 640 to 720 px wide and centred under the conversation. With a keyboard attached, Return sends, as on a computer.
