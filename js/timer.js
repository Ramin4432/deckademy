/* =========================================================================
   Deckademy: the running timer, everywhere
   -------------------------------------------------------------------------
   While a Focus Mode sitting runs:
     Dock       a small glass timer on every screen except Focus Mode. Drag
                it anywhere (the spot is remembered), shrink it to a bud,
                pause it, flip the mode, open the big screen, or stop and
                save. Tap it to open Focus Mode.
     Pop-out    the timer in its own small window that stays on top of other
                apps (Document Picture-in-Picture in Chrome and Edge; other
                browsers get a normal small window).
     Tab title  shows the clock, so it can be read from another tab.
   The clock is worked out from saved start times, so it keeps counting
   through a refresh or a closed tab. The sitting is the same one AS Progress
   shows, so a timer started in either app runs in both.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const POS_KEY = 'deckademy.dock.v1';
  const BASE_TITLE = document.title;
  const HIDE_ON = ['focus', 'login', 'register'];
  const ICON = {
    pop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M10 4h8a2 2 0 0 1 2 2v8"/></svg>',
    big: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>',
    min: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>'
  };

  let dock = null;
  let dockKey = '';
  let small = false;
  let ticker = 0;
  let pip = null;
  let dragged = false;

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const name = (id) => T.subjectName(id);
  const other = (mode) => (mode === 'deep' ? 'desk' : 'deep');

  function current() {
    const user = K.store.currentUser();
    if (!user || !user.profile.complete) return null;
    const t = K.store.record();
    const live = T.sitting(t);
    return live && user.access === 'ok' ? { t, live } : null;
  }

  /* ---------- Keep everything in step with the saved sitting ---------- */
  function sync() {
    const now = current();
    const screen = document.body.dataset.screen;
    if (now && !HIDE_ON.includes(screen)) showDock(now.live); else hideDock();
    if (!now) closePip();
    if (K.bigscreen) K.bigscreen.sync();
    if (now && !ticker) ticker = setInterval(tick, 1000);
    if (!now && ticker) { clearInterval(ticker); ticker = 0; }
    if (!now) small = false;
    tick();
  }

  function tick() {
    const now = current();
    if (!now) { document.title = BASE_TITLE; return; }
    const { t, live } = now;
    const clock = T.clock(live.ms);
    document.title = live.paused ? `Paused ${clock} | Deckademy` : `${clock} ${T.MODES[live.mode]} | Deckademy`;
    document.querySelectorAll('[data-live-clock]').forEach((el) => { el.textContent = clock; });
    if (K.pages.focusText) {
      const split = K.pages.focusText.splitText(live);
      document.querySelectorAll('[data-live-split]').forEach((el) => { el.textContent = split; });
    }
    const today = T.daySplit(T.dayKey(), t);
    document.querySelectorAll('[data-live-stat] .stat-v').forEach((el) => {
      el.textContent = T.fmtDur(today[el.parentElement.dataset.liveStat]);
    });
    if (dock) dock.querySelectorAll('.dock-clock').forEach((el) => { el.textContent = clock; });
    if (pip && !pip.closed) paintPip(live, clock);
  }

  // After the dock, the pop-out or the big screen changes the sitting
  function afterChange(message) {
    const screen = document.body.dataset.screen;
    if (screen === 'focus' || screen === 'progress' || screen === 'home') K.ui.refresh('mine');
    else {
      sync();
      // Home keeps its buttons (redrawing would replay their entrance); only the Focus Mode line changes
      const sub = document.querySelector('a.feat[href="#focus"] .feat-sub');
      if (sub) sub.textContent = current() ? 'A sitting is running' : 'Timed study that counts';
    }
    if (message) K.ui.toast(message);
  }

  function stopAndSave() {
    const res = T.stop();
    closePip();
    if (K.bigscreen) K.bigscreen.close();
    afterChange(K.pages.focusText.savedText(res, name));
  }

  function pauseOrResume() {
    const now = current();
    if (!now) return;
    if (now.live.paused) T.resume(); else T.pause();
    dockKey = '';
    afterChange(now.live.paused ? 'Running again.' : 'Paused. The clock has stopped.');
  }

  function flip() {
    const now = current();
    if (!now) return;
    T.switchMode(other(now.live.mode));
    dockKey = '';
    afterChange(`Switched to ${T.MODES[other(now.live.mode)].toLowerCase()}.`);
  }

  /* ---------- Dock ---------- */
  function readPos() {
    try { return JSON.parse(localStorage.getItem(POS_KEY)); } catch (e) { return null; }
  }
  function writePos(pos) {
    try { localStorage.setItem(POS_KEY, JSON.stringify(pos)); } catch (e) { /* not saved, fine */ }
  }

  function place() {
    const pos = readPos();
    if (!dock || !pos) return;
    const w = dock.offsetWidth;
    const h = dock.offsetHeight;
    dock.style.left = `${Math.max(8, Math.min(pos.x, window.innerWidth - w - 8))}px`;
    dock.style.top = `${Math.max(8, Math.min(pos.y, window.innerHeight - h - 8))}px`;
    dock.style.right = 'auto';
    dock.style.bottom = 'auto';
  }

  function showDock(live) {
    const key = [live.mode, live.subjectId, small, live.paused].join('|');
    if (dock && document.contains(dock) && key === dockKey) return;
    dockKey = key;
    const hadFocus = dock && dock.contains(document.activeElement) ? document.activeElement.dataset.dockRole : null;
    if (!dock || !document.contains(dock)) {
      dock = document.createElement('div');
      dock.className = 'dock';
      dock.setAttribute('role', 'region');
      dock.setAttribute('aria-label', 'Study timer');
      document.body.appendChild(dock);
      dock.addEventListener('click', onDockClick);
      dock.addEventListener('pointerdown', onDown);
    }
    const clock = T.clock(live.ms);
    dock.classList.toggle('is-small', small);
    dock.classList.toggle('is-paused', live.paused);
    dock.dataset.mode = live.mode;
    dock.innerHTML = small ? `
      <button type="button" class="dock-grab dock-bud" data-dock-role="grow">
        <span class="dock-run" aria-hidden="true"></span>
        <span class="dock-clock" aria-hidden="true">${clock}</span>
        <span class="sr-only">Show the study timer</span>
      </button>` : `
      <button type="button" class="dock-grab dock-main" data-dock-role="open">
        <span class="dock-run" aria-hidden="true"></span>
        <span class="dock-txt">
          <span class="dock-clock" aria-hidden="true">${clock}</span>
          <span class="dock-sub">${esc(name(live.subjectId))}, ${live.paused ? 'paused' : esc(T.MODES[live.mode].toLowerCase())}</span>
        </span>
        <span class="sr-only">Open Focus Mode</span>
      </button>
      <div class="dock-acts">
        <button type="button" class="dock-icon" data-dock-role="pause" aria-label="${live.paused ? 'Resume the timer' : 'Pause the timer'}">${live.paused ? ICON.play : ICON.pause}</button>
        <button type="button" class="dock-btn" data-dock-role="flip">${esc(T.MODES[other(live.mode)])}</button>
        <button type="button" class="dock-btn dock-stop" data-dock-role="stop">Stop and save</button>
        <button type="button" class="dock-icon" data-dock-role="big" aria-label="Big screen">${ICON.big}</button>
        <button type="button" class="dock-icon" data-dock-role="pop" aria-label="Pop out the timer">${ICON.pop}</button>
        <button type="button" class="dock-icon" data-dock-role="min" aria-label="Make the timer smaller">${ICON.min}</button>
      </div>`;
    place();
    if (hadFocus) {
      const back = dock.querySelector(`[data-dock-role="${hadFocus}"]`) || dock.querySelector('[data-dock-role]');
      back.focus({ preventScroll: true });
    }
  }

  function hideDock() {
    if (dock) dock.remove();
    dock = null;
    dockKey = '';
  }

  function onDockClick(e) {
    const btn = e.target.closest('[data-dock-role]');
    if (!btn) return;
    if (dragged) { dragged = false; return; }
    const role = btn.dataset.dockRole;
    if (role === 'open') location.hash = 'focus';
    else if (role === 'grow' || role === 'min') {
      small = role === 'min';
      dockKey = '';
      sync();
      const target = dock && dock.querySelector(small ? '[data-dock-role="grow"]' : '[data-dock-role="min"]');
      if (target) target.focus({ preventScroll: true });
    } else if (role === 'flip') flip();
    else if (role === 'pause') pauseOrResume();
    else if (role === 'stop') stopAndSave();
    else if (role === 'big') K.bigscreen.open(btn);
    else if (role === 'pop') popout();
  }

  // Drag the dock by its clock. A press that moves less than 5px is a tap.
  function onDown(e) {
    const grab = e.target.closest('.dock-grab');
    if (!grab || e.button !== 0) return;
    const r = dock.getBoundingClientRect();
    const start = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false };
    dragged = false;
    const move = (ev) => {
      if (!start.moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
      start.moved = true;
      dock.classList.add('is-dragging');
      writePos({ x: ev.clientX - start.dx, y: ev.clientY - start.dy });
      place();
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (dock) dock.classList.remove('is-dragging');
      dragged = start.moved;
      if (dragged) setTimeout(() => { dragged = false; }, 0);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  window.addEventListener('resize', place);

  /* ---------- Pop-out window ---------- */
  function fontURL(file) {
    return new URL(`fonts/${file}`, location.href).href;
  }

  const POP_CSS = () => `
    @font-face { font-family: "Unbounded"; src: url("${fontURL('unbounded-latin-700-normal.woff2')}") format("woff2"); font-weight: 700; }
    @font-face { font-family: "Figtree"; src: url("${fontURL('figtree-latin-600-normal.woff2')}") format("woff2"); font-weight: 600; }
    @font-face { font-family: "Figtree"; src: url("${fontURL('figtree-latin-800-normal.woff2')}") format("woff2"); font-weight: 800; }
    * { box-sizing: border-box; }
    html, body { height: 100%; margin: 0; }
    body { display: grid; place-items: center; font-family: Figtree, system-ui, sans-serif; color: #E8EDF4;
      background: radial-gradient(120% 90% at 50% 0%, #1C2632, #0C1118 70%); }
    .po { display: grid; justify-items: center; gap: 6px; padding: 14px; text-align: center; }
    .po-sub { margin: 0; font-weight: 800; font-size: 14px; color: #C8CCC0; }
    .po-clock { margin: 0; font-family: Unbounded, "Arial Black", sans-serif; font-weight: 700; font-size: 44px;
      letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
    .po-acts { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 8px; }
    button { min-height: 38px; padding: 6px 14px; font: 800 14px Figtree, system-ui, sans-serif; color: #E8EDF4;
      background: rgba(255,255,255,0.08); border: 1.5px solid rgba(236,232,214,0.4); border-radius: 999px; cursor: pointer; }
    button:hover { background: rgba(255,255,255,0.16); }
    .po-stop { color: #0F1B2D; background: #EEF2F8; border-color: #EEF2F8; }
    .po-stop:hover { background: #fff; }
    .po-idle { margin: 0; font-weight: 800; }`;

  async function popout() {
    if (pip && !pip.closed) { try { pip.focus(); } catch (e) { /* fine */ } return; }
    let win = null;
    if ('documentPictureInPicture' in window) {
      try { win = await window.documentPictureInPicture.requestWindow({ width: 380, height: 220 }); } catch (e) { win = null; }
    }
    if (!win) {
      win = window.open('', 'deckademy-timer', 'popup=yes,width=400,height=240');
      if (!win) { K.ui.toast('The browser blocked the pop-out window. Allow pop-ups for this page and try again.'); return; }
    }
    pip = win;
    const doc = win.document;
    doc.title = 'Deckademy timer';
    doc.head.innerHTML = '';
    const style = doc.createElement('style');
    style.textContent = POP_CSS();
    doc.head.appendChild(style);
    doc.body.innerHTML = `
      <div class="po">
        <p class="po-sub" data-po="sub"></p>
        <p class="po-clock" data-po="clock" role="timer"></p>
        <div class="po-acts">
          <button type="button" data-po="pause"></button>
          <button type="button" data-po="flip"></button>
          <button type="button" class="po-stop" data-po="stop">Stop and save</button>
        </div>
      </div>`;
    doc.body.addEventListener('click', (e) => {
      const b = e.target.closest('[data-po]');
      if (!b) return;
      if (b.dataset.po === 'flip') flip();
      if (b.dataset.po === 'pause') pauseOrResume();
      if (b.dataset.po === 'stop') stopAndSave();
    });
    win.addEventListener('pagehide', () => { if (pip === win) pip = null; });
    tick();
  }

  function paintPip(live, clock) {
    const doc = pip.document;
    const q = (k) => doc.querySelector(`[data-po="${k}"]`);
    if (!q('clock')) return;
    q('clock').textContent = clock;
    q('sub').textContent = `${name(live.subjectId)}, ${T.MODES[live.mode].toLowerCase()}${live.paused ? ', paused' : ''}`;
    q('flip').textContent = `Switch to ${T.MODES[other(live.mode)].toLowerCase()}`;
    q('pause').textContent = live.paused ? 'Resume' : 'Pause';
  }

  function closePip() {
    if (pip && !pip.closed) pip.close();
    pip = null;
  }

  window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith('deckademy.cloud.v2:')) sync(); });

  K.timer = { sync, popout, pauseOrResume, flip, stopAndSave };
})(window.StudyApp);
