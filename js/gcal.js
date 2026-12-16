/* =========================================================================
   Deckademy: Google Calendar
   -------------------------------------------------------------------------
   What it does, once the student connects in Settings:
     Sync       every event and task that is on a day in My Calendar goes into
                a Google calendar of its own, called "Deckademy". Changes,
                moves and deletions follow. Tasks show as "Task: ..." and, once
                done, "Done: ...". Items without a day (To place, Pending) are
                left out. It is one way: Deckademy is the master copy, so a
                change made to these events inside Google is replaced at the
                next sync. Events the student adds to that calendar by hand in
                Google are left alone.
     Sessions   (switch in Settings) finished study sessions go into the same
                calendar, from the moment the switch is turned on.
     Show       (switch in Settings) the student's own Google events, from
                their main calendar, show in My Calendar as grey diamonds.
     Auto       (switch in Settings) sign in to Google again by itself when
                Deckademy opens, with no screen to answer. Browsers usually
                block a Google window that opens without a click, so if that
                happens it tries again on the student's first click anywhere
                in Deckademy: a Google window flashes open and shuts. If Google
                needs an answer (not signed in to Google in this browser, or
                the 7 days of a Testing app are up) it gives up quietly and
                Sync now does it the usual way.
     Hint       every sign-in names the student's Google account, so Google
                skips the list of accounts. The address comes from the
                Deckademy calendar itself (its owner); it is kept on this
                device only, never in the record, and Disconnect forgets it.

   Permissions, narrowest first:
     calendar.app.created     make the Deckademy calendar and manage only the
                              events in it. Nothing else in the account.
     calendar.events.readonly only asked for when "Show my Google events" is
                              turned on: see events, never change them.

   Safety:
     The Google sign-in (an access token) lives only in this page's memory.
     It is never saved: not on the device, not in Supabase. It lasts about an
     hour; after that "Sync now" asks Google again (no consent screen the
     second time), or Auto does it by itself. The Deckademy calendar's id is saved in the record so every
     device uses the same calendar; an id gives no access by itself.
     Google only accepts sign-ins from the web addresses listed on the OAuth
     client, so it does not work when index.html is opened as a file.

   The site's Client ID is in js/config.js.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const SCOPE_WRITE = 'https://www.googleapis.com/auth/calendar.app.created';
  const SCOPE_READ = 'https://www.googleapis.com/auth/calendar.events.readonly';
  const API = 'https://www.googleapis.com/calendar/v3';
  const GIS = 'https://accounts.google.com/gsi/client';
  const TZ = 'Asia/Dhaka';
  // Google's own event colours: Blueberry for events, Peacock for tasks, Graphite once done, Sage for sessions
  const COLOUR = { event: '9', task: '7', done: '8', session: '2' };

  let token = null;            // { access, expires, scopes }: memory only
  let client = null;
  let waiting = null;          // the token request being answered
  let status = { state: 'off', at: 0, message: '' };
  let busy = false, again = false, lastSig = '';
  const subs = new Set();
  const googleCache = {};      // "YYYY-MM" -> { at, items }

  /* ---------- Can it run here? ---------- */
  const clientId = () => String((window.DECKADEMY_CONFIG && window.DECKADEMY_CONFIG.googleClientId) || '').trim();
  function reason() {
    if (!clientId()) return 'setup';                                   // no Client ID in js/config.js
    if (!/^https?:$/.test(location.protocol)) return 'file';           // opened as a file
    return null;
  }

  /* ---------- This device's choices (not secret) ---------- */
  const prefKey = () => { const u = K.store.currentUser(); return u ? `deckademy.gcal.${u.id}` : null; };
  function prefs() {
    const key = prefKey();
    let p = {};
    try { p = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { p = {}; }
    return Object.assign({ connected: false, sessions: false, sessionsSince: 0, showGoogle: false, lastSync: 0, autoSignIn: false, hint: '' }, p);
  }
  function setPrefs(change) {
    const key = prefKey();
    if (!key) return;
    try { localStorage.setItem(key, JSON.stringify(Object.assign(prefs(), change))); } catch (e) { /* private mode: lasts this visit */ }
  }

  function setStatus(state, message = '') {
    status = { state, at: Date.now(), message };
    subs.forEach((f) => { try { f(status); } catch (e) { /* a screen that has gone */ } });
  }
  function currentState() {
    if (reason()) return { state: 'off', at: 0, message: '' };
    const p = prefs();
    if (!p.connected) return { state: 'off', at: 0, message: '' };
    if (status.state === 'off' || (!tokenOk() && status.state !== 'error' && status.state !== 'syncing')) {
      return { state: 'signin', at: p.lastSync, message: '' };
    }
    return Object.assign({}, status, { at: status.state === 'ok' ? status.at : p.lastSync });
  }

  /* ---------- Signing in with Google (token model) ---------- */
  function loadGis() {
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = GIS;
      s.async = true;
      s.onload = () => (window.google && window.google.accounts ? resolve() : reject(new Error('Google sign-in did not load')));
      s.onerror = () => reject(new Error('Google sign-in could not load. Check the internet connection.'));
      document.head.appendChild(s);
    });
  }
  const who = () => { const u = K.store.currentUser(); return u ? u.id : null; };
  // A sign-in belongs to the Deckademy user who made it; logging out or switching user drops it
  const tokenOk = (scope = SCOPE_WRITE) => {
    if (token && token.user !== who()) token = null;
    return Boolean(token && token.expires > Date.now() && token.scopes.has(scope));
  };

  const fail = (message, code) => Object.assign(new Error(message), { code });
  function settle(how, value) {
    const w = waiting;
    waiting = null;
    if (!w) return;
    clearTimeout(w.timer);
    w[how](value);
  }

  // Loads Google's sign-in library and sets up the token client, once
  async function prepare() {
    await loadGis();
    if (client) return client;
    const oauth = window.google.accounts.oauth2;
    client = oauth.initTokenClient({
      client_id: clientId(),
      scope: SCOPE_WRITE,
      include_granted_scopes: true,
      callback: (resp) => {
        if (!resp || resp.error) {
          const code = (resp && resp.error) || 'unknown';
          return settle('reject', fail(code === 'access_denied' ? 'Google access was not given.' : 'Google sign-in did not finish.', code));
        }
        const scopes = new Set([SCOPE_WRITE, SCOPE_READ].filter((s) => oauth.hasGrantedAllScopes(resp, s)));
        if (!scopes.has(SCOPE_WRITE)) return settle('reject', fail('Deckademy needs the calendar permission to sync. Tick it on Google\'s screen.', 'scope'));
        token = { user: who(), access: resp.access_token, expires: Date.now() + (Number(resp.expires_in || 3600) - 60) * 1000, scopes };
        disarm();
        settle('resolve', token);
      },
      error_callback: (err) => {
        const type = (err && err.type) || 'unknown';
        settle('reject', fail(type === 'popup_closed' ? 'The Google window was closed.' : 'The Google window could not open. Allow pop-ups for this site.', type));
      }
    });
    return client;
  }

  // Asks Google for a token. silent: no screens at all (prompt none); Google answers
  // with an error instead of asking. Needs prepare() first. Opens a small Google
  // window, which browsers only allow during a click, so call it straight from one.
  function ask(withRead, silent) {
    if (waiting) return waiting.promise;
    const w = {};
    w.promise = new Promise((resolve, reject) => { w.resolve = resolve; w.reject = reject; });
    // If Google never answers (window left open), stop waiting so the buttons work again
    w.timer = setTimeout(() => { if (waiting === w) settle('reject', fail('Google did not answer.', 'timeout')); }, silent ? 30000 : 180000);
    waiting = w;
    const o = { scope: withRead ? `${SCOPE_WRITE} ${SCOPE_READ}` : SCOPE_WRITE, prompt: silent ? 'none' : '' };
    const hint = prefs().hint;
    if (hint) o.login_hint = hint;                      // skips Google's list of accounts
    try { client.requestAccessToken(o); } catch (e) { settle('reject', fail('Google sign-in could not start.', 'unknown')); }
    return w.promise;
  }

  // From a click: Google opens a small window (no consent screen after the first time)
  async function signIn(withRead) {
    await prepare();
    return ask(withRead, false);
  }

  /* ---------- Calendar API ---------- */
  async function api(method, path, body, query) {
    if (!tokenOk()) throw Object.assign(new Error('signin'), { signin: true });
    const url = new URL(API + path);
    Object.entries(query || {}).forEach(([k, v]) => { if (v != null) url.searchParams.set(k, v); });
    for (let attempt = 0; ; attempt++) {
      let res;
      try {
        res = await fetch(url, {
          method,
          headers: Object.assign({ Authorization: `Bearer ${token.access}` }, body ? { 'Content-Type': 'application/json' } : {}),
          body: body ? JSON.stringify(body) : undefined
        });
      } catch (e) {
        throw new Error('Could not reach Google. Check the internet connection.');
      }
      if (res.status === 401) { token = null; throw Object.assign(new Error('signin'), { signin: true }); }
      if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < 2) {
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        continue;
      }
      if (res.status === 204) return null;
      const data = await res.json().catch(() => null);
      if (!res.ok) throw Object.assign(new Error((data && data.error && data.error.message) || `Google said ${res.status}`), { status: res.status });
      return data;
    }
  }

  // The Deckademy calendar: the saved one if it is still there, else a new one
  async function ensureCalendar() {
    const saved = T.settings().gcalCalendarId;
    if (saved) {
      try {
        remember(await api('GET', `/calendars/${encodeURIComponent(saved)}`));
        return saved;
      } catch (e) {
        if (e.signin || !(e.status === 404 || e.status === 403 || e.status === 410)) throw e;
      }
    }
    const cal = await api('POST', '/calendars', {
      summary: 'Deckademy',
      description: 'Events and tasks from Deckademy. Deckademy keeps this calendar up to date; changes made here to its events are replaced at the next sync.',
      timeZone: TZ
    });
    remember(cal);
    T.setSetting('gcalCalendarId', cal.id);
    return cal.id;
  }

  // The calendar's owner is the student's Google address: kept on this device as the sign-in hint
  function remember(cal) {
    const email = cal && cal.dataOwner;
    if (typeof email === 'string' && /^[^@\s]+@[^@\s]+$/.test(email) && email !== prefs().hint) setPrefs({ hint: email });
  }

  /* ---------- What Google should hold ---------- */
  const at = (day, hhmm) => `${day}T${hhmm}:00+06:00`;
  function wanted() {
    const out = new Map();
    T.tasksOf().forEach((t) => {
      if (!t.date || !t.start || !t.end) return;
      const kind = T.kindOf(t);
      const done = kind === 'task' && t.done;
      const subject = t.subject ? T.subjectName(t.subject) : '';
      out.set(`t:${t.id}`, {
        summary: kind === 'event' ? t.title : `${done ? 'Done' : 'Task'}: ${t.title}`,
        description: `${kind === 'event' ? 'Event' : 'Task'}${subject ? `, ${subject}` : ''}. From Deckademy.`,
        start: { dateTime: at(t.date, t.start), timeZone: TZ },
        end: { dateTime: at(t.date, t.end), timeZone: TZ },
        colorId: done ? COLOUR.done : COLOUR[kind]
      });
    });
    const p = prefs();
    if (p.sessions) {
      T.sessionsOf().forEach((s) => {
        if (!(s.ts >= p.sessionsSince) || !(s.minutes > 0)) return;
        const end = new Date(s.ts);
        const start = new Date(s.ts - s.minutes * 60000);
        out.set(`s:${s.id}`, {
          summary: `Studied ${T.subjectName(s.subjectId)} (${T.fmtDur(s.minutes)})`,
          description: `${T.MODES[s.mode] || T.MODES.deep}${s.note ? `. ${s.note}` : ''}. From Deckademy.`,
          start: { dateTime: start.toISOString(), timeZone: TZ },
          end: { dateTime: end.toISOString(), timeZone: TZ },
          colorId: COLOUR.session
        });
      });
    }
    return out;
  }
  const sigOf = (m) => JSON.stringify(Array.from(m.entries()).sort((a, b) => (a[0] < b[0] ? -1 : 1)));
  const sameTime = (a, b) => Date.parse(a && a.dateTime) === Date.parse(b && b.dateTime);
  const differs = (have, want) => have.summary !== want.summary || (have.description || '') !== want.description
    || (have.colorId || '') !== want.colorId || !sameTime(have.start, want.start) || !sameTime(have.end, want.end);

  async function listMine(calId) {
    const out = new Map();
    let page = null;
    do {
      const data = await api('GET', `/calendars/${encodeURIComponent(calId)}/events`, null, {
        maxResults: 2500, singleEvents: 'true', showDeleted: 'false', pageToken: page
      });
      (data.items || []).forEach((e) => {
        const id = e.extendedProperties && e.extendedProperties.private && e.extendedProperties.private.deckademyId;
        if (id) out.set(id, e);
      });
      page = data.nextPageToken || null;
    } while (page);
    return out;
  }

  /* ---------- Sync ---------- */
  // interactive: started by a click, so it may open Google's window to sign in again
  async function sync(interactive) {
    if (reason() || !prefs().connected) return { ok: false };
    if (busy) { again = true; return { ok: false, busy: true }; }
    if (!tokenOk()) {
      if (!interactive) { setStatus('signin'); return { ok: false, signin: true }; }
      try { await signIn(prefs().showGoogle); } catch (e) { setStatus('error', e.message); return { ok: false, error: e.message }; }
    }
    busy = true;
    setStatus('syncing');
    try {
      const calId = await ensureCalendar();
      const want = wanted();
      const have = await listMine(calId);
      let added = 0, changed = 0, removed = 0;
      for (const [id, body] of want) {
        const e = have.get(id);
        const full = Object.assign({}, body, { extendedProperties: { private: { deckademyId: id } } });
        if (!e) { await api('POST', `/calendars/${encodeURIComponent(calId)}/events`, full); added++; }
        else if (differs(e, body)) { await api('PATCH', `/calendars/${encodeURIComponent(calId)}/events/${encodeURIComponent(e.id)}`, full); changed++; }
      }
      for (const [id, e] of have) {
        if (want.has(id)) continue;
        await api('DELETE', `/calendars/${encodeURIComponent(calId)}/events/${encodeURIComponent(e.id)}`).catch((err) => { if (err.status !== 410 && err.status !== 404) throw err; });
        removed++;
      }
      lastSig = sigOf(want);
      setPrefs({ lastSync: Date.now() });
      const counts = [[added, 'added'], [changed, 'changed'], [removed, 'removed']].filter(([n]) => n).map(([n, w]) => `${n} ${w}`);
      setStatus('ok', counts.length ? counts.join(', ') : 'Up to date');
      return { ok: true, added, changed, removed };
    } catch (e) {
      if (e.signin) { setStatus('signin'); return { ok: false, signin: true }; }
      setStatus('error', e.message);
      return { ok: false, error: e.message };
    } finally {
      busy = false;
      if (again) { again = false; setTimeout(() => sync(false), 300); }
    }
  }

  // After a change in Deckademy: sync a moment later, if signed in and something Google holds changed
  let soon = 0;
  window.addEventListener('deckademy:track', () => {
    if (reason() || !prefs().connected || !tokenOk()) return;
    clearTimeout(soon);
    soon = setTimeout(() => { if (sigOf(wanted()) !== lastSig) sync(false); }, 2500);
  });

  /* ---------- Connect, switches, disconnect (each from a click) ---------- */
  async function connect() {
    if (reason()) return { ok: false, error: reason() };
    try { await signIn(prefs().showGoogle); } catch (e) { setStatus('error', e.message); return { ok: false, error: e.message }; }
    setPrefs({ connected: true, checkGoogle: false });
    return sync(true);
  }

  async function setSessions(on) {
    setPrefs({ sessions: on, sessionsSince: on ? Date.now() : prefs().sessionsSince });
    return sync(true);
  }

  async function setShowGoogle(on) {
    if (!on) {
      setPrefs({ showGoogle: false });
      Object.keys(googleCache).forEach((k) => delete googleCache[k]);
      return { ok: true };
    }
    if (!tokenOk(SCOPE_READ)) {
      try { await signIn(true); } catch (e) { setStatus('error', e.message); return { ok: false, error: e.message }; }
      if (!tokenOk(SCOPE_READ)) return { ok: false, error: 'Google did not give permission to see your events.' };
    }
    setPrefs({ showGoogle: true });
    return { ok: true };
  }

  // Takes back Deckademy's access at Google, for every device, not just this one.
  // Google needs a live sign-in to do that, so if the hour is up it signs in quietly
  // first (no screens; Disconnect is a click, so Google's window may flash open).
  // revoked: false means Google did not confirm it; Settings then points the student
  // to their Google Account's connections page to remove Deckademy there.
  async function disconnect(removeCalendar) {
    if (!reason() && !tokenOk()) {
      try { await prepare(); await ask(false, true); } catch (e) { /* Google wants an answer or cannot be reached */ }
    }
    const calId = T.settings().gcalCalendarId;
    if (removeCalendar && calId && tokenOk()) {
      try { await api('DELETE', `/calendars/${encodeURIComponent(calId)}`); T.setSetting('gcalCalendarId', null); } catch (e) { /* leave it */ }
    }
    let revoked = false;
    if (tokenOk() && window.google && window.google.accounts) {
      const access = token.access;
      revoked = await new Promise((resolve) => {
        const stop = setTimeout(() => resolve(false), 10000);
        try {
          window.google.accounts.oauth2.revoke(access, (r) => { clearTimeout(stop); resolve(!r || r.successful !== false); });
        } catch (e) { clearTimeout(stop); resolve(false); }
      });
    }
    token = null;
    lastSig = '';
    setPrefs({ connected: false, showGoogle: false, sessions: false, autoSignIn: false, hint: '', checkGoogle: !revoked });
    Object.keys(googleCache).forEach((k) => delete googleCache[k]);
    disarm();
    setStatus('off');
    return { ok: true, revoked };
  }

  /* ---------- Signing in by itself (the Auto switch) ---------- */
  let autoTriedFor = null;    // the user whose try on opening has been made in this tab
  let armed = false;          // waiting for the first click to try again
  const wantsAuto = () => !reason() && who() && prefs().connected && prefs().autoSignIn && !tokenOk() && !busy;
  const afterAuto = () => sync(false);
  const gaveUp = () => { if (prefs().connected) setStatus('signin'); };

  // On opening (and after logging in): one quiet try
  function kick() {
    if (!wantsAuto() || autoTriedFor === who()) return;
    autoTriedFor = who();
    prepare()
      .then(() => (wantsAuto() ? ask(prefs().showGoogle, true) : null))
      .then((ok) => { if (ok) afterAuto(); }, (e) => (e && e.code === 'popup_failed_to_open' ? arm() : gaveUp()));
  }
  function arm() {
    if (!armed) { armed = true; document.addEventListener('click', onFirstClick, true); }
    gaveUp();
  }
  function disarm() {
    armed = false;
    document.removeEventListener('click', onFirstClick, true);
  }
  // The first click anywhere: Google's window may open now, so try again, once
  function onFirstClick(e) {
    if (e.target && e.target.closest && e.target.closest('[data-gcal], [data-gcal-sync], [data-gcal-toggle]')) return;   // these sign in themselves
    disarm();
    if (!wantsAuto() || !client) return;
    ask(prefs().showGoogle, true).then(afterAuto, gaveUp);
  }
  window.addEventListener('load', () => setTimeout(kick, 600));
  window.addEventListener('hashchange', () => setTimeout(kick, 300));

  function setAutoSignIn(on) {
    setPrefs({ autoSignIn: Boolean(on) });
    if (!on) disarm();
    else if (!tokenOk()) prepare().catch(() => {});     // ready for the next time Deckademy opens
    return { ok: true };
  }

  /* ---------- The student's own Google events, for My Calendar ---------- */
  // Already fetched for that month (or null). loadGoogle fetches it.
  function googleFor(ym) {
    if (reason() || !prefs().connected || !prefs().showGoogle) return null;
    const c = googleCache[ym];
    return c ? c.items : null;
  }
  async function loadGoogle(ym, force) {
    if (reason() || !prefs().connected || !prefs().showGoogle || !tokenOk(SCOPE_READ)) return null;
    const c = googleCache[ym];
    if (c && !force && Date.now() - c.at < 5 * 60000) return c.items;
    const [y, m] = ym.split('-').map(Number);
    const from = new Date(Date.UTC(y, m - 1, 1) - 6 * 3600 * 1000);
    const to = new Date(Date.UTC(y, m, 1) - 6 * 3600 * 1000);
    try {
      const data = await api('GET', '/calendars/primary/events', null, {
        timeMin: from.toISOString(), timeMax: to.toISOString(), singleEvents: 'true', orderBy: 'startTime', maxResults: 500
      });
      const items = [];
      (data.items || []).forEach((e) => {
        if (e.status === 'cancelled') return;
        const title = e.summary || '(No title)';
        if (e.start && e.start.date) {                           // all day, possibly several days (end is the day after)
          let d = e.start.date;
          const end = (e.end && e.end.date) || T.shiftDay(d, 1);
          for (let n = 0; d < end && n < 62; n++, d = T.shiftDay(d, 1)) items.push({ id: `${e.id}:${d}`, day: d, title, allDay: true, link: e.htmlLink });
        } else if (e.start && e.start.dateTime) {
          const s = Date.parse(e.start.dateTime);
          const en = Date.parse((e.end && e.end.dateTime) || e.start.dateTime);
          const hm = (ms) => { const x = new Date(ms + 6 * 3600 * 1000); return `${String(x.getUTCHours()).padStart(2, '0')}:${String(x.getUTCMinutes()).padStart(2, '0')}`; };
          items.push({ id: e.id, day: T.dayKey(s), title, allDay: false, start: hm(s), end: hm(en), mins: Math.max(0, Math.round((en - s) / 60000)), link: e.htmlLink });
        }
      });
      googleCache[ym] = { at: Date.now(), items };
      return items;
    } catch (e) {
      if (e.signin) setStatus('signin');
      return null;
    }
  }

  // Logging out of Deckademy forgets the Google sign-in at once
  const storeLogout = K.store.logout;
  K.store.logout = function () {
    token = null;
    autoTriedFor = null;
    disarm();
    lastSig = '';
    status = { state: 'off', at: 0, message: '' };
    return storeLogout.apply(this, arguments);
  };

  /* ---------- Words for the status, shared by Settings and My Calendar ---------- */
  function when(ts) {
    const x = new Date(ts + 6 * 3600 * 1000);
    const time = T.fmtTime(`${String(x.getUTCHours()).padStart(2, '0')}:${String(x.getUTCMinutes()).padStart(2, '0')}`);
    if (T.dayKey(ts) === T.dayKey()) return `at ${time}`;
    return `on ${T.dayDate(T.dayKey(ts)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} at ${time}`;
  }
  // bare: without "Google Calendar:" in front, for Settings where the heading says it
  function describe(st = currentState(), bare = false) {
    let text;
    if (st.state === 'syncing') text = 'syncing now';
    else if (st.state === 'ok') text = `synced ${when(st.at)}. ${st.message}.`;
    else if (st.state === 'error') text = st.message;
    else if (st.state === 'signin') text = `sign in again to sync${st.at ? ` (last synced ${when(st.at)})` : ''}. Google asks every hour or so.`;
    else text = 'not connected';
    return bare ? text.charAt(0).toUpperCase() + text.slice(1) : `Google Calendar: ${text}`;
  }

  K.gcal = {
    describe,
    reason, available: () => !reason(), prefs, state: currentState,
    connect, sync, setSessions, setShowGoogle, setAutoSignIn, disconnect,
    googleFor, loadGoogle,
    on: (f) => { subs.add(f); return () => subs.delete(f); }
  };
})(window.StudyApp);
