/* gesture-and-drag-motion: follow the finger, resist, reorder, swipe, glide */
{
const { $, $$, reduce, toast, icon } = DD;

const DECEL = 0.998, C = 0.55;
const rubberBand = (over, d) => Math.sign(over) * (1 - 1 / ((Math.abs(over) * C) / d + 1)) * d;
const unRubberBand = (shown, d) => Math.sign(shown) * (d / C) * (Math.abs(shown) / (d - Math.abs(shown)));

function makeThrowable(viewport, track) {
  let x = 0, raf = 0;
  const bounds = () => ({ min: Math.min(0, viewport.clientWidth - track.scrollWidth), max: 0 });
  const render = () => { track.style.translate = `${x}px 0`; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  function springTo(target, v = 0, { stiffness = 250, ratio = 1 } = {}) {
    stop();
    if (reduce()) { x = target; render(); return; }
    const damping = ratio * 2 * Math.sqrt(stiffness);
    let vel = v * 1000, last = performance.now();
    const step = now => {
      const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
      vel += (-stiffness * (x - target) - damping * vel) * dt; x += vel * dt;
      if (Math.abs(vel) < 1 && Math.abs(x - target) < 0.1) { x = target; render(); raf = 0; return; }
      render(); raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function glide(v) {
    stop();
    const { min, max } = bounds();
    if (reduce()) { x = Math.min(max, Math.max(min, x + (v * DECEL) / (1 - DECEL))); render(); return; }
    let last = performance.now();
    const step = now => {
      const dt = now - last; last = now;
      x += v * dt; v *= DECEL ** dt;
      if (x > max || x < min) return springTo(x > max ? max : min, v);
      render(); raf = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  }
  let dragging = false, moved = false, downX = 0, startRaw = 0, samples = [];
  viewport.addEventListener('pointerdown', e => {
    stop(); dragging = true; moved = false; viewport.setPointerCapture(e.pointerId);
    const { min, max } = bounds(), d = viewport.clientWidth;
    startRaw = x > max ? max + unRubberBand(x - max, d) : x < min ? min + unRubberBand(x - min, d) : x;
    downX = e.clientX; samples = [{ x: e.clientX, t: e.timeStamp }];
  });
  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (Math.abs(e.clientX - downX) > 5) moved = true;
    const { min, max } = bounds(), d = viewport.clientWidth, raw = startRaw + (e.clientX - downX);
    x = raw > max ? max + rubberBand(raw - max, d) : raw < min ? min + rubberBand(raw - min, d) : raw;
    render(); samples.push({ x: e.clientX, t: e.timeStamp });
  });
  const release = e => {
    if (!dragging) return; dragging = false;
    const recent = samples.filter(s => e.timeStamp - s.t <= 100), a = recent[0], b = recent[recent.length - 1];
    const v = recent.length > 1 && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;
    const { min, max } = bounds();
    if (x > max || x < min) springTo(x > max ? max : min, v); else glide(v);
  };
  viewport.addEventListener('pointerup', release); viewport.addEventListener('pointercancel', release);
  viewport.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  return { stepBy(dir) { const { min, max } = bounds(); springTo(Math.min(max, Math.max(min, x - dir * viewport.clientWidth * 0.8)), 0, { ratio: 0.8 }); } };
}

DD.skill({
  slug: 'gesture-and-drag-motion',
  name: 'Gesture and drag motion',
  group: 'Touch and gestures',
  tagline: 'Follow the finger 1:1, resist at the edges, glide after a flick.',
  blurb: 'Drags that track the finger exactly while it is down, rubber bands that stretch less the further you pull, momentum that glides about 500 times the flick speed, and rows that lift to make room. Best tried on a phone.',
  css: `
  .gd-slider { position: relative; width: 100%; max-width: 300px; height: 44px; touch-action: none; container-type: inline-size; }
  .gd-slider .rail { position: absolute; left: 0; right: 0; top: 19px; height: 6px; border-radius: 3px; background: var(--surface); }
  .gd-slider .fill { position: absolute; left: 0; top: 19px; height: 6px; border-radius: 3px; background: var(--accent); width: calc(var(--p) * 100%); }
  .gd-slider .knob { position: absolute; top: 8px; left: -14px; width: 28px; height: 28px; border-radius: 50%; background: white; box-shadow: 0 2px 8px rgb(0 0 0 / .25); translate: calc(var(--p) * 100cqw) 0; cursor: grab; touch-action: none; }
  .gd-slider .fill, .gd-slider .knob { transition: translate 200ms var(--ease-out), width 200ms var(--ease-out); }
  .gd-slider.is-dragging .knob, .gd-slider.is-dragging .fill { transition: none; }
  .gd-slider.laggy.is-dragging .knob, .gd-slider.laggy.is-dragging .fill { transition: translate 200ms var(--ease-out), width 200ms var(--ease-out); }
  .gd-val { font-size: 32px; font-weight: 650; font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
  .ptr { position: relative; width: 100%; max-width: 300px; height: 280px; overflow-y: auto; overscroll-behavior-y: contain; border-radius: 22px; background: var(--surface); --pull: 0px; user-select: none; }
  .ptr-list { translate: 0 var(--pull); list-style: none; margin: 0; padding: 10px; display: grid; gap: 8px; }
  .ptr-list li { background: var(--surface-2); border-radius: 12px; padding: 12px 14px; font-size: 14px; display: flex; gap: 10px; align-items: center; }
  .ptr-list li i { width: 30px; height: 30px; border-radius: 50%; background: var(--c); flex: none; }
  .ptr-spinner { position: absolute; top: 14px; left: 50%; width: 22px; height: 22px; margin-left: -11px; border: 2.5px solid var(--accent); border-right-color: transparent; border-radius: 50%; opacity: calc(var(--progress, 0)); rotate: calc(var(--progress, 0) * 270deg); }
  .ptr.is-releasing .ptr-list { transition: translate 400ms var(--ease-out); }
  .ptr.is-refreshing .ptr-spinner { opacity: 1; animation: ptr-spin 700ms linear infinite; }
  @keyframes ptr-spin { to { rotate: 360deg; } }
  .sortable { list-style: none; margin: 0; padding: 0; width: 100%; max-width: 320px; display: grid; gap: 6px; }
  .sortable li { position: relative; background: var(--surface); border-radius: 12px; display: flex; align-items: center; gap: 4px; padding-right: 4px; font-size: 15px; font-weight: 500; transition: translate 200ms var(--ease-out); }
  .sortable li.is-lifted { z-index: 2; scale: 1.05; box-shadow: 0 12px 32px rgb(0 0 0 / 0.18); background: var(--surface-3); transition: scale 200ms var(--ease-spring), box-shadow 200ms; }
  .sortable li.is-settling { transition: translate 200ms var(--ease-out), scale 200ms, box-shadow 200ms; }
  .sortable.no-anim li { transition: none !important; }
  .sortable li span.name { flex: 1; }
  .drag-handle { touch-action: none; cursor: grab; min-width: 44px; min-height: 44px; border: 0; background: none; color: var(--ink-2); display: grid; place-items: center; }
  .move-buttons button { min-width: 32px; min-height: 36px; border: 0; background: none; color: var(--ink-2); font-size: 16px; cursor: pointer; border-radius: 8px; }
  .move-buttons button:hover { background: var(--surface-2); }
  .sw-deck { position: relative; width: 230px; height: 260px; }
  .swipe-card { position: absolute; inset: 0; border-radius: 22px; touch-action: pan-y; transform-origin: 50% 100%; user-select: none; cursor: grab;
    background: var(--c); color: white; padding: 20px; display: grid; align-content: end; box-shadow: 0 10px 30px rgb(0 0 0 / .18); }
  .swipe-card b { font-size: 22px; letter-spacing: -0.02em; } .swipe-card span { font-size: 14px; opacity: .85; }
  .sw-empty { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; color: var(--ink-2); font-size: 14px; }
  .throw-viewport { overflow: hidden; touch-action: pan-y; cursor: grab; user-select: none; width: 100%; border-radius: 16px; }
  .throw-viewport:active { cursor: grabbing; }
  .throw-track { display: flex; gap: 12px; width: max-content; will-change: translate; }
  .throw-track .tcard { width: 150px; height: 180px; border-radius: 18px; background: var(--c); color: white; padding: 14px; display: grid; align-content: end; font-weight: 600; text-decoration: none; }
  .throw-buttons { display: flex; gap: 8px; justify-content: center; margin-top: 12px; }
  .throw-buttons button { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--surface); font-size: 22px; cursor: pointer; }
  .rb { width: 100%; display: grid; gap: 10px; }
  .rb-bars { display: grid; gap: 6px; }
  .rb-row { display: grid; grid-template-columns: 70px 1fr 54px; gap: 8px; align-items: center; font-size: 13px; color: var(--ink-2); }
  .rb-row div { height: 14px; border-radius: 7px; background: var(--ink-2); width: var(--w); }
  .rb-row.on div { background: var(--accent); }
  .rb-row span:last-child { text-align: right; font-variant-numeric: tabular-nums; }
  @media (prefers-reduced-motion: reduce) { .ptr.is-releasing .ptr-list { transition-duration: 0ms; } .ptr.is-refreshing .ptr-spinner { animation: none; } .sortable li, .sortable li.is-lifted, .sortable li.is-settling { transition: none; scale: 1; } }`,
  demos: [
    {
      key: 'direct-drag', f: 'gestures',
      t: 'Follow the finger 1:1 while it\'s held',
      n: 'While you hold the knob, its transition is <b>off</b> so it stays glued under your finger. The 200 ms ease-out only runs for taps and release. Switch to the laggy version to feel the difference.',
      h: `<div class="stack-v"><span class="gd-val">50</span><div class="gd-slider" style="--p:.5"><span class="rail"></span><span class="fill"></span><span class="knob" role="slider" tabindex="0" aria-label="Volume" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></span></div><span class="seg-slot"></span></div>`,
      i(el) {
        const slider = $(el, '.gd-slider'), knob = $(el, '.knob'), val = $(el, '.gd-val');
        const set = p => { p = Math.max(0, Math.min(1, p)); slider.style.setProperty('--p', p); const n = Math.round(p * 100); val.textContent = n; knob.setAttribute('aria-valuenow', n); };
        const at = e => { const r = slider.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
        slider.addEventListener('pointerdown', e => { slider.setPointerCapture(e.pointerId); slider.classList.add('is-dragging'); set(at(e)); });
        slider.addEventListener('pointermove', e => { if (slider.classList.contains('is-dragging')) set(at(e)); });
        const up = () => slider.classList.remove('is-dragging');
        slider.addEventListener('pointerup', up); slider.addEventListener('pointercancel', up);
        knob.addEventListener('keydown', e => { const d = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (d) { e.preventDefault(); set((+knob.getAttribute('aria-valuenow') + d) / 100); } });
        $(el, '.seg-slot').replaceWith(DD.seg([['tight', '1:1 while held'], ['laggy', 'Eased while held']], 'tight', v => slider.classList.toggle('laggy', v === 'laggy')));
      },
    },
    {
      key: 'pull-to-refresh', f: 'gestures', views: ['phone'],
      t: 'Pull to refresh that resists',
      n: 'The list moves only <b>35%</b> of your pull, so it feels heavy, and the spinner turns as you pull. Past 64 px it refreshes and rests at 48 px. Pull down from the top of the feed.',
      h: `<div class="ptr"><div class="ptr-spinner" aria-hidden="true"></div><ul class="ptr-list"></ul><p class="vh" role="status" aria-live="polite"></p></div>`,
      i(el) {
        const feed = $(el, '.ptr'), list = $(el, '.ptr-list'), status = $(el, '[role=status]');
        const names = ['Maya', 'Leo', 'Ana', 'Kofi', 'Iris', 'Tom', 'Noor', 'Ben'], msgs = ['shared a board', 'left a comment', 'liked your shot', 'started following you', 'mentioned you'];
        const hues = [30, 150, 250, 80, 330, 200];
        const row = i => `<li><i style="--c:oklch(70% .12 ${hues[i % 6]})"></i><span><b>${names[i % 8]}</b> ${msgs[i % 5]}</span></li>`;
        let n = 0; list.innerHTML = Array.from({ length: 6 }, () => row(n++)).join('');
        const RESIST = 0.35, TRIGGER = 64, HOLD = 48;
        let startY = null, pull = 0, busy = false;
        const set = px => { pull = px; feed.style.setProperty('--pull', px + 'px'); feed.style.setProperty('--progress', Math.min(px / TRIGGER, 1)); };
        const start = y => { if (busy || feed.scrollTop > 0) return; startY = y; feed.classList.remove('is-releasing'); };
        const move = (y, e) => { if (startY === null) return; const dy = y - startY; if (dy <= 0) { set(0); return; } e.preventDefault(); set(dy * RESIST); };
        const end = async () => {
          if (startY === null) return; startY = null; feed.classList.add('is-releasing');
          if (pull >= TRIGGER) {
            busy = true; set(HOLD); feed.classList.add('is-refreshing'); status.textContent = 'Refreshing';
            await DD.wait(1100);
            list.insertAdjacentHTML('afterbegin', row(n++)); status.textContent = 'Updated';
            feed.classList.remove('is-refreshing'); busy = false;
          }
          set(0);
        };
        feed.addEventListener('touchstart', e => start(e.touches[0].clientY), { passive: true });
        feed.addEventListener('touchmove', e => move(e.touches[0].clientY, e), { passive: false });
        feed.addEventListener('touchend', end);
        feed.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { start(e.clientY); feed.setPointerCapture(e.pointerId); } });
        feed.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') move(e.clientY, e); });
        feed.addEventListener('pointerup', e => { if (e.pointerType === 'mouse') end(); });
      },
    },
    {
      key: 'drag-reorder', f: 'gestures',
      t: 'Drag to reorder: lift, then make room',
      n: 'Grab a handle: the row lifts to <b>105%</b> with a shadow and the others slide aside to make a gap. The arrow buttons do the same job without dragging.',
      h: `<ul class="sortable" aria-label="Playlist">${['Blue in Green', 'Teardrop', 'Avril 14th', 'Holocene', 'Re: Stacks'].map(t => `<li><button class="drag-handle" type="button" aria-label="Reorder ${t}">${icon.grip}</button><span class="name">${t}</span><span class="move-buttons"><button type="button" data-move="-1" aria-label="Move ${t} up">↑</button><button type="button" data-move="1" aria-label="Move ${t} down">↓</button></span></li>`).join('')}</ul><p class="vh" role="status" aria-live="polite"></p>`,
      i(el) {
        const list = $(el, '.sortable'), status = $(el, '[role=status]');
        list.addEventListener('pointerdown', e => {
          const handle = e.target.closest('.drag-handle'); if (!handle) return;
          const item = handle.closest('li'), items = [...list.children], from = items.indexOf(item);
          const r = items.map(x => x.getBoundingClientRect()), slot = items.length > 1 ? r[1].top - r[0].top : r[0].height, startY = e.clientY;
          let to = from;
          handle.setPointerCapture(e.pointerId); item.classList.add('is-lifted'); navigator.vibrate?.(10);
          const move = ev => {
            const dy = ev.clientY - startY; item.style.translate = `0 ${dy}px`;
            to = Math.max(0, Math.min(items.length - 1, from + Math.round(dy / slot)));
            items.forEach((x, i) => { if (x === item) return; let s = 0; if (from < to && i > from && i <= to) s = -slot; if (from > to && i < from && i >= to) s = slot; x.style.translate = s ? `0 ${s}px` : ''; });
          };
          const drop = () => {
            handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', drop); handle.removeEventListener('pointercancel', drop);
            item.classList.add('is-settling'); item.classList.remove('is-lifted'); item.style.translate = `0 ${(to - from) * slot}px`;
            setTimeout(() => {
              list.classList.add('no-anim'); items.forEach(x => { x.style.translate = ''; }); item.classList.remove('is-settling');
              list.insertBefore(item, list.children[to >= from ? to + 1 : to] ?? null); void list.offsetWidth; list.classList.remove('no-anim');
              if (to !== from) status.textContent = `Moved to position ${to + 1} of ${items.length}`;
            }, 200);
          };
          handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', drop); handle.addEventListener('pointercancel', drop);
        });
        list.addEventListener('click', e => {
          const btn = e.target.closest('[data-move]'); if (!btn) return;
          const item = btn.closest('li'), from = [...list.children].indexOf(item), to = from + Number(btn.dataset.move);
          if (to < 0 || to >= list.children.length) return;
          const first = item.getBoundingClientRect().top;
          list.insertBefore(item, Number(btn.dataset.move) > 0 ? item.nextElementSibling.nextElementSibling : item.previousElementSibling);
          item.animate([{ translate: `0 ${first - item.getBoundingClientRect().top}px` }, { translate: '0 0' }], { duration: 200, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
          btn.focus(); status.textContent = `Moved to position ${to + 1} of ${list.children.length}`;
        });
      },
    },
    {
      key: 'swipe-cards', f: 'gestures',
      t: 'Swipe-away cards',
      n: 'The card follows your drag and <b>tilts up to 12°</b> around its bottom edge. Let go past 35% of its width, or flick fast, and it flies off; otherwise it springs back.',
      h: `<div class="stack-v"><div class="sw-deck"><div class="sw-empty">All caught up<br>Tap reset to deal again</div></div><button class="btn quiet small" type="button">Reset</button></div>`,
      i(el) {
        const deck = $(el, '.sw-deck');
        const data = [['Lisbon', '3 nights · from £240', 30], ['Kyoto', '5 nights · from £610', 330], ['Oslo', '2 nights · from £190', 230], ['Mexico City', '4 nights · from £420', 80]];
        function swipeable(card, maxTilt = 12) {
          let startX = 0, dx = 0, lastX = 0, lastT = 0, speed = 0, dragging = false;
          card.addEventListener('pointerdown', e => { dragging = true; startX = lastX = e.clientX; lastT = e.timeStamp; dx = 0; speed = 0; card.setPointerCapture(e.pointerId); card.style.transition = 'none'; });
          card.addEventListener('pointermove', e => {
            if (!dragging) return; dx = e.clientX - startX; speed = (e.clientX - lastX) / Math.max(e.timeStamp - lastT, 1); lastX = e.clientX; lastT = e.timeStamp;
            const tilt = reduce() ? 0 : Math.max(-1, Math.min(1, dx / card.offsetWidth)) * maxTilt;
            card.style.transform = `translateX(${dx}px) rotate(${tilt}deg)`;
          });
          const release = () => {
            if (!dragging) return; dragging = false; const w = card.offsetWidth;
            if (Math.abs(dx) > w * 0.35 || Math.abs(speed) > 0.5) {
              const dir = Math.sign(dx || speed);
              card.style.transition = 'transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 250ms';
              card.style.transform = `translateX(${dir * w * 1.5}px) rotate(${reduce() ? 0 : dir * maxTilt}deg)`; card.style.opacity = '0';
              card.addEventListener('transitionend', () => card.remove(), { once: true });
            } else { card.style.transition = 'transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)'; card.style.transform = ''; }
          };
          card.addEventListener('pointerup', release); card.addEventListener('pointercancel', release);
        }
        const deal = () => {
          $$(deck, '.swipe-card').forEach(c => c.remove());
          data.forEach(([t, s, h]) => { const c = document.createElement('div'); c.className = 'swipe-card'; c.style.setProperty('--c', `linear-gradient(160deg in oklch, oklch(70% .13 ${h}), oklch(45% .14 ${h + 30}))`); c.style.background = 'var(--c)'; c.innerHTML = `<b>${t}</b><span>${s}</span>`; deck.appendChild(c); swipeable(c); });
        };
        deal(); $(el, '.btn').onclick = deal;
      },
    },
    {
      wide: true,
      key: 'momentum-carousel', f: 'gestures',
      t: 'Momentum and rubber band carousel',
      n: 'Flick it: the strip keeps <b>99.8% of its speed every millisecond</b>, so a flick glides about 500 times its speed in pixels. Pull past an end and it stretches less the further you go, then springs back. Catch it mid-glide and it stops under your finger.',
      h: `<div style="width:100%"><div class="throw-viewport" role="region" aria-label="Featured"><div class="throw-track">${Array.from({ length: 10 }, (_, i) => `<a class="tcard" href="#gesture-and-drag-motion" onclick="return false" style="--c:linear-gradient(160deg in oklch, oklch(72% .13 ${i * 36}), oklch(48% .14 ${i * 36 + 40}))">Card ${i + 1}</a>`).join('')}</div></div>
        <div class="throw-buttons"><button type="button" data-step="-1" aria-label="Previous">‹</button><button type="button" data-step="1" aria-label="Next">›</button></div></div>`,
      i(el) {
        const c = makeThrowable($(el, '.throw-viewport'), $(el, '.throw-track'));
        $$(el, '[data-step]').forEach(b => b.onclick = () => c.stepBy(+b.dataset.step));
      },
    },
    {
      key: 'rubber-band', f: 'gestures',
      t: 'How far a rubber band stretches',
      n: 'The iOS curve with c = 0.55 on a 393 px wide phone. A 200 px pull moves the content <b>86 px</b>; three times that only gets to 179 px. Drag the pull distance.',
      h: `<div class="rb"><label class="lab" for="rb-in">Finger pulls past the edge: <b class="rb-o">200</b> px</label><input id="rb-in" type="range" min="0" max="800" value="200"><div class="rb-bars"><div class="rb-row"><span>Finger</span><div class="f"></div><span class="fv"></span></div><div class="rb-row on"><span>Content</span><div class="c"></div><span class="cv"></span></div></div></div>`,
      i(el) {
        const inp = $(el, 'input'), D = 393;
        const draw = () => { const o = +inp.value, s = rubberBand(o, D); $(el, '.rb-o').textContent = o; $(el, '.f').style.setProperty('--w', o / 8 + '%'); $(el, '.c').style.setProperty('--w', s / 8 + '%'); $(el, '.fv').textContent = o + ' px'; $(el, '.cv').textContent = Math.round(s) + ' px'; };
        inp.oninput = draw; draw();
      },
    },
  ],
});
}
