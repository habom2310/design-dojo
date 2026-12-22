/* dark-mode-and-theming: lighter means closer, elevated sheets, iOS layers, whole-site theme */
{
const { $, $$ } = DD;

DD.skill({
  slug: 'dark-mode-and-theming',
  name: 'Dark mode and theming',
  group: 'Colour',
  tagline: 'Lighter means closer.',
  blurb: 'A dark theme is not the light theme flipped. Shadows barely show on dark, so depth comes from lightness: page darkest, cards a step lighter, pop-ups lightest, and anything opened on top moves the whole stack up.',
  css: `
  .dm-box { width: 100%; max-width: 340px; border-radius: 20px; padding: 14px; display: grid; gap: 10px; background: var(--s0); color: var(--t); transition: background 250ms, color 250ms; position: relative; overflow: hidden; min-height: 230px; }
  .dm-box { --s0: oklch(18% 0.005 270); --s1: oklch(22% 0.006 270); --s2: oklch(26% 0.007 270); --s3: oklch(30% 0.008 270); --t: oklch(95% 0.005 270); --t2: oklch(72% 0.01 270); --bd: rgb(255 255 255 / 0.1); --sh1: none; --sh3: 0 12px 32px rgb(0 0 0 / 0.5); }
  .dm-box[data-mode=light] { --s0: oklch(96.5% 0.004 270); --s1: oklch(100% 0 0); --s2: oklch(100% 0 0); --s3: oklch(100% 0 0); --t: oklch(20% 0.02 270); --t2: oklch(48% 0.015 270); --bd: rgb(0 0 0 / 0.08); --sh1: 0 1px 2px rgb(0 0 0 / 0.06); --sh3: 0 12px 32px rgb(0 0 0 / 0.14); }
  .dm-box[data-mode=flat] { --s0: oklch(18% 0.005 270); --s1: oklch(18% 0.005 270); --s2: oklch(18% 0.005 270); --s3: oklch(18% 0.005 270); --sh3: 0 12px 32px rgb(0 0 0 / 0.14); --bd: rgb(255 255 255 / 0.04); }
  .dm-box h5 { margin: 0; font-size: 18px; }
  .dm-card { background: var(--s1); border: 1px solid var(--bd); box-shadow: var(--sh1); border-radius: 14px; padding: 12px; font-size: 14px; display: flex; justify-content: space-between; transition: background 250ms; }
  .dm-card span:last-child { color: var(--t2); }
  .dm-pop { position: absolute; right: 14px; top: 46px; width: 160px; background: var(--s3); box-shadow: var(--sh3); border: 1px solid var(--bd); border-radius: 12px; padding: 6px; font-size: 14px; display: grid; transition: background 250ms; }
  .dm-pop span { padding: 8px 10px; border-radius: 8px; } .dm-pop span:first-child { background: var(--s2); }
  .dm-sheet { position: absolute; inset: auto 0 0 0; height: 70%; border-radius: 20px 20px 0 0; background: var(--s0); padding: 14px; display: grid; align-content: start; gap: 8px; box-shadow: 0 -10px 30px rgb(0 0 0 / .5);
    translate: 0 105%; transition: translate 400ms var(--ease-out); }
  .dm-sheet[data-open] { translate: 0 0; }
  .dm-sheet::before { content: ""; justify-self: center; width: 36px; height: 5px; border-radius: 3px; background: var(--bd); margin-bottom: 4px; }
  .dm-box[data-elev=on] .dm-sheet { --s0: oklch(26% 0.007 270); --s1: oklch(30% 0.008 270); --s2: oklch(34% 0.009 270); }
  :root[data-view=web] .dm-box { max-width: 460px; }
  :root[data-view=web] .dm-sheet { inset: 0; margin: auto; width: 72%; height: max-content; border: 1px solid var(--bd); border-radius: 18px; box-shadow: 0 24px 60px rgb(0 0 0 / .6); translate: 0 10px; opacity: 0; visibility: hidden; transition: translate 250ms var(--ease-out), opacity 200ms, visibility 200ms; }
  :root[data-view=web] .dm-sheet[data-open] { translate: 0 0; opacity: 1; visibility: visible; }
  :root[data-view=web] .dm-sheet::before { display: none; }
  .dm-sheet .field { background: var(--s2); border-radius: 10px; padding: 10px; font-size: 13px; color: var(--t2); }
  .dm-ios { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; max-width: 340px; font-size: 12px; }
  .dm-ios > b { font-size: 11px; color: var(--ink-2); text-align: center; font-weight: 600; }
  .dm-ios .col { border-radius: 14px; padding: 8px; display: grid; gap: 6px; background: var(--a); }
  .dm-ios .col div { border-radius: 9px; padding: 8px 6px; background: var(--b); color: var(--fg); display: grid; gap: 5px; }
  .dm-ios .col div div { background: var(--c); }
  .dm-ios code { font: 600 10px/1 var(--mono); }
  .dm-site { display: grid; gap: 10px; justify-items: center; text-align: center; }
  .dm-site p { margin: 0; font-size: 14px; color: var(--ink-2); max-width: 30ch; }
  `,
  demos: [
    {
      key: 'lighter-is-closer', f: 'colour',
      t: 'Lighter means closer',
      n: 'In the dark theme the page is darkest, cards a step lighter (about <b>4% L</b>) and the menu lightest. Flip to "Inverted" and every layer is the same dark, so the menu floats nowhere.',
      h: `<div class="stack-v"><div class="dm-box" data-mode="dark"><h5>Accounts</h5><div class="dm-card"><span>Everyday</span><span>£1,240</span></div><div class="dm-card"><span>Savings</span><span>£8,600</span></div><div class="dm-card"><span>Joint</span><span>£312</span></div><div class="dm-pop"><span>Move money</span><span>Statements</span><span>Rename</span></div></div><span class="seg-slot"></span></div>`,
      i(el) { const b = $(el, '.dm-box'); $(el, '.seg-slot').replaceWith(DD.seg([['dark', 'Dark, by lightness'], ['flat', 'Inverted'], ['light', 'Light']], 'dark', v => b.dataset.mode = v, 'Theme')); },
    },
    {
      key: 'stacked-sheet', f: 'colour',
      t: 'A sheet moves the whole stack up',
      n: 'When a sheet opens in dark mode, its own background, cards and fields all <b>switch to the elevated set</b>, one step lighter than the screen behind. Turn elevation off and the sheet blends into the page.',
      h: `<div class="stack-v"><div class="dm-box" data-mode="dark" data-elev="on"><h5>Settings</h5><div class="dm-card"><span>Wi-Fi</span><span>Home</span></div><div class="dm-card"><span>Bluetooth</span><span>On</span></div><div class="dm-card"><span>Software update</span><span>1</span></div><div class="dm-sheet" data-elevated><b>Software update</b><div class="dm-card"><span>Version 18.2</span><span>1.2 GB</span></div><div class="field">Install tonight</div></div></div><div class="ctl-row"><button class="btn small" type="button">Open sheet</button><span class="seg-slot"></span></div></div>`,
      i(el) {
        const b = $(el, '.dm-box'), sh = $(el, '.dm-sheet'), btn = $(el, '.btn');
        btn.onclick = () => { const o = !sh.hasAttribute('data-open'); sh.toggleAttribute('data-open', o); btn.textContent = o ? 'Close sheet' : 'Open sheet'; };
        $(el, '.seg-slot').replaceWith(DD.seg([['on', 'Elevated'], ['off', 'Base']], 'on', v => b.dataset.elev = v, 'Sheet tokens'));
      },
    },
    {
      key: 'apple-backgrounds', f: 'colour',
      t: 'Apple\'s background layers',
      n: 'Background, grouped content, and content inside it. Dark base steps from black to <b>#1C1C1E</b> to <b>#2C2C2E</b>; elevated starts a step higher.',
      h: `<div class="dm-ios"><b>Light</b><b>Dark base</b><b>Dark elevated</b>${[['#FFFFFF', '#F2F2F7', '#FFFFFF', '#000'], ['#000000', '#1C1C1E', '#2C2C2E', '#fff'], ['#1C1C1E', '#2C2C2E', '#3A3A3C', '#fff']].map(([a, b, c, fg]) => `<div class="col" style="--a:${a};--b:${b};--c:${c};--fg:${fg};border:1px solid var(--line)"><code style="color:${fg}">${a}</code><div><code>${b}</code><div><code>${c}</code></div></div></div>`).join('')}</div>`,
      i() {},
    },
    {
      key: 'theme-switch', f: 'colour',
      t: 'Try this whole site in either theme',
      n: 'The demo site uses the same rule: its page, cards and menus are separate tokens with <code>light-dark()</code>, not one theme inverted. Switch it here; "System" follows your phone.',
      h: `<div class="dm-site"><span class="seg-slot"></span><p>Every grey on this site is tinted with one hue, and the cards get lighter in the dark theme.</p></div>`,
      i(el) {
        const cur = document.documentElement.dataset.theme || 'system';
        $(el, '.seg-slot').replaceWith(DD.seg([['system', 'System'], ['light', 'Light'], ['dark', 'Dark']], cur, v => {
          if (v === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v;
          try { localStorage.setItem('dd-theme', v); } catch (e) {}
        }, 'Site theme'));
      },
    },
  ],
});
}
