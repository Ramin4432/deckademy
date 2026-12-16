/* =========================================================================
   Deckademy: what the assistant can do (its tools)
   -------------------------------------------------------------------------
   Each tool is described to Gemini (name, what it does, its inputs). When
   Gemini asks for one, it runs here, in the browser, through the same
   functions the screens use (js/track.js and friends), so it follows the
   same rules: a task needs a start and stop time, a test needs its marks.

   Undo: before a tool runs, the parts of the record a tool can touch are
   copied; after it runs they are copied again. Undo puts back only what that
   tool changed (by id), so anything changed since stays as it is.
   Deleting asks first: the delete tools only show a card in the chat, and
   nothing is deleted until the student presses Delete on it.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const S = K.store;
  const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const PAGES = { home: 'Home', deck: 'My Subjects', learn: 'My Learning', calendar: 'My Calendar', progress: 'My Progress', focus: 'Focus Mode', settings: 'Settings', ai: 'AI Helper' };

  /* ---------- Finding things by name ---------- */
  function score(want, have) {
    const a = norm(want), b = norm(have);
    if (!a || !b) return 0;
    if (a === b) return 100;
    if (b.startsWith(a) || a.startsWith(b)) return 80;
    if (b.includes(a) || a.includes(b)) return 70;
    const wa = a.split(' '), wb = new Set(b.split(' '));
    const hit = wa.filter((w) => w.length > 1 && (wb.has(w) || Array.from(wb).some((x) => x.startsWith(w) || w.startsWith(x)))).length;
    return hit ? Math.round((hit / Math.max(wa.length, wb.size)) * 60) : 0;
  }
  function best(want, list, nameOf, floor = 30) {
    let top = null, s = 0;
    list.forEach((x) => { const v = score(want, nameOf(x)); if (v > s) { s = v; top = x; } });
    return s >= floor ? top : null;
  }
  const ALIAS = { maths: 'math', mathematics: 'math', bio: 'biology', chem: 'chemistry', phys: 'physics', econ: 'economics', eco: 'economics', cs: 'computer science' };

  // An AS Progress subject (timer, sessions, tests, calendar)
  function subjectFrom(name) {
    const list = T.subjects();
    if (!name) return { error: 'Say which subject.', options: list.map((s) => s.name) };
    const want = ALIAS[norm(name)] || name;
    const hit = best(want, list, (s) => s.name);
    return hit ? { subject: hit } : { error: `No subject called "${name}".`, options: list.map((s) => s.name) };
  }
  // A deck subject (topics, notes and quizzes)
  function deckFrom(name) {
    const user = S.currentUser();
    const list = user ? K.ui.selectedSubjects(user.profile) : [];
    const want = ALIAS[norm(name)] || name;
    const hit = best(want, list, (s) => s.name) || list.find((s) => s.key === T.deckKeyFor(name));
    return hit ? { deck: hit } : { error: `No subject called "${name}" in your deck.`, options: list.map((s) => s.name) };
  }
  function topicsOf(deck) {
    const p = S.currentUser().profile;
    return deck.topicGroups.flatMap((g) => g.topics.map((t) => ({ topic: t, group: g.name || '', key: K.notes.keyOf(p.board, p.level, deck.key, g.name, t) })));
  }

  /* ---------- Times and days ---------- */
  function hhmm(v) {
    const s = String(v || '').trim().toLowerCase().replace(/\s+/g, '');
    let m = s.match(/^(\d{1,2})(?::|\.)?(\d{2})?(am|pm)?$/);
    if (!m) return null;
    let h = Number(m[1]);
    const min = Number(m[2] || 0);
    if (m[3] === 'pm' && h < 12) h += 12;
    if (m[3] === 'am' && h === 12) h = 0;
    if (h > 23 || min > 59) return null;
    return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
  }
  function dayFrom(v) {
    const s = String(v || '').trim().toLowerCase();
    if (!s || s === 'today') return T.dayKey();
    if (s === 'tomorrow') return T.shiftDay(T.dayKey(), 1);
    if (s === 'yesterday') return T.shiftDay(T.dayKey(), -1);
    return DAY_RE.test(s) ? s : null;
  }
  const niceDay = (d) => (d ? K.kit.niceDay(d, false) : 'no date yet');
  const whenText = (t) => `${t.date ? niceDay(t.date) : 'To place'}, ${T.fmtTime(t.start)} to ${T.fmtTime(t.end)}`;
  const taskView = (t) => ({ id: t.id, kind: T.kindOf(t), title: t.title, date: t.date, start: t.start, end: t.end, subject: t.subject ? T.subjectName(t.subject) : '', state: T.stateOf(t), done: Boolean(t.done) });

  /* ---------- Undo: copy, compare, put back ---------- */
  const LISTS = { sessions: (r) => r.sessions, tests: (r) => r.tests, tasks: (r) => r.deck.tasks, notes: (r) => r.deck.notes };
  const MAPS = { ticks: (r) => r.deck.ticks, settings: (r) => r.deck.settings, reads: (r) => r.deck.reads };
  const copy = (x) => (x == null ? x : JSON.parse(JSON.stringify(x)));
  function snapshot() {
    const r = S.record();
    if (!r) return null;
    const out = { active: copy(r.active) };
    Object.keys(LISTS).forEach((k) => { out[k] = copy(LISTS[k](r)); });
    Object.keys(MAPS).forEach((k) => { out[k] = copy(MAPS[k](r)); });
    return out;
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // What changed between two copies, as the steps that undo it
  function diff(before, after) {
    if (!before || !after) return null;
    const steps = [];
    if (!same(before.active, after.active)) steps.push({ k: 'active', was: before.active, now: after.active });
    Object.keys(LISTS).forEach((k) => {
      const b = new Map(before[k].map((x) => [x.id, x]));
      const a = new Map(after[k].map((x) => [x.id, x]));
      a.forEach((x, id) => { if (!b.has(id)) steps.push({ k, id, was: null }); else if (!same(b.get(id), x)) steps.push({ k, id, was: b.get(id) }); });
      b.forEach((x, id) => { if (!a.has(id)) steps.push({ k, id, was: x }); });
    });
    Object.keys(MAPS).forEach((k) => {
      new Set(Object.keys(before[k]).concat(Object.keys(after[k]))).forEach((key) => {
        if (!same(before[k][key], after[k][key])) steps.push({ k, key, was: key in before[k] ? before[k][key] : undefined, map: true });
      });
    });
    return steps.length ? steps : null;
  }
  function undo(steps) {
    if (!steps) return;
    S.updateRecord((r) => {
      steps.forEach((st) => {
        if (st.k === 'active') { r.active = copy(st.was); return; }
        if (st.map) {
          const m = MAPS[st.k](r);
          if (st.was === undefined) delete m[st.key]; else m[st.key] = copy(st.was);
          return;
        }
        const list = LISTS[st.k](r);
        const i = list.findIndex((x) => x.id === st.id);
        if (st.was == null) { if (i >= 0) list.splice(i, 1); }
        else if (i >= 0) list[i] = copy(st.was);
        else list.unshift(copy(st.was));
      });
      r.lastSeen = Date.now();
    });
    window.dispatchEvent(new CustomEvent('deckademy:track'));
  }

  /* ---------- The tools ---------- */
  const str = (description, extra = {}) => Object.assign({ type: 'string', description }, extra);
  const num = (description) => ({ type: 'number', description });
  const bool = (description) => ({ type: 'boolean', description });
  const obj = (properties, required = []) => ({ type: 'object', properties, required });
  const fileNo = num('Number of a file the student attached in this chat (1 is the first).');

  const TOOLS = [
    {
      name: 'get_overview',
      description: 'The student\'s current state: today\'s date and time, subjects, the timer, today\'s calendar, tasks waiting, daily goal, recent tests. Call this first when you need ids or are unsure.',
      run: () => {
        const r = S.record();
        const live = T.sitting(r);
        const today = T.dayKey();
        return {
          ok: true,
          subjects: T.subjects().map((s) => s.name),
          timer: live ? { running: !live.paused, paused: live.paused, subject: T.subjectName(live.subjectId), mode: T.MODES[live.mode], minutes: Math.round(live.ms / 60000) } : 'not running',
          today: T.tasksOn(today).map(taskView),
          waiting_to_place: T.tasksIn('placing').length,
          pending: T.tasksIn('pending').map(taskView),
          daily_goal_minutes: T.settings().goal,
          studied_today_minutes: T.daySplit(today).total,
          streak_days: T.streak().current,
          recent_tests: T.testsOf().slice(0, 6).map((t) => ({ id: t.id, title: T.testTitle(t), subject: t.subject, kind: t.kind, pct: T.pctOf(t), has_paper: Boolean(t.pdf), read_by_ai: Boolean(K.weakness && K.weakness.readOf(t.id)) })),
          music: K.music ? K.music.links().map((l) => l.name) : []
        };
      }
    },
    {
      name: 'open_page',
      description: 'Show one of the app\'s screens.',
      parameters: obj({ page: str('Which screen', { enum: Object.keys(PAGES) }) }, ['page']),
      run: (a) => {
        if (!PAGES[a.page]) return { ok: false, error: 'No such page.' };
        K.ui.go(a.page);
        return { ok: true, done: `Opened ${PAGES[a.page]}.` };
      }
    },
    {
      name: 'timer',
      description: 'Control the study timer (Focus Mode). start needs a subject. mode switches between deep focus and at the desk while it runs. stop saves the sitting; discard throws it away.',
      parameters: obj({
        action: str('What to do', { enum: ['start', 'pause', 'resume', 'stop', 'discard', 'mode'] }),
        subject: str('Subject, for start'),
        mode: str('deep (phone away, one task) or desk (everything else)', { enum: ['deep', 'desk'] })
      }, ['action']),
      run: (a) => {
        const live = T.sitting();
        if (a.action === 'start') {
          if (live) return { ok: false, error: `A sitting is already running on ${T.subjectName(live.subjectId)}. Stop it first.` };
          const f = subjectFrom(a.subject);
          if (!f.subject) return Object.assign({ ok: false }, f);
          T.start(f.subject.id, a.mode === 'desk' ? 'desk' : 'deep');
          return { ok: true, done: `Started the timer: ${T.MODES[a.mode === 'desk' ? 'desk' : 'deep']} on ${f.subject.name}.` };
        }
        if (!live) return { ok: false, error: 'The timer is not running.' };
        if (a.action === 'pause') { if (live.paused) return { ok: true, done: 'Already paused.' }; T.pause(); return { ok: true, done: 'Paused the timer.' }; }
        if (a.action === 'resume') { if (!live.paused) return { ok: true, done: 'Already running.' }; T.resume(); return { ok: true, done: 'Resumed the timer.' }; }
        if (a.action === 'mode') { if (!T.MODES[a.mode]) return { ok: false, error: 'Mode is deep or desk.' }; T.switchMode(a.mode); return { ok: true, done: `Switched to ${T.MODES[a.mode].toLowerCase()}.` }; }
        if (a.action === 'stop') {
          const res = T.stop();
          if (K.bigscreen) K.bigscreen.close();
          return res && res.saved ? { ok: true, done: `Stopped and saved ${T.fmtDur(res.deep + res.desk)} of ${T.subjectName(res.subjectId)}.` } : { ok: true, done: 'Stopped. It was under a minute, so nothing was saved.' };
        }
        if (a.action === 'discard') { T.discard(); if (K.bigscreen) K.bigscreen.close(); return { ok: true, done: 'Discarded the sitting. Nothing was saved.' }; }
        return { ok: false, error: 'Unknown action.' };
      }
    },
    {
      name: 'log_session',
      description: 'Save study time done away from the app.',
      parameters: obj({ subject: str('Subject'), minutes: num('How long, in minutes'), mode: str('deep or desk', { enum: ['deep', 'desk'] }), day: str('YYYY-MM-DD, today or earlier'), note: str('Short note') }, ['subject', 'minutes']),
      run: (a) => {
        const f = subjectFrom(a.subject);
        if (!f.subject) return Object.assign({ ok: false }, f);
        const day = dayFrom(a.day);
        if (!day) return { ok: false, error: 'Give the day as YYYY-MM-DD.' };
        const res = T.addSession({ subjectId: f.subject.id, minutes: a.minutes, mode: a.mode, day, note: a.note });
        return res.ok ? { ok: true, done: `Logged ${T.fmtDur(res.minutes)} of ${f.subject.name}${res.day === T.dayKey() ? ' today' : ` on ${niceDay(res.day)}`}.` } : { ok: false, error: res.error };
      }
    },
    {
      name: 'calendar_list',
      description: 'Events and tasks in My Calendar between two days, plus tasks waiting to be placed and pending ones.',
      parameters: obj({ from: str('First day, YYYY-MM-DD'), to: str('Last day, YYYY-MM-DD') }),
      run: (a) => {
        const from = dayFrom(a.from) || T.dayKey();
        const to = dayFrom(a.to) || T.shiftDay(from, 6);
        const items = T.tasksOf().filter((t) => t.date && t.date >= from && t.date <= to).sort((x, y) => (x.date + x.start).localeCompare(y.date + y.start));
        return { ok: true, from, to, items: items.slice(0, 60).map(taskView), to_place: T.tasksIn('placing').map(taskView), pending: T.tasksIn('pending').map(taskView) };
      }
    },
    {
      name: 'calendar_add',
      description: 'Add an event (something at a fixed time, like a class or exam) or a task (something to do, like a past paper) to My Calendar. Needs a start and stop time. Leave date out to put it in "To place".',
      parameters: obj({
        kind: str('task or event', { enum: ['task', 'event'] }),
        title: str('Short name'),
        date: str('YYYY-MM-DD'),
        start: str('Start time, 24 hour HH:MM'),
        end: str('Stop time, 24 hour HH:MM'),
        subject: str('Subject, if it belongs to one')
      }, ['kind', 'title', 'start', 'end']),
      run: (a) => {
        let subject = '';
        if (a.subject) { const f = subjectFrom(a.subject); if (f.subject) subject = f.subject.id; }
        const data = { kind: a.kind === 'event' ? 'event' : 'task', title: a.title, start: hhmm(a.start), end: hhmm(a.end), subject };
        if (a.date) { const d = dayFrom(a.date); if (!d) return { ok: false, error: 'Give the date as YYYY-MM-DD.' }; data.date = d; }
        const res = T.saveTask(data);
        if (!res.ok) return { ok: false, error: Object.values(res.errors).join(' ') };
        return { ok: true, id: res.task.id, done: `Added ${data.kind} "${res.task.title}": ${whenText(res.task)}.` };
      }
    },
    {
      name: 'calendar_update',
      description: 'Change an event or task in My Calendar (use its id from calendar_list or get_overview). done marks a task finished or not.',
      parameters: obj({ id: str('Its id'), title: str('New name'), date: str('YYYY-MM-DD, or "none" to move it to To place'), start: str('HH:MM'), end: str('HH:MM'), done: bool('Task finished') }, ['id']),
      run: (a) => {
        const t = T.tasksOf().find((x) => x.id === a.id);
        if (!t) return { ok: false, error: 'No calendar item with that id. Call calendar_list.' };
        const data = { id: t.id, kind: T.kindOf(t), title: a.title || t.title, start: a.start ? hhmm(a.start) : t.start, end: a.end ? hhmm(a.end) : t.end, subject: t.subject };
        if (a.date !== undefined) { if (String(a.date).toLowerCase() === 'none') data.date = null; else { const d = dayFrom(a.date); if (!d) return { ok: false, error: 'Give the date as YYYY-MM-DD.' }; data.date = d; } }
        const res = T.saveTask(data);
        if (!res.ok) return { ok: false, error: Object.values(res.errors).join(' ') };
        if (typeof a.done === 'boolean' && T.kindOf(t) === 'task' && Boolean(res.task.done) !== a.done) T.answerTask(t.id, a.done);
        const now = T.tasksOf().find((x) => x.id === t.id);
        return { ok: true, done: `Updated "${now.title}": ${whenText(now)}${now.done ? ', done' : ''}.` };
      }
    },
    {
      name: 'calendar_delete',
      description: 'Delete an event or task. The student is shown a card and must press Delete; nothing is deleted until then.',
      parameters: obj({ id: str('Its id') }, ['id']),
      confirm: (a) => {
        const t = T.tasksOf().find((x) => x.id === a.id);
        if (!t) return { ok: false, error: 'No calendar item with that id.' };
        return { ask: `Delete ${T.kindOf(t)} "${t.title}" (${whenText(t)})?`, run: () => { T.removeTask(t.id); return `Deleted "${t.title}".`; } };
      }
    },
    {
      name: 'topics_list',
      description: 'The syllabus topics of one subject, with which are ticked done and the best quiz score.',
      parameters: obj({ subject: str('Subject') }, ['subject']),
      run: (a) => {
        const f = deckFrom(a.subject);
        if (!f.deck) return Object.assign({ ok: false }, f);
        const ticks = T.ticksOf();
        const scores = S.scores();
        return { ok: true, subject: f.deck.name, topics: topicsOf(f.deck).map((t) => ({ topic: t.topic, group: t.group, done: Boolean(ticks[t.key]), has_notes: Boolean(K.notes.get(t.key)), quiz: scores[t.key] ? `${scores[t.key].best}/${scores[t.key].total}` : null })) };
      }
    },
    {
      name: 'topic_mark',
      description: 'Tick a syllabus topic as done in My Learning, or untick it.',
      parameters: obj({ subject: str('Subject'), topic: str('Topic name, as close as you can'), done: bool('true to tick, false to untick') }, ['subject', 'topic']),
      run: (a) => {
        const f = deckFrom(a.subject);
        if (!f.deck) return Object.assign({ ok: false }, f);
        const all = topicsOf(f.deck);
        const hit = best(a.topic, all, (t) => t.topic, 35);
        if (!hit) return { ok: false, error: `No topic like "${a.topic}" in ${f.deck.name}.`, options: all.map((t) => t.topic).slice(0, 60) };
        if (!K.notes.get(hit.key)) return { ok: false, error: `"${hit.topic}" has no notes in Deckademy yet, so it cannot be ticked.` };
        const want = a.done !== false;
        const on = Boolean(T.ticksOf()[hit.key]);
        if (on !== want) T.toggleTick(hit.key);
        return { ok: true, done: `${want ? 'Ticked' : 'Unticked'} "${hit.topic}" in ${f.deck.name}${on === want ? ' (it already was)' : ''}.` };
      }
    },
    {
      name: 'study_open',
      description: 'Open a topic\'s notes, flashcards or quiz.',
      parameters: obj({ subject: str('Subject'), topic: str('Topic'), tab: str('Which part', { enum: ['notes', 'cards', 'quiz'] }) }, ['subject', 'topic']),
      run: (a) => {
        const f = deckFrom(a.subject);
        if (!f.deck) return Object.assign({ ok: false }, f);
        const hit = best(a.topic, topicsOf(f.deck), (t) => t.topic, 35);
        if (!hit || !K.notes.get(hit.key)) return { ok: false, error: `No notes for "${a.topic}" in ${f.deck.name}.` };
        const opened = K.study.open({ key: hit.key, topic: hit.topic, subject: f.deck.name, colour: K.ui.look(f.deck.key).c, tab: a.tab || 'notes' });
        return opened === false ? { ok: false, error: 'Could not open it.' } : { ok: true, done: `Opened ${a.tab || 'notes'} for "${hit.topic}".` };
      }
    },
    {
      name: 'tests_list',
      description: 'Tests and past papers saved in My Progress, newest first, with ids, marks and whether the AI has read the paper.',
      parameters: obj({ subject: str('Only this subject'), kind: str('Only this kind', { enum: ['class', 'coaching', 'topical', 'yearly'] }) }),
      run: (a) => {
        let list = T.testsOf();
        if (a.subject) { const f = subjectFrom(a.subject); if (f.subject) list = list.filter((t) => t.subject === f.subject.name); }
        if (a.kind) list = list.filter((t) => t.kind === a.kind);
        return { ok: true, tests: list.slice(0, 40).map((t) => ({ id: t.id, title: T.testTitle(t), subject: t.subject, kind: t.kind, day: T.testDay(t), score: t.score, outOf: t.outOf, pct: T.pctOf(t), has_paper: Boolean(t.pdf), read_by_ai: Boolean(K.weakness.readOf(t.id)) })) };
      }
    },
    {
      name: 'test_record',
      description: 'Save a test or past paper result in My Progress. class and coaching need a title; topical needs a topic; yearly needs a year and series (e.g. May/June). attach puts a file from this chat on it as its paper.',
      parameters: obj({
        kind: str('Kind', { enum: ['class', 'coaching', 'topical', 'yearly'] }),
        subject: str('Subject'), score: num('Marks obtained'), outOf: num('Total marks'),
        day: str('Day taken, YYYY-MM-DD'), title: str('Name, for class and coaching tests'),
        topic: str('Topic, for topical papers'), year: num('Year, for yearly papers'),
        series: str('Series, for yearly papers: May/June, Oct/Nov or Feb/March'),
        improve: str('Points for improvement'), attach: fileNo
      }, ['kind', 'subject', 'score', 'outOf']),
      run: (a, ctx) => {
        const f = subjectFrom(a.subject);
        if (!f.subject) return Object.assign({ ok: false }, f);
        const user = S.currentUser();
        const series = T.seriesFor(user.profile.board);
        const data = {
          kind: a.kind, subject: f.subject.name, title: a.title || '', score: a.score, outOf: a.outOf,
          day: dayFrom(a.day) || T.dayKey(), improve: a.improve || '', year: a.year, sitting: best(a.series || '', series, (x) => x, 30) || series[0]
        };
        if (a.kind === 'topical') {
          const s = T.subjects().find((x) => x.name === f.subject.name);
          const fromAs = s && s.topics.length ? best(a.topic, s.topics, (t) => t.name, 35) : null;
          if (fromAs) { data.topic = fromAs.name; data.topicId = fromAs.id; } else data.topic = String(a.topic || '').trim();
        }
        const res = T.saveTest(data);
        if (!res.ok) return { ok: false, error: Object.values(res.errors).join(' ') };
        let extra = '';
        if (a.attach) {
          const file = ctx.file(a.attach);
          if (!file) extra = ' (no attached file with that number)';
          else { attachFile(res.test.id, file); extra = `, with ${file.name} as its paper`; }
        }
        return { ok: true, id: res.test.id, done: `Saved ${T.KINDS[a.kind].label.toLowerCase()} "${T.testTitle(res.test)}" in ${f.subject.name}: ${res.test.score}/${res.test.outOf} (${T.pctOf(res.test)}%)${extra}.` };
      }
    },
    {
      name: 'test_attach',
      description: 'Put a file attached in this chat on a saved test as its paper.',
      parameters: obj({ test_id: str('Test id'), attach: fileNo }, ['test_id', 'attach']),
      run: (a, ctx) => {
        const t = T.testsOf().find((x) => x.id === a.test_id);
        if (!t) return { ok: false, error: 'No test with that id.' };
        const file = ctx.file(a.attach);
        if (!file) return { ok: false, error: 'No attached file with that number.' };
        attachFile(t.id, file);
        return { ok: true, done: `Attached ${file.name} to "${T.testTitle(t)}".` };
      }
    },
    {
      name: 'test_delete',
      description: 'Delete a saved test. The student must press Delete on a card first.',
      parameters: obj({ id: str('Test id') }, ['id']),
      confirm: (a) => {
        const t = T.testsOf().find((x) => x.id === a.id);
        if (!t) return { ok: false, error: 'No test with that id.' };
        return { ask: `Delete "${T.testTitle(t)}" (${t.subject}, ${t.score}/${t.outOf}) and its paper?`, run: () => { T.removeTest(t.id); return `Deleted "${T.testTitle(t)}".`; }, noUndo: Boolean(t.pdf) };
      }
    },
    {
      name: 'paper_read',
      description: 'Have the AI read a test\'s paper question by question to find the kinds of question that lose marks. mode: marked (a script with the marker\'s ticks), answers (unmarked answers; give the mark scheme as scheme_attach), questions (question paper only; put the marks lost in lost, e.g. "2(a) 1/3; 5 0/4"). Takes up to a minute.',
      parameters: obj({
        test_id: str('Test id'), mode: str('What the paper file holds', { enum: ['marked', 'answers', 'questions'] }),
        scheme_attach: num('For answers: the number of the attached mark scheme file'), lost: str('For questions: marks lost per question')
      }, ['test_id', 'mode']),
      run: async (a, ctx) => {
        const opts = { mode: a.mode, lost: a.lost };
        if (a.mode === 'answers') {
          const f = ctx.file(a.scheme_attach);
          if (!f) return { ok: false, error: 'Attach the mark scheme in the chat first, then give its number.' };
          opts.scheme = { url: f.url, path: f.path };
        }
        ctx.busy('Reading the paper. This can take a minute…');
        const res = await K.weakness.read(a.test_id, opts);
        if (!res.ok) return { ok: false, error: res.error };
        const lostParts = res.read.items.filter((x) => x.got < x.max);
        return {
          ok: true,
          done: `Read "${T.testTitle(res.test)}": ${res.read.items.length} question parts, ${lostParts.length} with marks lost.`,
          score: `${res.read.score}/${res.read.outOf}`, notes: res.read.notes,
          lost: lostParts.slice(0, 15).map((x) => ({ q: x.q, got: x.got, max: x.max, topic: x.topic, type: x.type, mistake: x.mistake, cause: x.cause }))
        };
      }
    },
    {
      name: 'weak_spots',
      description: 'The student\'s weakest kinds of question, worst first, pooled from every paper the AI has read and from topical paper scores.',
      parameters: obj({ subject: str('Only this subject') }),
      run: (a) => {
        let subject;
        if (a.subject) { const f = subjectFrom(a.subject); if (f.subject) subject = f.subject.name; }
        const list = K.weakness.top(10, subject);
        const unread = K.weakness.spots({ subject }).unread;
        return { ok: true, weak_spots: list, papers_not_read_yet: unread.map((t) => ({ id: t.id, title: T.testTitle(t), subject: t.subject })) };
      }
    },
    {
      name: 'predicted_grades',
      description: 'Predicted grade for each subject from the formula in Deckademy (weighted average of tests, trend, topics not done yet), with its working.',
      parameters: obj({ subject: str('Only this subject') }),
      run: (a) => {
        let list = K.predict.all();
        if (a.subject) { const f = subjectFrom(a.subject); if (f.subject) list = list.filter((p) => p.subject === f.subject.name); }
        return { ok: true, predictions: list.map((p) => ({ subject: p.subject, grade: p.grade, pct: p.pct, give_or_take: p.band, range: `${p.low} to ${p.high}`, working: K.predict.explain(p), next: p.next, tests: p.count })) };
      }
    },
    {
      name: 'note_add',
      description: 'Add a page to the student\'s notebook (My Progress).',
      parameters: obj({ title: str('Title'), body: str('Text'), subject: str('Subject') }, ['title']),
      run: (a) => {
        let subject = null;
        if (a.subject) { const f = subjectFrom(a.subject); if (f.subject) subject = f.subject.id; }
        const n = T.addNote(subject);
        T.saveNote(n.id, { title: a.title, body: a.body || '' });
        return { ok: true, done: `Added the note "${String(a.title).slice(0, 60)}" to your notebook.` };
      }
    },
    {
      name: 'settings_set',
      description: 'Change settings: the daily study goal in minutes, the moving wallpaper, glass motion, award messages.',
      parameters: obj({ goal_minutes: num('Daily goal, 15 to 720'), wallpaper: bool('Moving wallpaper on'), glass: bool('Glass motion on'), awards: bool('Award messages on') }),
      run: (a) => {
        const done = [];
        if (a.goal_minutes != null) {
          const g = Math.round(Number(a.goal_minutes));
          if (!(g >= 15 && g <= 720)) return { ok: false, error: 'The goal must be between 15 minutes and 12 hours.' };
          T.setSetting('goal', g); done.push(`daily goal ${T.fmtDur(g)}`);
        }
        ['wallpaper', 'glass', 'awards'].forEach((k) => { if (typeof a[k] === 'boolean') { T.setSetting(k, a[k]); done.push(`${k} ${a[k] ? 'on' : 'off'}`); } });
        return done.length ? { ok: true, done: `Set ${done.join(', ')}.` } : { ok: false, error: 'Nothing to change.' };
      }
    },
    {
      name: 'music',
      description: 'The music player: play a saved playlist by name, pause, resume, next, previous, close, or add a YouTube or Spotify link.',
      parameters: obj({ action: str('What to do', { enum: ['play', 'pause', 'resume', 'next', 'previous', 'close', 'add'] }), name: str('Saved link name, for play; a name for add'), link: str('The link, for add') }, ['action']),
      run: (a) => {
        const M = K.music;
        if (!M) return { ok: false, error: 'The music player is not available.' };
        if (a.action === 'add') { const r = M.add(a.link, a.name); return r && r.error ? { ok: false, error: r.error } : { ok: true, done: 'Saved the link in Music.' }; }
        if (a.action === 'play') {
          const links = M.links();
          if (!links.length) return { ok: false, error: 'No music saved yet. Add a YouTube or Spotify link first.' };
          const hit = a.name ? best(a.name, links, (l) => l.name, 30) : links[0];
          if (!hit) return { ok: false, error: `No saved music called "${a.name}".`, options: links.map((l) => l.name) };
          M.play(hit.id);
          return { ok: true, done: `Playing ${hit.name}.` };
        }
        const map = { pause: M.pause, resume: M.resume, next: M.next, previous: M.previous, close: M.close };
        if (!M.current() && a.action !== 'close') return { ok: false, error: 'Nothing is playing.' };
        map[a.action]();
        return { ok: true, done: `Music: ${a.action}.` };
      }
    }
  ];

  // Puts an already uploaded chat file on a test as its paper
  function attachFile(testId, file) {
    let oldPath = null;
    S.updateRecord((r) => {
      const t = r.tests.find((x) => x.id === testId);
      if (!t) return;
      oldPath = T.paperPath(t);
      t.pdf = { name: file.name, size: file.size, parts: 1, type: file.type, path: file.path };
    });
    file.kept = true;
    if (oldPath && oldPath !== file.path) K.cloud.removeFile(oldPath);
  }

  const byName = new Map(TOOLS.map((t) => [t.name, t]));
  const declarations = () => TOOLS.map((t) => (t.parameters ? { name: t.name, description: t.description, parameters: t.parameters } : { name: t.name, description: t.description }));

  // Runs one tool. ctx: { file(n), busy(text) }. Returns { result, undo?, confirm? }
  async function run(name, args, ctx) {
    const tool = byName.get(name);
    if (!tool) return { result: { ok: false, error: `Unknown tool ${name}.` } };
    args = args || {};
    if (tool.confirm) {
      const c = tool.confirm(args);
      if (c.ok === false) return { result: c };
      return { result: { ok: true, waiting: 'A card asking the student to confirm is showing in the chat. It is not deleted yet.' }, confirm: c };
    }
    const before = snapshot();
    let result;
    try {
      result = await tool.run(args, ctx);
    } catch (e) {
      console.error(e);
      result = { ok: false, error: 'That did not work. Try again.' };
    }
    const steps = result && result.ok ? diff(before, snapshot()) : null;
    return { result, undo: steps ? () => undo(steps) : null };
  }

  // Runs a confirmed delete, with the same undo
  function runConfirmed(c) {
    const before = snapshot();
    const text = c.run();
    const steps = diff(before, snapshot());
    return { text, undo: steps && !c.noUndo ? () => undo(steps) : null };
  }

  K.aiTools = { declarations, run, runConfirmed, PAGES, _hhmm: hhmm, _score: score, _snapshot: snapshot, _diff: diff };
})(window.StudyApp);
