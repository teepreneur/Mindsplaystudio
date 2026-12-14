// The picture guide for installing a game on Windows or Mac, shared by every download page.
// Our games aren't signed by Microsoft or Apple yet, so each computer shows a warning the first time. These drawings copy
// what people see and ring the thing to click. The Mac wording is macOS 15's own.
// A page adds <div id="installguide" data-zip="Sworld" data-exe="Sworld" data-app="Sworld"></div> after its download cards:
// zip = download name, exe = the Windows program's name, app = the Mac app's name.
(() => {
  const box = document.getElementById('installguide');
  if (!box) return;
  const { zip, exe, app } = box.dataset, icon = box.dataset.icon || (document.querySelector('link[rel=icon]') || {}).href || '';
  const css = document.createElement('style');
  css.textContent = `
#installguide{scroll-margin-top:84px}
.ig-tabs{display:flex;gap:8px;flex-wrap:wrap}
.ig-tabs button{font:800 17px/1 var(--display);padding:12px 20px 10px;border-radius:12px;border:2px solid var(--edge);background:var(--deep);color:var(--dim);cursor:pointer}
.ig-tabs button[aria-selected=true]{background:var(--gold);border-color:var(--gold);color:var(--night)}
.ig-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 18px}
.ig-steps>li{display:grid;grid-template-rows:auto 1fr;gap:10px;min-width:0}
.ig-steps p{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.45}
.ig-steps p i{flex:none;width:28px;height:28px;border-radius:50%;background:var(--gold);color:var(--night);font:800 17px/30px var(--display);text-align:center}
@media(max-width:700px){.ig-steps{grid-template-columns:1fr}}
.ig-pic{border-radius:14px;min-height:250px;display:grid;place-items:center;padding:18px 14px;overflow:hidden;font:400 13px/1.4 "Segoe UI",-apple-system,system-ui,sans-serif;color:#1b1b1b;background:linear-gradient(140deg,#8fc4ee,#3f7fc4)}
.ig-pic.mac{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;background:linear-gradient(140deg,#c9b8ea,#6d7fd1)}
.ig-pic *{box-sizing:border-box}
.ig-hit{position:relative;outline:4px solid #FF2E88;outline-offset:3px;border-radius:5px}
.ig-hit::after{content:"";position:absolute;right:-16px;bottom:-20px;width:25px;height:25px;z-index:2;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11.5-6.6.9 3.8 7-3 1.6-3.8-7.1L4 20.500z' fill='%23fff' stroke='%23111' stroke-width='1.600' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
.ig-win{background:#fff;border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.35);width:100%;max-width:340px;overflow:hidden}
.ig-bar{background:#eef1f6;padding:8px 12px;font-size:12px;color:#444}
.ig-menu{background:#fbfbfb;border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.35);padding:6px;width:210px}
.ig-menu div{padding:6px 12px}
.ig-menu .ig-hit{background:#e6effb;font-weight:600}
.ig-file{display:flex;align-items:center;gap:10px;padding:8px 12px}
.ig-file img{width:26px;height:26px;border-radius:5px;flex:none}
.ig-file.dim{color:#888}
.ig-file b{font-weight:600}
.ig-zip{width:26px;height:22px;border-radius:4px;background:repeating-linear-gradient(90deg,#f4c542 0 10px,#8a6a12 10px 13px,#f4c542 13px 26px);flex:none}
.ig-doc{width:20px;height:24px;border-radius:3px;background:#d5d9e2;margin:0 3px;flex:none}
.ig-smart{background:#0067b8;color:#fff;width:100%;max-width:350px;padding:20px 20px 18px;box-shadow:0 10px 30px rgba(0,0,0,.4);display:grid;gap:11px}
.ig-smart strong{font-size:20px;font-weight:400;line-height:1.2}
.ig-smart u.ig-hit{justify-self:start;padding:0 3px;font-weight:600}
.ig-btns{display:flex;gap:26px;justify-content:flex-end;margin-top:6px}
.ig-btns span{border:2px solid #fff;padding:5px 14px;font-weight:600}
.ig-alert{background:#f2f1f5;border-radius:16px;box-shadow:0 12px 34px rgba(0,0,0,.4);width:100%;max-width:262px;padding:18px 18px 22px;display:grid;gap:9px;justify-items:center;text-align:center}
.ig-alert img{width:46px;height:46px;border-radius:10px}
.ig-alert strong{font-size:14px;font-weight:700}
.ig-alert small{font-size:12px;line-height:1.4}
.ig-mb{display:flex;gap:12px;width:100%;margin-top:5px}
.ig-mb.col{flex-direction:column;gap:9px}
.ig-mb span{flex:1;background:#dcdbe2;border-radius:7px;padding:6px 8px;font-size:12.500px}
.ig-mb .blue{background:#0a7aff;color:#fff;font-weight:600}
.ig-set{display:grid;grid-template-columns:112px minmax(0,1fr);background:#fff;border-radius:12px;box-shadow:0 12px 34px rgba(0,0,0,.35);width:100%;max-width:400px;overflow:hidden;font-size:12px}
.ig-side{background:#e9e8ee;padding:12px 8px;display:grid;gap:3px;align-content:start}
.ig-side span{padding:5px 7px;border-radius:6px}
.ig-side .on{background:#0a7aff;color:#fff;font-weight:600}
.ig-main{padding:12px 14px 24px;display:grid;gap:9px;align-content:start}
.ig-main b{font-size:13px}
.ig-line{height:9px;border-radius:5px;background:#e8e8ee}
.ig-any{justify-self:end;background:#fff;border:1px solid #c6c6cf;border-radius:6px;padding:4px 10px;font-weight:600;margin-right:12px}
.ig-drag{display:flex;align-items:center;gap:16px;background:#fff;border-radius:12px;padding:20px 22px;box-shadow:0 12px 34px rgba(0,0,0,.35);text-align:center;font-size:12px}
.ig-drag img{width:58px;height:58px;border-radius:13px;margin:0 auto 6px}
.ig-fold{width:66px;height:50px;margin:8px auto 6px;border-radius:4px 8px 8px 8px;background:#5ab6f4;position:relative;color:#fff;font:800 26px/50px var(--display)}
.ig-fold::before{content:"";position:absolute;left:0;top:-7px;width:28px;height:9px;border-radius:4px 4px 0 0;background:#5ab6f4}
.ig-help{border-top:2px solid var(--edge);padding-top:16px;display:grid;gap:10px}
.ig-help summary{cursor:pointer;font-weight:600}
.ig-help details p{margin-top:6px;color:var(--dim);font-size:15px}
`;
  document.head.append(css);
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const X = esc(exe), A = esc(app), Z = esc(zip), img = `<img src="${esc(icon)}" alt="">`;
  const step = (n, text, cls, pic) => `<li><p><i>${n}</i><span>${text}</span></p><div class="ig-pic ${cls}" aria-hidden="true">${pic}</div></li>`;
  const help = (q, a) => `<details><summary>${q}</summary><p>${a}</p></details>`;
  const wa = `<a href="https://wa.me/233544198026?text=${encodeURIComponent('Hello MindsPlay, I need help installing ' + app + '.')}">WhatsApp us on 054 419 8026</a>`;
  const win = `<ol class="ig-steps">
    ${step(1, `In your Downloads, <b>right-click</b> ${Z}-Windows and choose <b>Extract All</b>. Then click <b>Extract</b>.`, '',
      `<div class="ig-menu"><div>Open</div><div class="ig-hit">Extract All...</div><div>Copy</div><div>Delete</div></div>`)}
    ${step(2, `In the new folder, double-click <b>${X}</b>, the one with the game’s picture. You may have to open one more folder first.`, '',
      `<div class="ig-win"><div class="ig-bar">${Z}-Windows</div><div class="ig-file dim"><span class="ig-doc"></span>${X}_Data</div><div class="ig-file"><span class="ig-hit" style="display:flex;gap:10px;align-items:center;padding:3px 8px">${img}<b>${X}</b></span></div><div class="ig-file dim"><span class="ig-doc"></span>UnityPlayer.dll</div></div>`)}
    ${step(3, `A blue box appears. Click the small words <b>More info</b>. <b>Don’t</b> click “Don’t run”.`, '',
      `<div class="ig-smart"><strong>Windows protected your PC</strong><span>Microsoft Defender SmartScreen prevented an unrecognized app from starting. Running this app might put your PC at risk.</span><u class="ig-hit">More info</u><div class="ig-btns"><span>Don’t run</span></div></div>`)}
    ${step(4, `A new button appears. Click <b>Run anyway</b>, and the game starts.`, '',
      `<div class="ig-smart"><strong>Windows protected your PC</strong><span>Microsoft Defender SmartScreen prevented an unrecognized app from starting.</span><span>App: ${X}.exe<br>Publisher: Unknown publisher</span><div class="ig-btns"><span class="ig-hit">Run anyway</span><span>Don’t run</span></div></div>`)}
  </ol>
  <div class="ig-help">
    ${help('My browser says the file “isn’t commonly downloaded”', 'Point at the download, click the three dots (…) and choose <b>Keep</b>.')}
    ${help('There is no “Run anyway” button', `Some newer Windows 11 computers have a setting called Smart App Control, which blocks every app it doesn’t know. ${wa} and we’ll help you, or play the free demo in your browser for now.`)}
    ${help('I’m still stuck', `${wa}. Send a photo of your screen and we’ll help.`)}
  </div>`;
  const mac = `<ol class="ig-steps">
    ${step(1, `In your Downloads, double-click ${Z}-Mac. Then drag <b>${A}</b> into your <b>Applications</b> folder.`, 'mac',
      `<div class="ig-drag"><div>${img}${A}</div><svg width="46" height="26" viewBox="0 0 46 26"><path d="M2 13h36M28 3l11 10-11 10" fill="none" stroke="#FF2E88" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><div class="ig-fold">A</div>Applications</div></div>`)}
    ${step(2, `Double-click <b>${A}</b>. Your Mac says it was not opened. Click <b>Done</b>. <b>Don’t</b> click “Move to Trash” or “Move to Bin”.`, 'mac',
      `<div class="ig-alert">${img}<strong>“${A}” Not Opened</strong><small>Apple could not verify “${A}” is free of malware that may harm your Mac or compromise your privacy.</small><div class="ig-mb"><span>Move to Trash</span><span class="blue ig-hit">Done</span></div></div>`)}
    ${step(3, `Click the <b>Apple menu</b> in the top left corner of your screen, then <b>System Settings</b>. On the left, click <b>Privacy &amp; Security</b>.`, 'mac',
      `<div class="ig-set"><div class="ig-side"><span>General</span><span>Appearance</span><span class="on ig-hit">Privacy &amp; Security</span><span>Wallpaper</span></div><div class="ig-main"><b>Privacy &amp; Security</b><div class="ig-line"></div><div class="ig-line" style="width:80%"></div><div class="ig-line" style="width:90%"></div><div class="ig-line" style="width:60%"></div></div></div>`)}
    ${step(4, `Scroll <b>down</b> to the Security part. Next to the game’s name, click <b>Open Anyway</b>.`, 'mac',
      `<div class="ig-set"><div class="ig-side"><span>General</span><span>Appearance</span><span class="on">Privacy &amp; Security</span><span>Wallpaper</span></div><div class="ig-main"><b>Security</b><div class="ig-line" style="width:70%"></div><span>“${A}” was blocked to protect your Mac.</span><span class="ig-any ig-hit">Open Anyway</span></div></div>`)}
    ${step(5, `Your Mac asks one last time. Click <b>Open Anyway</b>, then type your Mac’s password or use your fingerprint. The game opens, and it won’t ask again.`, 'mac',
      `<div class="ig-alert">${img}<strong>Open “${A}”?</strong><small>Apple is not able to verify that it is free from malware that could harm your Mac or compromise your privacy.</small><div class="ig-mb col"><span class="ig-hit">Open Anyway</span><span>Move to Trash</span><span class="blue">Done</span></div></div>`)}
  </ol>
  <div class="ig-help">
    ${help('I can’t see the “Open Anyway” button', `It only stays there for about an hour. Double-click ${A} again, click <b>Done</b>, then go back to Privacy &amp; Security and scroll down.`)}
    ${help('My Mac is older (macOS 14 or earlier)', `Hold the <b>Control</b> key and click ${A}, choose <b>Open</b>, then <b>Open</b> again. That’s all.`)}
    ${help('I’m still stuck', `${wa}. Send a photo of your screen and we’ll help.`)}
  </div>`;
  box.className = 'card';
  box.innerHTML = `<h2>How to install ${esc(box.dataset.name || app)}, step by step</h2>
    <p class="muted">The first time you open the game, your computer shows a warning. It appears because we’re a new studio that Microsoft and Apple don’t know yet. You only do this once for each game. Only do it for games you downloaded from mindsplaystudiogh.com.</p>
    ${/Android|iPhone|iPad/.test(navigator.userAgent) ? '<p><b>Reading this on a phone?</b> The game installs on a computer. Open this page there to download it, and keep the pictures here beside you.</p>' : ''}
    <div class="ig-tabs" role="tablist"><button type="button" role="tab" id="ig-t-win" aria-controls="ig-p-win">Windows</button><button type="button" role="tab" id="ig-t-mac" aria-controls="ig-p-mac">Mac</button></div>
    <div role="tabpanel" id="ig-p-win" aria-labelledby="ig-t-win" class="stack">${win}</div>
    <div role="tabpanel" id="ig-p-mac" aria-labelledby="ig-t-mac" class="stack">${mac}</div>
    <p class="small muted">These are drawings, so your screen may look a little different.</p>`;
  const $id = i => document.getElementById(i);
  const show = os => ['win', 'mac'].forEach(o => { $id('ig-p-' + o).hidden = o !== os; $id('ig-t-' + o).setAttribute('aria-selected', String(o === os)); });
  ['win', 'mac'].forEach(o => { $id('ig-t-' + o).onclick = () => show(o); });
  show(/Mac/.test(navigator.platform) && !/iPhone|iPad/.test(navigator.userAgent) && navigator.maxTouchPoints < 2 ? 'mac' : 'win');
  // The short written steps on the page stay for anyone without JavaScript. Here they give way to a link to the pictures,
  // and pressing Download brings the right pictures into view while the file downloads.
  const go = os => { show(os); box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  ['win', 'mac'].forEach(os => {
    const btn = $id(os); if (!btn) return;
    const list = btn.parentNode.querySelector('ol');
    if (list) { const a = document.createElement('a'); a.href = '#installguide'; a.textContent = 'See how to install it, with pictures'; a.onclick = e => { e.preventDefault(); go(os); }; list.replaceWith(a); }
    btn.addEventListener('click', () => setTimeout(() => go(os), 400));
  });
})();
