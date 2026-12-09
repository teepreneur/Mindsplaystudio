// Shared helpers for the Xed and MindsPlay family pages: the API, the parent's login, the picture PIN, prices, game icons and the funnel.
const API = (location.hostname === 'localhost' || location.hostname === '127.0.0.1') && !new URLSearchParams(location.search).has('live')
  ? 'http://localhost:8787' : 'https://api.mindsplaystudiogh.com';
const PICTURES = ['lion', 'mango', 'star', 'drum', 'fish', 'ball', 'sun', 'boat', 'tree'];

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
};
/** Kept only until this browser tab is closed. */
const tabStore = {
  get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch {} },
};

const auth = {
  /** "This is a shared phone": the login is kept only until the tab closes (and the server ends it after a day). */
  shared: false,
  get token() { return store.get('xed.parent') || tabStore.get('xed.parent'); },
  set token(v) {
    store.set('xed.parent', v == null || this.shared ? null : v);
    tabStore.set('xed.parent', v == null || !this.shared ? null : v);
  },
  /** Log out: ends the login on the server too (so a copied login stops working), then forgets it here.
   *  everywhere: also ends every other login on the account (other phones, other browsers). */
  async out(everywhere = false) {
    const t = this.token;
    if (t) {
      const ended = await fetch(API + '/v1/auth/logout', { method: 'POST', headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json' }, body: JSON.stringify({ everywhere }), keepalive: true })
        .then(r => r.ok, () => false);
      if (everywhere && !ended) { alert('We couldn’t reach MindsPlay to log out your other devices. Check your connection and try again.'); return; }
    }
    this.token = null; location.href = 'account.html';
  },
};

async function api(path, { method = 'GET', body, token = auth.token, admin } = {}) {
  const headers = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  const t = admin || token;
  if (t) headers.authorization = 'Bearer ' + t;
  let res;
  try {
    res = await fetch(API + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('We can’t reach MindsPlay right now. Check your internet connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = new Error(data.error || 'Something went wrong. Please try again.');
    e.status = res.status;
    // Only the parent's own login is forgotten when it's refused: a child's sign-in failing on the same phone
    // (player.html) must never log the parent out.
    if (res.status === 401 && !admin && token && token === auth.token) auth.token = null;
    throw e;
  }
  return data;
}

/** Shown in place of a page that couldn't load because MindsPlay couldn't be reached, with a button to try again.
 *  (Without it the page stayed blank, which looked like being logged out.) */
function cantLoad(e, retry) {
  const m = document.querySelector('main');
  if (!m) return alert(e.message);
  m.querySelectorAll(':scope > section').forEach(s => s.hidden = true);
  let box = document.querySelector('#cantload');
  if (!box) {
    m.insertAdjacentHTML('beforeend', `<section id="cantload" class="stack narrow" role="alert"><div class="card stack"><h2>We couldn’t load this page</h2>
      <p class="muted" data-msg></p><p class="muted small">You are still logged in.</p>
      <button class="btn" type="button" data-retry>Try again</button></div></section>`);
    box = document.querySelector('#cantload');
    box.querySelector('[data-retry]').addEventListener('click', () => { box.hidden = true; retry(); });
  }
  box.querySelector('[data-msg]').textContent = e.message;
  box.hidden = false;
}

/** Anonymous visitor id for the website funnel (no personal data). */
function anon() {
  let a = store.get('xed.anon');
  if (!a) { a = Math.random().toString(36).slice(2, 12); store.set('xed.anon', a); }
  return a;
}
function track(type, detail) {
  if (window.MPT) return MPT.send(type, detail, null); // track.js adds where this browser came from
  fetch(API + '/v1/funnel', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type, detail, anon: anon(), src: store.get('mp.src') }), keepalive: true }).catch(() => {});
}

const cedis = p => 'GH₵' + (p / 100).toLocaleString('en-GH', { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
const day = iso => iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const pic = i => `img/pin/${i}.png`;

function classLabel(grade, arm) { return (grade <= 6 ? `Class ${grade}` : `JHS ${grade - 6}`) + (arm ? ' ' + arm : ''); }

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
  document.body.append(t);
  setTimeout(() => t.remove(), 3500);
}

/** Runs an async action from a button: disables it, shows errors in `errEl`. */
async function busy(btn, errEl, fn) {
  if (errEl) errEl.textContent = '';
  const label = btn?.textContent;
  if (btn) { btn.disabled = true; btn.textContent = 'Please wait…'; }
  try { return await fn(); }
  catch (e) { if (errEl) errEl.textContent = e.message; else alert(e.message); }
  finally { if (btn) { btn.disabled = false; btn.textContent = label; } }
}

/** A picture-PIN picker in `el`. Calls onChange(pin array). */
function pinPicker(el, onChange) {
  let pin = [];
  el.innerHTML = `<div class="pinslots" aria-live="polite">${'<span></span>'.repeat(4)}</div>
    <div class="pinpad" role="group" aria-label="Pictures">${PICTURES.map((n, i) => `<button type="button" data-i="${i}" aria-label="${n}"><img src="${pic(i)}" alt=""></button>`).join('')}</div>
    <button type="button" class="btn ghost small" data-clear style="justify-self:start">Clear</button>`;
  const draw = () => {
    $$('.pinslots span', el).forEach((s, i) => {
      s.className = i < pin.length ? 'full' : '';
      s.innerHTML = i < pin.length ? `<img src="${pic(pin[i])}" alt="${PICTURES[pin[i]]}">` : '';
    });
    onChange(pin.slice());
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-clear')) pin = [];
    else if (pin.length < 4) pin.push(+b.dataset.i);
    draw();
  });
  draw();
  return { clear() { pin = []; draw(); } };
}

const pinHtml = pin => `<span class="pinshow">${pin.map(i => `<img src="${pic(i)}" alt="${PICTURES[i]}">`).join('')}</span>`;

const LOGO = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="#2E9E57"/><rect x="52" y="18" width="16" height="84" rx="8" fill="#F5B700" transform="rotate(45 60 60)"/><rect x="52" y="18" width="16" height="84" rx="8" fill="#F5B700" transform="rotate(-45 60 60)"/><rect x="80" y="14" width="18" height="18" rx="3" fill="#4CB7E8" transform="rotate(45 89 23)"/><circle cx="60" cy="60" r="7" fill="#2B2A7A"/></svg>`;
/** The page header. `studio` shows the MindsPlay mark (pages about every game, like the family account) instead of Xed's; a string sets its subtitle. */
function topBar(links = '', studio = false) {
  const brand = studio
    ? `<a class="logo studio" href="index.html"><img src="img/mark.svg" alt="" width="34" height="34"><span>MindsPlay<small>${typeof studio === 'string' ? studio : 'Family account'}</small></span></a>`
    : `<a class="logo" href="xed.html">${LOGO}<span>Xed<small>by MindsPlay</small></span></a>`;
  document.body.insertAdjacentHTML('afterbegin', `<header class="top"><div class="wrap">${brand}<nav aria-label="Main">${links}</nav></div></header>`);
}

/** A game's icon: its picture if it has one, otherwise its first letter on its own colour. */
const gameIcon = (g, size = 40) => g.icon
  ? `<img class="gicon" src="${esc(g.icon)}" alt="" width="${size}" height="${size}">`
  : `<span class="gicon" style="width:${size}px;height:${size}px;background:${esc(g.color || '#3A38A0')};color:${esc(g.ink || '#fff')}" aria-hidden="true">${esc(g.name[0])}</span>`;

/** The December pilot: every game is free for students from 14 December to 4 January. Until it ends, the family,
 *  player, sign-up, demo and download pages say so at the top (the API opens the games on the same dates). */
function pilotBanner() {
  if (Date.now() > Date.parse('2027-01-05T00:00:00Z') || /admin|classes/.test(location.pathname)) return;
  const m = document.querySelector('main');
  if (!m || document.querySelector('.pilotnote')) return;
  const started = Date.now() >= Date.parse('2026-12-14T00:00:00Z');
  m.insertAdjacentHTML('afterbegin', `<div class="pilotnote" role="note"><b>${started ? 'Free play is on until 4 January' : 'Free play starts 14 December'}</b>
    <span>Every MindsPlay game is free for students from 14 December to 4 January. Sign up now so your player is ready. After 4 January the first week is free, then from GH₵30 a game a month.</span></div>`);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pilotBanner); else pilotBanner();

/** The six free demos, playable in the browser with no account. Ads, the sign-up page and the parent's account link
 *  straight here so a family can try a game first. `from` tags the visit so the admin page shows where players came from. */
const DEMOS = [
  { id: 'xed', name: 'Xed', what: 'Maths adventure', ages: '6–12', url: 'play.html', img: 'img/og-xed.jpg' },
  { id: 'graned', name: 'GranED Prix', what: 'Maths kart racing', ages: '6–14', url: 'graned-play.html', img: 'img/og-graned.jpg' },
  { id: 'lamplight', name: 'Lamplight', what: 'Bible stories', ages: '6–12', url: 'lamplight-play.html', img: 'img/og-lamplight.jpg' },
  { id: 'inkbound', name: 'Inkbound', what: 'Reading and writing', ages: '7–11', url: 'inkbound-play.html', img: 'img/og-inkbound.jpg' },
  { id: 'sworld', name: 'Sworld', what: 'Science action', ages: '11–16', url: 'sworld-play.html', img: 'img/og-sworld.jpg' },
  { id: 'brightside', name: 'Brightside', what: 'Engineering', ages: '13–17', url: 'brightside-play.html', img: 'img/og-brightside.jpg' },
];
function demoGrid(from, only) {
  const list = only && only.length ? DEMOS.filter(d => only.includes(d.id)) : DEMOS;
  return `<div class="demos">${list.map(d => `<a class="demo" href="${d.url}?from=${encodeURIComponent(from || 'site')}" data-game="${d.id}">
    <img src="${d.img}" alt="" loading="lazy"><span><b>${esc(d.name)}</b><small>${esc(d.what)} · ages ${d.ages}</small><em>Play the demo ▶</em></span></a>`).join('')}</div>`;
}
