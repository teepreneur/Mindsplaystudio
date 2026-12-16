// On-screen controls for the browser demos on phones and tablets.
// The games only listen to the keyboard, mouse and gamepad, so each button here presses the game's own key for it:
// it sends the same keydown / keyup events a real keyboard would, and the game cannot tell the difference.
// Shown only on touch screens (a phone or tablet), or on any device with ?touch in the address, for testing.
// Each play page sets window.MP_DEMO.game before loading this file; the layout for each game is in LAYOUTS below.
(() => {
  const stage = document.getElementById('stage'), canvas = document.getElementById('unity');
  if (!stage || !canvas) return;
  const forced = /[?&]touch\b/.test(location.search);
  const touchDevice = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches);
  if (!forced && !touchDevice) return;
  const game = (window.MP_DEMO && MP_DEMO.game) || 'xed';

  // stick: the keys the left stick presses. look: a second stick (or turn buttons) for the camera.
  // buttons: big round action buttons, first one biggest. small: a row of small buttons along the top.
  // drag: true when dragging on the game itself already turns the camera.
  const WASD = ['KeyW', 'KeyA', 'KeyS', 'KeyD'], ARROWS = ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'];
  const LAYOUTS = {
    xed: { stick: WASD, look: { stick: ARROWS },
      buttons: [['Talk', 'KeyE'], ['Attack', 'KeyJ'], ['Jump', 'Space'], ['Run', 'ShiftLeft', 'hold'], ['Dash', 'KeyZ'], ['Shield', 'KeyX']],
      small: [['Helper', 'KeyG'], ['Hear again', 'KeyR'], ['Journal', 'Tab'], ['❚❚', 'KeyP']] },
    sworld: { stick: WASD,
      buttons: [['Attack', 'KeyJ'], ['Dodge', 'Space'], ['Acid / alkali', 'KeyQ'], ['Swap', 'KeyE']],
      small: [['❚❚', 'KeyP']] },
    graned: { stick: WASD,
      buttons: [['Drift', 'Space', 'hold'], ['Item', 'KeyE'], ['Double?', 'KeyQ']],
      small: [['1', 'Digit1'], ['2', 'Digit2'], ['3', 'Digit3'], ['❚❚', 'KeyP']] },
    inkbound: { stick: WASD, drag: true,
      buttons: [['Write', 'KeyE'], ['Jump', 'Space']],
      small: [['1', 'Digit1'], ['2', 'Digit2'], ['3', 'Digit3'], ['❚❚', 'Escape']] },
    brightside: { stick: WASD, look: { stick: ARROWS },
      buttons: [['Talk', 'KeyE'], ['Next', 'Space'], ['Run', 'ShiftLeft', 'hold'], ['Friend', 'Tab']],
      small: [['1', 'Digit1'], ['2', 'Digit2'], ['3', 'Digit3'], ['❚❚', 'Escape']] },
    lamplight: { stick: WASD, look: { turn: ['KeyQ', 'KeyR'] },
      buttons: [['Talk', 'KeyE'], ['Jump', 'Space'], ['Run', 'ShiftLeft', 'hold']],
      small: [['1', 'Digit1'], ['2', 'Digit2'], ['3', 'Digit3'], ['❚❚', 'KeyP']] },
  };
  const L = LAYOUTS[game] || LAYOUTS.xed;

  // ---- Pressing the game's keys. Several controls can hold the same key, so count the holds.
  const KEYS = { Space: [' ', 32], Enter: ['Enter', 13], Escape: ['Escape', 27], Tab: ['Tab', 9], ShiftLeft: ['Shift', 16],
    ArrowUp: ['ArrowUp', 38], ArrowDown: ['ArrowDown', 40], ArrowLeft: ['ArrowLeft', 37], ArrowRight: ['ArrowRight', 39] };
  const info = code => KEYS[code] || (code.startsWith('Key') ? [code.slice(3).toLowerCase(), code.charCodeAt(3)]
    : code.startsWith('Digit') ? [code.slice(5), code.charCodeAt(5)] : [code, 0]);
  function send(type, code) {
    const [key, kc] = info(code);
    const e = new KeyboardEvent(type, { key, code, bubbles: true, cancelable: true, shiftKey: code === 'ShiftLeft' && type === 'keydown' });
    // Browsers leave these two at 0 for made-up events, and the game reads them.
    Object.defineProperty(e, 'keyCode', { get: () => kc });
    Object.defineProperty(e, 'which', { get: () => kc });
    canvas.dispatchEvent(e);
  }
  const held = new Map();
  const down = code => { const n = held.get(code) || 0; held.set(code, n + 1); if (!n) send('keydown', code); };
  const up = code => { const n = held.get(code) || 0; if (!n) return; if (n === 1) { held.delete(code); send('keyup', code); } else held.set(code, n - 1); };
  // A tap: hold the key long enough for the game to see it (it checks once a frame).
  const tap = code => { down(code); setTimeout(() => up(code), 90); };
  function releaseAll() { for (const code of [...held.keys()]) { held.set(code, 1); up(code); } }
  addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });

  // ---- The layer
  const css = document.createElement('style');
  css.textContent = `
.mp-touch{position:absolute;inset:0;z-index:3;pointer-events:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.mp-touch[hidden]{display:none}
.mp-touch.quiet>:not(.mp-menu){display:none}
.mp-touch:not(.quiet) .mp-menu,.mp-touch.ended .mp-menu{display:none}
.mp-menu{position:absolute;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(4,40px);grid-template-rows:repeat(2,40px);gap:6px;opacity:.85}
.mp-menu .mp-btn{width:40px;height:40px;border-radius:12px;border-width:2px;font-size:15px;padding:0}
.mp-menu .ok{grid-column:4;grid-row:1/3;height:auto;background:rgba(255,200,61,.5)}
.stage:has(.mp-pop) .mp-touch{display:none}
.mp-touch *{pointer-events:auto;touch-action:none;-webkit-tap-highlight-color:transparent}
.mp-stick{position:absolute;bottom:max(14px,env(safe-area-inset-bottom));width:var(--s);height:var(--s);border-radius:50%;background:rgba(10,10,30,.28);border:3px solid rgba(255,255,255,.35)}
.mp-stick.left{left:max(14px,env(safe-area-inset-left))}
.mp-stick i{position:absolute;left:50%;top:50%;width:44%;height:44%;margin:-22% 0 0 -22%;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.8);transition:transform .08s;pointer-events:none}
.mp-btns{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(var(--cols),var(--b));gap:10px;direction:rtl;align-items:end}
.mp-btn{width:var(--b);height:var(--b);border-radius:50%;border:3px solid rgba(255,255,255,.55);background:rgba(10,10,30,.42);color:#fff;font:600 clamp(10px,1.6vw,14px)/1.05 Lexend,system-ui,sans-serif;padding:4px;display:grid;place-items:center;text-align:center;direction:ltr;text-shadow:0 1px 2px #000}
.mp-btn.big{background:rgba(255,200,61,.42);border-color:rgba(255,220,120,.9)}
.mp-btn.on{background:rgba(255,255,255,.55);color:#111;text-shadow:none}
.mp-top{position:absolute;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:8px}
.mp-top .mp-btn{width:auto;min-width:40px;height:36px;border-radius:12px;padding:0 10px;border-width:2px}
.mp-look{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:calc(var(--bh) + 26px)}
.mp-look .mp-stick{position:relative;bottom:auto;--s:var(--ls)}
.mp-turn{display:flex;gap:10px}
.mp-tilt{position:absolute;inset:0;z-index:6;display:none;place-content:center;justify-items:center;gap:18px;padding:24px;text-align:center;background:rgba(10,10,30,.9);color:#fff;font:600 18px/1.35 Lexend,system-ui,sans-serif}
.mp-tilt .mp-tilt-btn{background:none;border:2px solid rgba(255,255,255,.5);color:#DADAF5;border-radius:999px;padding:8px 16px;font:500 13px Lexend,system-ui,sans-serif}
.mp-phone{width:46px;height:78px;border:4px solid #fff;border-radius:10px;position:relative;animation:mp-tilt 2.4s ease-in-out infinite}
.mp-phone::after{content:'';position:absolute;left:50%;bottom:4px;width:10px;height:3px;margin-left:-5px;border-radius:2px;background:#fff}
.mp-phone.mini{width:22px;height:38px;border-width:3px;border-radius:6px;margin:0 auto}
.mp-phone.mini::after{width:6px;height:2px;margin-left:-3px;bottom:2px}
@keyframes mp-tilt{0%,15%{transform:rotate(0)}45%,80%{transform:rotate(-90deg)}100%{transform:rotate(0)}}
.mp-tilt-mini{display:none;color:var(--gold,#FFC83D);font:600 13px Lexend,system-ui,sans-serif}
.mp-tilt-mini .mp-phone{margin-bottom:6px}
@media (orientation:portrait){.stage.mp-running:not(.mp-upright) .mp-tilt{display:grid}.cover.loading .mp-tilt-mini{display:block}}
.stage.mp-max{position:fixed;inset:0;z-index:40;width:100vw;height:100vh;height:100dvh;max-height:none;aspect-ratio:auto;border:0;border-radius:0;margin:0}
body.mp-maxed{overflow:hidden}
.stage .full{z-index:4}
.stage.mp-max .full{top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));bottom:auto}`;
  document.head.append(css);

  const layer = document.createElement('div');
  layer.className = 'mp-touch'; layer.hidden = true;
  stage.append(layer);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  // Stop the touch reaching the game underneath or the page (no scrolling, zooming or long-press menus).
  layer.addEventListener('touchstart', e => { if (e.target !== layer) e.preventDefault(); }, { passive: false });
  layer.addEventListener('contextmenu', e => e.preventDefault());

  // A stick: drag from the centre; past a third of the way out it presses the key for that direction (8 ways).
  function stick(keys, cls) {
    const [upK, leftK, downK, rightK] = keys;
    const box = el('div', 'mp-stick ' + cls), knob = el('i');
    box.append(knob);
    let id = null, on = new Set();
    const set = want => { for (const k of on) if (!want.has(k)) up(k); for (const k of want) if (!on.has(k)) down(k); on = want; };
    const move = e => {
      const r = box.getBoundingClientRect(), R = r.width / 2;
      let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R;
      const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; }
      knob.style.transform = `translate(${x * 60}%, ${y * 60}%)`;
      const want = new Set();
      if (Math.hypot(x, y) > 0.33) {
        const a = Math.atan2(y, x) * 180 / Math.PI; // 0 = right, 90 = down
        if (a > -67.5 && a < 67.5) want.add(rightK);
        if (a > 112.5 || a < -112.5) want.add(leftK);
        if (a > 22.5 && a < 157.5) want.add(downK);
        if (a < -22.5 && a > -157.5) want.add(upK);
      }
      set(want);
    };
    const end = e => { if (e.pointerId !== id) return; id = null; knob.style.transform = ''; set(new Set()); };
    box.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; box.setPointerCapture(id); move(e); e.preventDefault(); });
    box.addEventListener('pointermove', e => { if (e.pointerId === id) move(e); });
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end); box.addEventListener('lostpointercapture', end);
    return box;
  }

  // A button: taps press once; 'hold' buttons press while the finger stays down.
  function button(label, code, mode, cls = '') {
    const b = el('button', 'mp-btn ' + cls, label);
    b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-label', label === '❚❚' ? 'Pause' : label);
    let id = null;
    b.addEventListener('pointerdown', e => {
      e.preventDefault(); if (id !== null) return;
      id = e.pointerId; b.setPointerCapture(id); b.classList.add('on');
      if (mode === 'hold') down(code); else tap(code);
    });
    const end = e => { if (e.pointerId !== id) return; id = null; b.classList.remove('on'); if (mode === 'hold') up(code); };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('lostpointercapture', end);
    return b;
  }

  function build() {
    layer.innerHTML = '';
    const h = stage.clientHeight, w = stage.clientWidth, s = Math.min(h, w);
    const size = Math.round(Math.max(96, Math.min(170, s * 0.36)));       // left stick
    const bsize = Math.round(Math.max(52, Math.min(78, s * 0.15)));       // action buttons
    const cols = L.buttons.length > 4 ? 3 : 2, rows = Math.ceil(L.buttons.length / cols);
    layer.style.setProperty('--s', size + 'px');
    layer.style.setProperty('--b', bsize + 'px');
    layer.style.setProperty('--cols', cols);
    layer.style.setProperty('--bh', (rows * bsize + (rows - 1) * 10) + 'px');
    layer.style.setProperty('--ls', Math.round(size * 0.72) + 'px');

    layer.append(stick(L.stick, 'left'));
    const btns = el('div', 'mp-btns');
    L.buttons.forEach(([label, code, mode], i) => btns.append(button(label, code, mode, i === 0 ? 'big' : '')));
    layer.append(btns);
    if (L.look) {
      const look = el('div', 'mp-look');
      if (L.look.stick) look.append(stick(L.look.stick, ''));
      else { const t = el('div', 'mp-turn'); t.append(button('⟲', L.look.turn[0], 'hold'), button('⟳', L.look.turn[1], 'hold')); look.append(t); }
      layer.append(look);
    }
    // On the game's menus: arrows and OK, in case a menu only answers to the keyboard.
    const menu = el('div', 'mp-menu');
    for (const [t, k, col, row] of [['▲', 'ArrowUp', 2, 1], ['◀', 'ArrowLeft', 1, 2], ['▼', 'ArrowDown', 2, 2], ['▶', 'ArrowRight', 3, 2]]) {
      const b = button(t, k); b.style.gridColumn = col; b.style.gridRow = row; menu.append(b);
    }
    const ok = button('OK', 'Enter', null, 'ok'); menu.append(ok);
    layer.append(menu);
    if (L.small && L.small.length) {
      const top = el('div', 'mp-top');
      L.small.forEach(([label, code, mode]) => top.append(button(label, code, mode)));
      layer.append(top);
    }
  }

  // ---- Big screen. iPhones can't make part of a page full screen, so on touch screens the game fills the
  // browser window instead; where real full screen exists it is used as well.
  const fs = document.getElementById('fs');
  const maxed = () => stage.classList.contains('mp-max');
  function setMax(on) {
    stage.classList.toggle('mp-max', on);
    document.body.classList.toggle('mp-maxed', on);
    if (fs) fs.textContent = on ? 'Exit full screen' : 'Full screen';
    if (on) { try { (stage.requestFullscreen || stage.webkitRequestFullscreen || (() => {})).call(stage)?.catch?.(() => {}); } catch {} }
    else if (document.fullscreenElement || document.webkitFullscreenElement) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch {} }
    setTimeout(build, 250);
  }
  if (fs) fs.addEventListener('click', e => { e.stopImmediatePropagation(); setMax(!maxed()); }, true);
  addEventListener('resize', () => { if (!layer.hidden) build(); });
  if (screen.orientation) screen.orientation.addEventListener?.('change', () => setTimeout(build, 300));

  // Turn the phone sideways: the game is wide, and the buttons would cover it in a tall window. While the game
  // downloads a small turning phone shows on the cover; once it runs, a full-screen one until the phone is turned
  // (or the player chooses to play upright). Both only while the phone is upright (CSS orientation: portrait).
  const tilt = el('div', 'mp-tilt', '<div class="mp-phone"></div><div>Turn your phone sideways to play</div>');
  const upright = el('button', 'mp-tilt-btn', 'Keep playing upright');
  upright.type = 'button';
  upright.addEventListener('click', () => stage.classList.add('mp-upright'));
  tilt.append(upright);
  stage.append(tilt);

  // ---- Show the controls once the game is running (the page hides its cover then).
  const cover = document.getElementById('cover');
  function start() {
    if (!layer.hidden) return;
    layer.hidden = false;
    if (!heard) { layer.classList.add('quiet'); setTimeout(() => { if (!heard) layer.classList.remove('quiet'); }, 4000); }
    setMax(true);
    stage.classList.add('mp-running');
    build();
  }
  // On the game's menus, pause screen and end card the buttons step aside, so a finger can tap the game's own
  // buttons. The game reports its state to the page (DEMO_COACH.md); a game that never does keeps the buttons.
  let heard = false;
  const quiet = st => { heard = true; layer.classList.toggle('quiet', /^(menu|paused|ended)$/.test(st)); layer.classList.toggle('ended', st === 'ended'); if (layer.classList.contains('quiet')) releaseAll(); };
  for (const name of ['mpGame', 'xedEvent']) {
    const prev = window[name];
    window[name] = (type, detail) => { if (type === 'state') quiet(String(detail || '')); if (type === 'demo_end') quiet('ended'); return prev && prev(type, detail); };
  }
  if (cover) new MutationObserver(() => { if (cover.hidden) start(); }).observe(cover, { attributes: true, attributeFilter: ['hidden'] });
  // Say so on the page while it loads, instead of "needs a keyboard".
  const ct = document.getElementById('covertext');
  if (ct) ct.before(el('div', 'mp-tilt-mini', '<div class="mp-phone mini"></div>Turn your phone sideways'));
  if (ct && !forced) ct.textContent = 'On a phone or tablet, buttons appear on the game: the stick on the left moves, the buttons on the right act. Turn your phone sideways. The game is a big download, so Wi-Fi is best.';

  // Tell the game which hints to show: the phone buttons ("Tap Attack"), or the keyboard once a real key is pressed
  // (a tablet with a keyboard). The buttons' own key presses are made up (not trusted), so they don't count.
  // MPDemo is a top-level const in demo-coach.js: shared by name between scripts, but not a property of window.
  const tell = kind => { const d = typeof MPDemo !== 'undefined' ? MPDemo : window.MPDemo; if (d && d.device) d.device(kind); };
  layer.addEventListener('pointerdown', () => tell('touch'), true);
  addEventListener('keydown', e => { if (e.isTrusted) tell('keyboard'); }, true);
  if (cover) new MutationObserver(() => { if (cover.hidden) tell('touch'); }).observe(cover, { attributes: true, attributeFilter: ['hidden'] });

  window.MPTouch = { layout: L, tap, down, up, show: start, maxed, quiet };
})();
