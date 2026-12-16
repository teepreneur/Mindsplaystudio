// Free demo coach for every MindsPlay play page (rules: DEMO_COACH.md).
// The game tells the page what is happening (window.mpGame / window.xedEvent); the page decides when to ask
// "Enjoying the game?" and for a rating, pauses the game while it asks, and logs the answers without names.
// Each page sets window.MP_DEMO = { game, name, full, signin } before loading this file, then calls MPDemo.attach(unityInstance).
const MPDemo = (() => {
  const cfg = Object.assign({ game: 'xed', name: 'the game', full: 'the whole game', signin: true }, window.MP_DEMO || {});
  const stage = document.getElementById('stage');
  const now = () => performance.now() / 1000;
  const FUNNEL = new Set(['demo_start', 'demo_end', 'demo_signup_click', 'demo_download_click', 'demo_signin_click', 'demo_again', 'demo_prompt', 'demo_enjoy', 'demo_rate',
    'play_load_start', 'play_loaded', 'play_load_fail', 'play_load_quit', 'demo_leave']);

  const STEP = /[?&]coachfast\b/.test(location.search) ? 15 : 1; // testing only: time runs 15x faster
  let inst = null, state = 'menu', lastInput = -1e9, active = 0, lastWin = -1e9, fails = 0;
  let asked = 0, enjoyAt = 0, pop = null, ended = false, pad = [];
  // For the admin numbers: when loading started and finished, and this run of the demo (started, wins, active seconds).
  let loadAt = 0, loadedAt = 0, loadFailed = false, demoOn = false, runFrom = 0, wins = 0, leaveSent = false;

  const log = (type, detail = '', beacon = false) => {
    if (!FUNNEL.has(type)) return;
    if (window.MPT) return MPT.send(type, detail, cfg.game, beacon); // track.js: same anonymous id, plus where they came from
    try { fetch(API + '/v1/funnel', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type, detail: String(detail || ''), anon: anon(), game: cfg.game }), keepalive: true }).catch(() => {}); } catch {}
  };

  // ---- Is the player actually playing? Any key, mouse, touch or gamepad input in the last 10 seconds.
  for (const e of ['keydown', 'mousedown', 'pointerdown', 'touchstart', 'wheel']) addEventListener(e, () => { lastInput = now(); }, { capture: true, passive: true });
  function padInput() {
    const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
    const snap = pads.map(p => p.buttons.map(b => b.pressed ? 1 : 0).join('') + p.axes.map(a => Math.abs(a) > 0.4 ? (a > 0 ? '+' : '-') : '0').join(''));
    if (snap.join('|') !== pad.join('|') && snap.some(s => /[1+-]/.test(s))) lastInput = now();
    const before = pad; pad = snap; return { pads, before };
  }

  // ---- Signals from the game
  function onGame(type, detail = '') {
    detail = String(detail || '');
    switch (type) {
      case 'state': state = detail; if (detail === 'ended') ended = true; break;
      case 'win': lastWin = now(); fails = 0; wins++; break;
      case 'fail': fails++; break;
      case 'demo_start': case 'demo_again': ended = false; demoOn = true; runFrom = active; wins = 0; leaveSent = false; break;
      case 'demo_end': ended = true; state = 'ended'; close(false); showAfter(); break;
    }
    if (type === 'demo_signup_click' && !detail) detail = 'end';
    log(type, detail);
  }
  window.mpGame = onGame;
  window.xedEvent = onGame; // Xed's own name for the same thing

  // ---- How the game loads: Play pressed (computer or phone), loaded and how long it took, failed, or given up on.
  const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const startBtn = document.getElementById('start'), errEl = document.getElementById('err');
  if (startBtn) startBtn.addEventListener('click', () => { if (!loadAt) { loadAt = now(); log('play_load_start', isPhone ? 'mobile' : 'desktop'); } }, true);
  if (errEl) new MutationObserver(() => {
    const m = errEl.textContent.trim();
    if (m && loadAt && !loadedAt && !loadFailed) { loadFailed = true; log('play_load_fail', /couldn.t load/i.test(m) ? 'game files did not download' : m.replace(/^The demo couldn.t start on this device:?\s*/i, '').slice(0, 100)); }
  }).observe(errEl, { childList: true, characterData: true, subtree: true });
  // Leaving the page: while it was still loading (how long they waited, how far the bar got), or mid-demo.
  addEventListener('pagehide', () => {
    if (leaveSent) return;
    if (loadAt && !loadedAt && !loadFailed) { leaveSent = true; const bar = document.querySelector('#meter i'); log('play_load_quit', Math.round(now() - loadAt) + 's,' + (bar ? bar.style.width : ''), true); }
    else if (demoOn && !ended && active - runFrom > 0) { leaveSent = true; log('demo_leave', 'left,' + Math.round(active - runFrom) + 's,w' + wins + ',' + state, true); }
  });

  // ---- When to ask
  setInterval(() => {
    padInput();
    if (pop || ended) return;
    if ((state === 'play' || state === 'busy') && !document.hidden && now() - lastInput < 10) active += STEP;
    if (state !== 'play' || fails >= 3) return;
    const afterWin = now() - lastWin < 25 * (STEP > 1 ? 4 : 1);
    if (asked === 0 && active >= 120 && (afterWin || active >= 180)) ask('enjoy');
    else if (asked === 1 && active >= 270 && active - enjoyAt >= 90 && (afterWin || active >= 330)) ask('rate');
  }, 1000);

  const holiday = () => { const d = new Date(), m = d.getUTCMonth(), day = d.getUTCDate(); return (m === 11 && day >= 14) || (m === 0 && day <= 4); };
  const offer = () => holiday() ? 'Every MindsPlay game is free until 4 January!' : 'The first week is free.';
  const signupUrl = () => 'signup.html?from=' + encodeURIComponent(cfg.game + '-demo');

  // ---- The pop-up
  function open(html, onReady) {
    close(false);
    pause(true);
    pop = document.createElement('div');
    pop.className = 'mp-pop';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
    pop.innerHTML = '<div class="mp-card">' + html + '</div>';
    stage.append(pop);
    onReady && onReady(pop);
    const first = pop.querySelector('button, a'); if (first) first.focus();
  }
  function close(resume = true) {
    if (!pop) return;
    pop.remove(); pop = null;
    if (resume) { pause(false); const c = document.getElementById('unity'); if (c) c.focus(); }
  }
  function pause(on) {
    if (on && document.exitPointerLock) try { document.exitPointerLock(); } catch {}
    if (inst) try { inst.SendMessage('MindsPlayWeb', on ? 'Pause' : 'Resume', ''); } catch {}
  }
  const btn = (label, cls, act) => `<button type="button" class="btn ${cls}" data-act="${act}">${label}</button>`;
  const on = (el, map) => el.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => map[b.dataset.act](b)));

  function ask(kind) {
    asked++;
    if (kind === 'enjoy') enjoyAt = active;
    log('demo_prompt', kind);
    if (kind === 'enjoy') {
      open(`<h2>Enjoying ${esc(cfg.name)}?</h2>` + '<div class="mp-row">' + btn('😀 Yes!', '', 'yes') + btn('Not really', 'ghost', 'no') + '</div>',
        el => on(el, { yes: () => { log('demo_enjoy', 'yes'); unlock('enjoy', 'Brilliant!'); }, no: () => why('enjoy') }));
    } else {
      open(`<h2>How would you rate ${esc(cfg.name)} so far?</h2><div class="mp-row mp-stars">` +
        [1, 2, 3, 4, 5].map(n => `<button type="button" class="mp-star" data-act="s" data-n="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">★</button>`).join('') + '</div>' +
        '<div class="mp-row">' + btn('Not now', 'ghost small', 'skip') + '</div>',
        el => {
          on(el, { s: b => { const n = +b.dataset.n; if (n >= 4) { log('demo_rate', n); unlock('rate', n === 5 ? 'Five stars, wow!' : 'Thank you!'); } else why('rate', n); }, skip: () => { log('demo_rate', 'skip'); close(); } });
          const stars = [...el.querySelectorAll('.mp-star')];
          stars.forEach((s, i) => { const lit = () => stars.forEach((t, j) => t.classList.toggle('lit', j <= i)); s.addEventListener('mouseenter', lit); s.addEventListener('focus', lit); });
        });
    }
  }
  function unlock(where, hello) {
    open(`<h2>${esc(hello)}</h2><p>The full game has ${esc(cfg.full)}. Ask a grown-up to unlock it for you. ${esc(offer())}</p>` +
      '<div class="mp-row">' + btn('Unlock the full game', '', 'go') + btn('Keep playing the demo', 'ghost', 'keep') + '</div>',
      el => on(el, { go: () => { log('demo_signup_click', where); location.href = signupUrl(); }, keep: () => close() }));
  }
  function why(kind, stars) {
    const q = kind === 'enjoy' ? 'Thanks for telling us. What’s wrong?' : 'Thanks! What would make it better?';
    open(`<h2>${q}</h2><div class="mp-row">` + ['Too hard', 'Too easy', 'Boring', 'Confusing'].map(w => btn(w, 'ghost', 'w')).join('') + '</div>' +
      '<div class="mp-row">' + btn('Skip', 'ghost small', 'skip') + '</div>',
      el => on(el, {
        w: b => { const w = b.textContent.toLowerCase().replace(' ', '_'); kind === 'enjoy' ? log('demo_enjoy', 'no:' + w) : log('demo_rate', stars + ':' + w); thanks(); },
        skip: () => { kind === 'enjoy' ? log('demo_enjoy', 'no') : log('demo_rate', String(stars)); close(); },
      }));
  }
  function thanks() {
    open('<h2>Thank you!</h2><p>We read every answer and keep making the game better.</p><div class="mp-row">' + btn('Back to the game', '', 'back') + '</div>', el => on(el, { back: () => close() }));
  }

  // ---- After the demo: a card under the game (the game's own end card is the celebration)
  function showAfter() {
    let box = document.getElementById('mp-after');
    if (!box) { box = document.createElement('section'); box.id = 'mp-after'; box.className = 'card mp-after'; stage.after(box); }
    box.innerHTML = `<h2>Ready for the full game?</h2><p>The full ${esc(cfg.name)} has ${esc(cfg.full)}. ${esc(offer())}</p>` +
      `<div class="mp-row"><a class="btn" href="${signupUrl()}" data-act="go">Unlock the full game</a></div>` +
      (cfg.signin ? '<p class="small muted">Already have a class code? Choose “I have a class code” in the game.</p>' : '');
    box.querySelector('[data-act=go]').addEventListener('click', () => log('demo_signup_click', 'page'));
  }

  // ---- Keys and gamepad inside the pop-up (the game would otherwise swallow them)
  addEventListener('keydown', e => {
    if (!pop) return;
    const items = [...pop.querySelectorAll('button, a')]; if (!items.length) return;
    const i = items.indexOf(document.activeElement);
    if (['ArrowRight', 'ArrowDown', 'Tab'].includes(e.key) && !(e.key === 'Tab' && e.shiftKey)) items[(i + 1) % items.length].focus();
    else if (['ArrowLeft', 'ArrowUp'].includes(e.key) || (e.key === 'Tab' && e.shiftKey)) items[(i - 1 + items.length) % items.length].focus();
    else if (e.key === 'Enter' || e.key === ' ') (items[i] || items[0]).click();
    else if (e.key === 'Escape') { const k = pop.querySelector('[data-act=keep],[data-act=skip],[data-act=back]'); if (k) k.click(); }
    else return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  }, true);
  (function padLoop() {
    if (pop) {
      const { pads, before } = padInput();
      pads.forEach((p, k) => {
        const was = (before[k] || '');
        const pressed = n => p.buttons[n] && p.buttons[n].pressed && was[n] !== '1';
        const send = key => dispatchEvent(new KeyboardEvent('keydown', { key }));
        if (pressed(0)) send('Enter'); else if (pressed(1)) send('Escape');
        else if (pressed(15) || pressed(13)) send('ArrowRight'); else if (pressed(14) || pressed(12)) send('ArrowLeft');
      });
    }
    requestAnimationFrame(padLoop);
  })();

  // ---- Full screen: the whole stage, so pop-ups show too
  function fullscreen() {
    const el = stage;
    (el.requestFullscreen || el.webkitRequestFullscreen || (() => inst && inst.SetFullscreen(1))).call(el);
  }

  const css = document.createElement('style');
  css.textContent = `
.mp-pop{position:absolute;inset:0;z-index:5;display:grid;place-items:center;padding:16px;background:rgba(10,10,30,.55)}
.mp-card{max-width:520px;width:100%;background:var(--deep,#16153a);border:3px solid var(--edge,#4b4a8a);border-radius:18px;padding:24px;text-align:center;display:grid;gap:14px;box-shadow:0 12px 40px rgba(0,0,0,.5)}
.mp-card h2{margin:0;font-size:clamp(22px,3.4vw,32px)}
.mp-card p{margin:0;color:#DADAF5}
.mp-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.mp-star{font-size:40px;line-height:1;background:none;border:0;color:#5a5a8a;cursor:pointer;padding:4px}
.mp-star.lit,.mp-star:focus-visible{color:var(--gold,#FFC83D);outline:none}
.mp-pop .btn:focus-visible{outline:3px solid var(--gold,#FFC83D);outline-offset:2px}
@media (max-width:700px),(max-height:520px){.mp-pop{position:fixed;z-index:50;overflow:auto}.mp-card{padding:18px}}
.mp-after{display:grid;gap:10px;text-align:center}
.stage:fullscreen{width:100vw;height:100vh;max-height:none;aspect-ratio:auto;border:0;border-radius:0}
.stage:-webkit-full-screen{width:100vw;height:100vh;max-height:none;border:0;border-radius:0}`;
  document.head.append(css);

  // Which device the player is using, for games with the control prompts kit (MP_DEMO.prompts): the phone buttons
  // press keyboard keys, so the game can't tell by itself. "touch" when a phone button is used, "keyboard" for a real
  // key. Sent only when it changes, and once the game is ready if it came earlier.
  let device = null, deviceSent = null;
  function sendDevice() {
    if (!cfg.prompts || !inst || !device || device === deviceSent) return;
    try { inst.SendMessage('MindsPlayControls', 'Device', device); deviceSent = device; } catch {}
  }
  function setDevice(kind) { device = kind; sendDevice(); }

  // The game's receiver only exists once its first scene has started, a moment after it attaches, so say it again then.
  const resendDevice = () => { deviceSent = null; sendDevice(); };

  return { attach(u) { inst = u; if (loadAt && !loadedAt) { loadedAt = now(); log('play_loaded', Math.round(loadedAt - loadAt)); } sendDevice(); [1500, 4000, 9000].forEach(t => setTimeout(resendDevice, t)); }, fullscreen, device: setDevice, _debug: () => ({ state, active, asked, fails, ended }), _ask: ask, _game: onGame };
})();
