/* =========================================================================
   Deckademy: study records, shared with AS Progress
   -------------------------------------------------------------------------
   Sessions, the running timer, tests and awards are kept in the AS Progress
   record in exactly the shape AS Progress uses, so both apps show the same
   things:
     sessions  { id, ts, subjectId, minutes, mode: deep|desk, topics, note, sittingTs }
     active    { mode, subjectId, startTs, sittingTs, acc: { deep, desk }, paused, pausedAt }
     tests     { id, kind, title, subject, date, score, outOf, improve, pdf, ... }
   Subjects for sessions are the record's AS Progress subjects.
   Saving a deck adds any of its subjects that are missing there.
   Deckademy's own parts (notebook, calendar tasks, ticked topics, your own
   notes and flashcards, settings) are in record.deck.
   ========================================================================= */

(function (K) {
  'use strict';

  const S = K.store;
  const MINUTE = 6e4;
  const nid = () => Math.random().toString(36).slice(2, 9);          // the AS Progress id style
  const changed = () => window.dispatchEvent(new CustomEvent('deckademy:track'));
  const rec = () => S.record();
  const edit = (change) => { const out = S.updateRecord(change); changed(); return out; };

  /* ---------- Days and durations (Dhaka days, like AS Progress) ---------- */
  const dayKey = S.dayKey;
  function dayDate(key) {                       // a local Date, only for showing the date
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  function shiftDay(key, n) {
    const [y, m, d] = key.split('-').map(Number);
    const t = new Date(Date.UTC(y, m - 1, d + n));
    return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(t.getUTCDate()).padStart(2, '0')}`;
  }
  function shiftMonth(ym, n) {
    const [y, m] = ym.split('-').map(Number);
    const t = new Date(Date.UTC(y, m - 1 + n, 1));
    return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}`;
  }
  const monthKey = (key) => key.slice(0, 7);
  // Midday in Dhaka on a given day, for sessions typed in for an earlier day
  function noonOf(key) {
    const [y, m, d] = key.split('-').map(Number);
    return Date.UTC(y, m - 1, d, 6);
  }

  function fmtDur(minutes) {
    const m = Math.max(0, Math.round(minutes));
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    return m % 60 ? `${h}h ${m % 60}m` : `${h}h`;
  }

  function clock(ms) {
    const s = Math.floor(Math.max(0, ms) / 1000);
    const h = Math.floor(s / 3600);
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  /* ---------- Settings (Deckademy only) ---------- */
  const DEFAULTS = { goal: 60, wallpaper: true, glass: true, awards: true };
  const settings = () => Object.assign({}, DEFAULTS, rec() ? rec().deck.settings : {});
  function setSetting(name, value) {
    edit((r) => { r.deck.settings[name] = value; });
  }

  /* ---------- Subjects: the record's AS Progress subjects ---------- */
  function subjects(r = rec()) {
    return r ? r.subjects.filter((s) => s && s.id && s.name).map((s) => ({ id: s.id, name: s.name, topics: s.topics || [] })) : [];
  }
  function subjectName(id, r = rec()) {
    const s = subjects(r).find((x) => x.id === id);
    return s ? s.name : 'a subject';
  }
  const subjectByName = (name, r = rec()) => subjects(r).find((x) => x.name === name) || null;

  // Which AS Progress subjects a deck subject stands for
  function asNamesFor(deckSubject, level) {
    if (deckSubject.key === 'math' && (level === 'as' || level === 'a2')) return ['Pure Math 1', 'Statistics 1'];
    // AS Progress renames a subject called exactly "Mathematics" to Statistics 1, so the O Level one gets its level
    if (['Mathematics', 'Maths', 'Math'].includes(deckSubject.name)) return [`${deckSubject.name} (O Level)`];
    return [deckSubject.name];
  }

  // Adds the deck's subjects to the AS Progress record when they are missing.
  // Topics are left empty: AS Progress fills in its own topic list for the
  // subjects it knows. Nothing is ever removed.
  function ensureSubjects() {
    const user = S.currentUser();
    if (!user || !user.profile.complete || !K.ui) return;
    const wanted = [];
    K.ui.selectedSubjects(user.profile).forEach((s) => asNamesFor(s, user.profile.level).forEach((n) => { if (!wanted.includes(n)) wanted.push(n); }));
    const have = new Set(subjects().map((s) => s.name));
    const missing = wanted.filter((n) => !have.has(n));
    if (!missing.length) return;
    edit((r) => { missing.forEach((name) => r.subjects.push({ id: nid(), name, topics: [] })); });
  }

  // The deck subject (for its colour) that an AS Progress subject belongs to
  function deckKeyFor(name) {
    const user = S.currentUser();
    if (!user || !K.ui) return null;
    const hit = K.ui.selectedSubjects(user.profile).find((s) => asNamesFor(s, user.profile.level).includes(name));
    if (hit) return hit.key;
    const n = String(name).toLowerCase();
    if (n.includes('math') || n.includes('statistics')) return 'math';
    return ['physics', 'chemistry', 'biology', 'economics', 'accounting'].find((k) => n.includes(k)) || null;
  }

  /* ---------- Streak ----------
     Days with a session, a finished quiz or a ticked topic. */
  function activeDays(r) {
    const days = new Set(Object.keys(r.deck.days));
    r.sessions.forEach((s) => days.add(dayKey(s.ts)));
    return days;
  }

  function streak(r = rec()) {
    if (!r) return { current: 0, best: 0, doneToday: false, start: null };
    const days = activeDays(r);
    const today = dayKey();
    const doneToday = days.has(today);
    let cursor = doneToday ? today : shiftDay(today, -1);
    let current = 0;
    while (days.has(cursor)) { current++; cursor = shiftDay(cursor, -1); }
    const start = current ? shiftDay(cursor, 1) : null;
    let best = 0, run = 0, prev = null;
    Array.from(days).sort().forEach((d) => {
      run = prev && shiftDay(prev, 1) === d ? run + 1 : 1;
      best = Math.max(best, run);
      prev = d;
    });
    return { current, best, doneToday, start };
  }

  /* ---------- Timer (the same "active" sitting AS Progress shows) ----------
     Pausing banks the time so far and moves the start of the running leg to
     1 January 2100. AS Progress counts a leg as "now minus start, never below
     nought", so it shows the clock standing still too, and stopping there
     saves the right time. Resuming starts a fresh leg from now. */
  const MODES = { deep: 'Deep focus', desk: 'At the desk' };
  const PAUSE_TS = 4102444800000;
  const isPaused = (a) => Boolean(a && (a.paused || a.startTs > Date.now() + 864e5));

  function sitting(r = rec()) {
    const a = r && r.active;
    if (!a) return null;
    const acc = a.acc || {};
    const paused = isPaused(a);
    const leg = paused ? 0 : Math.max(0, Date.now() - a.startTs);
    const deep = (acc.deep || 0) + (a.mode === 'desk' ? 0 : leg);
    const desk = (acc.desk || 0) + (a.mode === 'desk' ? leg : 0);
    return { subjectId: a.subjectId, mode: a.mode === 'desk' ? 'desk' : 'deep', deep, desk, ms: deep + desk, since: a.sittingTs || a.startTs, paused, pausedAt: paused ? a.pausedAt || null : null };
  }

  function pause() {
    edit((r) => {
      const a = r.active;
      if (!a || isPaused(a)) return;
      const now = Date.now();
      const acc = { deep: (a.acc && a.acc.deep) || 0, desk: (a.acc && a.acc.desk) || 0 };
      acc[a.mode === 'desk' ? 'desk' : 'deep'] += Math.max(0, now - a.startTs);
      r.active = { mode: a.mode, subjectId: a.subjectId, startTs: PAUSE_TS, sittingTs: a.sittingTs || a.startTs, acc, paused: true, pausedAt: now };
      r.status = { text: `Paused ${MODES[a.mode === 'desk' ? 'desk' : 'deep'].toLowerCase()} on ${subjectName(a.subjectId, r)}`, ts: now };
      r.lastSeen = now;
    });
  }

  function resume() {
    edit((r) => {
      const a = r.active;
      if (!a || !isPaused(a)) return;
      const now = Date.now();
      const mode = a.mode === 'desk' ? 'desk' : 'deep';
      r.active = { mode, subjectId: a.subjectId, startTs: now, sittingTs: a.sittingTs || now, acc: { deep: (a.acc && a.acc.deep) || 0, desk: (a.acc && a.acc.desk) || 0 } };
      r.status = { text: `${MODES[mode]} on ${subjectName(a.subjectId, r)}`, ts: now };
      r.lastSeen = now;
    });
  }

  function start(subjectId, mode) {
    edit((r) => {
      if (r.active || !subjectId) return;
      const now = Date.now();
      const m = MODES[mode] ? mode : 'deep';
      r.active = { mode: m, subjectId, startTs: now, sittingTs: now, acc: { deep: 0, desk: 0 } };
      r.status = { text: `${MODES[m]} on ${subjectName(subjectId, r)}`, ts: now };
      r.lastSeen = now;
    });
  }

  function switchMode(mode) {
    edit((r) => {
      const a = r.active;
      if (!a || a.mode === mode || !MODES[mode]) return;
      const now = Date.now();
      if (isPaused(a)) {                                  // paused: change the mode, stay paused
        r.active = Object.assign({}, a, { mode });
        r.lastSeen = now;
        return;
      }
      const acc = { deep: (a.acc && a.acc.deep) || 0, desk: (a.acc && a.acc.desk) || 0 };
      acc[a.mode === 'desk' ? 'desk' : 'deep'] += Math.max(0, now - a.startTs);
      r.active = { mode, subjectId: a.subjectId, startTs: now, sittingTs: a.sittingTs || a.startTs, acc };
      r.status = { text: `${MODES[mode]} on ${subjectName(a.subjectId, r)}`, ts: now };
      r.lastSeen = now;
    });
  }

  // Saves the sitting, one session per mode. Under a minute in total is not saved.
  function stop() {
    return edit((r) => {
      const s = sitting(r);
      if (!s) return null;
      const now = Date.now();
      const sittingTs = r.active.sittingTs || r.active.startTs;
      r.active = null;
      r.lastSeen = now;
      const deep = Math.round(s.deep / MINUTE);
      const desk = Math.round(s.desk / MINUTE);
      if (deep + desk < 1) return { saved: false, deep: 0, desk: 0, subjectId: s.subjectId };
      const row = (minutes, mode, ts) => ({ id: nid(), ts, subjectId: s.subjectId, minutes, mode, topics: 0, note: '', sittingTs, timed: true });
      const rows = [];
      if (deep > 0) rows.push(row(deep, 'deep', now));
      if (desk > 0) rows.push(row(desk, 'desk', now - 1));
      r.sessions = rows.concat(r.sessions);
      const parts = [];
      if (deep) parts.push(`${fmtDur(deep)} of focus`);
      if (desk) parts.push(`${fmtDur(desk)} at the desk`);
      r.status = { text: `Finished ${parts.join(' and ')} on ${subjectName(s.subjectId, r)}`, ts: now };
      return { saved: true, deep, desk, subjectId: s.subjectId };
    });
  }

  function discard() {
    edit((r) => { r.active = null; r.lastSeen = Date.now(); });
  }

  /* ---------- Sessions typed in by hand ---------- */
  function addSession({ subjectId, minutes, mode, day, note }) {
    const m = Math.round(Number(minutes));
    if (!subjectId) return { ok: false, field: 'subject', error: 'Pick a subject.' };
    if (!(m >= 1 && m <= 960)) return { ok: false, field: 'minutes', error: 'Enter between 1 minute and 16 hours.' };
    const today = dayKey();
    const d = /^\d{4}-\d{2}-\d{2}$/.test(day || '') ? day : today;
    if (d > today) return { ok: false, field: 'day', error: 'Pick today or an earlier day.' };
    edit((r) => {
      const ts = d === today ? Date.now() : noonOf(d);
      r.sessions.unshift({ id: nid(), ts, subjectId, minutes: m, mode: MODES[mode] ? mode : 'deep', topics: 0, note: String(note || '').trim().slice(0, 200), sittingTs: ts });
      r.sessions.sort((a, b) => b.ts - a.ts);
      r.lastSeen = Date.now();
    });
    return { ok: true, minutes: m, day: d };
  }

  function removeSession(id) {
    edit((r) => { r.sessions = r.sessions.filter((s) => s.id !== id); });
  }

  // Newest first, each with its day
  const sessionsOf = (r = rec()) => (r ? r.sessions.slice().sort((a, b) => b.ts - a.ts).map((s) => Object.assign({ day: dayKey(s.ts) }, s)) : []);

  /* ---------- Time totals ---------- */
  const split = () => ({ deep: 0, desk: 0, total: 0 });
  function addTo(out, mode, minutes) {
    out[mode === 'desk' ? 'desk' : 'deep'] += minutes;
    out.total += minutes;
  }

  function daySplit(day = dayKey(), r = rec()) {
    const out = split();
    if (!r) return out;
    r.sessions.forEach((s) => { if (dayKey(s.ts) === day) addTo(out, s.mode, s.minutes); });
    const live = sitting(r);
    if (live && day === dayKey()) { addTo(out, 'deep', live.deep / MINUTE); addTo(out, 'desk', live.desk / MINUTE); }
    return out;
  }

  // ym "YYYY-MM": { days: {day: split}, subjects: {subjectId: minutes}, total: split }
  function month(ym, r = rec()) {
    const days = {}, subjectsOut = {}, total = split();
    (r ? r.sessions : []).forEach((s) => {
      const d = dayKey(s.ts);
      if (monthKey(d) !== ym) return;
      days[d] = days[d] || split();
      addTo(days[d], s.mode, s.minutes);
      addTo(total, s.mode, s.minutes);
      subjectsOut[s.subjectId] = (subjectsOut[s.subjectId] || 0) + s.minutes;
    });
    return { days, subjects: subjectsOut, total };
  }

  /* ---------- Tests and grades (AS Progress shape) ----------
     { id, kind, title, subject (name), topic, topicId, year, sitting, date (ms),
       score, outOf, improve, pdf: { name, size, parts, type, path } } */
  const KINDS = {
    class: { label: 'Class test', tag: 'class test', plural: 'Class tests' },
    coaching: { label: 'Coaching test', tag: 'coaching test', plural: 'Coaching tests' },
    topical: { label: 'Topical past paper', tag: 'topical paper', plural: 'Topical past papers' },
    yearly: { label: 'Yearly past paper', tag: 'yearly paper', plural: 'Yearly past papers' }
  };

  // Fixed bands as a guide, as in AS Progress. Real boundaries change from paper to paper.
  const SCHEMES = {
    intl: [
      { g: 'A*', min: 90 }, { g: 'A', min: 80 }, { g: 'B', min: 70 }, { g: 'C', min: 60 },
      { g: 'D', min: 50 }, { g: 'E', min: 40 }, { g: 'U', min: 0 }
    ],
    nctb: [
      { g: 'A+', min: 80 }, { g: 'A', min: 70 }, { g: 'A-', min: 60 }, { g: 'B', min: 50 },
      { g: 'C', min: 40 }, { g: 'D', min: 33 }, { g: 'F', min: 0 }
    ]
  };
  const scheme = (board) => SCHEMES[board === 'nctb' ? 'nctb' : 'intl'];
  const gradeFor = (pct, board) => (scheme(board).find((b) => pct >= b.min) || scheme(board).slice(-1)[0]).g;
  const topGrade = (board) => scheme(board)[0];
  const pctOf = (t) => (t && t.outOf > 0 ? Math.round((t.score / t.outOf) * 100) : 0);

  const SERIES = {
    cie: ['May/June', 'Oct/Nov', 'Feb/March'],          // the AS Progress list
    nctb: ['Dhaka', 'Rajshahi', 'Cumilla', 'Jashore', 'Chattogram', 'Barishal', 'Sylhet', 'Dinajpur', 'Mymensingh'],
    other: ['January', 'May/June', 'Oct/Nov']
  };
  const seriesFor = (board) => SERIES[board] || SERIES.other;

  const testDay = (t) => dayKey(t.date || t.at || Date.now());
  const testsOf = (r = rec()) => (r ? r.tests.filter((t) => t && KINDS[t.kind]).sort((a, b) => (b.date || 0) - (a.date || 0)) : []);
  const testTitle = (t) => t.title || (t.kind === 'topical' ? t.topic : t.kind === 'yearly' ? `${t.sitting || ''} ${t.year || ''}`.trim() : '') || KINDS[t.kind].label;

  // data: { id?, kind, subject (name), title, topicId, topic, sitting, year, score, outOf, day, improve }
  function saveTest(data) {
    const score = Number(data.score);
    const outOf = Number(data.outOf);
    const errors = {};
    if (!KINDS[data.kind]) errors.kind = 'Pick a kind of test.';
    if (!data.subject) errors.subject = 'Pick a subject.';
    if ((data.kind === 'class' || data.kind === 'coaching') && !String(data.title || '').trim()) errors.title = 'A test name is required.';
    if (data.kind === 'topical' && !data.topic) errors.topic = 'A topic is required.';
    if (data.kind === 'yearly' && !/^(19|20)\d\d$/.test(String(data.year || ''))) errors.year = 'A four digit year is required.';
    if (!(outOf > 0)) errors.outOf = 'The total mark is required.';
    if (!(score >= 0)) errors.score = 'The mark obtained is required.';
    else if (outOf > 0 && score > outOf) errors.score = 'The mark obtained exceeds the total.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.day || '') || data.day > dayKey()) errors.day = 'Pick today or an earlier day.';
    if (Object.keys(errors).length) return { ok: false, errors };

    const heading = data.kind === 'topical' ? data.topic : data.kind === 'yearly' ? `${data.sitting} ${data.year}` : String(data.title).trim().slice(0, 60);
    const saved = edit((r) => {
      const old = data.id ? r.tests.find((x) => x.id === data.id) : null;
      const t = Object.assign({}, old || {}, {
        id: old ? old.id : nid(),
        kind: data.kind,
        title: heading,
        subject: data.subject,
        date: new Date(data.day).getTime(),          // midnight UTC of that date, as AS Progress saves it
        score,
        outOf,
        improve: String(data.improve || '').trim().slice(0, 1000),
        pdf: old ? old.pdf || null : null
      });
      if (data.kind === 'topical') { t.topic = data.topic; t.topicId = data.topicId || undefined; } else { delete t.topic; delete t.topicId; }
      if (data.kind === 'yearly') { t.year = Number(data.year); t.sitting = data.sitting; } else { delete t.year; delete t.sitting; }
      Object.keys(t).forEach((k) => t[k] === undefined && delete t[k]);
      if (old) r.tests = r.tests.map((x) => (x.id === old.id ? t : x));
      else r.tests = [t].concat(r.tests);
      return t;
    });
    return { ok: true, test: saved };
  }

  function removeTest(id) {
    const t = rec() && rec().tests.find((x) => x.id === id);
    edit((r) => { r.tests = r.tests.filter((x) => x.id !== id); });
    if (t && t.pdf) K.cloud.removeFile(paperPath(t));       // as AS Progress does
  }

  function testStats(list, board) {
    const pcts = list.map(pctOf);
    const top = topGrade(board);
    return {
      count: list.length,
      average: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : 0,
      best: pcts.length ? Math.max(...pcts) : 0,
      top: pcts.filter((p) => p >= top.min).length
    };
  }

  /* ---------- Papers: the file attached to a test ----------
     Kept in the AS Progress "pdfs" bucket, as AS Progress keeps them: a PDF or
     a photo of the paper, up to 15 MB. Papers attached before AS Progress
     stored a path are named "<test id>.pdf". */
  const MAX_FILE = 15 * 1024 * 1024;
  const paperPath = (t) => (t && t.pdf ? t.pdf.path || `${t.id}.pdf` : null);
  function paperUrl(t) {
    const path = paperPath(t);
    return path ? K.cloud.fileUrl(path) : null;
  }
  const isImageType = (type) => /^image\//.test(String(type || ''));
  function fileProblem(file) {
    if (!file) return 'Choose a file.';
    const pdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
    const image = isImageType(file.type) || /\.(png|jpe?g|webp|gif)$/i.test(file.name || '');
    if (!pdf && !image) return 'Choose a PDF or a photo (PNG, JPG, WebP or GIF).';
    if (file.size > MAX_FILE) return 'That file is over 15 MB. Choose a smaller one.';
    if (!file.size) return 'That file is empty.';
    return null;
  }
  function extFor(file) {
    const fromName = (String(file.name || '').match(/\.([a-z0-9]{1,5})$/i) || [])[1];
    if (fromName) return fromName.toLowerCase();
    if (file.type === 'application/pdf') return 'pdf';
    return isImageType(file.type) ? file.type.split('/')[1].replace('jpeg', 'jpg') : 'bin';
  }

  // Puts a new file on a test, in place of the old one (or where there was none)
  async function attachPaper(testId, file) {
    const problem = fileProblem(file);
    if (problem) return { ok: false, error: problem };
    const before = rec() && rec().tests.find((x) => x.id === testId);
    if (!before) return { ok: false, error: 'That test is no longer there.' };
    const path = `papers/${testId}-${Date.now().toString(36)}.${extFor(file)}`;    // a new name, so no old copy is served from a cache
    try {
      await K.cloud.uploadFile(path, file);
    } catch (e) {
      return { ok: false, error: 'The paper could not be uploaded. Check the internet connection and try again.' };
    }
    const type = file.type || (/\.pdf$/i.test(file.name) ? 'application/pdf' : 'image/jpeg');
    const pdf = { name: String(file.name || 'paper').slice(0, 120), size: file.size, parts: 1, type, path };
    let oldPath = null;
    edit((r) => {
      const t = r.tests.find((x) => x.id === testId);
      if (!t) return;
      oldPath = paperPath(t);
      t.pdf = pdf;
    });
    if (oldPath && oldPath !== path) K.cloud.removeFile(oldPath);
    return { ok: true, pdf };
  }

  /* ---------- Calendar: events and tasks (Deckademy only) ----------
     deck.tasks holds both. Each one:
       { id, kind: 'event' | 'task', title, subject (AS Progress subject id or ''),
         start, end ("HH:MM", 24 hour, Dhaka time), date ("YYYY-MM-DD" or null),
         done, doneAt, missed, missedFrom, created }
     What happens as time passes (stateOf):
       placing    no date yet: waits in To place
       upcoming   on a day, its stop time still ahead
       ask        a task whose stop time has passed: the app asks if it was done
       finished   an event whose stop time has passed, or a task answered done
       pending    a task answered not done: its date is taken off and it waits in
                  Pending until it is dragged onto a new day */
  const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
  const minsOf = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
  function fmtTime(hhmm) {
    if (!HHMM.test(hhmm || '')) return '';
    const h = Number(hhmm.slice(0, 2));
    return `${h % 12 || 12}:${hhmm.slice(3)} ${h < 12 ? 'AM' : 'PM'}`;
  }
  const kindOf = (t) => (t && t.kind === 'event' ? 'event' : 'task');
  const lengthOf = (t) => (HHMM.test(t.start || '') && HHMM.test(t.end || '') ? Math.max(0, minsOf(t.end) - minsOf(t.start)) : 0);
  // The moment a task ends, on its day in Dhaka (UTC+6, as every day in the app)
  function endOf(t) {
    if (!t || !t.date || !HHMM.test(t.end || '')) return null;
    const [y, m, d] = t.date.split('-').map(Number);
    return Date.UTC(y, m - 1, d, Number(t.end.slice(0, 2)), Number(t.end.slice(3))) - 6 * 3600 * 1000;
  }
  function stateOf(t, now = Date.now()) {
    if (kindOf(t) === 'task' && t.done) return 'finished';
    if (!t.date) return t.missed ? 'pending' : 'placing';
    const end = endOf(t);
    if (end != null && end <= now) return kindOf(t) === 'event' ? 'finished' : 'ask';
    return 'upcoming';
  }
  // The hour now in Dhaka, for the times a new task starts with
  const hourNow = () => new Date(Date.now() + 6 * 3600 * 1000).getUTCHours();

  const tasksOf = (r = rec()) => (r ? r.deck.tasks : []);
  const byTime = (a, b) => (a.start || '').localeCompare(b.start || '') || (a.title || '').localeCompare(b.title || '');
  const tasksOn = (day, r = rec()) => tasksOf(r).filter((t) => t.date === day).sort(byTime);
  const tasksIn = (state, r = rec(), now = Date.now()) => tasksOf(r).filter((t) => stateOf(t, now) === state);
  // Tasks whose time is up and which have no answer yet, oldest first
  const dueAnswers = (r = rec(), now = Date.now()) => tasksIn('ask', r, now).sort((a, b) => endOf(a) - endOf(b));

  function saveTask(data) {
    const errors = {};
    const title = String(data.title || '').trim().slice(0, 80);
    if (!title) errors.title = 'Give it a name.';
    if (!HHMM.test(data.start || '')) errors.start = 'Pick a start time.';
    if (!HHMM.test(data.end || '')) errors.end = 'Pick a stop time.';
    else if (HHMM.test(data.start || '') && minsOf(data.end) <= minsOf(data.start)) errors.end = 'The stop time must be after the start time.';
    if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.date = 'Pick a date.';
    if (Object.keys(errors).length) return { ok: false, errors };
    const task = edit((r) => {
      const old = data.id ? r.deck.tasks.find((x) => x.id === data.id) : null;
      const t = Object.assign({}, old || { id: nid(), done: false, date: null, created: Date.now() }, {
        kind: data.kind === 'event' ? 'event' : 'task', title, start: data.start, end: data.end, subject: data.subject || ''
      });
      if ('date' in data) {
        t.date = data.date || null;
        if (t.date) t.missed = false;                 // back on a day: no longer pending
      }
      if (t.kind === 'event') { t.done = false; t.missed = false; }
      if (old) r.deck.tasks = r.deck.tasks.map((x) => (x.id === old.id ? t : x));
      else r.deck.tasks.push(t);
      return t;
    });
    return { ok: true, task };
  }
  function placeTask(id, date) {
    edit((r) => {
      const t = r.deck.tasks.find((x) => x.id === id);
      if (!t) return;
      t.date = date || null;
      if (date) t.missed = false;
    });
  }
  function toggleTask(id) {
    return edit((r) => {
      const t = r.deck.tasks.find((x) => x.id === id);
      if (!t || kindOf(t) === 'event') return false;
      t.done = !t.done;
      t.doneAt = t.done ? Date.now() : null;
      return t.done;
    });
  }
  // The answer to "did you finish it?": done goes to Finished, not done to Pending
  function answerTask(id, done) {
    edit((r) => {
      const t = r.deck.tasks.find((x) => x.id === id);
      if (!t) return;
      if (done) { t.done = true; t.doneAt = Date.now(); t.missed = false; return; }
      t.done = false;
      t.missed = true;
      t.missedFrom = t.date || t.missedFrom || null;
      t.date = null;
    });
  }
  function removeTask(id) {
    edit((r) => { r.deck.tasks = r.deck.tasks.filter((x) => x.id !== id); });
  }

  /* ---------- Your own notes and flashcards for a topic ----------
     record.deck.study[topic key] = {
       hide:   { points: [ids], cards: [ids] }   built-in ones taken out
       points: [{ id, text }]                    notes added by the student
       cards:  [{ id, q, a }]                    flashcards added by the student }
     A built-in note or card is known by a code made from its text, so it stays
     hidden even if the order of the built-in list changes. */
  function textId(text) {
    let h = 5381;
    const s = String(text);
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return `b${h.toString(36)}`;
  }
  const LIMIT = { points: 200, cards: 300 };
  function studyOf(key, r = rec()) {
    const built = K.notes.get(key) || { points: [], cards: [] };
    const own = (r && r.deck.study[key]) || {};
    const hide = own.hide || {};
    const hp = new Set(hide.points || []);
    const hc = new Set(hide.cards || []);
    const builtPoints = built.points.map((text) => ({ id: textId(text), text, own: false }));
    const builtCards = built.cards.map(([q, a]) => ({ id: textId(`${q}\n${a}`), q, a, own: false }));
    return {
      points: builtPoints.filter((p) => !hp.has(p.id)).concat((own.points || []).map((p) => Object.assign({ own: true }, p))),
      cards: builtCards.filter((c) => !hc.has(c.id)).concat((own.cards || []).map((c) => Object.assign({ own: true }, c))),
      hidden: { points: builtPoints.filter((p) => hp.has(p.id)).length, cards: builtCards.filter((c) => hc.has(c.id)).length },
      builtShown: { points: builtPoints.some((p) => !hp.has(p.id)), cards: builtCards.some((c) => !hc.has(c.id)) }
    };
  }
  const studyEntry = (r, key) => {
    const st = r.deck.study[key] = r.deck.study[key] || {};
    st.hide = st.hide || {};
    st.hide.points = st.hide.points || [];
    st.hide.cards = st.hide.cards || [];
    st.points = st.points || [];
    st.cards = st.cards || [];
    return st;
  };
  // kind: 'points' or 'cards'. id: one built-in or own item, or 'built' for every built-in one.
  function removeStudy(key, kind, id) {
    edit((r) => {
      const st = studyEntry(r, key);
      const built = K.notes.get(key) || { points: [], cards: [] };
      const ids = kind === 'points' ? built.points.map(textId) : built.cards.map(([q, a]) => textId(`${q}\n${a}`));
      if (id === 'built') st.hide[kind] = ids;
      else if (ids.includes(id)) { if (!st.hide[kind].includes(id)) st.hide[kind].push(id); }
      else st[kind] = st[kind].filter((x) => x.id !== id);
    });
  }
  function restoreStudy(key, kind) {
    edit((r) => { studyEntry(r, key).hide[kind] = []; });
  }
  // items: for points, strings; for cards, [question, answer] pairs. Returns how many were added.
  function addStudy(key, kind, items) {
    return edit((r) => {
      const st = studyEntry(r, key);
      const room = Math.max(0, LIMIT[kind] - st[kind].length);
      const clean = kind === 'points'
        ? items.map((t) => String(t).trim().slice(0, 500)).filter(Boolean).map((text) => ({ id: nid(), text }))
        : items.map(([q, a]) => [String(q || '').trim().slice(0, 300), String(a || '').trim().slice(0, 300)]).filter(([q, a]) => q && a).map(([q, a]) => ({ id: nid(), q, a }));
      const take = clean.slice(0, room);
      st[kind] = st[kind].concat(take);
      return take.length;
    });
  }

  /* ---------- Notebook (Deckademy only) ---------- */
  function addNote(subject) {
    const note = { id: nid(), title: '', body: '', subject: subject || null, updated: Date.now() };
    S.updateRecord((r) => { r.deck.notes.unshift(note); });
    return note;
  }
  function saveNote(id, change) {
    S.updateRecord((r) => {
      const n = r.deck.notes.find((x) => x.id === id);
      if (!n) return;
      if ('title' in change) n.title = String(change.title).slice(0, 120);
      if ('body' in change) n.body = String(change.body).slice(0, 20000);
      if ('subject' in change) n.subject = change.subject || null;
      n.updated = Date.now();
      r.deck.notes.sort((a, b) => b.updated - a.updated);
    });
  }
  function removeNote(id) {
    S.updateRecord((r) => { r.deck.notes = r.deck.notes.filter((x) => x.id !== id); });
  }
  const notesOf = () => (rec() ? rec().deck.notes : []);

  /* ---------- Topic checklist (Deckademy's topics) ---------- */
  function toggleTick(key) {
    return edit((r) => {
      if (r.deck.ticks[key]) { delete r.deck.ticks[key]; return false; }
      r.deck.ticks[key] = new Date().toISOString();
      r.deck.days[dayKey()] = true;
      return true;
    });
  }
  const ticksOf = () => (rec() ? rec().deck.ticks : {});

  /* ---------- Awards ---------- */
  const STREAK_STEP = 10;
  const PRAISE = {
    streak: [
      '{n} days without missing one. That is the whole trick, {name}.',
      'A {n} day streak. Turning up is the part most people never manage.',
      '{n} straight days. Keep the chain unbroken.'
    ],
    grade: [
      '{pct}% in {subject}. That is an {grade}, {name}.',
      '{pct}% on {title}. Properly done.',
      '{subject} at {pct}%. The work is showing.'
    ]
  };
  const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
  const pick = (list, seed) => list[Math.abs(seed) % list.length];

  // Deckademy's streak counts quizzes and ticks as well as sessions, so its
  // streak awards have their own keys, apart from AS Progress's.
  // Top grades use AS Progress's own keys (grade:<test id>), so each is
  // celebrated once across both apps.
  function pendingAwards(user) {
    const r = rec();
    if (!r) return [];
    const done = new Set(r.awards);
    const out = [];
    const st = streak(r);
    if (st.current >= STREAK_STEP) {
      const n = Math.floor(st.current / STREAK_STEP) * STREAK_STEP;
      const key = `deck-streak:${st.start}:${n}`;
      if (!done.has(key)) out.push({ key, kind: 'streak', title: `${n} day streak`, text: fill(pick(PRAISE.streak, n), { name: user.nickname, n }) });
    }
    const top = topGrade(user.profile.board);
    testsOf(r).forEach((t) => {
      const pct = pctOf(t);
      const key = `grade:${t.id}`;
      if (pct < top.min || done.has(key)) return;
      out.push({ key, kind: 'grade', title: `${top.g} on ${testTitle(t)}`,
        text: fill(pick(PRAISE.grade, pct + String(t.id).length), { name: user.nickname, pct, subject: t.subject || 'your test', title: testTitle(t), grade: top.g }) });
    });
    return out;
  }

  function markAwards(keys) {
    if (!keys.length) return;
    S.updateRecord((r) => { r.awards = Array.from(new Set(r.awards.concat(keys))); });
  }

  K.track = {
    dayKey, dayDate, shiftDay, shiftMonth, monthKey, fmtDur, clock,
    settings, setSetting, DEFAULTS,
    subjects, subjectName, subjectByName, ensureSubjects, deckKeyFor,
    streak,
    MODES, sitting, start, switchMode, stop, discard, pause, resume,
    addSession, removeSession, sessionsOf, daySplit, month,
    KINDS, scheme, gradeFor, topGrade, pctOf, seriesFor, testDay, testsOf,
    testTitle, saveTest, removeTest, testStats,
    paperUrl, paperPath, attachPaper, fileProblem, isImageType,
    fmtTime, tasksOf, tasksOn, tasksIn, dueAnswers, saveTask, placeTask, toggleTask, answerTask, removeTask,
    kindOf, stateOf, endOf, lengthOf, hourNow,
    studyOf, removeStudy, restoreStudy, addStudy,
    addNote, saveNote, removeNote, notesOf,
    toggleTick, ticksOf,
    pendingAwards, markAwards
  };
})(window.StudyApp);
