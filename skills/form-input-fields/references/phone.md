# Form input fields: phone and tablet

SwiftUI, Jetpack Compose and Flutter for the patterns in [SKILL.md](../SKILL.md), under the same headings, then what changes on touch screens and tablets. A pattern with no code here works the same way as on the web, or the system control already does it.

## Shared setup

The same six rules with the platform's own text field.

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

## Touch and tablet notes

- **Zoom:** the 16px rule is about iOS Safari and web views on iPhone and iPad. Native text fields don't zoom, but keep body-size text (17 pt iOS, 16 sp Android) so fields stay readable.
- **Touch targets:** fields at least 44 pt (iOS) or 48 dp (Android) tall, and tapping the label should focus the field (it does on the web with `for`/`id`).
- **Keyboard covering fields:** on phones the keyboard can hide the focused field and its error. Scroll the field into view on focus; use the Next/Return key (`enterkeyhint="next"`, `ImeAction.Next`, `TextInputAction.next`) to move between fields.
- **Text size settings:** labels and errors must wrap, not clip, at the largest Dynamic Type and font scale settings; don't give fields a fixed height, use a minimum.
- **Focus ring on touch:** a tapped field shows the ring too, which is right; it tells people which field the keyboard is typing into.
- **Errors for screen readers:** VoiceOver and TalkBack read the label, value and the described-by error; make sure the error appears in the accessibility tree (Compose `supportingText` and Flutter `errorText` do this).
- **Tablets:** in landscape, keep fields at a readable width (about 360 to 480 px) rather than stretching them across the screen; two short fields (first and last name) can sit side by side.
