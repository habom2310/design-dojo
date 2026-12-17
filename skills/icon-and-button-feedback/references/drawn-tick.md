# Drawn success tick: native code

Native versions of the drawn tick in `icon-and-button-feedback` (circle in about 280 ms ease-in-out, then the tick in about 190 ms ease-out). The web version is in `SKILL.md`.

```swift
// SwiftUI
struct TickShape: Shape {
  func path(in r: CGRect) -> Path {
    var p = Path()
    p.move(to: CGPoint(x: r.width * 0.29, y: r.height * 0.52))
    p.addLine(to: CGPoint(x: r.width * 0.42, y: r.height * 0.65))
    p.addLine(to: CGPoint(x: r.width * 0.71, y: r.height * 0.35))
    return p
  }
}
struct SuccessTick: View {
  @State private var circle: CGFloat = 0
  @State private var tick: CGFloat = 0
  var body: some View {
    let style = StrokeStyle(lineWidth: 3, lineCap: .round, lineJoin: .round)
    ZStack {
      Circle().trim(from: 0, to: circle).stroke(.green, style: style).rotationEffect(.degrees(-90))
      TickShape().trim(from: 0, to: tick).stroke(.green, style: style)
    }
    .frame(width: 52, height: 52)
    .onAppear {
      withAnimation(.easeInOut(duration: 0.28)) { circle = 1 }
      withAnimation(.easeOut(duration: 0.19).delay(0.28)) { tick = 1 }
    }
    .sensoryFeedback(.success, trigger: tick == 1)   // iOS 17+
  }
}
```

```kotlin
// Jetpack Compose
@Composable
fun SuccessTick(color: Color) {
  val circle = remember { Animatable(0f) }
  val tick = remember { Animatable(0f) }
  LaunchedEffect(Unit) {
    circle.animateTo(1f, tween(280, easing = FastOutSlowInEasing))
    tick.animateTo(1f, tween(190, easing = LinearOutSlowInEasing))
  }
  Canvas(Modifier.size(52.dp)) {
    val stroke = Stroke(width = 3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
    inset(stroke.width / 2) {
      drawArc(color, startAngle = -90f, sweepAngle = 360f * circle.value, useCenter = false, style = stroke)
    }
    val path = Path().apply {
      moveTo(size.width * 0.29f, size.height * 0.52f)
      lineTo(size.width * 0.42f, size.height * 0.65f)
      lineTo(size.width * 0.71f, size.height * 0.35f)
    }
    val measure = PathMeasure().apply { setPath(path, false) }
    val part = Path().also { measure.getSegment(0f, measure.length * tick.value, it, true) }
    drawPath(part, color, style = stroke)
  }
}
```

In Flutter, draw both with a `CustomPainter` and `PathMetric.extractPath(0, length * t)`, driven by one `AnimationController` of 470 ms with two `Interval`s (0–0.6 for the circle, 0.6–1.0 for the tick).
