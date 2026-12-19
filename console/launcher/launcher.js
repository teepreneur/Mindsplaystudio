// MindsPlay console home screen (prototype).
// One file, no build step. State is a plain object; every change calls render().
// Input: touch/mouse, keyboard arrows + Enter + Escape, and any standard game controller.
(function () {
  "use strict";
  const GAMES = window.MP_GAMES;
  const $ = (id) => document.getElementById(id);
  const KEY = "mp-console-v1";

  // ----- state -----------------------------------------------------------------
  const fresh = () => ({
    kid: null, game: "xed", parentKid: "ama",
    kids: [
      { id: "ama", name: "Ama", age: 8, color: "#F2C14E", limit: 60, used: 25, off: [], done: { xed: 41, graned: 4, inkbound: 2, lamplight: 6 } },
      { id: "kofi", name: "Kofi", age: 12, color: "#3ECF8E", limit: 90, used: 80, off: [], done: { xed: 212, graned: 9, sworld: 5, lamplight: 15 } },
      { id: "esi", name: "Esi", age: 15, color: "#7CB7FF", limit: 120, used: 0, off: [], done: { sworld: 11, brightside: 3, graned: 11 } },
    ],
  });
  let state = fresh();
  function load(saved) {
    try {
      const s = saved && saved.kids ? saved : JSON.parse(localStorage.getItem(KEY) || "null");
      if (s && Array.isArray(s.kids)) state = Object.assign(fresh(), s);
    } catch (e) { /* storage can be missing; the defaults still work */ }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  const kid = () => state.kids.find((k) => k.id === state.kid);
  const fits = (g, k) => k.age >= g.ages[0] && k.age <= g.ages[1];
  // Games for this player: the ones made for their age first, then the rest.
  const shelf = (k) => GAMES.slice().sort((a, b) => fits(b, k) - fits(a, k));
  const mins = (m) => (m >= 60 ? Math.floor(m / 60) + " h " + (m % 60 ? (m % 60) + " min" : "") : m + " min").trim();

  // ----- screens ---------------------------------------------------------------
  let sheet = null; // "pin" | "parents" | "launch" | null
  let pin = "";

  function show() {
    $("s-profiles").hidden = !!state.kid;
    $("s-home").hidden = !state.kid;
    for (const s of ["pin", "parents", "launch"]) $("s-" + s).hidden = sheet !== s;
  }

  function render() {
    show();
    renderProfiles();
    if (state.kid) renderHome();
    if (sheet === "pin") renderPin();
    if (sheet === "parents") renderParents();
    save();
  }

  function renderProfiles() {
    $("profiles").innerHTML = state.kids.map((k) =>
      `<button class="profile" data-f data-kid="${k.id}"><span class="avatar" style="background:${k.color}">${k.name[0]}</span><b>${k.name}</b><span>AGE ${k.age}</span></button>`).join("");
  }

  function renderHome() {
    const k = kid(), left = Math.max(0, k.limit - k.used);
    $("hello").textContent = "Hello, " + k.name;
    const t = $("stat-time");
    t.hidden = false;
    t.className = "stat time" + (left === 0 ? " out" : left <= 15 ? " low" : "");
    t.textContent = left === 0 ? "No play time left today" : mins(left) + " left today";

    const list = shelf(k);
    if (!list.some((g) => g.id === state.game)) state.game = list[0].id;
    const rail = $("rail");
    if (rail.dataset.kid !== k.id + ":" + k.off.join()) {
      rail.dataset.kid = k.id + ":" + k.off.join();
      rail.innerHTML = list.map((g) => {
        const off = k.off.includes(g.id);
        return `<button class="card${off ? " locked" : fits(g, k) ? "" : " off"}" data-f data-game="${g.id}">
          <img src="art/${g.id}.jpg" alt="" loading="lazy" width="800" height="450">
          <span class="cap"><b>${g.title}</b><span>${off ? "Locked by a parent" : g.subject}</span></span></button>`;
      }).join("");
    }
    renderDetail();

    const total = Object.values(k.done).reduce((a, b) => a + b, 0);
    $("tiles").innerHTML =
      `<div class="tile"><span>Played today</span><b>${mins(k.used)}</b><small>of ${mins(k.limit)} allowed</small></div>
       <div class="tile"><span>Skills mastered</span><b>${total}</b><small>across ${Object.keys(k.done).length} games</small></div>
       <div class="tile"><span>Works offline</span><b>Yes</b><small>all six games are on the console</small></div>`;
  }

  function renderDetail() {
    const k = kid(), g = GAMES.find((x) => x.id === state.game);
    const off = k.off.includes(g.id), out = k.used >= k.limit;
    const done = Math.min(k.done[g.id] || 0, g.skills), pct = Math.round((done / g.skills) * 100);
    const why = off ? "A parent has switched this game off for " + k.name + "."
      : out ? "That is today's play time used up. The games will be here tomorrow."
      : !fits(g, k) ? "Made for ages " + g.ages[0] + " to " + g.ages[1] + ". You can still try it." : "";
    $("detail").innerHTML =
      `<div class="txt">
         <div class="meta"><span>${g.subject}</span><span>${g.kind}</span><span>Ages ${g.ages[0]}–${g.ages[1]}</span>${g.players ? "<span>2 players</span>" : ""}</div>
         <h2>${g.title}</h2>
         <p>${g.line}</p>
         <div class="prog"><i><b style="width:${pct}%"></b></i>${done} of ${g.skills} skills mastered</div>
       </div>
       <button class="play" data-f id="play" ${off || out ? "disabled" : ""}>Play</button>
       ${why ? `<p class="why">${why}</p>` : ""}`;
  }

  function renderPin() {
    $("dots").innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i < pin.length ? "on" : ""}"></i>`).join("");
    if (!$("pad").children.length)
      $("pad").innerHTML = "1234567890".split("").map((d) => `<button data-f data-digit="${d}">${d}</button>`).join("");
  }

  function renderParents() {
    const k = state.kids.find((x) => x.id === state.parentKid) || state.kids[0];
    $("par-kids").innerHTML = state.kids.map((x) =>
      `<button data-f data-pkid="${x.id}" aria-pressed="${x.id === k.id}">${x.name}, ${x.age}</button>`).join("");
    $("lim-out").textContent = mins(k.limit);
    $("lim-used").textContent = k.name + " has played " + mins(k.used) + " today.";
    $("allowed").innerHTML = GAMES.map((g) =>
      `<button data-f data-allow="${g.id}" aria-pressed="${!k.off.includes(g.id)}">${g.title}</button>`).join("");
    const rows = GAMES.filter((g) => k.done[g.id]);
    $("report").innerHTML = rows.length ? rows.map((g) => {
      const d = Math.min(k.done[g.id], g.skills);
      return `<div><b>${g.title}</b><i><b style="width:${Math.round((d / g.skills) * 100)}%"></b></i><span>${d}/${g.skills} ${g.subject}</span></div>`;
    }).join("") : `<p class="muted">Nothing yet.</p>`;
  }

  // ----- actions ---------------------------------------------------------------
  function open(name, focusId) { sheet = name; pin = ""; render(); focus(focusId ? $(focusId) : first()); }
  function close(focusId) { sheet = null; render(); focus($(focusId) || first()); }

  function act(el) {
    const d = el.dataset;
    if (d.kid) { state.kid = d.kid; state.parentKid = d.kid; render(); focus(document.querySelector(`[data-game="${state.game}"]`)); }
    else if (d.game) { state.game = d.game; renderDetail(); const p = $("play"); if (!p.disabled) focus(p); }
    else if (el.id === "play") { const g = GAMES.find((x) => x.id === state.game); $("launch-h").textContent = "Starting " + g.title; $("launch-go").href = g.web; open("launch", "launch-go"); }
    else if (el.id === "launch-back") close("play");
    else if (el.id === "launch-go") { /* a plain link: the browser opens it */ }
    else if (el.id === "switch") { state.kid = null; $("stat-time").hidden = true; render(); focus(first()); }
    else if (el.id === "open-parents-1" || el.id === "open-parents-2") open("pin");
    else if (el.id === "pin-cancel") close(state.kid ? "open-parents-2" : "open-parents-1");
    else if (d.digit) {
      pin += d.digit; renderPin();
      if (pin.length === 4) {
        if (pin === "2580") open("parents", "par-close");
        else { $("dots").classList.add("bad"); setTimeout(() => { pin = ""; $("dots").classList.remove("bad"); renderPin(); }, 500); }
      }
    }
    else if (el.id === "par-close") close(state.kid ? "open-parents-2" : "open-parents-1");
    else if (d.pkid) { state.parentKid = d.pkid; render(); focus(document.querySelector(`[data-pkid="${d.pkid}"]`)); }
    else if (el.id === "lim-up" || el.id === "lim-down") {
      const k = state.kids.find((x) => x.id === state.parentKid);
      k.limit = Math.min(240, Math.max(15, k.limit + (el.id === "lim-up" ? 15 : -15))); render(); focus(el);
    }
    else if (el.id === "reset-day") { state.kids.find((x) => x.id === state.parentKid).used = 0; render(); focus(el); }
    else if (d.allow) {
      const k = state.kids.find((x) => x.id === state.parentKid);
      k.off = k.off.includes(d.allow) ? k.off.filter((x) => x !== d.allow) : k.off.concat(d.allow);
      render(); focus(document.querySelector(`[data-allow="${d.allow}"]`));
    }
    else if (el.id === "prev" || el.id === "next") step(el.id === "next" ? 1 : -1);
  }

  function back() {
    if (sheet === "launch") close("play");
    else if (sheet) close(state.kid ? "open-parents-2" : "open-parents-1");
    else if (state.kid) act($("switch"));
  }

  // Previous / next on the rail.
  function step(dir) {
    const cards = [...document.querySelectorAll(".card")];
    const i = Math.max(0, cards.findIndex((c) => c.dataset.game === state.game));
    const to = cards[Math.min(cards.length - 1, Math.max(0, i + dir))];
    state.game = to.dataset.game; renderDetail(); save();
    to.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }

  // ----- focus: one spatial model for keys and controller -------------------------
  const layer = () => (sheet ? $("s-" + sheet) : state.kid ? $("s-home") : $("s-profiles"));
  const focusables = () => [...layer().querySelectorAll("[data-f]:not([disabled])")].filter((e) => e.offsetParent !== null);
  const first = () => focusables()[0];
  function focus(el) {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    if (el.dataset.game && el.dataset.game !== state.game) { state.game = el.dataset.game; renderDetail(); save(); }
  }
  function move(dx, dy) {
    const all = focusables(), cur = all.includes(document.activeElement) ? document.activeElement : null;
    if (!cur) return focus(all[0]);
    // The Play button sits to the side of the rail, so tie it to the focused game by hand.
    if (dy === 1 && cur.dataset.game && $("play") && !$("play").disabled) return focus($("play"));
    if (dy === -1 && cur.id === "play") return focus(document.querySelector(`[data-game="${state.game}"]`));
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = null, score = Infinity;
    for (const el of all) {
      if (el === cur) continue;
      const b = el.getBoundingClientRect(), x = b.left + b.width / 2 - ax, y = b.top + b.height / 2 - ay;
      const along = dx ? x * dx : y * dy, across = Math.abs(dx ? y : x);
      if (along < 8) continue;                  // must lie in the pressed direction
      const s = along + across * 2.5;           // prefer what is straight ahead
      if (s < score) { score = s; best = el; }
    }
    focus(best);
  }

  document.addEventListener("click", (e) => { const el = e.target.closest("[data-f], #prev, #next"); if (el && !el.disabled) act(el); });
  document.addEventListener("focusin", (e) => { const g = e.target.dataset && e.target.dataset.game; if (g && g !== state.game) { state.game = g; renderDetail(); save(); } });
  document.addEventListener("keydown", (e) => {
    const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (m) { e.preventDefault(); move(m[0], m[1]); }
    else if (e.key === "Escape" || e.key === "Backspace") { e.preventDefault(); back(); }
  });

  // Controller: standard mapping. D-pad or left stick moves, A selects, B goes back.
  const held = {};
  function press(name, down, fn) {
    const now = performance.now(), h = held[name];
    if (!down) { delete held[name]; return; }
    if (!h) { held[name] = { next: now + 380 }; fn(); }
    else if (now > h.next) { h.next = now + 140; fn(); }      // hold to repeat
  }
  function poll() {
    const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
    const p = pads[0], st = $("pad-state");
    st.textContent = p ? "Controller connected" : "No controller found. Touch and arrow keys work too.";
    st.classList.toggle("on", !!p);
    if (p) {
      const b = (i) => p.buttons[i] && p.buttons[i].pressed, ax = p.axes[0] || 0, ay = p.axes[1] || 0;
      press("l", b(14) || ax < -0.6, () => move(-1, 0));
      press("r", b(15) || ax > 0.6, () => move(1, 0));
      press("u", b(12) || ay < -0.6, () => move(0, -1));
      press("d", b(13) || ay > 0.6, () => move(0, 1));
      press("a", b(0), () => { const el = document.activeElement; if (el && el.matches("[data-f]")) el.click(); });
      press("b", b(1), back);
    }
    requestAnimationFrame(poll);
  }

  // ----- boot ------------------------------------------------------------------
  function tick() { $("clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  function start(saved) {
    load(saved); render(); tick(); setInterval(tick, 20000);
    focus(state.kid ? document.querySelector(`[data-game="${state.game}"]`) : first());
    requestAnimationFrame(poll);
  }
  const hot = window.claude && window.claude.hot;
  if (hot) hot.snapshot(() => state);
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
