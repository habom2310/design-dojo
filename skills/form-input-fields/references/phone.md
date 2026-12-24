# Form input fields: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Shared setup

The same six rules with the platform's own text field. The search box is further down.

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

## Touch and tablet notes

- **Zoom:** the 16px rule is about iOS Safari and web views on iPhone and iPad. Native text fields don't zoom, but keep body-size text (17 pt iOS, 16 sp Android) so fields stay readable.
- **Touch targets:** fields at least 44 pt (iOS) or 48 dp (Android) tall, and tapping the label should focus the field (it does on the web with `for`/`id`).
- **Keyboard covering fields:** on phones the keyboard can hide the focused field and its error. Scroll the field into view on focus; use the Next/Return key (`enterkeyhint="next"`, `ImeAction.Next`, `TextInputAction.next`) to move between fields.
- **Text size settings:** labels and errors must wrap, not clip, at the largest Dynamic Type and font scale settings; don't give fields a fixed height, use a minimum.
- **Focus ring on touch:** a tapped field shows the ring too, which is right; it tells people which field the keyboard is typing into.
- **Errors for screen readers:** VoiceOver and TalkBack read the label, value and the described-by error; make sure the error appears in the accessibility tree (Compose `supportingText` and Flutter `errorText` do this).
- **Tablets:** in landscape, keep fields at a readable width (about 360 to 480 px) rather than stretching them across the screen; two short fields (first and last name) can sit side by side.
- **Search on a phone:** keep it in one place on every screen. If there's only room for an icon, tapping it should open the box with the keyboard already up.
