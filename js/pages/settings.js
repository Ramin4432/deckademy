/* =========================================================================
   Deckademy: Settings (#settings)
   Account, study deck and daily goal, display switches and the data kept
   on this device. Opened from the account menu in the top bar.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const GOALS = [30, 60, 90, 120, 180, 240];

  /* ---------- Google Calendar (js/gcal.js) ---------- */
  function gToggle(name, on, title, hint) {
    return `
      <div class="set-row">
        <div class="set-row-text">
          <p class="set-row-title" id="t-gc-${name}">${title}</p>
          <p class="hint" id="h-gc-${name}">${hint}</p>
        </div>
        <button type="button" class="toggle" role="switch" aria-checked="${on}" data-gcal-toggle="${name}"
          aria-labelledby="t-gc-${name}" aria-describedby="h-gc-${name}"><span class="toggle-knob"></span></button>
      </div>`;
  }

  function gcalHTML() {
    const G = K.gcal;
    if (G.reason() === 'file') {
      return '<p class="set-note">Google Calendar works when Deckademy is opened from a web address, such as http://localhost:8080 or your own site. Google does not allow it when index.html is opened as a file.</p>';
    }
    const p = G.prefs();
    if (!p.connected) {
      return `
        <p class="set-note">Copy your Deckademy events and tasks into Google Calendar, so they show on your phone and send Google's reminders.</p>
        <p class="hint">Deckademy makes a calendar of its own, called Deckademy, in your Google account, and only ever changes that one. Google opens a small window to ask you first. Deckademy never sees your Google password, and the sign-in is kept only while this tab is open.</p>
        ${p.checkGoogle ? `<p class="hint gc-check" role="note">Google did not confirm that it took back Deckademy's access when you disconnected. To be sure, open myaccount.google.com/connections, pick Deckademy and choose Remove access.</p>` : ''}
        <div class="set-actions"><button type="button" class="btn btn-primary" data-gcal="connect">Connect Google Calendar</button></div>`;
    }
    return `
      <dl class="set-facts">
        <div><dt>Status</dt><dd data-gcal-status>${K.kit.esc(G.describe(undefined, true))}</dd></div>
        <div><dt>In Google</dt><dd>A calendar called Deckademy: events, and tasks as Task or Done</dd></div>
        ${p.hint ? `<div><dt>Account</dt><dd>${K.kit.esc(p.hint)}</dd></div>` : ''}
      </dl>
      <p class="hint">Deckademy is the master copy. If you change one of its events inside Google, the next sync puts it back; change it in Deckademy instead. Events you add to the Deckademy calendar yourself in Google are left alone.</p>
      <div class="set-actions"><button type="button" class="btn" data-gcal="sync"${G.state().state === 'syncing' ? ' disabled' : ''}>Sync now</button></div>
      ${gToggle('auto', p.autoSignIn, 'Sign in to Google by itself', 'When Deckademy opens, it signs in to Google again without a button. If the browser blocks that, it tries on your first click instead: a Google window flashes open and shuts. Needs you signed in to Google in this browser. This device only.')}
      ${gToggle('sessions', p.sessions, 'Add finished study sessions', 'Each session you finish from now on goes in too, as Studied and the subject.')}
      ${gToggle('google', p.showGoogle, 'Show my Google events', 'Your own Google events show in My Calendar as grey diamonds. Deckademy can see them but never changes them. Google asks once more for this.')}
      <div class="set-row">
        <div class="set-row-text">
          <p class="set-row-title">Disconnect</p>
          <p class="hint">Stops syncing and has Google take back Deckademy's access, on every device. The Deckademy calendar stays in Google; delete it there if you want it gone.</p>
        </div>
        <button type="button" class="btn btn-small btn-danger" data-gcal="disconnect">Disconnect</button>
      </div>`;
  }

  K.pages.settings = function (user) {
    const ui = K.ui;
    const { esc, head, seg, toggle, confirmTwice } = K.kit;
    const C = K.curriculum;
    const p = user.profile;
    const admin = user.admin;                       // the admin has no deck: account and display only
    const board = admin ? null : C.board(p.board);
    const level = admin ? null : C.level(p.board, p.level);
    const group = !admin && p.group ? C.group(p.group) : null;
    const subjects = admin ? [] : ui.selectedSubjects(p);
    const set = T.settings();

    ui.app.innerHTML = ui.topbar(user) + `
      <main class="page enter set-page">
        ${head('Settings', admin ? 'The admin account and how Deckademy looks on this device.' : 'Your account, your deck and how Deckademy looks on this device.', '', admin ? '#admin' : '#home')}

        <section class="panel set-section" aria-labelledby="set-account">
          <h2 class="set-h" id="set-account">Account</h2>
          <dl class="set-facts">
            <div><dt>Username</dt><dd>${esc(user.id)}</dd></div>
            ${user.nickname !== user.id ? `<div><dt>Shown as</dt><dd>${esc(user.nickname)}</dd></div>` : ''}
            <div><dt>Account</dt><dd>${admin ? 'Admin, shared with AS Progress and hidden from everyone else' : 'Shared with AS Progress'}</dd></div>
            <div><dt>Sync</dt><dd data-sync></dd></div>
          </dl>
          <button type="button" class="btn btn-ghost" data-sync-now>Sync now</button>
          <form class="set-pw" novalidate>
            <p class="set-row-title">Change password</p>
            <p class="hint">This is your AS Progress password too.</p>
            ${ui.field({ id: 'current', label: 'Current password', type: 'password', autocomplete: 'current-password' })}
            ${ui.field({ id: 'next', label: 'New password', hint: 'At least 6 characters.', type: 'password', autocomplete: 'new-password' })}
            <p class="form-error" role="alert" hidden></p>
            <div class="set-actions">
              <button type="submit" class="btn">Save new password</button>
              <button type="button" class="btn btn-ghost" data-action="logout">Log out</button>
            </div>
          </form>
        </section>

        ${admin ? '' : `
        <section class="panel set-section" aria-labelledby="set-study">
          <h2 class="set-h" id="set-study">Study</h2>
          <dl class="set-facts">
            <div><dt>Exam board</dt><dd>${esc(board.name)}</dd></div>
            <div><dt>Level</dt><dd>${esc(level.name)}${group ? `, ${esc(group.name)} group` : ''}</dd></div>
            <div><dt>Subjects</dt><dd>${subjects.map((s) => esc(s.name)).join(', ')}</dd></div>
          </dl>
          <button type="button" class="btn btn-ghost" data-action="edit">Change board or subjects</button>
          <div class="set-goal">
            <p class="set-row-title" id="goal-title">Daily study goal</p>
            <p class="hint">My Progress and Focus Mode measure today against this.</p>
            ${seg('goal', GOALS.map((m) => ({ value: m, label: T.fmtDur(m) })), set.goal, 'Daily study goal')}
          </div>
        </section>`}

        ${!admin && K.gcal && K.gcal.reason() !== 'setup' ? `
        <section class="panel set-section gc-sec" aria-labelledby="set-gcal">
          <h2 class="set-h" id="set-gcal">Google Calendar</h2>
          <div data-gcal-body>${gcalHTML()}</div>
        </section>` : ''}

        <section class="panel set-section" aria-labelledby="set-display">
          <h2 class="set-h" id="set-display">Display and messages</h2>
          ${toggle('wallpaper', set.wallpaper, 'Wallpaper video', 'Play the space wallpaper. Turn it off to save battery; a still picture shows instead.')}
          ${toggle('glass', set.glass, 'Glass motion', 'Glass edges stretch towards the pointer and a droplet follows it.')}
          ${toggle('awards', set.awards, 'Award messages', 'A message for every 10 day streak and every top grade.')}
        </section>

        ${admin ? '' : `
        <section class="panel set-section" aria-labelledby="set-data">
          <h2 class="set-h" id="set-data">Your data</h2>
          <p class="set-note">Your account lives in the AS Progress database, with a copy on this device so Deckademy works offline. Sessions, the timer and tests are shared with AS Progress. Your deck, quiz scores, ticked topics, notebook, calendar tasks, your own notes and flashcards and these settings are saved in the same record, for Deckademy only.</p>
          <div class="set-row">
            <div class="set-row-text">
              <p class="set-row-title">Clear Deckademy records</p>
              <p class="hint">Deletes quiz scores, ticked topics, notebook pages, calendar tasks and your own notes and flashcards. Sessions and tests stay, since AS Progress uses them; delete them one by one in Focus Mode and My Progress.</p>
            </div>
            <button type="button" class="btn btn-small btn-danger" data-clear>Clear records</button>
          </div>
          <p class="hint">To delete the account itself, ask the AS Progress admin.</p>
        </section>`}
      </main>`;

    const main = ui.app.querySelector('main');

    // Password
    const form = main.querySelector('.set-pw');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const current = form.current.value;
      const next = form.next.value;
      const errors = {};
      if (!current) errors.current = 'Enter your current password.';
      const bad = K.store.validatePassword(next);
      if (bad) errors.next = bad;
      if (!errors.next && next === current) errors.next = 'Pick a password you are not using now.';
      if (Object.keys(errors).length) return ui.showErrors(form, errors);
      const res = await K.store.changePassword(current, next);
      if (!res.ok) return ui.showErrors(form, res.field ? { [res.field]: res.error } : { form: res.error });
      ui.showErrors(form, {});
      form.reset();
      ui.toast('Password changed.');
    });

    // Daily goal
    if (!admin) main.querySelector('[data-seg="goal"]').addEventListener('change', (e) => {
      T.setSetting('goal', Number(e.target.value));
      ui.toast(`Daily goal set to ${T.fmtDur(Number(e.target.value))}.`);
    });

    // Switches
    main.querySelectorAll('[data-setting]').forEach((btn) => btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', String(on));
      T.setSetting(btn.dataset.setting, on);
      if (btn.dataset.setting === 'glass') {
        K.liquidGlass.mountAll(document, '.glass', { motion: on });
      }
      if (btn.dataset.setting === 'wallpaper') {
        const v = document.getElementById('wallpaper');
        if (v && on && !ui.reducedMotion) v.play().catch(() => {});
        if (v && !on) v.pause();
      }
    }));

    // Google Calendar
    const gBody = main.querySelector('[data-gcal-body]');
    if (gBody) {
      const paint = (focusSel) => {
        gBody.innerHTML = gcalHTML();
        const el = focusSel && gBody.querySelector(focusSel);
        if (el) el.focus({ preventScroll: true });
      };
      const off = K.gcal.on(() => {
        if (!gBody.isConnected) return off();
        const line = gBody.querySelector('[data-gcal-status]');
        if (line) line.textContent = K.gcal.describe(undefined, true);
        const sync = gBody.querySelector('[data-gcal="sync"]');
        if (sync) sync.disabled = K.gcal.state().state === 'syncing';
      });
      const report = (res, done) => {
        if (res && res.error) ui.toast(res.error === 'file' ? 'Open Deckademy from a web address to use Google Calendar.' : res.error);
        else if (done) ui.toast(done);
      };
      gBody.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-gcal], [data-gcal-toggle]');
        if (!b) return;
        const what = b.dataset.gcal;
        if (what === 'connect') {
          b.disabled = true;
          const res = await K.gcal.connect();
          paint(K.gcal.prefs().connected ? '[data-gcal="sync"]' : '[data-gcal="connect"]');
          report(res, res.ok ? 'Connected. Your events and tasks are in the Deckademy calendar in Google.' : '');
        } else if (what === 'sync') {
          b.disabled = true;
          report(await K.gcal.sync(true), '');
          b.disabled = false;
        } else if (what === 'disconnect') {
          confirmTwice(b, 'Press again to disconnect', async () => {
            const res = await K.gcal.disconnect(false);
            paint('[data-gcal="connect"]');
            ui.toast(res.revoked ? 'Disconnected. Google has taken back Deckademy\'s access.'
              : 'Disconnected on this device. Remove Deckademy in your Google Account too; see Settings.');
          });
        } else if (b.dataset.gcalToggle) {
          const on = b.getAttribute('aria-checked') !== 'true';
          b.setAttribute('aria-checked', String(on));
          b.disabled = true;
          const which = b.dataset.gcalToggle;
          const res = which === 'sessions' ? await K.gcal.setSessions(on)
            : which === 'auto' ? K.gcal.setAutoSignIn(on) : await K.gcal.setShowGoogle(on);
          b.disabled = false;
          const p = K.gcal.prefs();
          b.setAttribute('aria-checked', String(which === 'sessions' ? p.sessions : which === 'auto' ? p.autoSignIn : p.showGoogle));
          report(res && res.error ? res : null, '');
        }
      });
    }

    // Data
    if (!admin) main.querySelector('[data-clear]').addEventListener('click', (e) => {
      confirmTwice(e.currentTarget, 'Press again to clear', () => {
        K.store.clearStudy();
        ui.render();
        ui.toast('Deckademy records cleared.');
      });
    });
    main.querySelectorAll('[data-sync]').forEach((el) => { el.textContent = K.ui.syncText(); });
    main.querySelector('[data-sync-now]').addEventListener('click', async () => {
      K.cloud.flushAll();
      await K.store.refresh();
      ui.toast(K.cloud.state().online ? 'Up to date with AS Progress.' : 'Could not reach AS Progress. Changes wait on this device.');
    });
  };
})(window.StudyApp);
