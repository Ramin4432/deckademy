/* =========================================================================
   Deckademy: screens, navigation and effects
   -------------------------------------------------------------------------
   A small single page app. The part after # in the address decides which
   screen shows:
     #login       log in
     #register    create an account
     #board       setup step 1, exam board
     #level       setup step 2, level (and group for NCTB)
     #subjects    setup step 3, build your deck of subject cards
     #home        home base: the astronaut with feature buttons either side
     #deck        My Subjects: the student's deck of cards
     #learn       My Learning: every topic in the deck, each with notes,
                  flashcards and a quiz (the study screen is in study.js)
     #focus, #calendar, #progress, #settings, #admin   pages in js/pages/
   ========================================================================= */

(function (K) {
  'use strict';

  const APP_NAME = 'Deckademy';   // change the app name here
  const C = K.curriculum;
  const S = K.store;
  const app = document.getElementById('app');
  const barSlot = document.getElementById('bar-slot');     // the top bar lives here, outside the screens, so it is never redrawn with them

  /* ---------- Small helpers ---------- */
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const media = (q) => window.matchMedia && window.matchMedia(q).matches;
  const reducedMotion = media('(prefers-reduced-motion: reduce)');
  const finePointer = media('(hover: hover) and (pointer: fine)');

  function go(path) {
    if (location.hash === '#' + path) render();
    else location.hash = path;
  }

  /* ---------- Subject card colours and icons ---------- */
  const SVG = {
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
    ledger: '<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    speech: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    org: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>'
  };

  // One calm colour per subject. Checked as a set on the panel colour (#1C2632):
  // all clear 3:1, and each pair that sits side by side in a usual deck can be
  // told apart, colour blindness included (dataviz validator, OKLab).
  // Slots: blue #5590CC, clay #C87D52, teal #209993, sand #B99B46,
  //        rose #B86797, sage #4D8B50, violet #9D8AD5, olive #848D3D
  const SUBJECT_LOOK = {
    math: { c: '#5590CC', g: '∑' }, genmath: { c: '#5590CC', g: 'π' },
    addmath: { c: '#9D8AD5', g: '∫' }, highermath: { c: '#9D8AD5', g: '∫' },
    english: { c: '#B86797', g: 'Aa' }, bangla: { c: '#B86797', s: 'speech' },
    chemistry: { c: '#4D8B50', s: 'flask' }, physics: { c: '#B99B46', s: 'atom' },
    cs: { c: '#209993', g: '</>' }, ict: { c: '#209993', g: '</>' },
    psychology: { c: '#9D8AD5', g: 'Ψ' }, economics: { c: '#C87D52', s: 'chart' },
    business: { c: '#848D3D', s: 'briefcase' }, accounting: { c: '#209993', s: 'ledger' },
    finance: { c: '#C87D52', g: '%' }, fbi: { c: '#C87D52', g: '%' },
    entrepreneurship: { c: '#C87D52', s: 'bulb' }, management: { c: '#848D3D', s: 'org' }
  };

  function look(key) {
    return SUBJECT_LOOK[key] || { c: '#8A9BB0', g: '?' };
  }

  // Shared with the gallery test so its pictures match the cards
  K.subjectLook = { look, svg: SVG };

  function icon(key) {
    const l = look(key);
    return l.s
      ? `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG[l.s]}</svg>`
      : `<span class="glyph" aria-hidden="true">${esc(l.g)}</span>`;
  }

  /* ---------- Router ---------- */
  const routes = {
    login: viewLogin,
    register: viewRegister,
    board: viewBoard,
    level: viewLevel,
    subjects: viewSubjects,
    home: viewHome,
    deck: viewDeck,
    learn: viewLearn,
    // Pages in js/pages/: Focus Mode, My Calendar, My Progress and Settings
    waiting: viewWaiting,
    admin: (user) => K.pages.admin(user),
    focus: (user) => K.pages.focus(user),
    calendar: (user) => K.pages.calendar(user),
    progress: (user) => K.pages.progress(user),
    settings: (user) => K.pages.settings(user),
    ai: (user) => K.pages.ai(user)
  };
  // Old addresses that moved: My Work became My Calendar (its notebook is in My Progress)
  const MOVED = { work: 'calendar' };
  // Screens the admin uses (the admin has no deck)
  const ADMIN_SCREENS = ['admin', 'settings'];
  // Screens that need a finished deck
  const DECK_SCREENS = ['home', 'deck', 'learn', 'focus', 'calendar', 'progress', 'settings', 'ai'];

  function levelDone(d) {
    return Boolean(d.board && d.level && (!C.needsGroup(d.board) || d.group));
  }

  function nextSetupPath(d) {
    if (!d.board) return 'board';
    if (!levelDone(d)) return 'level';
    return 'subjects';
  }

  function startPath(user) {
    if (user.admin) return 'admin';
    return user.profile.complete && !user.draft ? 'home' : nextSetupPath(S.getDraft());
  }

  let lastPath = null;

  function render() {
    const path = location.hash.replace(/^#/, '');
    if (MOVED[path]) return go(MOVED[path]);
    const user = S.currentUser();
    const isAuthPage = path === 'login' || path === 'register';

    if (!user) {
      if (!isAuthPage) return go('login');
    } else if (user.admin) {
      if (!ADMIN_SCREENS.includes(path)) return go('admin');
    } else if (user.access === 'blocked') {
      S.logout();
      return go('login');
    } else if (user.access === 'pending') {
      if (path !== 'waiting') return go('waiting');
    } else {
      const draft = S.getDraft();
      if (isAuthPage || path === 'waiting' || path === 'admin' || !routes[path]) return go(startPath(user));
      if (DECK_SCREENS.includes(path) && !user.profile.complete) return go(nextSetupPath(draft));
      if (path === 'level' && !draft.board) return go('board');
      if (path === 'subjects' && !levelDone(draft)) return go(nextSetupPath(draft));
    }

    if (path !== lastPath) document.querySelectorAll('.toast').forEach((t) => t.remove());
    clearTimeout(redrawTimer);           // this draw is fresh: no redraw waiting for later
    staleView = false;
    // A redraw of the screen already showing (after a change) skips the
    // entrance animations; replaying them is what made the page jump.
    app.classList.toggle('still', path === lastPath);
    if (K.board) K.board.reset();
    document.body.dataset.screen = path;
    routes[path](user);
    drawBar(user);
    afterRender(user);

    if (path !== lastPath) {
      window.scrollTo(0, 0);
      const h1 = app.querySelector('h1');
      if (h1 && lastPath !== null) h1.focus({ preventScroll: true });
      lastPath = path;
    }
  }

  window.addEventListener('hashchange', render);

  // Runs after every screen is drawn. Glass already on the page (the top bar,
  // a timer pod that was only patched) is left alone; new glass is mounted.
  function afterRender(user) {
    const ready = user && (user.profile.complete || user.admin);
    const set = ready ? K.track.settings() : K.track.DEFAULTS;
    if (K.liquidGlass) K.liquidGlass.mountAll(document, '.glass', { motion: set.glass });
    applyWallpaper(set);
    if (K.timer) K.timer.sync();
    if (ready) setTimeout(checkAwards, 400);
  }

  /* ---------- Refresh: change only what changed ----------
     Focus Mode, My Calendar and My Progress can update their parts in place
     (a page's refresh(user, why) function). Redrawing a whole screen for a
     small change is what made it jump, so this is tried first.
     why: 'mine' (this student's record changed) or 'board' (someone else's). */
  function refresh(why = 'mine') {
    const screen = document.body.dataset.screen;
    const page = K.pages && K.pages[screen];
    const user = S.currentUser();
    const fit = user && !user.admin && user.access === 'ok' && user.profile.complete && !user.draft;
    if (fit && page && typeof page.refresh === 'function' && lastPath === screen && app.querySelector('main')) {
      page.refresh(user, why);
      drawBar(user);
      afterRender(user);
      return;
    }
    render();
  }

  /* ---------- Wallpaper on or still (Settings) ---------- */
  const wallpaper = document.getElementById('wallpaper');
  function applyWallpaper(set) {
    if (!wallpaper) return;
    const play = set.wallpaper && !reducedMotion;
    if (play && wallpaper.paused) wallpaper.play().catch(() => {});
    if (!play && !wallpaper.paused) wallpaper.pause();
  }

  /* ---------- Awards: every 10 day streak and every top grade ---------- */
  function subjectName(key) {
    const user = S.currentUser();
    const s = user && selectedSubjects(user.profile).find((x) => x.key === key);
    return s ? s.name : 'General';
  }

  function checkAwards() {
    const user = S.currentUser();
    if (!user || user.admin || !user.profile.complete || K.study.isOpen()) return;
    const due = K.track.pendingAwards(user);
    if (!due.length) return;
    K.track.markAwards(due.map((a) => a.key));
    if (K.track.settings().awards) showAward(due[0]);
  }

  function showAward(a) {
    document.querySelectorAll('.award').forEach((x) => x.remove());
    const box = document.createElement('div');
    box.className = 'award';
    box.setAttribute('role', 'status');
    box.innerHTML = `
      <span class="award-mark" aria-hidden="true">${a.kind === 'streak' ? barIcon('flame') : '<b>' + esc(a.title.split(' ')[0]) + '</b>'}</span>
      <span class="award-text"><strong>${esc(a.title)}</strong><span>${esc(a.text)}</span></span>
      <button type="button" class="award-x" aria-label="Close message">×</button>`;
    document.body.appendChild(box);
    const close = () => { box.classList.add('is-leaving'); setTimeout(() => box.remove(), 300); };
    box.querySelector('.award-x').addEventListener('click', close);
    setTimeout(close, 7000);
    confetti();
  }

  // A change from AS Progress or another device: update quietly, unless the student is busy.
  // Changes to other people only matter on screens that show the board.
  let staleView = false;
  let redrawTimer = 0;
  let pendingWhy = null;
  const typing = () => document.activeElement && document.activeElement.matches('input, textarea, select');
  const BOARD_SCREENS = ['progress', 'focus', 'admin'];
  K.cloud.on((key) => {
    const user = S.currentUser();
    if (!user) return;
    const mine = key === `u:${user.id}`;
    if (!mine && !(BOARD_SCREENS.includes(document.body.dataset.screen) && (key === 'roster' || key.startsWith('u:')))) return;
    pendingWhy = mine || pendingWhy === 'mine' ? 'mine' : 'board';
    clearTimeout(redrawTimer);
    redrawTimer = setTimeout(redrawForData, 80);      // several changes at once: one update
  });
  // Never redraw under the student's hands: while they type in a field (on a
  // screen that would be redrawn whole), have the menu or a study card open,
  // or are mid-click or mid-drag, try again a little later.
  // (Redrawing as focus left a field could swallow the click that followed.)
  let pointerDown = false;
  document.addEventListener('pointerdown', () => { pointerDown = true; }, true);
  ['pointerup', 'pointercancel'].forEach((ev) => document.addEventListener(ev, () => setTimeout(() => { pointerDown = false; }, 0), true));
  function redrawForData() {
    const menu = document.getElementById('bar-menu');
    const page = K.pages && K.pages[document.body.dataset.screen];
    const patches = page && typeof page.refresh === 'function';
    if ((typing() && !patches) || pointerDown || K.study.isOpen() || (menu && !menu.hidden) || document.body.classList.contains('is-dragging')) {
      staleView = true;
      refreshStreak();
      if (K.timer) K.timer.sync();
      clearTimeout(redrawTimer);
      redrawTimer = setTimeout(redrawForData, 1500);
      return;
    }
    staleView = false;
    const why = pendingWhy || 'mine';
    pendingWhy = null;
    refresh(why);
  }

  // Study records changed (timer, sessions, ticks, tests): update the streak and look for awards
  let trackTimer = 0;
  window.addEventListener('deckademy:track', () => {
    clearTimeout(trackTimer);
    trackTimer = setTimeout(() => { refreshStreak(); checkAwards(); }, 0);
  });

  /* ---------- Shared pieces ---------- */

  // The liquid glass top bar: app name, streak and the account menu
  const BAR_SVG = {
    flame: '<path d="M12 21.5c-4 0-7-2.9-7-6.8 0-3 1.8-5 3.5-6.8.3 1.7 1.1 2.8 2.2 3.3.2-3.4 1.9-6.3 4.6-8.4-.2 2.7.9 4.6 2.3 6.2 1.1 1.4 1.9 3.1 1.9 5.1 0 4.2-3.2 7.4-7.5 7.4z"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    cards: '<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/>'
  };
  const barIcon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${BAR_SVG[name]}</svg>`;

  function streakLabel(st) {
    const days = plural(st.current, 'day', 'days');
    if (!st.current) return 'No streak yet. Study today to start one.';
    return st.doneToday ? `${days} in a row, including today.` : `${days} in a row. Study today to keep it going.`;
  }

  // Screens used to start with the bar; it is drawn into #bar-slot now, so this gives nothing.
  const topbar = () => '';

  // Draws the bar only when what it shows has changed (the sync line is kept up to date on its own)
  let barSig = null;
  function drawBar(user) {
    if (!barSlot) return;
    const html = barHTML(user);
    const sig = html.replace(/<span class="bar-sync" data-sync>[^<]*<\/span>/, '');
    if (sig === barSig && barSlot.firstElementChild) return;
    barSig = sig;
    barSlot.innerHTML = html;
  }

  function barHTML(user) {
    const admin = Boolean(user && user.admin);
    const ready = user && (user.profile.complete || admin);
    const st = ready && !admin ? K.track.streak() : null;
    const waiting = admin && K.board ? K.board.waitingCount() : 0;
    return `
      <div class="bar-wrap">
        <header class="glassbar glass">
          <span class="lg-surface" aria-hidden="true"></span>
          <a class="bar-name" href="#${user ? (admin ? 'admin' : 'home') : 'login'}">${APP_NAME}</a>
          ${user ? `
            <div class="bar-right">
              ${admin ? `<a class="bar-streak bar-role" href="#admin">Admin${waiting ? `<span class="bar-badge">${waiting} waiting</span>` : ''}</a>` : ''}
              ${st ? `
                <a class="bar-streak${st.doneToday ? ' is-lit' : ''}" href="#progress" data-bar-streak title="${esc(streakLabel(st))}">
                  ${barIcon('flame')}
                  <span class="bar-streak-n" aria-hidden="true">${st.current}</span>
                  <span class="bar-streak-word" aria-hidden="true">day streak</span>
                  <span class="sr-only">Streak: ${esc(streakLabel(st))} Open My Progress.</span>
                </a>` : ''}
              ${st ? `
                <button type="button" class="bar-ai" data-ai-open aria-expanded="${K.aiChat && K.aiChat.isOpen() ? 'true' : 'false'}" aria-controls="ai-drawer" title="Ask the AI Helper">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>
                  <span class="bar-ai-word">Ask AI</span>
                </button>` : ''}
              <button type="button" class="bar-who" data-bar-menu aria-expanded="false" aria-controls="bar-menu">
                <span class="bar-avatar" aria-hidden="true">${esc(user.nickname.charAt(0).toUpperCase())}</span>
                <span class="bar-nick">${esc(user.nickname)}</span>
                <span class="sr-only">, account options</span>
                ${barIcon('chevron')}
              </button>
            </div>` : ''}
        </header>
        ${user ? `
          <div class="bar-menu" id="bar-menu" hidden>
            <p class="bar-menu-head">Signed in as <strong>${esc(user.nickname)}</strong><span class="bar-sync" data-sync>${esc(syncText())}</span></p>
            ${admin ? `
              <a class="bar-item" href="#admin">${barIcon('cards')}Admin</a>
              <a class="bar-item" href="#settings">${barIcon('gear')}Settings</a>` : ready ? `
              <a class="bar-item" href="#settings">${barIcon('gear')}Settings</a>
              <button type="button" class="bar-item" data-action="edit">${barIcon('cards')}Change board or subjects</button>` : ''}
            <button type="button" class="bar-item" data-action="logout">${barIcon('out')}Log out</button>
          </div>` : ''}
      </div>`;
  }

  // How the link to AS Progress is doing, for the account menu and Settings
  function syncText() {
    const st = K.cloud.state();
    if (!st.configured) return 'Not connected to AS Progress. Reload when online.';
    if (!st.online) return st.pending ? `Offline. ${plural(st.pending, 'change waits', 'changes wait')} on this device.` : 'Offline. Saved on this device.';
    return st.pending ? 'Saving to AS Progress…' : 'Synced with AS Progress';
  }
  K.cloud.onStatus(() => {
    document.querySelectorAll('[data-sync]').forEach((el) => { el.textContent = syncText(); });
  });

  // Brings the streak in the bar up to date without touching the rest of the page
  function refreshStreak() {
    drawBar(S.currentUser());
    if (K.liquidGlass && barSlot.querySelector('.glass')) K.liquidGlass.mountAll(barSlot, '.glass', { motion: K.track.settings().glass });
  }

  function setMenu(open) {
    const btn = document.querySelector('[data-bar-menu]');
    const menu = document.getElementById('bar-menu');
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    if (open) menu.querySelector('.bar-item').focus({ preventScroll: true });
  }

  document.addEventListener('click', (e) => {
    const menu = document.getElementById('bar-menu');
    if (menu && !menu.hidden && !e.target.closest('#bar-menu, [data-bar-menu]')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    const menu = document.getElementById('bar-menu');
    if (e.key === 'Escape' && menu && !menu.hidden) {
      setMenu(false);
      document.querySelector('[data-bar-menu]').focus();
    }
  });
  document.addEventListener('focusin', (e) => {
    const menu = document.getElementById('bar-menu');
    if (menu && !menu.hidden && !e.target.closest('#bar-menu, [data-bar-menu]')) setMenu(false);
  });

  function storageWarning() {
    return S.persistent() ? '' : `
      <p class="notice" role="status">This browser is blocking storage, so Deckademy cannot keep a copy on this device. Your work still saves to AS Progress while you are online.</p>`;
  }

  function field({ id, label, hint, type = 'text', autocomplete, meter }) {
    const describedBy = [hint ? `h-${id}` : null, meter ? `m-${id}` : null, `e-${id}`].filter(Boolean).join(' ');
    return `
      <div class="field" data-field="${id}">
        <label for="f-${id}">${label}</label>
        ${hint ? `<p class="hint" id="h-${id}">${hint}</p>` : ''}
        <div class="input-wrap${type === 'password' ? ' has-reveal' : ''}">
          <input id="f-${id}" name="${id}" type="${type}" autocomplete="${autocomplete}"
            ${type === 'text' ? 'autocapitalize="off" spellcheck="false"' : ''} aria-describedby="${describedBy}">
          ${type === 'password' ? `<button type="button" class="reveal" data-action="reveal" aria-controls="f-${id}" aria-pressed="false">Show</button>` : ''}
        </div>
        ${meter ? `<div class="meter" id="m-${id}" data-level="0"><span class="meter-bar"><i></i><i></i><i></i><i></i></span><span class="meter-text">Use at least 6 characters</span></div>` : ''}
        <p class="error" id="e-${id}" hidden></p>
      </div>`;
  }

  function showErrors(form, errors) {
    form.querySelectorAll('.field').forEach((el) => {
      const id = el.dataset.field;
      const input = el.querySelector('input');
      const msg = el.querySelector('.error');
      if (errors[id]) {
        input.setAttribute('aria-invalid', 'true');
        msg.textContent = errors[id];
        msg.hidden = false;
        el.classList.remove('shake');
        void el.offsetWidth;            // restart the shake animation
        el.classList.add('shake');
      } else {
        input.removeAttribute('aria-invalid');
        msg.textContent = '';
        msg.hidden = true;
      }
    });
    const summary = form.querySelector('.form-error');
    summary.textContent = errors.form || '';
    summary.hidden = !errors.form;
    const firstBad = form.querySelector('[aria-invalid="true"]');
    if (firstBad) firstBad.focus();
  }

  /* Password strength meter: length plus mix of letters, numbers, symbols */
  function strength(pw) {
    if (!pw || pw.length < 6) return { level: pw ? 1 : 0, text: pw ? 'Too short' : 'Use at least 6 characters' };
    let score = 1;
    if (pw.length >= 10) score++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
    if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
    else if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 0.5;
    const level = Math.min(4, Math.max(1, Math.round(score)));
    return { level, text: ['', 'Weak', 'Okay', 'Strong', 'Very strong'][level] };
  }

  /* ---------- Log in and create account ---------- */
  const PRIVACY = '<p class="privacy">Deckademy uses your AS Progress account, saved in the AS Progress database. Passwords are saved as a scrambled SHA-256 code, never as the password itself.</p>';

  function viewLogin(user) {
    app.innerHTML = topbar(user) + `
      <main class="page auth enter">
        <section class="panel auth-panel">
          <h1 tabindex="-1">Welcome back</h1>
          <p class="lede">Log in with your AS Progress username and password. Your sessions, timer and tests are the same in both apps.</p>
          ${storageWarning()}
          <form id="login-form" novalidate>
            ${field({ id: 'nickname', label: 'Username', autocomplete: 'username' })}
            ${field({ id: 'password', label: 'Password', type: 'password', autocomplete: 'current-password' })}
            <p class="form-error" role="alert" hidden></p>
            <button type="submit" class="btn btn-primary">Log in</button>
          </form>
          <p class="switch">New here? <a class="link" href="#register">Create an account</a></p>
          ${PRIVACY}
        </section>
      </main>`;

    const form = document.getElementById('login-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nickname = form.nickname.value.trim();
      const password = form.password.value;
      const errors = {};
      if (!nickname) errors.nickname = 'Enter your username.';
      if (!password) errors.password = 'Enter your password.';
      showErrors(form, errors);
      if (Object.keys(errors).length) return;

      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      const result = await S.login(nickname, password);
      button.disabled = false;
      if (!result.ok) return showErrors(form, { [result.field || 'form']: result.error });
      const me = S.currentUser();
      K.board.load(true);
      if (me.access === 'pending') return go('waiting');
      if (me.profile.complete) K.track.ensureSubjects();
      go(startPath(me));
    });
  }

  function viewRegister(user) {
    app.innerHTML = topbar(user) + `
      <main class="page auth enter">
        <section class="panel auth-panel">
          <h1 tabindex="-1">Start your study deck</h1>
          <p class="lede">Your subjects, papers and topics in one place. This also makes an AS Progress account, which the AS Progress admin admits before you start.</p>
          ${storageWarning()}
          <form id="register-form" novalidate>
            ${field({ id: 'nickname', label: 'Username', hint: 'Not your real name. 3 to 16 letters, numbers or underscores.', autocomplete: 'username' })}
            ${field({ id: 'password', label: 'Password', hint: 'Make up a new one just for this app.', type: 'password', autocomplete: 'new-password', meter: true })}
            ${field({ id: 'confirm', label: 'Type the password again', type: 'password', autocomplete: 'new-password' })}
            <p class="form-error" role="alert" hidden></p>
            <button type="submit" class="btn btn-primary">Create account</button>
          </form>
          <p class="switch">Already have an account? <a class="link" href="#login">Log in</a></p>
          ${PRIVACY}
        </section>
      </main>`;

    const form = document.getElementById('register-form');
    const meter = document.getElementById('m-password');
    form.password.addEventListener('input', () => {
      const s = strength(form.password.value);
      meter.dataset.level = s.level;
      meter.querySelector('.meter-text').textContent = s.text;
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nickname = form.nickname.value.trim();
      const password = form.password.value;
      const confirm = form.confirm.value;
      const errors = {};

      const nickError = S.validateNickname(nickname);
      if (nickError) errors.nickname = nickError;

      const passError = S.validatePassword(password);
      if (passError) errors.password = passError;
      else if (password !== confirm) errors.confirm = 'The two passwords do not match.';

      showErrors(form, errors);
      if (Object.keys(errors).length) return;

      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      const result = await S.register(nickname, password);
      button.disabled = false;
      if (!result.ok) return showErrors(form, { [result.field || 'form']: result.error });
      go('waiting');
    });
  }

  /* ---------- Waiting for the AS Progress admin ----------
     New AS Progress accounts start "pending" until the admin admits them.
     Deckademy keeps the same gate. Admission arrives live; the button checks by hand. */
  function viewWaiting(user) {
    app.innerHTML = topbar(user) + `
      <main class="page auth enter">
        <section class="panel auth-panel">
          <h1 tabindex="-1">Waiting to be let in</h1>
          <p class="lede">Your account <strong>${esc(user.nickname)}</strong> is made. The AS Progress admin needs to admit it before you can start. This page moves on by itself once they do.</p>
          <div class="set-actions wait-actions">
            <button type="button" class="btn btn-primary" data-check>Check again</button>
            <button type="button" class="btn btn-ghost" data-action="logout">Log out</button>
          </div>
          <p class="hint" role="status" data-check-status></p>
        </section>
      </main>`;
    const btn = app.querySelector('[data-check]');
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      const status = app.querySelector('[data-check-status]');
      status.textContent = 'Checking…';
      await S.refresh();
      btn.disabled = false;
      const me = S.currentUser();
      if (me && me.access !== 'pending') render();
      else status.textContent = K.cloud.state().online ? 'Still waiting for the admin.' : 'Could not reach AS Progress. Check the internet connection.';
    });
  }

  /* ---------- Setup wizard frame ---------- */
  const STEPS = [
    { n: 1, label: 'Board', path: 'board' },
    { n: 2, label: 'Level', path: 'level' },
    { n: 3, label: 'Subjects', path: 'subjects' }
  ];

  function progress(current, draft) {
    const reachable = (n) => n === 1 || (n === 2 && draft.board) || (n === 3 && levelDone(draft));
    return `
      <nav class="progress" aria-label="Setup steps" style="--done:${(current - 1) / (STEPS.length - 1)}">
        <span class="progress-track" aria-hidden="true"><span></span></span>
        <ol>
          ${STEPS.map((s) => {
            const state = s.n === current ? 'current' : s.n < current ? 'done' : 'todo';
            const inner = `<span class="num" aria-hidden="true">${state === 'done' ? '✓' : s.n}</span><span class="step-label">${s.label}</span>`;
            const canGo = s.n !== current && reachable(s.n);
            return `<li class="${state}" ${state === 'current' ? 'aria-current="step"' : ''}>${
              canGo ? `<a href="#${s.path}">${inner}</a>` : `<span class="step-inner">${inner}</span>`
            }</li>`;
          }).join('')}
        </ol>
      </nav>`;
  }

  function choiceChips(draft) {
    const b = C.board(draft.board);
    const l = draft.board && draft.level ? C.level(draft.board, draft.level) : null;
    const g = draft.group ? C.group(draft.group) : null;
    const chips = [
      b ? `<a class="chip" href="#board" style="--c:${b.color}">${esc(b.name)}</a>` : '',
      l ? `<a class="chip" href="#level">${esc(l.name)}</a>` : '',
      g ? `<a class="chip" href="#level">${esc(g.name)} group</a>` : ''
    ].join('');
    return chips ? `<div class="chips" aria-label="Your choices so far">${chips}</div>` : '';
  }

  function wizard(user, step, draft, body) {
    const editing = user.profile.complete;
    app.innerHTML = topbar(user) + `
      <main class="page wizard enter">
        <div class="wizard-top">
          ${progress(step, draft)}
          <div class="wizard-meta">
            ${choiceChips(draft)}
            ${editing ? '<button type="button" class="link-btn" data-action="cancel-edit">Cancel and keep my saved deck</button>' : ''}
          </div>
        </div>
        <section class="panel step-panel">${body}</section>
      </main>`;
  }

  function refreshChips(draft) {
    const meta = app.querySelector('.wizard-meta');
    if (!meta) return;
    const old = meta.querySelector('.chips');
    const html = choiceChips(draft);
    if (old) old.outerHTML = html || '<span class="chips"></span>';
    else meta.insertAdjacentHTML('afterbegin', html);
  }

  function tile({ name, value, checked, color, big, title, sub, extra }) {
    return `
      <label class="tile ${checked ? 'is-checked' : ''}" style="--c:${color}">
        <input type="radio" name="${name}" value="${esc(value)}" ${checked ? 'checked' : ''}>
        <span class="tile-big" aria-hidden="true">${big}</span>
        <span class="tile-text">
          <span class="tile-title">${esc(title)}</span>
          ${sub ? `<span class="tile-sub">${esc(sub)}</span>` : ''}
          ${extra ? `<span class="tile-extra">${esc(extra)}</span>` : ''}
        </span>
        <span class="tick" aria-hidden="true">✓</span>
      </label>`;
  }

  function syncTiles(scope) {
    scope.querySelectorAll('.tile').forEach((el) => {
      const on = el.querySelector('input').checked;
      if (on && !el.classList.contains('is-checked')) pop(el);
      el.classList.toggle('is-checked', on);
    });
  }

  function pop(el) {
    if (reducedMotion || !el.animate) return;
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.04) rotate(-0.6deg)' }, { transform: 'scale(1)' }],
      { duration: 280, easing: 'cubic-bezier(.3,1.6,.5,1)' });
  }

  /* ---------- Step 1: board ---------- */
  function viewBoard(user) {
    const draft = S.getDraft();
    wizard(user, 1, draft, `
      <h1 tabindex="-1">Pick your exam board</h1>
      <p class="lede">Your board sets your syllabus codes, papers and topics. You can change it later.</p>
      <form id="board-form">
        <fieldset class="tiles tiles-2">
          <legend class="sr-only">Exam board</legend>
          ${C.boards.map((b) => tile({
            name: 'board', value: b.id, checked: draft.board === b.id,
            color: b.color, big: esc(b.short), title: b.name, sub: b.blurb
          })).join('')}
        </fieldset>
        <div class="actions">
          <button type="submit" class="btn btn-primary" ${draft.board ? '' : 'disabled'}>Continue</button>
        </div>
      </form>`);

    const form = document.getElementById('board-form');
    form.addEventListener('change', (e) => {
      if (e.target.name !== 'board') return;
      const d = S.getDraft();
      if (d.board !== e.target.value) {
        d.board = e.target.value;
        d.level = null;
        d.group = null;
        d.subjects = [];
      }
      S.saveDraft(d);
      syncTiles(form);
      form.querySelector('[type="submit"]').disabled = false;
      refreshChips(d);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (S.getDraft().board) go('level');
    });
  }

  /* ---------- Step 2: level (and group for NCTB) ---------- */
  const LEVEL_BIG = { o: 'O', as: 'AS', a2: 'A2', ssc: 'SSC', hsc: 'HSC' };
  const GROUP_ICON = { science: 'flask', business: 'briefcase' };

  function viewLevel(user) {
    const draft = S.getDraft();
    const board = C.board(draft.board);
    const needsGroup = C.needsGroup(draft.board);

    const levelTiles = C.levelsFor(draft.board).map((l) => {
      const count = needsGroup ? null : C.subjectsFor(draft.board, l.id).filter((s) => !s.unavailable).length;
      return tile({
        name: 'level', value: l.id, checked: draft.level === l.id, color: board.color,
        big: LEVEL_BIG[l.id], title: l.name, sub: l.sub, extra: count ? `${count} subjects available` : null
      });
    }).join('');

    wizard(user, 2, draft, `
      <h1 tabindex="-1">Pick your level</h1>
      <p class="lede">${needsGroup
        ? 'Choose your exam, then your group. Your group decides your subjects.'
        : `AS and A2 are the two halves of A Level. Pick the one you are sitting next.`}</p>
      <form id="level-form">
        <fieldset class="tiles ${needsGroup ? 'tiles-2' : 'tiles-3'}">
          <legend class="${needsGroup ? 'q-label' : 'sr-only'}">Level</legend>
          ${levelTiles}
        </fieldset>
        ${needsGroup ? `
          <fieldset class="tiles tiles-2">
            <legend class="q-label">Group</legend>
            ${C.groups.map((g) => tile({
              name: 'group', value: g.id, checked: draft.group === g.id, color: g.id === 'science' ? '#4D8B50' : '#C87D52',
              big: `<svg viewBox="0 0 24 24">${SVG[GROUP_ICON[g.id]]}</svg>`, title: g.name
            })).join('')}
          </fieldset>` : ''}
        <div class="actions">
          <a class="btn btn-ghost" href="#board">Back</a>
          <button type="submit" class="btn btn-primary" ${levelDone(draft) ? '' : 'disabled'}>Continue</button>
        </div>
      </form>`);

    const form = document.getElementById('level-form');
    form.addEventListener('change', (e) => {
      const d = S.getDraft();
      if (e.target.name === 'level') d.level = e.target.value;
      if (e.target.name === 'group') d.group = e.target.value;

      if (needsGroup) {
        // NCTB students take every subject in their group, so start with all of them in the deck.
        d.subjects = d.level && d.group ? C.subjectsFor(d.board, d.level, d.group).map((s) => s.key) : [];
      } else {
        // Keep subjects that still exist at the new level (for example AS to A2).
        const keys = C.subjectsFor(d.board, d.level).filter((s) => !s.unavailable).map((s) => s.key);
        d.subjects = d.subjects.filter((k) => keys.includes(k));
      }
      S.saveDraft(d);
      syncTiles(form);
      form.querySelector('[type="submit"]').disabled = !levelDone(d);
      refreshChips(d);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (levelDone(S.getDraft())) go('subjects');
    });
  }

  /* ---------- Subject cards (used on the subjects step and at home) ---------- */
  // With a study context ({ board, level }) every topic opens its notes
  function topicsHTML(s, study) {
    return s.topicGroups.map((g) => `
      ${g.name ? `<p class="topic-group">${esc(g.name)}</p>` : ''}
      <ul class="topic-list">${g.topics.map((t) => {
        const key = study ? K.notes.keyOf(study.board, study.level, s.key, g.name, t) : null;
        return key && K.notes.get(key)
          ? `<li><button type="button" class="topic-btn" ${studyAttrs(key, t, s)}>${esc(t)}</button></li>`
          : `<li>${esc(t)}</li>`;
      }).join('')}</ul>`).join('');
  }

  function studyAttrs(key, topic, s) {
    return `data-study-key="${esc(key)}" data-topic="${esc(topic)}" data-subject="${esc(s.name)}" data-colour="${esc(look(s.key).c)}"`;
  }

  function cardHTML(s, opts = {}) {
    const l = look(s.key);
    const id = `cb-${s.key}`;
    const facts = [
      s.papers ? plural(s.papers.length, 'paper', 'papers') : null,
      s.topicCount ? plural(s.topicCount, 'topic', 'topics') : null
    ].filter(Boolean);

    if (s.unavailable) {
      return `
        <li class="slot">
          <article class="card is-unavailable" style="--c:${l.c}">
            <div class="card-inner"><div class="face front">
              <div class="card-hit">
                <span class="band">${icon(s.key)}</span>
                <span class="card-body">
                  <span class="card-name">${esc(s.name)}</span>
                  <span class="card-note">${esc(s.unavailable)}</span>
                </span>
              </div>
              <span class="stamp-off" aria-hidden="true">Not offered</span>
            </div></div>
          </article>
        </li>`;
    }

    const Hit = opts.selectable ? 'label' : 'div';
    const front = `
      <div class="face front">
        <${Hit} class="card-hit" ${opts.selectable ? `for="${id}"` : ''}>
          <span class="band">${icon(s.key)}<span class="code">${s.code ? `#${esc(s.code)}` : esc(opts.levelName || '')}</span></span>
          <span class="card-body">
            <span class="card-name">${esc(s.name)}</span>
            ${s.note ? `<span class="card-note">${esc(s.note)}</span>` : ''}
            ${facts.length ? `<span class="facts">${facts.map((f) => `<span>${f}</span>`).join('')}</span>` : ''}
            ${s.papers ? `<span class="paper-list">${s.papers.map((p) => `<span>${esc(p)}</span>`).join('')}</span>` : ''}
            ${s.buildsOn ? `<span class="builds-on">Builds on AS: ${esc(s.buildsOn.join(', '))}</span>` : ''}
          </span>
        </${Hit}>
        <div class="card-foot">
          ${s.topicCount ? '<button type="button" class="flip-btn" data-flip>See topics</button>' : '<span></span>'}
          ${opts.selectable ? (opts.locked
            ? '<span class="pill pill-locked">Compulsory</span>'
            : `<label class="pill pill-add" for="${id}"><span class="when-off">Add to deck</span><span class="when-on">In your deck</span></label>`) : ''}
        </div>
      </div>`;

    const back = s.topicCount ? `
      <div class="face back" inert>
        <p class="back-title">${esc(s.name)}</p>
        <p class="back-sub">${plural(s.topicCount, 'topic', 'topics')}${opts.study ? '. Tap one to study it.' : ' in the syllabus'}</p>
        <div class="back-scroll" tabindex="0" aria-label="${esc(s.name)} topics">${topicsHTML(s, opts.study)}</div>
        <button type="button" class="flip-btn" data-flip>Back to card</button>
      </div>` : '';

    return `
      <li class="slot">
        <article class="card ${opts.checked ? 'is-in' : ''} ${opts.locked ? 'is-locked' : ''}" data-key="${esc(s.key)}" style="--c:${l.c}">
          ${opts.selectable ? `<input type="checkbox" class="card-check" id="${id}" name="subject" value="${esc(s.key)}" ${opts.checked ? 'checked' : ''} ${opts.locked ? 'disabled' : ''} aria-label="Add ${esc(s.name)} to your deck">` : ''}
          <div class="card-inner">${front}${back}</div>
          <span class="glare" aria-hidden="true"></span>
        </article>
      </li>`;
  }

  // Every card in a grid gets the same height, sized to the longest paper list
  function cardHeight(list) {
    const most = Math.max(0, ...list.map((s) => (s.papers ? s.papers.length : 0)));
    return most === 0 ? 300 : most <= 2 ? 350 : 400;
  }

  function selectedSubjects(draft) {
    if (!levelDone(draft)) return [];
    return C.subjectsFor(draft.board, draft.level, draft.group)
      .filter((s) => !s.unavailable && (s.compulsory || draft.subjects.includes(s.key)));
  }

  /* ---------- Step 3: subjects ---------- */
  function trayHTML(subjects) {
    return `
      <div class="tray-stack" aria-hidden="true">
        ${subjects.length
          ? subjects.map((s, i) => `<span class="mini" data-key="${esc(s.key)}" style="--c:${look(s.key).c};--i:${i}">${icon(s.key)}</span>`).join('')
          : '<span class="mini mini-empty">?</span>'}
      </div>
      <p class="tray-count" aria-live="polite">${subjects.length ? `${plural(subjects.length, 'card', 'cards')} in your deck` : 'Your deck is empty'}</p>`;
  }

  function viewSubjects(user) {
    const draft = S.getDraft();
    const board = C.board(draft.board);
    const level = C.level(draft.board, draft.level);
    const list = C.subjectsFor(draft.board, draft.level, draft.group);
    const choosable = list.filter((s) => !s.unavailable && !s.compulsory);
    const needsGroup = C.needsGroup(draft.board);

    const intro = needsGroup
      ? 'Compulsory subjects are already in your deck. Remove any group subject you are not taking.'
      : draft.level === 'a2'
        ? 'Add the subjects you are finishing at A2. Each card shows the A2 papers you will sit.'
        : 'Tap a card to add it to your deck. Flip it to see the syllabus topics.';

    wizard(user, 3, draft, `
      <h1 tabindex="-1">Build your deck</h1>
      <p class="lede">${esc(board.name)}, ${esc(level.name)}${draft.group ? `, ${esc(C.group(draft.group).name)} group` : ''}. ${intro}</p>
      <form id="subjects-form">
        ${choosable.length > 1 ? `
          <div class="list-tools">
            <button type="button" class="link-btn" data-select="all">Add all</button>
            <button type="button" class="link-btn" data-select="none">Clear deck</button>
          </div>` : ''}
        <fieldset class="card-fieldset">
          <legend class="sr-only">Subjects</legend>
          <ul class="card-grid" style="--card-h:${cardHeight(list)}px">
            ${list.map((s) => cardHTML(s, {
              selectable: true,
              checked: s.compulsory || draft.subjects.includes(s.key),
              locked: s.compulsory,
              study: { board: draft.board, level: draft.level }
            })).join('')}
          </ul>
        </fieldset>
        <div class="tray" role="region" aria-label="Your deck">
          <div class="tray-info">${trayHTML(selectedSubjects(draft))}</div>
          <div class="tray-actions">
            <a class="btn btn-ghost" href="#level">Back</a>
            <button type="submit" class="btn btn-primary">Save my deck</button>
          </div>
        </div>
      </form>`);

    const form = document.getElementById('subjects-form');
    const trayInfo = form.querySelector('.tray-info');
    const save = form.querySelector('[type="submit"]');

    function update(addedKeys = []) {
      const d = S.getDraft();
      d.subjects = Array.from(form.querySelectorAll('input[name="subject"]'))
        .filter((i) => i.checked).map((i) => i.value);
      S.saveDraft(d);
      form.querySelectorAll('.card[data-key]').forEach((card) => {
        const input = card.querySelector('.card-check');
        if (input) card.classList.toggle('is-in', input.checked);
      });
      const chosen = selectedSubjects(d);
      trayInfo.innerHTML = trayHTML(chosen);
      save.disabled = chosen.length === 0;
      addedKeys.forEach((k, i) => flyToTray(k, i * 70));
    }

    form.addEventListener('change', (e) => {
      if (e.target.name !== 'subject') return;
      update(e.target.checked ? [e.target.value] : []);
    });
    form.querySelectorAll('[data-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const all = btn.dataset.select === 'all';
        const added = [];
        form.querySelectorAll('input[name="subject"]:not(:disabled)').forEach((i) => {
          if (all && !i.checked) added.push(i.value);
          i.checked = all;
        });
        update(added);
      });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selectedSubjects(S.getDraft()).length) return;
      S.commitDraft();
      K.track.ensureSubjects();     // the deck's subjects appear in AS Progress too
      celebrate = true;
      go('home');
    });

    save.disabled = selectedSubjects(draft).length === 0;
  }

  /* A copy of the card's colour band flies into the deck tray */
  function flyToTray(key, delay) {
    const card = app.querySelector(`.card[data-key="${key}"] .band`);
    const mini = app.querySelector(`.tray .mini[data-key="${key}"]`);
    if (!card || !mini) return;
    if (reducedMotion || !mini.animate) return;

    const from = card.getBoundingClientRect();
    const to = mini.getBoundingClientRect();
    const ghost = document.createElement('div');
    ghost.className = 'ghost';
    ghost.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;--c:${look(key).c}`;
    ghost.innerHTML = icon(key);
    document.body.appendChild(ghost);
    mini.style.opacity = '0';

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const sx = to.width / from.width;
    const sy = to.height / from.height;
    const flight = ghost.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(${(1 + sx) / 2}, ${(1 + sy) / 2}) rotate(-12deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy}) rotate(0deg)`, opacity: 0.9 }
    ], { duration: 620, delay, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' });

    flight.onfinish = () => {
      ghost.remove();
      mini.style.opacity = '';
      mini.animate([{ transform: 'translateY(0) scale(1.35)' }, { transform: 'translateY(0) scale(1)' }],
        { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    };
  }

  /* ---------- Home ----------
     A greeting with the way into Focus Mode (or the sitting that is running),
     the six features as glass cards, and three small panels that make the
     screen useful at a glance:
       Today        today's events and tasks from My Calendar
       This week    study time each day against the daily goal, the streak
       Pick up      each subject's topics done, with the next one to study
     The panels update in place when the record changes (home's refresh). */
  const FEATURE_SVG = {
    subjects: '<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17.5h3"/>',
    learning: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
    progress: '<path d="M4 20V11M10 20V5M16 20v-6M22 20H2"/>',
    ai: '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    focus: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>'
  };

  function features(user) {
    const count = selectedSubjects(user.profile).length;
    return [
      { id: 'subjects', title: 'My Subjects', sub: `${plural(count, 'card', 'cards')} in your deck`, href: '#deck' },
      { id: 'learning', title: 'My Learning', sub: 'Notes, flashcards and quizzes', href: '#learn' },
      { id: 'calendar', title: 'My Calendar', sub: 'Plan events and tasks by day', href: '#calendar' },
      { id: 'progress', title: 'My Progress', sub: 'Hours, tests and your notebook', href: '#progress' },
      { id: 'focus', title: 'Focus Mode', sub: K.track.sitting() ? 'A sitting is running' : 'Timed study that counts', href: '#focus' },
      { id: 'ai', title: 'AI Helper', sub: 'Assistant, weak spots and predicted grades', href: '#ai' }
    ];
  }

  // Liquid glass cards: js/liquid-glass.js adds the moving edge, droplet and ripples
  function featureButton(f, i) {
    const inner = `
      <span class="lg-surface" aria-hidden="true"></span>
      <span class="feat-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${FEATURE_SVG[f.id]}</svg></span>
      <span class="feat-text"><span class="feat-title">${esc(f.title)}</span><span class="feat-sub">${esc(f.sub)}</span></span>
      ${f.href
        ? '<svg class="feat-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>'
        : '<span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span>'}`;
    const style = `--i:${i}`;
    return f.href
      ? `<a class="feat glass" href="${f.href}" style="${style}">${inner}</a>`
      : `<button type="button" class="feat glass" data-soon="${esc(f.title)}" style="${style}">${inner}</button>`;
  }

  let celebrate = false;          // confetti the first time a deck is saved

  // The hour in Dhaka, for the greeting
  function greeting() {
    const h = new Date(Date.now() + 6 * 3600 * 1000).getUTCHours();
    return h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  }

  function homeLiveHTML() {
    const live = K.track.sitting();
    if (!live) return '<a class="btn btn-primary" href="#focus">Start a sitting</a>';
    return `
      <a class="home-live" href="#focus">
        <span class="home-live-dot${live.paused ? ' is-paused' : ''}" aria-hidden="true"></span>
        <span class="home-live-clock" data-live-clock>${K.track.clock(live.ms)}</span>
        <span class="home-live-sub">${esc(K.track.subjectName(live.subjectId))}, ${live.paused ? 'paused' : esc(K.track.MODES[live.mode].toLowerCase())}</span>
        <span class="sr-only">Open Focus Mode</span>
      </a>`;
  }

  // Today: events and tasks on today's date
  function homeTodayHTML() {
    const T = K.track;
    const today = T.dayKey();
    const list = T.tasksOn(today);
    const pending = T.tasksIn('pending').length;
    const STATE = { upcoming: 'Coming up', ask: 'Time is up', finished: 'Done', placing: '', pending: '' };
    const colour = (t) => { const k = t.subject && T.deckKeyFor(T.subjectName(t.subject)); return k ? look(k).c : '#8A9BB0'; };
    return `
      <div class="w-head">
        <h2 class="w-title" id="w-today">Today</h2>
        <a class="w-link" href="#calendar">My Calendar</a>
      </div>
      ${list.length ? `
        <ul class="today-list">
          ${list.map((t) => {
            const st = T.stateOf(t);
            const label = st === 'finished' && T.kindOf(t) === 'event' ? 'Happened' : STATE[st];
            return `
              <li class="today-row${st === 'finished' ? ' is-finished' : ''}" style="--c:${colour(t)}">
                <span class="dot-mark" data-kind="${T.kindOf(t)}" data-state="${st}" aria-hidden="true"></span>
                <span class="today-time">${esc(T.fmtTime(t.start))}</span>
                <span class="today-main">
                  <span class="today-title">${esc(t.title)}</span>
                  <span class="today-meta">${T.kindOf(t) === 'event' ? 'Event' : 'Task'}, ${esc(T.fmtDur(T.lengthOf(t)))}${label ? `, ${esc(label.toLowerCase())}` : ''}</span>
                </span>
              </li>`;
          }).join('')}
        </ul>` : `
        <div class="w-empty">
          <p>Nothing planned for today.</p>
          <a class="btn btn-small" href="#calendar">Plan your day</a>
        </div>`}
      ${pending ? `<a class="w-note" href="#calendar">${plural(pending, 'task waits', 'tasks wait')} in Pending for a new day</a>` : ''}`;
  }

  // This week: one bar per day, Monday to Sunday, against the daily goal
  function homeWeekHTML() {
    const T = K.track;
    const set = T.settings();
    const today = T.dayKey();
    const dow = (T.dayDate(today).getDay() + 6) % 7;            // 0 = Monday
    const monday = T.shiftDay(today, -dow);
    const days = Array.from({ length: 7 }, (_, i) => {
      const key = T.shiftDay(monday, i);
      return { key, future: key > today, today: key === today, mins: key > today ? 0 : T.daySplit(key).total };
    });
    const total = days.reduce((a, d) => a + d.mins, 0);
    const top = Math.max(set.goal * 1.25, ...days.map((d) => d.mins), 1);
    const st = T.streak();
    const todayMins = days[dow].mins;
    const goalPct = Math.min(100, Math.round((todayMins / set.goal) * 100));
    const name = (key, long) => T.dayDate(key).toLocaleDateString('en-GB', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { weekday: 'short' });
    const summary = days.filter((d) => !d.future).map((d) => `${name(d.key)} ${T.fmtDur(d.mins)}`).join(', ');
    return `
      <div class="w-head">
        <h2 class="w-title" id="w-week">This week</h2>
        <a class="w-link" href="#progress">My Progress</a>
      </div>
      <div class="week">
        <div class="week-figs">
          <p class="week-fig"><b>${T.fmtDur(total)}</b><span>studied this week</span></p>
          <p class="week-fig"><b>${st.current}</b><span>${st.current === 1 ? 'day' : 'days'} in a row, best ${st.best}</span></p>
          <div class="week-fig">
            <b>${T.fmtDur(todayMins)}</b><span>today, goal ${T.fmtDur(set.goal)}</span>
            <span class="meter-line" role="img" aria-label="${goalPct}% of today's goal"><i style="width:${goalPct}%"></i></span>
          </div>
        </div>
        <div class="wk" role="img" aria-label="Study time this week: ${esc(summary)}. Daily goal ${T.fmtDur(set.goal)}.">
          <div class="wk-plot">
            <span class="wk-goal" style="bottom:${(set.goal / top) * 100}%"><span>Goal ${T.fmtDur(set.goal)}</span></span>
            ${days.map((d) => `
              <div class="wk-col${d.today ? ' is-today' : ''}${d.future ? ' is-future' : ''}"${d.future ? '' : ` data-tip="${esc(`${T.fmtDur(d.mins)}|${name(d.key, true)}`)}"`}>
                <span class="wk-bar" style="height:${d.mins ? Math.max(3, (d.mins / top) * 100) : 0}%"></span>
              </div>`).join('')}
          </div>
          <div class="wk-x" aria-hidden="true">${days.map((d) => `<span class="${d.today ? 'is-today' : ''}">${name(d.key).slice(0, 3)}</span>`).join('')}</div>
        </div>
      </div>`;
  }

  // Pick up where you left off: each subject's topics done, and the next topic to study
  function homeContinueHTML(user) {
    const p = user.profile;
    const ticks = K.track.ticksOf();
    const rows = selectedSubjects(p).map((s) => {
      const topics = [];
      s.topicGroups.forEach((g) => g.topics.forEach((t) => {
        const key = K.notes.keyOf(p.board, p.level, s.key, g.name, t);
        if (K.notes.get(key)) topics.push({ key, t });
      }));
      const done = topics.filter((x) => ticks[x.key]).length;
      const next = topics.find((x) => !ticks[x.key]);
      return { s, total: topics.length, done, next };
    }).filter((r) => r.total);
    return `
      <div class="w-head">
        <h2 class="w-title" id="w-cont">Pick up where you left off</h2>
        <a class="w-link" href="#learn">My Learning</a>
      </div>
      <ul class="cont-list">
        ${rows.map(({ s, total, done, next }) => `
          <li class="cont-row" style="--c:${look(s.key).c}">
            <span class="cont-icon">${icon(s.key)}</span>
            <span class="cont-main">
              <span class="cont-name">${esc(s.name)}</span>
              <span class="cont-meter" role="img" aria-label="${done} of ${total} topics done"><i style="width:${(done / total) * 100}%"></i></span>
              <span class="cont-fig">${done} of ${total} topics done${next ? `. Next: ${esc(next.t)}` : ''}</span>
            </span>
            ${next
              ? `<button type="button" class="btn btn-small" ${studyAttrs(next.key, next.t, s)} aria-label="Study ${esc(next.t)}, ${esc(s.name)}">Study next</button>`
              : '<span class="cont-done">All done</span>'}
          </li>`).join('')}
      </ul>`;
  }

  function viewHome(user) {
    const p = user.profile;
    const board = C.board(p.board);
    const level = C.level(p.board, p.level);
    const group = p.group ? C.group(p.group) : null;
    const today = K.track.dayDate(K.track.dayKey()).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

    app.innerHTML = topbar(user) + `
      <main class="home enter">
        <header class="home-head">
          <div>
            <p class="home-date">${esc(today)}. ${esc(board.name)}, ${esc(level.name)}${group ? `, ${esc(group.name)} group` : ''}</p>
            <h1 class="home-hi" tabindex="-1">${esc(greeting())}, ${esc(user.nickname)}</h1>
          </div>
          <div class="home-head-act" data-home="live">${homeLiveHTML()}</div>
        </header>
        <div class="home-grid">
          <nav class="home-nav" aria-label="Features">${features(user).map(featureButton).join('')}</nav>
          <section class="w w-today" aria-labelledby="w-today" data-home="today">${homeTodayHTML()}</section>
          <section class="w w-week" aria-labelledby="w-week" data-home="week">${homeWeekHTML()}</section>
          <section class="w w-cont" aria-labelledby="w-cont" data-home="cont">${homeContinueHTML(user)}</section>
        </div>
      </main>`;
    K.pages.tips(app.querySelector('main'));

    if (celebrate) {
      celebrate = false;
      confetti();
    }
  }

  // Home's panels update in place, so the glass cards are never rebuilt
  K.pages.home = {
    refresh(user, why) {
      if (why === 'board') return;
      const main = app.querySelector('main.home');
      if (!main) return render();
      const part = (n) => main.querySelector(`[data-home="${n}"]`);
      const live = homeLiveHTML();
      if (part('live').dataset.html !== live.replace(/data-live-clock>[^<]*</, '')) {
        part('live').innerHTML = live;
        part('live').dataset.html = live.replace(/data-live-clock>[^<]*</, '');
      }
      part('today').innerHTML = homeTodayHTML();
      part('week').innerHTML = homeWeekHTML();
      part('cont').innerHTML = homeContinueHTML(user);
      const sub = main.querySelector('a.feat[href="#focus"] .feat-sub');
      if (sub) sub.textContent = K.track.sitting() ? 'A sitting is running' : 'Timed study that counts';
    }
  };

  /* ---------- My Subjects: the deck ---------- */
  function viewDeck(user) {
    const p = user.profile;
    const board = C.board(p.board);
    const level = C.level(p.board, p.level);
    const group = p.group ? C.group(p.group) : null;
    const subjects = selectedSubjects(p);

    app.innerHTML = topbar(user) + `
      <main class="page enter">
        <div class="deck-head">
          <div>
            <h1 tabindex="-1">My Subjects</h1>
            <p class="lede">${esc(board.name)}, ${esc(level.name)}${group ? `, ${esc(group.name)} group` : ''}. Flip a card to see its syllabus topics, then tap a topic to study it.</p>
          </div>
          <div class="actions">
            <a class="btn btn-ghost" href="#home">Back to home</a>
            <a class="btn btn-ghost" href="#learn">My Learning</a>
            <button type="button" class="btn btn-ghost" data-action="edit">Edit deck</button>
          </div>
        </div>
        <ul class="card-grid" style="--card-h:${cardHeight(subjects)}px">
          ${subjects.map((s) => cardHTML(s, { levelName: level.name, study: { board: p.board, level: p.level } })).join('')}
        </ul>
      </main>`;
  }

  /* ---------- My Learning: every topic in the deck ---------- */
  // Each topic: a tick to mark it done (the checklist from AS Progress) and a button to study it
  const TICK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function learnRows(s, study, scores, ticks) {
    return s.topicGroups.map((g) => `
      ${g.name ? `<p class="learn-group">${esc(g.name)}</p>` : ''}
      <ul class="learn-list">${g.topics.map((t) => {
        const key = K.notes.keyOf(study.board, study.level, s.key, g.name, t);
        if (!K.notes.get(key)) return '';
        const sc = scores[key];
        const status = sc
          ? `<span class="learn-score ${sc.best === sc.total ? 'is-full' : ''}">${sc.best}/${sc.total}</span>`
          : '<span class="learn-new">New</span>';
        return `<li class="learn-li"><button type="button" class="learn-tick" data-tick="${esc(key)}" aria-pressed="${Boolean(ticks[key])}" aria-label="Done: ${esc(t)}">${TICK_SVG}</button><button type="button" class="learn-row" ${studyAttrs(key, t, s)} data-search="${esc((t + ' ' + (g.name || '')).toLowerCase())}">
          <span class="learn-name">${esc(t)}</span>${status}</button></li>`;
      }).join('')}</ul>`).join('');
  }

  function learnCount(done, quizzed, total) {
    return `${done} of ${plural(total, 'topic', 'topics')} done, ${quizzed} quizzed`;
  }

  function subjectsWeight(s, p) {
    return 4 + s.topicGroups.reduce((n, g) => n + g.topics.length + (g.name ? 1 : 0), 0);
  }

  function viewLearn(user) {
    const p = user.profile;
    const level = C.level(p.board, p.level);
    const subjects = selectedSubjects(p);
    const study = { board: p.board, level: p.level };
    const scores = S.scores();
    const ticks = K.track.ticksOf();

    const panels = subjects.map((s, order) => {
      const keys = s.topicGroups.flatMap((g) => g.topics.map((t) => K.notes.keyOf(p.board, p.level, s.key, g.name, t)))
        .filter((k) => K.notes.get(k));
      const done = keys.filter((k) => ticks[k]).length;
      const quizzed = keys.filter((k) => scores[k]).length;
      return `
        <section class="learn-panel" id="learn-${esc(s.key)}" style="--c:${look(s.key).c};--o:${order}" data-learn-subject >
          <header class="learn-head">
            <span class="learn-icon">${icon(s.key)}</span>
            <div class="learn-title">
              <h2>${esc(s.name)}</h2>
              <p data-learn-count="${keys.length}" data-quizzed="${quizzed}">${learnCount(done, quizzed, keys.length)}</p>
            </div>
            <div class="learn-meter" aria-hidden="true"><span style="width:${keys.length ? (done / keys.length) * 100 : 0}%"></span></div>
          </header>
          ${learnRows(s, study, scores, ticks)}
        </section>`;
    });

    // Two balanced columns: each panel goes to the shorter one. On phones the
    // columns dissolve and --o puts the panels back in deck order.
    const cols = [[], []];
    const height = [0, 0];
    panels.forEach((html, i) => {
      const c = height[0] <= height[1] ? 0 : 1;
      cols[c].push(html);
      height[c] += subjectsWeight(subjects[i], p);
    });

    app.innerHTML = topbar(user) + `
      <main class="page enter learn">
        <div class="deck-head">
          <div>
            <h1 tabindex="-1">My Learning</h1>
            <p class="lede">${esc(level.name)} notes for every topic in your deck. Each topic has key points, flashcards and a short quiz. Tick a topic when you have it done.</p>
          </div>
          <div class="actions">
            <a class="btn btn-ghost" href="#home">Back to home</a>
          </div>
        </div>
        <div class="learn-tools">
          <label class="learn-search">
            <span class="sr-only">Find a topic</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <input type="search" id="learn-q" placeholder="Find a topic, e.g. moles or vectors" autocomplete="off">
          </label>
          <nav class="chips" aria-label="Jump to a subject">
            ${subjects.map((s) => `<a class="chip" href="#learn" data-jump="learn-${esc(s.key)}" style="--c:${look(s.key).c}">${esc(s.name)}</a>`).join('')}
          </nav>
        </div>
        <p class="learn-ai">${esc(K.study.AI_NOTE)}</p>
        <div class="learn-panels">${cols.map((c) => `<div class="learn-col">${c.join('')}</div>`).join('')}</div>
        <p class="learn-empty" hidden>No topic matches that search.</p>
      </main>`;

    const q = document.getElementById('learn-q');
    q.addEventListener('input', () => {
      const term = q.value.trim().toLowerCase();
      let any = false;
      app.querySelectorAll('[data-learn-subject]').forEach((panel) => {
        let shown = 0;
        panel.querySelectorAll('.learn-row').forEach((row) => {
          const hit = !term || row.dataset.search.includes(term);
          row.parentElement.hidden = !hit;
          if (hit) shown++;
        });
        panel.querySelectorAll('.learn-group').forEach((h) => {
          const list = h.nextElementSibling;
          h.hidden = !Array.from(list.children).some((li) => !li.hidden);
        });
        panel.hidden = shown === 0;
        if (shown) any = true;
      });
      app.querySelector('.learn-empty').hidden = any;
    });
  }

  // A short message at the bottom of the screen
  function toast(text, colour) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    if (colour) t.style.setProperty('--c', colour);
    t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  }

  /* ---------- Effects ---------- */

  // Confetti burst after saving a deck
  function confetti() {
    if (reducedMotion) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const colours = ['#8FB4DE', '#EEF2F8', '#5590CC', '#B7C2D1', '#C87D52', '#B99B46'];
    const bits = Array.from({ length: 150 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * W * 0.4,
      y: H * 0.3,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 15 - 5,
      size: 7 + Math.random() * 8,
      spin: Math.random() * Math.PI,
      vspin: (Math.random() - 0.5) * 0.35,
      colour: colours[(Math.random() * colours.length) | 0],
      strip: Math.random() < 0.6
    }));
    const start = performance.now();
    const LIFE = 2400;

    function frame(now) {
      const t = now - start;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = Math.max(0, 1 - t / LIFE);
      bits.forEach((b) => {
        b.vy += 0.38;
        b.vx *= 0.99;
        b.x += b.vx;
        b.y += b.vy;
        b.spin += b.vspin;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.spin);
        ctx.fillStyle = b.colour;
        if (b.strip) ctx.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
        else { ctx.beginPath(); ctx.arc(0, 0, b.size / 3, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      if (t < LIFE) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  // Holographic tilt: the card leans towards the pointer and the foil shine follows it
  let tilted = null;
  function resetTilt(card) {
    if (!card) return;
    card.classList.remove('is-tilting');
    ['--rx', '--ry', '--mx', '--my'].forEach((v) => card.style.removeProperty(v));
  }

  if (finePointer && !reducedMotion) {
    app.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.card:not(.is-unavailable)');
      if (card !== tilted) { resetTilt(tilted); tilted = card; }
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--ry', `${(px - 0.5) * 14}deg`);
      card.style.setProperty('--rx', `${(0.5 - py) * 12}deg`);
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
    });
    app.addEventListener('pointerleave', () => { resetTilt(tilted); tilted = null; });

  }

  /* ---------- Buttons that work on every screen (and in the top bar) ---------- */
  const onClick = (e) => {
    // Let the ripple on a glass home button show for a moment before the page changes
    const glassLink = e.target.closest('a.feat');
    if (glassLink && !reducedMotion && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      const href = glassLink.getAttribute('href');
      setTimeout(() => { location.hash = href; }, 180);
      return;
    }

    const tick = e.target.closest('[data-tick]');
    if (tick) {
      const on = K.track.toggleTick(tick.dataset.tick);
      tick.setAttribute('aria-pressed', String(on));
      const panel = tick.closest('.learn-panel');
      if (panel) {
        const total = panel.querySelectorAll('[data-tick]').length;
        const done = panel.querySelectorAll('[data-tick][aria-pressed="true"]').length;
        const count = panel.querySelector('[data-learn-count]');
        count.textContent = learnCount(done, Number(count.dataset.quizzed), total);
        panel.querySelector('.learn-meter span').style.width = `${total ? (done / total) * 100 : 0}%`;
      }
      return;
    }

    const topic = e.target.closest('[data-study-key]');
    if (topic) {
      e.preventDefault();
      K.study.open({
        key: topic.dataset.studyKey,
        topic: topic.dataset.topic,
        subject: topic.dataset.subject,
        colour: topic.dataset.colour,
        opener: topic,
        onClose: () => {
          if (document.body.dataset.screen === 'home') return refresh('mine');      // ticks and scores on the home panels
          // Redraw My Learning so the new score shows, keeping the search and scroll position
          if (document.body.dataset.screen !== 'learn') return;
          const y = window.scrollY;
          const term = (document.getElementById('learn-q') || {}).value || '';
          render();
          const q = document.getElementById('learn-q');
          if (q && term) { q.value = term; q.dispatchEvent(new Event('input')); }
          window.scrollTo(0, y);
        }
      });
      return;
    }

    const jump = e.target.closest('[data-jump]');
    if (jump) {
      e.preventDefault();
      const target = document.getElementById(jump.dataset.jump);
      if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    const flip = e.target.closest('[data-flip]');
    if (flip) {
      const card = flip.closest('.card');
      const flipped = card.classList.toggle('is-flipped');
      const front = card.querySelector('.front');
      const back = card.querySelector('.back');
      front.inert = flipped;
      back.inert = !flipped;
      const target = (flipped ? back : front).querySelector('[data-flip]');
      if (target) setTimeout(() => target.focus({ preventScroll: true }), reducedMotion ? 0 : 300);
      return;
    }

    const menuBtn = e.target.closest('[data-bar-menu]');
    if (menuBtn) {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
      return;
    }

    const soon = e.target.closest('[data-soon]');
    if (soon) {
      toast(`${soon.dataset.soon} is coming soon.`, soon.style.getPropertyValue('--c'));
      return;
    }

    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'logout') {
      S.logout();
      go('login');
    } else if (action === 'edit') {
      S.startEdit();
      go('board');
    } else if (action === 'cancel-edit') {
      S.discardDraft();
      go('home');
    } else if (action === 'reveal') {
      const input = document.getElementById(el.getAttribute('aria-controls'));
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      el.textContent = show ? 'Hide' : 'Show';
      el.setAttribute('aria-pressed', String(show));
    }
  };
  app.addEventListener('click', onClick);
  if (barSlot) barSlot.addEventListener('click', onClick);

  // With reduced motion the wallpaper stays as a still picture
  if (wallpaper && reducedMotion) {
    wallpaper.removeAttribute('autoplay');
    wallpaper.pause();
  }

  // Shared with the pages in js/pages/ and the timer in js/timer.js
  K.ui = {
    app, esc, plural, go, render, refresh, topbar, toast, confetti, reducedMotion,
    selectedSubjects, subjectName, look, icon, barIcon, refreshStreak,
    field, showErrors, studyAttrs, syncText
  };

  render();
  if (S.currentUser()) {
    S.refresh();                          // fresh from AS Progress; redraws if anything changed
    K.board.load();                       // the board's records, fetched now so opening a chart does not wait
  }
})(window.StudyApp);
