/* =========================================================================
   Deckademy: Focus Mode (#focus)
   Ported from the AS Progress timer:
     The pod     start a sitting on one subject, flip between Deep focus and
                 At the desk while it runs, pause it, then stop to save it.
                 Each mode is saved as its own session. The pod is liquid glass.
     Big screen  the clock and today's tasks, alone on a dark screen (js/bigscreen.js).
     Log         type in a session done away from the app.
     Music       saved YouTube and Spotify links; the player itself sits in
                 the bottom left corner on every screen (js/music.js).
     Recent      the latest sessions, each can be deleted.
   While a sitting runs, js/timer.js keeps a small timer on every other
   screen and can pop it out into its own window.

   The screen is drawn in parts (data-part). A change, made here or arriving
   from AS Progress, redraws only the parts it touches; the glass pod itself
   is never rebuilt, so nothing on the screen jumps when the timer starts.
   Every button works through one set of listeners on the page (delegation),
   so a part can be redrawn without wiring it up again.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const QUICK = [30, 60, 90, 120, 180];
  let lastSubject = '';

  function context(user) {
    const t = K.store.record();
    return { user, t, subjects: T.subjects(t), canLog: user.perms.log !== false, live: T.sitting(t), set: T.settings() };
  }
  const modeList = () => Object.entries(T.MODES).map(([value, label]) => ({ value, label }));
  const nameOf = (id, t) => T.subjectName(id, t);
  function dot(id, t) {
    const k = T.deckKeyFor(nameOf(id, t));
    return `<span class="dot" style="--c:${k ? K.ui.look(k).c : '#8A9BB0'}" aria-hidden="true"></span>`;
  }

  /* ---------- The parts ---------- */
  function statsHTML(c) {
    const { stat } = K.kit;
    const today = T.daySplit(T.dayKey(), c.t);
    const st = T.streak(c.t);
    return `
      ${stat('Deep focus today', T.fmtDur(today.deep), '', 'data-live-stat="deep"')}
      ${stat('At the desk today', T.fmtDur(today.desk), '', 'data-live-stat="desk"')}
      ${stat('Total today', T.fmtDur(today.total), `Goal ${T.fmtDur(c.set.goal)}`, 'data-live-stat="total"')}
      ${stat('Day streak', String(st.current), `Best ${st.best}`)}`;
  }

  // What the pod shows depends on these only (the clock itself ticks on its own)
  const podSig = (c) => JSON.stringify([c.canLog, c.subjects.map((s) => `${s.id}:${s.name}`), c.live && [c.live.subjectId, c.live.mode, c.live.paused]]);

  function podHTML(c) {
    const { esc, seg } = K.kit;
    const options = (selected) => c.subjects.map((s) => `<option value="${esc(s.id)}"${s.id === selected ? ' selected' : ''}>${esc(s.name)}</option>`).join('');
    const live = c.live;
    const title = live ? T.MODES[live.mode] : 'Start a sitting';
    const sub = live ? `<p class="pod-sub">${dot(live.subjectId, c.t)}${esc(nameOf(live.subjectId, c.t))}${live.paused ? '<span class="pod-paused">Paused</span>' : ''}</p>` : '';
    const body = !c.canLog ? `
      <p class="pod-note">Logging sessions is switched off for your account in AS Progress. Ask the AS Progress admin to turn it on.</p>` : !c.subjects.length ? `
      <p class="pod-note">Your account has no subjects yet. Save your deck in My Subjects and they are added here and in AS Progress.</p>` : live ? `
      <div class="pod-readout">
        <p class="pod-clock${live.paused ? ' is-paused' : ''}" data-live-clock aria-hidden="true">${T.clock(live.ms)}</p>
        <p class="pod-split" data-live-split>${esc(splitText(live))}</p>
      </div>
      <div class="pod-mode">
        <p class="f-label" id="mode-now">Mode</p>
        ${seg('livemode', modeList(), live.mode, 'Mode for this sitting')}
      </div>
      <div class="pod-actions">
        <div class="pod-main" role="group" aria-label="This sitting">
          ${live.paused
            ? '<button type="button" class="btn btn-primary" data-act="resume">Resume</button>'
            : '<button type="button" class="btn btn-primary" data-act="pause">Pause</button>'}
          <button type="button" class="btn" data-act="stop">Stop and save</button>
        </div>
        <div class="pod-views" role="group" aria-label="Other ways to see the timer">
          <button type="button" class="btn btn-small btn-quiet" data-act="big">Big screen</button>
          <button type="button" class="btn btn-small btn-quiet" data-act="popout">Pop out timer</button>
        </div>
      </div>
      <div class="pod-discard">
        <button type="button" class="link-btn pod-discard-btn" data-act="discard">Discard this sitting</button>
        <span class="hint">Nothing is saved.</span>
      </div>` : `
      <form class="pod-start" novalidate>
        <div>
          <label class="f-label" for="pod-subject">Subject</label>
          <select class="f-input" id="pod-subject" name="subject">${options(lastSubject)}</select>
        </div>
        <div>
          <p class="f-label">Mode</p>
          ${seg('mode', modeList(), 'deep', 'Mode to start in')}
          <p class="hint pod-hint">Deep focus is phone away, one task. At the desk is everything else: reading round, sorting notes, tidying up. You can flip and pause while it runs.</p>
        </div>
        <button type="submit" class="btn btn-primary pod-go">Start the timer</button>
      </form>`;
    return `<div class="pod-top"><h2 class="pod-title" id="pod-title">${esc(title)}</h2>${sub}</div>${body}<p class="sr-only" role="status" data-pod-status></p>`;
  }

  const logSig = (c) => JSON.stringify([c.canLog, c.subjects.map((s) => `${s.id}:${s.name}`)]);
  function logHTML(c) {
    const { esc, seg } = K.kit;
    const options = c.subjects.map((s) => `<option value="${esc(s.id)}"${s.id === lastSubject ? ' selected' : ''}>${esc(s.name)}</option>`).join('');
    return `
      <h2 class="set-h" id="log-title">Log a session by hand</h2>
      <p class="hint">For study done away from the app. It shows in AS Progress too.</p>
      <form class="log-form" novalidate>
        <div>
          <label class="f-label" for="log-subject">Subject</label>
          <select class="f-input" id="log-subject" name="subject">${options}</select>
        </div>
        <div>
          <p class="f-label" id="len-label">How long</p>
          ${seg('quick', QUICK.map((m) => ({ value: m, label: T.fmtDur(m) })), 60, 'Quick lengths')}
          <div class="hm">
            <label><span class="sr-only">Hours</span><input class="f-input" type="number" name="hours" min="0" max="16" inputmode="numeric" value="1"><span aria-hidden="true">h</span></label>
            <label><span class="sr-only">Minutes</span><input class="f-input" type="number" name="mins" min="0" max="59" step="5" inputmode="numeric" value="0"><span aria-hidden="true">m</span></label>
          </div>
          <p class="f-err" data-err="minutes" hidden></p>
        </div>
        <div>
          <p class="f-label">Mode</p>
          ${seg('logmode', modeList(), 'deep', 'Mode')}
        </div>
        <div class="log-two">
          <div>
            <label class="f-label" for="log-day">Day</label>
            <input class="f-input" type="date" id="log-day" name="day" value="${T.dayKey()}" max="${T.dayKey()}">
            <p class="f-err" data-err="day" hidden></p>
          </div>
          <div>
            <label class="f-label" for="log-note">Note <span class="opt">(optional)</span></label>
            <input class="f-input" id="log-note" name="note" maxlength="200" placeholder="e.g. past paper 2 questions">
          </div>
        </div>
        <button type="submit" class="btn">Save session</button>
      </form>`;
  }

  const boardHTML = () => K.board.today(K.board.people(), { heading: '<h2 class="set-h" id="today-title">Today</h2>' });

  function recentList(c) { return T.sessionsOf(c.t).slice(0, 15); }
  const recentSig = (c) => JSON.stringify([c.canLog, T.dayKey(), recentList(c).map((s) => [s.id, s.minutes, s.mode, s.note, s.day, nameOf(s.subjectId, c.t)])]);
  function recentHTML(c) {
    const { esc, niceDay } = K.kit;
    const sessions = recentList(c);
    return `
      <h2 class="set-h" id="recent-title">Recent sessions</h2>
      ${sessions.length ? `
        <ul class="recent-list">
          ${sessions.map((s) => `
            <li class="recent-row">
              ${dot(s.subjectId, c.t)}
              <span class="recent-main">
                <span class="recent-name">${esc(nameOf(s.subjectId, c.t))}</span>
                <span class="recent-meta">${esc(T.MODES[s.mode] || T.MODES.deep)}${s.note ? `. ${esc(s.note)}` : ''}</span>
              </span>
              <span class="recent-len">${T.fmtDur(s.minutes)}</span>
              <span class="recent-day">${esc(s.day === T.dayKey() ? 'Today' : niceDay(s.day))}</span>
              ${c.canLog ? `<button type="button" class="btn btn-small btn-ghost btn-danger" data-del="${esc(s.id)}" aria-label="Delete ${esc(T.fmtDur(s.minutes))} of ${esc(nameOf(s.subjectId, c.t))} on ${esc(niceDay(s.day))}">Delete</button>` : ''}
            </li>`).join('')}
        </ul>` : '<p class="empty">No sessions yet. Start the timer or log one by hand.</p>'}`;
  }

  /* ---------- The page ---------- */
  K.pages.focus = function (user) {
    const ui = K.ui;
    const { head } = K.kit;
    const c = context(user);
    const live = c.live;

    ui.app.innerHTML = ui.topbar(user) + `
      <main class="page enter focus-page">
        ${head('Focus Mode', 'Time a sitting, flip between deep focus and desk time, and every minute counts towards your streak.')}
        <div class="stat-row" data-part="stats">${statsHTML(c)}</div>
        <div class="focus-grid">
          <section class="pod glass${live ? ' is-running' : ''}${live && live.paused ? ' is-paused' : ''}" aria-labelledby="pod-title" data-mode="${live ? live.mode : ''}">
            <span class="lg-surface" aria-hidden="true"></span>
            <div class="pod-body" data-part="pod">${podHTML(c)}</div>
          </section>
          <section class="panel log-panel" aria-labelledby="log-title" data-part="log"${c.canLog && c.subjects.length ? '' : ' hidden'}>${logHTML(c)}</section>
        </div>
        ${c.t && K.music ? '<section class="panel music-card" aria-labelledby="music-title" data-part="music"></section>' : ''}
        <section class="panel board-panel" aria-labelledby="today-title" data-part="board">${boardHTML()}</section>
        <section class="panel recent" aria-labelledby="recent-title" data-part="recent">${recentHTML(c)}</section>
      </main>`;

    const main = ui.app.querySelector('main');
    const part = (name) => main.querySelector(`[data-part="${name}"]`);
    part('pod').__sig = podSig(c);
    part('log').__sig = logSig(c);
    part('recent').__sig = recentSig(c);
    if (part('music')) K.music.mountCard(part('music'));     // draws and updates itself; the player lives outside the page
    K.board.load();
    if (K.pages.tips) K.pages.tips(main);
    wire(main, user);
  };

  // Redraws only the parts that changed. why: 'mine' or 'board'.
  K.pages.focus.refresh = function (user, why) {
    const main = K.ui.app.querySelector('main.focus-page');
    if (!main) return K.ui.render();
    patch(main, user, why);
  };

  function patch(main, user, why) {
    const part = (name) => main.querySelector(`[data-part="${name}"]`);
    part('board').innerHTML = boardHTML();
    if (why === 'board') return;
    const c = context(user);
    part('stats').innerHTML = statsHTML(c);
    if (part('music')) K.music.refreshCard(part('music'));   // only redraws if the saved links changed

    const pod = main.querySelector('.pod');
    pod.classList.toggle('is-running', Boolean(c.live));
    pod.classList.toggle('is-paused', Boolean(c.live && c.live.paused));
    pod.dataset.mode = c.live ? c.live.mode : '';
    const podBody = part('pod');
    const sig = podSig(c);
    if (podBody.__sig !== sig) {
      podBody.__sig = sig;
      podBody.innerHTML = podHTML(c);
    }

    const log = part('log');
    const ls = logSig(c);
    if (log.__sig !== ls && !log.contains(document.activeElement)) {
      log.__sig = ls;
      log.innerHTML = logHTML(c);
      log.hidden = !(c.canLog && c.subjects.length);
    }

    const recent = part('recent');
    const rs = recentSig(c);
    if (recent.__sig !== rs) {
      recent.__sig = rs;
      recent.innerHTML = recentHTML(c);
    }
  }

  /* ---------- One set of listeners for the whole page ---------- */
  function wire(main, user) {
    const ui = K.ui;
    const { confirmTwice, fieldErrors, niceDay } = K.kit;
    const me = () => K.store.currentUser() || user;
    const update = () => { patch(main, me(), 'mine'); ui.refreshStreak(); if (K.timer) K.timer.sync(); };
    const focusOn = (sel) => { const el = main.querySelector(sel); if (el) el.focus({ preventScroll: true }); };
    const say = (text) => { const s = main.querySelector('[data-pod-status]'); if (s) s.textContent = text; };

    main.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.matches('.pod-start')) {
        e.preventDefault();
        lastSubject = form.subject.value;
        T.start(form.subject.value, form.querySelector('input[name="mode"]:checked').value);
        update();
        focusOn('[data-act="pause"]');
        say('Timer started.');
      } else if (form.matches('.log-form')) {
        e.preventDefault();
        const minutes = (Number(form.hours.value) || 0) * 60 + (Number(form.mins.value) || 0);
        const subject = form.subject.value;
        const res = T.addSession({
          subjectId: subject,
          minutes,
          mode: form.querySelector('input[name="logmode"]:checked').value,
          day: form.day.value,
          note: form.note.value
        });
        if (!res.ok) return fieldErrors(form, { [res.field]: res.error });
        fieldErrors(form, {});
        lastSubject = subject;
        form.note.value = '';
        update();
        ui.toast(`Saved ${T.fmtDur(res.minutes)} of ${T.subjectName(subject)}${res.day === T.dayKey() ? '' : ` on ${niceDay(res.day)}`}.`);
      }
    });

    main.addEventListener('change', (e) => {
      const el = e.target;
      if (el.name === 'livemode') {
        T.switchMode(el.value);
        update();
        focusOn(`input[name="livemode"][value="${el.value}"]`);
        say(`Switched to ${T.MODES[el.value].toLowerCase()}.`);
      } else if (el.name === 'quick') {
        const form = el.form;
        const m = Number(el.value);
        form.hours.value = Math.floor(m / 60);
        form.mins.value = m % 60;
      }
    });

    main.addEventListener('input', (e) => {
      const form = e.target.form;
      if (!form || !form.matches('.log-form') || (e.target.name !== 'hours' && e.target.name !== 'mins')) return;
      const m = (Number(form.hours.value) || 0) * 60 + (Number(form.mins.value) || 0);
      form.querySelectorAll('input[name="quick"]').forEach((r) => { r.checked = Number(r.value) === m; });
    });

    main.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (act) {
        const what = act.dataset.act;
        if (what === 'pause') { T.pause(); update(); focusOn('[data-act="resume"]'); say('Paused. The clock has stopped.'); }
        else if (what === 'resume') { T.resume(); update(); focusOn('[data-act="pause"]'); say('Running again.'); }
        else if (what === 'stop') {
          const res = T.stop();
          if (K.bigscreen) K.bigscreen.close();
          update();
          focusOn('.pod-go');
          ui.toast(savedText(res, (id) => T.subjectName(id)));
        }
        else if (what === 'big') K.bigscreen.open(act);
        else if (what === 'popout') K.timer.popout();
        else if (what === 'discard') confirmTwice(act, 'Press again to discard it', () => {
          T.discard();
          if (K.bigscreen) K.bigscreen.close();
          update();
          focusOn('.pod-go');
          ui.toast('Sitting discarded. Nothing was saved.');
        });
        return;
      }
      const del = e.target.closest('[data-del]');
      if (del) confirmTwice(del, 'Press again', () => {
        T.removeSession(del.dataset.del);
        update();
        ui.toast('Session deleted.');
      });
    });
  }

  function splitText(live) {
    const deep = Math.floor(live.deep / 6e4);
    const desk = Math.floor(live.desk / 6e4);
    return `${T.fmtDur(deep)} deep focus, ${T.fmtDur(desk)} at the desk${live.paused ? '. Paused' : ''}`;
  }

  function savedText(res, name) {
    if (!res) return 'No sitting was running.';
    if (!res.saved) return 'Under a minute, so nothing was saved.';
    const parts = [];
    if (res.deep) parts.push(`${T.fmtDur(res.deep)} of deep focus`);
    if (res.desk) parts.push(`${T.fmtDur(res.desk)} at the desk`);
    return `Saved ${parts.join(' and ')} on ${name(res.subjectId)}.`;
  }

  K.pages.focusText = { splitText, savedText };
})(window.StudyApp);
