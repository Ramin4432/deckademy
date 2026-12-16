/* =========================================================================
   Deckademy: Admin (#admin)
   The admin's home. The admin picks no board, level or subjects and is
   never shown to anyone else. From here the admin can:
     admit or refuse new accounts (they wait until admitted),
     shut an account out or let it back in,
     switch what each account may do (the same switches as AS Progress),
     watch the Today board and this month's hours.
   These switches work in both apps. Like AS Progress's, they shape what the
   screens offer; they are not locks on the database itself.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const C = K.cloud;
  const PERMS = [
    { k: 'board', t: 'See and appear on the shared board' },
    { k: 'log', t: 'Log sessions and run the timer' },
    { k: 'tests', t: 'Record tests and marks' },
    { k: 'files', t: 'Attach papers and images (AS Progress)' },
    { k: 'social', t: 'Post updates and chat (AS Progress)' }
  ];
  let openPerms = null;

  K.pages.admin = function (user) {
    const ui = K.ui;
    const { esc, head, stat, confirmTwice } = K.kit;
    const B = K.board;
    B.load();                     // fresh records arrive as changes and redraw this screen quietly

    const all = B.members();
    const known = all.filter((m) => m.raw);
    const waiting = known.filter((m) => B.stateOf(m.raw) === 'pending');
    const running = known.filter((m) => m.raw.active).length;
    const rows = B.people();
    const minutesOf = (raw) => (Array.isArray(raw.sessions) ? raw.sessions.reduce((a, x) => a + (x.minutes || 0), 0) : 0);
    const deckOf = (raw) => {
      const p = raw.deck && raw.deck.profile;
      if (!p || !p.complete) return 'no Deckademy deck';
      const b = K.curriculum.board(p.board);
      const l = K.curriculum.level(p.board, p.level);
      return `${b ? b.short || b.name : p.board} ${l ? l.name : ''}`.trim();
    };
    const pill = (state) => `<span class="adm-pill ${esc(state)}">${state === 'ok' ? 'Admitted' : state === 'pending' ? 'Waiting' : 'Shut out'}</span>`;

    const member = (m) => {
      const raw = m.raw;
      const name = raw ? raw.name || m.id : m.entry.name || m.id;
      if (!raw) {
        return `<li class="adm-row"><span class="dot" style="--c:${esc(m.entry.color || '#ECE8D6')}" aria-hidden="true"></span>
          <div class="adm-who"><strong>${esc(name)}</strong><span class="row-sub">Record not loaded yet</span></div></li>`;
      }
      const state = B.stateOf(raw);
      const allowed = PERMS.filter((x) => B.permOf(raw, x.k)).length;
      return `
        <li class="adm-row">
          <span class="dot" style="--c:${esc(raw.color || '#ECE8D6')}" aria-hidden="true"></span>
          <div class="adm-who">
            <strong>${esc(name)}</strong>
            <span class="row-sub">${ui.plural((raw.subjects || []).length, 'subject', 'subjects')}, ${T.fmtDur(minutesOf(raw))} logged, ${esc(deckOf(raw))}${raw.active ? ', timer running' : ''}</span>
          </div>
          <div class="adm-acts">
            ${pill(state)}
            ${state !== 'ok' ? `<button type="button" class="btn btn-small btn-primary" data-access="${esc(m.id)}" data-state="ok">Admit</button>` : ''}
            ${state === 'ok' ? `<button type="button" class="btn btn-small btn-ghost" data-perms="${esc(m.id)}" aria-expanded="${openPerms === m.id}">What they may do, ${allowed} of ${PERMS.length}</button>` : ''}
            ${state !== 'blocked' ? `<button type="button" class="btn btn-small btn-ghost btn-danger" data-access="${esc(m.id)}" data-state="blocked">${state === 'pending' ? 'Refuse' : 'Shut out'}</button>` : ''}
          </div>
          ${state === 'ok' && openPerms === m.id ? `
            <div class="adm-perms">
              ${PERMS.map((x) => K.kit.toggle(`${m.id}-${x.k}`, B.permOf(raw, x.k), x.t, '')).join('').replace(/data-setting="([^"]+)"/g, (all0, id) => `data-perm="${esc(id)}"`)}
            </div>` : ''}
        </li>`;
    };

    ui.app.innerHTML = ui.topbar(user) + `
      <main class="page enter adm-page">
        ${head('Admin', 'Everyone using AS Progress and Deckademy. This account is never shown to anyone else.', '', false)}
        <div class="stat-row">
          ${stat('Members', String(all.length))}
          ${stat('Waiting', String(waiting.length), waiting.length ? 'Admit or refuse below' : '')}
          ${stat('Timers running', String(running))}
          ${stat('On the board', String(rows.length))}
        </div>

        ${waiting.length ? `
          <section class="panel adm-section" aria-labelledby="adm-wait">
            <h2 class="set-h" id="adm-wait">Waiting to be let in</h2>
            <ul class="adm-list">${waiting.map(member).join('')}</ul>
          </section>` : ''}

        <section class="panel adm-section" aria-labelledby="adm-today">
          ${rows.length ? B.today(rows, { heading: '<h2 class="set-h" id="adm-today">Today</h2>' }) : '<h2 class="set-h" id="adm-today">Today</h2><p class="hint">Nobody is on the board yet.</p>'}
        </section>

        <section class="panel adm-section" aria-labelledby="adm-month">
          ${rows.length ? B.month(rows, T.monthKey(T.dayKey()), { heading: '<h2 class="set-h" id="adm-month">Hours this month</h2>' }) : '<h2 class="set-h" id="adm-month">Hours this month</h2>'}
        </section>

        <section class="panel adm-section" aria-labelledby="adm-members">
          <h2 class="set-h" id="adm-members">Members</h2>
          ${all.length ? `<ul class="adm-list">${all.filter((m) => !m.raw || B.stateOf(m.raw) !== 'pending').map(member).join('')}</ul>` : '<p class="hint">No accounts yet.</p>'}
          <p class="hint">These switches work in both apps. Like AS Progress's, they shape what each screen offers; they are not locks on the database.</p>
        </section>
      </main>`;

    const main = ui.app.querySelector('main');
    main.querySelectorAll('[data-access]').forEach((b) => b.addEventListener('click', () => {
      const go = () => {
        setAccess(b.dataset.access, { state: b.dataset.state });
        ui.render();
        ui.toast(b.dataset.state === 'ok' ? 'Admitted.' : 'Shut out.');
      };
      if (b.dataset.state === 'ok') go(); else confirmTwice(b, 'Press again', go);
    }));
    main.querySelectorAll('[data-perms]').forEach((b) => b.addEventListener('click', () => {
      openPerms = openPerms === b.dataset.perms ? null : b.dataset.perms;
      ui.render();
      const again = ui.app.querySelector(`[data-perms="${CSS.escape(b.dataset.perms)}"]`);
      if (again) again.focus({ preventScroll: true });
    }));
    main.querySelectorAll('[data-perm]').forEach((b) => b.addEventListener('click', () => {
      const cut = b.dataset.perm.lastIndexOf('-');
      const id = b.dataset.perm.slice(0, cut);
      const k = b.dataset.perm.slice(cut + 1);
      const on = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', String(on));
      const raw = C.get(`u:${id}`);
      if (!raw) return;
      const perms = Object.assign({ board: true, log: true, tests: true, files: true, social: true }, raw.access && raw.access.perms, { [k]: on });
      setAccess(id, { perms });
    }));
    if (K.pages.tips) K.pages.tips(main);
  };

  // Changes one account's access in the shared record (merged on save, like every change)
  function setAccess(id, patch) {
    const raw = C.get(`u:${id}`);
    if (!raw || K.store.isAdminId(id)) return;      // the admin's own record is never touched here
    const cur = raw.access || {};
    raw.access = {
      state: patch.state || cur.state || 'ok',
      perms: Object.assign({ board: true, log: true, tests: true, files: true, social: true }, cur.perms, patch.perms)
    };
    C.put(`u:${id}`, raw);
  }
})(window.StudyApp);
