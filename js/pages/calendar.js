/* =========================================================================
   Deckademy: My Calendar (#calendar)
   -------------------------------------------------------------------------
   Two kinds of thing go on the calendar:
     Event   something that happens at a time (a class, a mock exam). Once its
             stop time passes it moves to Finished by itself.
     Task    something to get done. Once its stop time passes the app asks
             "Did you finish it?" (js/checkin.js, on any screen). Done moves it
             to Finished; not done takes it off its day and puts it in Pending,
             to be dragged onto a new day.

   On top, the month. Each day shows its events and tasks as dots: a circle
   for an event, a rounded square for a task, in the subject's colour. A faded
   dot is finished; a hollow one is waiting for an answer. Pointing at a dot
   (or tapping it) opens a card with the details and what can be done with it.

   Underneath: the form to add one (name, Event or Task, subject, start and
   stop times with AM or PM), then the lists:
     Pending    tasks not finished in time; drag each onto a new day
     To place   new ones with no day yet; drag onto a day
     Finished   events that have happened and tasks that were done
   Dragging works with a mouse, a pen or a finger (by the handle, or a dot).
   Every drag has a keyboard way too: the date box on each waiting item, and
   the date in the edit form.
   Saved in Deckademy's part of the record (deck.tasks); see js/track.js.

   Google Calendar (js/gcal.js), once connected in Settings: a strip under
   the title shows when Deckademy last copied its events and tasks to Google,
   with Sync now. If "Show my Google events" is on, the student's own Google
   events show in the month as grey diamonds; they can be looked at, not
   moved or changed here.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));
  const GRIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
  const NAMES = { event: 'Event', task: 'Task' };
  let ym = null;            // month on show
  let editing = null;       // id in the form, or null for a new one
  let formKind = 'task';    // the kind picked in the form for a new one
  let justDragged = false;
  let pop = null;           // the open detail card: { id, el, anchor, pinned }

  const esc = (v) => K.kit.esc(v);
  const colourOf = (subjectId) => {
    if (!subjectId) return '#8A9BB0';
    const k = T.deckKeyFor(T.subjectName(subjectId));
    return k ? K.ui.look(k).c : '#8A9BB0';
  };
  const timeRange = (t) => `${T.fmtTime(t.start)} to ${T.fmtTime(t.end)}`;
  const findTask = (id) => T.tasksOf().find((t) => t.id === id) || null;
  const longDay = (key) => T.dayDate(key).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const shortDay = (key) => T.dayDate(key).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  function stateText(t, state) {
    if (state === 'ask') return 'Time is up. Did you finish it?';
    if (state === 'finished') return T.kindOf(t) === 'event' ? 'Happened' : 'Done';
    if (state === 'pending') return `Not finished${t.missedFrom ? ` on ${shortDay(t.missedFrom)}` : ''}. Waiting for a new day`;
    if (state === 'placing') return 'No day yet';
    return 'Coming up';
  }

  // "HH:MM" <-> hour 1 to 12, minutes, AM or PM
  function split12(hhmm) {
    const h = Number(hhmm.slice(0, 2));
    return { h: h % 12 || 12, m: hhmm.slice(3), ap: h < 12 ? 'am' : 'pm' };
  }
  function join24(h, m, ap) {
    let hh = Number(h) % 12;
    if (ap === 'pm') hh += 12;
    return `${String(hh).padStart(2, '0')}:${m}`;
  }
  function defaultTimes() {
    const h = Math.min(22, T.hourNow() + 1);
    return { start: `${String(h).padStart(2, '0')}:00`, end: `${String(h + 1).padStart(2, '0')}:00` };
  }

  /* ---------- The month ---------- */
  function dotHTML(t, state) {
    const kind = T.kindOf(t);
    const drag = state === 'upcoming';
    return `<button type="button" class="dot-btn" data-task="${esc(t.id)}" data-kind="${kind}" data-state="${state}"${drag ? ' data-drag' : ''} style="--c:${colourOf(t.subject)}"
      aria-label="${NAMES[kind]}: ${esc(t.title)}, ${esc(timeRange(t))}, ${esc(T.fmtDur(T.lengthOf(t)))}. ${esc(stateText(t, state))}"><span class="dot-mark" aria-hidden="true"></span></button>`;
  }

  // The student's own Google event: a grey diamond, to look at only
  const gTime = (g) => (g.allDay ? 'All day' : `${T.fmtTime(g.start)} to ${T.fmtTime(g.end)}`);
  function gdotHTML(g) {
    return `<button type="button" class="dot-btn" data-gevent="${esc(g.id)}" data-kind="google" data-state="google"
      aria-label="Google Calendar: ${esc(g.title)}, ${esc(gTime(g))}"><span class="dot-mark" aria-hidden="true"></span></button>`;
  }
  const googleItems = () => (K.gcal && K.gcal.googleFor(ym)) || null;
  const findGoogle = (id) => (googleItems() || []).find((g) => g.id === id) || null;

  function gridHTML() {
    const today = T.dayKey();
    const now = Date.now();
    const [Y, M] = ym.split('-').map(Number);
    const first = new Date(Y, M - 1, 1);
    const daysIn = new Date(Y, M, 0).getDate();
    const lead = (first.getDay() + 6) % 7;
    const monthName = first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    const google = googleItems();
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<div class="calg-day is-pad" aria-hidden="true"></div>');
    for (let d = 1; d <= daysIn; d++) {
      const key = `${ym}-${String(d).padStart(2, '0')}`;
      const list = T.tasksOn(key);
      const theirs = google ? google.filter((g) => g.day === key) : [];
      const weekend = (lead + d - 1) % 7 >= 5;
      const label = [list.length ? `${list.length} on the calendar` : '', theirs.length ? `${theirs.length} from Google` : ''].filter(Boolean).join(', ');
      cells.push(`
        <div class="calg-day${key === today ? ' is-today' : ''}${key < today ? ' is-past' : ''}${weekend ? ' is-weekend' : ''}" data-day="${key}" role="group"
          aria-label="${esc(longDay(key))}${label ? `, ${label}` : ''}">
          <span class="calg-n" aria-hidden="true">${d}</span>
          ${list.length || theirs.length ? `<div class="calg-dots">${list.map((t) => dotHTML(t, T.stateOf(t, now))).join('')}${theirs.map(gdotHTML).join('')}</div>` : ''}
        </div>`);
    }
    const trailing = (7 - ((lead + daysIn) % 7)) % 7;
    for (let i = 0; i < trailing; i++) cells.push('<div class="calg-day is-pad" aria-hidden="true"></div>');
    const nowYm = T.monthKey(today);
    return `
      <div class="pm-head calg-head">
        <h2 class="set-h" id="calg-title">${esc(monthName)}</h2>
        <div class="pm-nav">
          <button type="button" class="btn btn-small btn-ghost" data-cal-month="-1" aria-label="Previous month">Previous</button>
          <button type="button" class="btn btn-small btn-ghost" data-cal-month="0"${ym === nowYm ? ' disabled' : ''}>This month</button>
          <button type="button" class="btn btn-small btn-ghost" data-cal-month="1" aria-label="Next month">Next</button>
        </div>
      </div>
      <div class="calg">
        ${WEEK.map((w, i) => `<span class="calg-w${i >= 5 ? ' is-weekend' : ''}" aria-hidden="true">${w}</span>`).join('')}
        ${cells.join('')}
      </div>
      <div class="calg-key" aria-hidden="true">
        <span><i class="dot-mark" data-kind="event"></i>Event</span>
        <span><i class="dot-mark" data-kind="task"></i>Task</span>
        <span><i class="dot-mark" data-kind="task" data-state="ask"></i>Time is up, answer needed</span>
        <span><i class="dot-mark" data-kind="event" data-state="finished"></i>Finished</span>
        ${google ? '<span><i class="dot-mark" data-kind="google"></i>Your Google event</span>' : ''}
        <span class="calg-key-tip">Point at a dot or tap it for details. Drag it to move it.</span>
      </div>`;
  }

  /* ---------- The lists ---------- */
  function cardHTML(t, state) {
    const kind = T.kindOf(t);
    return `
      <li class="task-card" data-task="${esc(t.id)}" data-drag data-kind="${kind}" style="--c:${colourOf(t.subject)}">
        <span class="task-grip" title="Drag onto a day">${GRIP}</span>
        <span class="task-main">
          <span class="task-title"><span class="kind-tag" data-kind="${kind}">${NAMES[kind]}</span>${esc(t.title)}</span>
          <span class="task-meta">${esc(timeRange(t))}, ${esc(T.fmtDur(T.lengthOf(t)))}${t.subject ? `, ${esc(T.subjectName(t.subject))}` : ''}</span>
          ${state === 'pending' && t.missedFrom ? `<span class="task-missed">Not finished on ${esc(shortDay(t.missedFrom))}</span>` : ''}
        </span>
        <span class="task-acts">
          <label class="task-place"><span class="sr-only">Date for ${esc(t.title)}</span><input class="f-input" type="date" data-place="${esc(t.id)}"></label>
          <button type="button" class="btn btn-small btn-ghost" data-task-edit="${esc(t.id)}" aria-label="Edit ${esc(t.title)}">Edit</button>
          <button type="button" class="btn btn-small btn-ghost btn-danger" data-task-del="${esc(t.id)}" aria-label="Delete ${esc(t.title)}">Delete</button>
        </span>
      </li>`;
  }

  function listsHTML() {
    const now = Date.now();
    const pending = T.tasksIn('pending', undefined, now).sort((a, b) => (a.missedFrom || '').localeCompare(b.missedFrom || ''));
    const placing = T.tasksIn('placing', undefined, now).sort((a, b) => (a.created || 0) - (b.created || 0));
    const finished = T.tasksIn('finished', undefined, now)
      .sort((a, b) => (T.endOf(b) || b.doneAt || 0) - (T.endOf(a) || a.doneAt || 0));
    return `
      ${pending.length ? `
        <section class="panel list-sec pending-sec" aria-labelledby="pending-title">
          <h2 class="set-h" id="pending-title">Pending <span class="sec-count">${pending.length}</span></h2>
          <p class="hint">Tasks you did not finish in time. Drag each onto a new day.</p>
          <ul class="task-list">${pending.map((t) => cardHTML(t, 'pending')).join('')}</ul>
        </section>` : ''}
      <section class="panel list-sec tray-panel" aria-labelledby="tray-title" data-drop="tray">
        <h2 class="set-h" id="tray-title">To place${placing.length ? ` <span class="sec-count">${placing.length}</span>` : ''}</h2>
        <p class="hint">Drag onto a day in the month. On a phone, drag by the handle. Or pick a date. Drop one here to take it off its day.</p>
        ${placing.length ? `<ul class="task-list">${placing.map((t) => cardHTML(t, 'placing')).join('')}</ul>`
          : '<div class="empty-panel tray-empty"><p class="empty-title">Nothing waiting</p><p>New events and tasks land here, ready to drag onto a day.</p></div>'}
      </section>
      <section class="panel list-sec fin-sec" aria-labelledby="fin-title">
        <h2 class="set-h" id="fin-title">Finished${finished.length ? ` <span class="sec-count">${finished.length}</span>` : ''}</h2>
        <p class="hint">Events that have happened and tasks you finished.</p>
        ${finished.length ? `
          <ul class="fin-list">
            ${finished.map((t) => {
              const kind = T.kindOf(t);
              return `
                <li class="fin-row" style="--c:${colourOf(t.subject)}">
                  <span class="dot-mark" data-kind="${kind}" aria-hidden="true"></span>
                  <span class="fin-main">
                    <span class="fin-title">${esc(t.title)}</span>
                    <span class="fin-meta">${NAMES[kind]}${t.date ? `, ${esc(shortDay(t.date))}` : ''}, ${esc(timeRange(t))}</span>
                  </span>
                  <span class="fin-acts">
                    ${kind === 'task' ? `<button type="button" class="btn btn-small btn-ghost" data-task-undo="${esc(t.id)}" aria-label="Not done after all: ${esc(t.title)}">Undo</button>` : ''}
                    <button type="button" class="btn btn-small btn-ghost btn-danger" data-task-del="${esc(t.id)}" aria-label="Delete ${esc(t.title)}">Delete</button>
                  </span>
                </li>`;
            }).join('')}
          </ul>` : '<p class="fin-empty">Nothing yet. Events move here once they are over, and tasks once you say they are done.</p>'}
      </section>`;
  }

  /* ---------- The form ---------- */
  function timeField(prefix, legend, value) {
    const v = split12(value);
    const mins = MINUTES.includes(v.m) ? MINUTES : MINUTES.concat(v.m).sort();
    return `
      <fieldset class="tk-time" data-time="${prefix}">
        <legend class="f-label">${legend}</legend>
        <div class="tk-time-row">
          <label><span class="sr-only">${legend} hour</span>
            <select class="f-input tk-sel" name="${prefix}h">${Array.from({ length: 12 }, (_, i) => i + 1).map((h) => `<option value="${h}"${h === v.h ? ' selected' : ''}>${h}</option>`).join('')}</select></label>
          <span class="tk-colon" aria-hidden="true">:</span>
          <label><span class="sr-only">${legend} minutes</span>
            <select class="f-input tk-sel" name="${prefix}m">${mins.map((m) => `<option value="${m}"${m === v.m ? ' selected' : ''}>${m}</option>`).join('')}</select></label>
          ${K.kit.seg(`${prefix}ap`, [{ value: 'am', label: 'AM' }, { value: 'pm', label: 'PM' }], v.ap, `${legend} AM or PM`)}
        </div>
        <p class="f-err" data-err="${prefix === 's' ? 'start' : 'end'}" hidden></p>
      </fieldset>`;
  }

  const KIND_HINT = {
    task: 'A task is something to get done. When its time is up, Deckademy asks if you finished it.',
    event: 'An event just happens at its time, like a class or a mock exam. It moves to Finished by itself.'
  };

  function formHTML() {
    const t = editing ? findTask(editing) : null;
    if (!t) editing = null;
    const kind = t ? T.kindOf(t) : formKind;
    const subjects = T.subjects();
    const times = t ? { start: t.start, end: t.end } : defaultTimes();
    return `
      <h2 class="set-h" id="form-title">${t ? `Edit ${kind}` : 'Add to your calendar'}</h2>
      <form class="task-form" novalidate data-kind="${kind}">
        <div>
          <p class="f-label">Kind</p>
          ${K.kit.seg('kind', [{ value: 'task', label: 'Task' }, { value: 'event', label: 'Event' }], kind, 'Event or task')}
          <p class="hint tk-kind-hint" data-kind-hint>${KIND_HINT[kind]}</p>
        </div>
        <div>
          <label class="f-label" for="tk-title">Name</label>
          <input class="f-input" id="tk-title" name="title" maxlength="80" autocomplete="off" placeholder="e.g. Past paper 2, or Chemistry class" value="${esc(t ? t.title : '')}">
          <p class="f-err" data-err="title" hidden></p>
        </div>
        <div>
          <label class="f-label" for="tk-subject">Subject <span class="opt">(optional)</span></label>
          <select class="f-input" id="tk-subject" name="subject">
            <option value="">No subject</option>
            ${subjects.map((s) => `<option value="${esc(s.id)}"${t && t.subject === s.id ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="tk-times">
          ${timeField('s', 'Start', times.start)}
          ${timeField('e', 'Stop', times.end)}
        </div>
        ${t ? `
          <div class="tk-edit-row">
            <div>
              <label class="f-label" for="tk-date">Date <span class="opt">(empty puts it back in To place)</span></label>
              <input class="f-input" type="date" id="tk-date" name="date" value="${esc(t.date || '')}">
            </div>
            <label class="tk-done"><input type="checkbox" name="done"${t.done ? ' checked' : ''}><span>Done</span></label>
          </div>` : ''}
        <div class="log-foot">
          <button type="submit" class="btn btn-primary" data-submit>${t ? 'Save changes' : `Add ${kind}`}</button>
          ${t ? `
            <button type="button" class="btn btn-ghost" data-form-cancel>Cancel</button>
            <button type="button" class="btn btn-ghost btn-danger" data-task-del="${esc(t.id)}">Delete</button>` : ''}
        </div>
      </form>`;
  }

  /* ---------- Google Calendar strip ---------- */
  function gcalHTML() {
    const G = K.gcal;
    if (!G || !G.available() || !G.prefs().connected) return '';
    const st = G.state();
    const label = st.state === 'signin' ? 'Sign in and sync' : st.state === 'error' ? 'Try again' : 'Sync now';
    return `
      <p class="gc-strip" data-state="${esc(st.state)}">
        <span class="gc-mark" aria-hidden="true"></span>
        <span class="gc-text" role="status">${esc(G.describe(st))}</span>
        <button type="button" class="btn btn-small btn-ghost" data-gcal-sync${st.state === 'syncing' ? ' disabled' : ''}>${label}</button>
      </p>`;
  }

  // Fetch the student's Google events for the month on show, once, then draw the month again
  function fetchGoogle(main) {
    const G = K.gcal;
    if (!G || !G.available() || !G.prefs().showGoogle || G.googleFor(ym)) return;
    const want = ym;
    G.loadGoogle(want).then((items) => {
      if (items && want === ym && main.isConnected && !document.body.classList.contains('is-dragging')) patch(main);
    });
  }

  /* ---------- The page ---------- */
  K.pages.calendar = function (user) {
    const ui = K.ui;
    const { head } = K.kit;
    if (!ym) ym = T.monthKey(T.dayKey());
    if (editing && !findTask(editing)) editing = null;
    closePop();

    ui.app.innerHTML = ui.topbar(user) + `
      <main class="page enter cal-page">
        ${head('My Calendar', 'Add events and tasks with their times, then drag each one onto a day.')}
        <div data-part="gcal">${gcalHTML()}</div>
        <section class="panel calg-panel" aria-labelledby="calg-title" data-part="grid">${gridHTML()}</section>
        <div class="cal-lower">
          <section class="panel task-panel" aria-labelledby="form-title" data-part="form">${formHTML()}</section>
          <div class="cal-lists" data-part="lists">${listsHTML()}</div>
        </div>
        <p class="sr-only" role="status" data-cal-status></p>
      </main>`;
    const main = ui.app.querySelector('main');
    wire(main);
    if (K.checkin) K.checkin.mark();
    fetchGoogle(main);
    if (K.gcal) {
      const off = K.gcal.on(() => {
        if (!main.isConnected) return off();
        const slot = main.querySelector('[data-part="gcal"]');
        const had = slot.contains(document.activeElement);
        slot.innerHTML = gcalHTML();
        if (had) { const b = slot.querySelector('[data-gcal-sync]'); if (b) b.focus({ preventScroll: true }); }
      });
    }
  };

  K.pages.calendar.refresh = function (user, why) {
    if (why === 'board') return;
    const main = K.ui.app.querySelector('main.cal-page');
    if (!main) return K.ui.render();
    patch(main);
  };

  function patch(main, opts = {}) {
    const part = (n) => main.querySelector(`[data-part="${n}"]`);
    part('grid').innerHTML = gridHTML();
    part('lists').innerHTML = listsHTML();
    const lost = editing && !findTask(editing);
    if (lost) editing = null;
    if (opts.form || lost) part('form').innerHTML = formHTML();
    if (K.checkin) K.checkin.mark();
    if (pop) refreshPop(main);
    fetchGoogle(main);
  }

  /* ---------- The detail card for a dot ----------
     Opens while the pointer is on a dot (or the dot has keyboard focus) and
     stays while the pointer is on the card. A click or tap pins it open. */
  let showTimer = 0, hideTimer = 0;

  function popHTML(t) {
    const kind = T.kindOf(t);
    const state = T.stateOf(t);
    const acts = [];
    if (state === 'ask') {
      acts.push('<button type="button" class="btn btn-small btn-primary" data-pop="done">Done</button>');
      acts.push('<button type="button" class="btn btn-small" data-pop="not">Not done</button>');
    } else if (state === 'upcoming' && kind === 'task') {
      acts.push('<button type="button" class="btn btn-small" data-pop="markdone">Mark done</button>');
    } else if (state === 'finished' && kind === 'task') {
      acts.push('<button type="button" class="btn btn-small" data-pop="undo">Undo done</button>');
    }
    acts.push('<button type="button" class="btn btn-small btn-ghost" data-pop="edit">Edit</button>');
    if (state === 'upcoming') acts.push('<button type="button" class="btn btn-small btn-ghost" data-pop="unplace">Take off this day</button>');
    acts.push('<button type="button" class="btn btn-small btn-ghost btn-danger" data-pop="delete">Delete</button>');
    return `
      <p class="cp-kind"><span class="dot-mark" data-kind="${kind}" data-state="${state}" aria-hidden="true"></span>${NAMES[kind]}${t.subject ? `, ${esc(T.subjectName(t.subject))}` : ''}</p>
      <p class="cp-title" id="cp-title">${esc(t.title)}</p>
      <p class="cp-time">${esc(timeRange(t))}<b>${esc(T.fmtDur(T.lengthOf(t)))}</b></p>
      ${t.date ? `<p class="cp-day">${esc(longDay(t.date))}</p>` : ''}
      <p class="cp-state${state === 'ask' ? ' is-ask' : ''}">${esc(stateText(t, state))}</p>
      <div class="cp-acts">${acts.join('')}</div>`;
  }

  function googlePopHTML(g) {
    const link = /^https:\/\/(www\.)?google\.com\/calendar\//.test(g.link || '') ? g.link : '';
    return `
      <p class="cp-kind"><span class="dot-mark" data-kind="google" aria-hidden="true"></span>From your Google Calendar</p>
      <p class="cp-title" id="cp-title">${esc(g.title)}</p>
      <p class="cp-time">${esc(gTime(g))}${g.allDay ? '' : `<b>${esc(T.fmtDur(g.mins))}</b>`}</p>
      <p class="cp-day">${esc(longDay(g.day))}</p>
      <p class="cp-state">Change it in Google Calendar. Deckademy only shows it.</p>
      ${link ? `<div class="cp-acts"><a class="btn btn-small btn-ghost" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Open in Google Calendar</a></div>` : ''}`;
  }

  function openPop(anchor, pinned) {
    const g = anchor.dataset.gevent ? findGoogle(anchor.dataset.gevent) : null;
    const t = g ? null : findTask(anchor.dataset.task);
    if (!t && !g) return;
    clearTimeout(hideTimer);
    if (!pop) {
      const el = document.createElement('div');
      el.className = 'cal-pop';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-labelledby', 'cp-title');
      document.body.appendChild(el);
      el.addEventListener('pointerenter', () => clearTimeout(hideTimer));
      el.addEventListener('pointerleave', () => { if (pop && !pop.pinned) hideTimer = setTimeout(closePop, 180); });
      el.addEventListener('click', onPopClick);
      pop = { el };
    }
    if (pop.anchor && pop.anchor !== anchor) pop.anchor.classList.remove('is-open');
    const id = g ? `g:${g.id}` : t.id;
    pop.pinned = pinned || (pop.pinned && pop.id === id);
    pop.id = id;
    pop.anchor = anchor;
    anchor.classList.add('is-open');
    pop.el.style.setProperty('--c', g ? '#9AA6B6' : colourOf(t.subject));
    pop.el.innerHTML = g ? googlePopHTML(g) : popHTML(t);
    pop.el.classList.toggle('is-pinned', pop.pinned);
    place();
  }

  function place() {
    if (!pop || !pop.anchor) return;
    const r = pop.anchor.getBoundingClientRect();
    const el = pop.el;
    const w = el.offsetWidth, h = el.offsetHeight;
    const below = r.bottom + 10 + h < window.innerHeight || r.top - 10 - h < 70;
    const x = Math.max(10, Math.min(window.innerWidth - w - 10, r.left + r.width / 2 - w / 2));
    el.style.left = `${x}px`;
    el.style.top = `${below ? r.bottom + 10 : r.top - 10 - h}px`;
    el.dataset.side = below ? 'below' : 'above';
  }

  function closePop() {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    if (!pop) return;
    if (pop.anchor) pop.anchor.classList.remove('is-open');
    pop.el.remove();
    pop = null;
  }

  // After the month is drawn again: point the card at the new dot, or close it
  function refreshPop(main) {
    const gid = pop.id.startsWith('g:') ? pop.id.slice(2) : null;
    const anchor = gid ? main.querySelector(`.dot-btn[data-gevent="${CSS.escape(gid)}"]`)
      : main.querySelector(`.dot-btn[data-task="${CSS.escape(pop.id)}"]`);
    if (!anchor || (gid ? !findGoogle(gid) : !findTask(pop.id))) return closePop();
    const hadFocus = pop.el.contains(document.activeElement) ? document.activeElement.dataset.pop : null;
    openPop(anchor, pop.pinned);
    if (hadFocus) {
      const again = pop.el.querySelector(`[data-pop="${hadFocus}"]`) || pop.el.querySelector('[data-pop]');
      if (again) again.focus({ preventScroll: true });
    }
  }

  let afterPop = null;      // set by wire(): what to do after an action in the card
  function onPopClick(e) {
    const b = e.target.closest('[data-pop]');
    if (!b || !pop || pop.id.startsWith('g:')) return;
    const id = pop.id;
    const t = findTask(id);
    if (!t) return closePop();
    const what = b.dataset.pop;
    if (what === 'delete') {
      K.kit.confirmTwice(b, 'Press again to delete', () => { T.removeTask(id); closePop(); afterPop(`Deleted ${t.title}.`); });
      return;
    }
    if (what === 'edit') { closePop(); afterPop(null, id); return; }
    if (what === 'done') T.answerTask(id, true);
    else if (what === 'not') T.answerTask(id, false);
    else if (what === 'markdone' || what === 'undo') T.toggleTask(id);
    else if (what === 'unplace') T.placeTask(id, null);
    const msg = what === 'done' || what === 'markdone' ? `${t.title} is in Finished.`
      : what === 'not' ? `${t.title} is in Pending. Drag it onto a new day.`
        : what === 'undo' ? `${t.title} is not done.` : `${t.title} is back in To place.`;
    if (what !== 'markdone' && what !== 'undo') closePop();
    afterPop(msg);
  }

  window.addEventListener('hashchange', closePop);
  window.addEventListener('resize', () => { if (pop) place(); });
  window.addEventListener('scroll', () => { if (pop && pop.pinned) place(); else if (pop) closePop(); }, { passive: true });
  document.addEventListener('pointerdown', (e) => {
    if (pop && pop.pinned && !pop.el.contains(e.target) && !e.target.closest('.dot-btn')) closePop();
  }, true);
  // Esc closes the card wherever the focus is (on its dot, or in the card)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !pop) return;
    e.preventDefault();
    const a = pop.anchor;
    const inside = pop.el.contains(document.activeElement);
    closePop();
    if (inside && a && document.contains(a)) a.focus({ preventScroll: true });
  });

  /* ---------- Events ---------- */
  function wire(main) {
    const ui = K.ui;
    const { confirmTwice, fieldErrors } = K.kit;
    const say = (text) => { main.querySelector('[data-cal-status]').textContent = text; };
    const focusOn = (sel) => { const el = typeof sel === 'string' ? main.querySelector(sel) : sel; if (el) el.focus({ preventScroll: true }); };

    function edit(id) {
      editing = id;
      patch(main, { form: true });
      const form = main.querySelector('[data-part="form"]');
      form.scrollIntoView({ behavior: ui.reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      focusOn('#tk-title');
    }

    afterPop = (msg, editId) => {
      if (editId) return edit(editId);
      patch(main);
      if (msg) { ui.toast(msg); say(msg); }
    };

    // The detail card: point at a dot, or focus it with the keyboard
    main.addEventListener('pointerover', (e) => {
      const dot = e.target.closest('.dot-btn');
      if (!dot || e.pointerType !== 'mouse' || document.body.classList.contains('is-dragging')) return;
      clearTimeout(hideTimer);
      if (pop && pop.pinned && pop.anchor !== dot) return;
      clearTimeout(showTimer);
      showTimer = setTimeout(() => openPop(dot, false), 70);
    });
    main.addEventListener('pointerout', (e) => {
      const dot = e.target.closest('.dot-btn');
      if (!dot || (e.relatedTarget && dot.contains(e.relatedTarget))) return;
      clearTimeout(showTimer);
      if (pop && !pop.pinned) hideTimer = setTimeout(closePop, 180);
    });
    main.addEventListener('focusin', (e) => {
      const dot = e.target.closest('.dot-btn');
      if (dot && dot.matches(':focus-visible') && !(pop && pop.pinned)) openPop(dot, false);
    });
    main.addEventListener('focusout', (e) => {
      const dot = e.target.closest('.dot-btn');
      if (dot && pop && !pop.pinned && !(e.relatedTarget && pop.el.contains(e.relatedTarget))) closePop();
    });

    main.addEventListener('click', (e) => {
      if (justDragged) { e.preventDefault(); return; }
      const dot = e.target.closest('.dot-btn');
      if (dot) {
        openPop(dot, true);
        const first = pop && pop.el.querySelector('[data-pop], a[href]');
        if (first && e.detail === 0) first.focus({ preventScroll: true });       // from the keyboard: into the card
        return;
      }
      if (e.target.closest('[data-gcal-sync]')) {
        K.gcal.sync(true).then((res) => {
          if (res.ok && K.gcal.prefs().showGoogle) K.gcal.loadGoogle(ym, true).then((items) => { if (items && main.isConnected) patch(main); });
          if (res.error) ui.toast(res.error);
        });
        return;
      }
      const nav = e.target.closest('[data-cal-month]');
      if (nav) {
        const step = Number(nav.dataset.calMonth);
        ym = step ? T.shiftMonth(ym, step) : T.monthKey(T.dayKey());
        closePop();
        patch(main);
        focusOn(main.querySelector(`[data-cal-month="${step}"]:not([disabled])`) ? `[data-cal-month="${step}"]` : '[data-cal-month="1"]');
        return;
      }
      const ed = e.target.closest('[data-task-edit]');
      if (ed) return edit(ed.dataset.taskEdit);
      const undo = e.target.closest('[data-task-undo]');
      if (undo) {
        const t = findTask(undo.dataset.taskUndo);
        T.toggleTask(undo.dataset.taskUndo);
        patch(main);
        ui.toast(`${t ? t.title : 'The task'} is not done.`);
        return;
      }
      const del = e.target.closest('[data-task-del]');
      if (del) {
        confirmTwice(del, 'Press again to delete', () => {
          const id = del.dataset.taskDel;
          const t = findTask(id);
          T.removeTask(id);
          if (editing === id) editing = null;
          patch(main, { form: true });
          ui.toast(`Deleted ${t ? t.title : 'it'}.`);
          focusOn('#tk-title');
        });
        return;
      }
      if (e.target.closest('[data-form-cancel]')) {
        editing = null;
        patch(main, { form: true });
        focusOn('#tk-title');
      }
    });

    main.addEventListener('change', (e) => {
      // Event or task in the form: the hint, the button and the Done box follow
      if (e.target.name === 'kind' && e.target.closest('.task-form')) {
        const form = e.target.closest('.task-form');
        const kind = e.target.value;
        if (!editing) formKind = kind;
        form.dataset.kind = kind;
        form.querySelector('[data-kind-hint]').textContent = KIND_HINT[kind];
        if (!editing) form.querySelector('[data-submit]').textContent = `Add ${kind}`;
        return;
      }
      // The date box on a waiting item: the keyboard way to plan it
      const box = e.target.closest('[data-place]');
      if (!box || !box.value) return;
      const t = findTask(box.dataset.place);
      T.placeTask(box.dataset.place, box.value);
      ym = T.monthKey(box.value);
      patch(main);
      say(`${t ? t.title : 'It'} is planned for ${longDay(box.value)}.`);
      focusOn(main.querySelector('.cal-lists [data-place]') ? '.cal-lists [data-place]' : '#tk-title');
    });

    main.addEventListener('submit', (e) => {
      const form = e.target.closest('.task-form');
      if (!form) return;
      e.preventDefault();
      const val = (n) => { const el = form.querySelector(`[name="${n}"]:checked`) || form.elements[n]; return el ? el.value : ''; };
      const data = {
        id: editing || undefined,
        kind: val('kind'),
        title: form.title.value,
        subject: form.subject.value,
        start: join24(val('sh'), val('sm'), val('sap')),
        end: join24(val('eh'), val('em'), val('eap'))
      };
      if (editing) data.date = form.date.value || null;
      const res = T.saveTask(data);
      if (!res.ok) {
        fieldErrors(form, res.errors);
        form.querySelectorAll('.tk-sel').forEach((s) => s.removeAttribute('aria-invalid'));
        ['start', 'end'].forEach((k) => {
          if (!res.errors[k]) return;
          const sel = form.querySelector(`[name="${k === 'start' ? 'sh' : 'eh'}"]`);
          sel.setAttribute('aria-invalid', 'true');
          if (!res.errors.title) sel.focus();
        });
        return;
      }
      const wasEditing = Boolean(editing);
      if (wasEditing && res.task.kind === 'task' && form.done && Boolean(form.done.checked) !== Boolean(res.task.done)) T.toggleTask(res.task.id);
      editing = null;
      if (res.task.date) ym = T.monthKey(res.task.date);
      patch(main, { form: true });
      ui.toast(wasEditing ? `Saved ${res.task.title}.` : `Added ${res.task.title}. Drag it onto a day.`);
      focusOn('#tk-title');
    });

    dragAndDrop(main, (id, day) => {
      const t = findTask(id);
      if (!t || (t.date || null) === (day || null)) return;
      T.placeTask(id, day);
      patch(main);
      const msg = day ? `${t.title} is planned for ${longDay(day)}.` : `${t.title} is back in To place.`;
      say(msg);
      ui.toast(day ? `Planned for ${longDay(day)}.` : 'Back in To place.');
    }, (step) => { ym = T.shiftMonth(ym, step); patch(main); });
  }

  /* ---------- Drag and drop ----------
     Pointer events, so it works with a mouse, a pen and a finger. With a
     mouse a whole card or a dot can be dragged; with a finger, a card is
     dragged by its handle (so the page still scrolls) and a dot directly.
     Holding near the top or bottom of the window scrolls; holding over
     Previous or Next turns the month. */
  function dragAndDrop(main, onDrop, turn) {
    let d = null;

    main.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      const item = e.target.closest('[data-drag]');
      if (!item || e.target.closest('input, select, textarea, a, [data-task-edit], [data-task-del]')) return;
      if (e.pointerType !== 'mouse' && !e.target.closest('.task-grip, .dot-btn')) return;
      d = { item, id: item.dataset.task, x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, pid: e.pointerId, on: false, ghost: null, zone: null, hover: null, hoverAt: 0, dx: 0, dy: 0, raf: 0, edgeAt: 0, depth: 0 };
      window.addEventListener('pointermove', move, { passive: false });
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', cancel);
    });

    function begin() {
      closePop();
      const r = d.item.getBoundingClientRect();
      let ghost;
      if (d.item.classList.contains('dot-btn')) {
        // A dot is tiny: carry a label with its name instead
        const t = findTask(d.id);
        ghost = document.createElement('div');
        ghost.className = 'ghost-chip';
        ghost.style.setProperty('--c', d.item.style.getPropertyValue('--c'));
        ghost.innerHTML = `<span class="dot-mark" data-kind="${d.item.dataset.kind}"></span>${esc(t ? t.title : '')}`;
        d.dx = 14;
        d.dy = 16;
      } else {
        ghost = d.item.cloneNode(true);
        ghost.removeAttribute('data-drag');
        ghost.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
        ghost.style.width = `${r.width}px`;
        d.dx = d.x - r.left;
        d.dy = d.y - r.top;
      }
      ghost.classList.add('drag-ghost');
      ghost.setAttribute('aria-hidden', 'true');
      document.body.appendChild(ghost);
      d.ghost = ghost;
      d.on = true;
      d.item.classList.add('is-lifted');
      document.body.classList.add('is-dragging');
      d.raf = requestAnimationFrame(edgeScroll);
    }

    // What is under the pointer: a day, To place, or Previous / Next
    function look() {
      const under = document.elementFromPoint(d.px, d.py);
      const zone = under && main.contains(under) ? under.closest('.calg-day[data-day], [data-drop="tray"]') : null;
      if (zone !== d.zone) {
        if (d.zone) d.zone.classList.remove('is-over');
        if (zone) zone.classList.add('is-over');
        d.zone = zone;
      }
      const nav = under && under.closest('[data-cal-month]:not([data-cal-month="0"])');
      if (nav !== d.hover) { d.hover = nav; d.hoverAt = performance.now(); }
      else if (nav && performance.now() - d.hoverAt > 650) {
        d.hoverAt = performance.now();
        turn(Number(nav.dataset.calMonth));
        d.zone = null;
      }
    }

    // Held near the top (just under the top bar) or the bottom of the window, the page
    // scrolls, faster nearer the edge. It waits a moment first, and stops when the
    // pointer moves away from the edge, so passing through on the way to a day does not scroll.
    const slot = document.getElementById('bar-slot');
    function edgeScroll(now) {
      if (!d || !d.on) return;
      const zone = 56;
      const top = (slot ? slot.getBoundingClientRect().bottom : 0) + zone;
      const bottom = window.innerHeight - zone;
      const depth = d.py < top ? d.py - top : d.py > bottom ? d.py - bottom : 0;
      const leaving = Math.abs(depth) < Math.abs(d.depth || 0) - 2;
      d.depth = depth;
      if (!depth) d.edgeAt = 0;
      else if (!d.edgeAt || leaving) d.edgeAt = now;
      else if (now - d.edgeAt > 160) {
        const before = window.scrollY;
        window.scrollBy(0, Math.max(-28, Math.min(28, Math.round(depth / 3))) || Math.sign(depth));
        if (window.scrollY !== before) look();
      }
      d.raf = requestAnimationFrame(edgeScroll);
    }

    function move(e) {
      if (!d || e.pointerId !== d.pid) return;
      d.px = e.clientX;
      d.py = e.clientY;
      if (!d.on) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
        begin();
      }
      e.preventDefault();
      d.ghost.style.transform = `translate(${e.clientX - d.dx}px, ${e.clientY - d.dy}px) rotate(-2deg)`;
      look();
    }

    function finish() {
      if (d && d.raf) cancelAnimationFrame(d.raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      if (d && d.ghost) d.ghost.remove();
      if (d && d.zone) d.zone.classList.remove('is-over');
      if (d && d.item) d.item.classList.remove('is-lifted');
      document.body.classList.remove('is-dragging');
    }

    function up(e) {
      if (!d || e.pointerId !== d.pid) return;
      const drop = d.on ? { id: d.id, zone: d.zone } : null;
      finish();
      d = null;
      if (!drop) return;
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 0);
      if (drop.zone) onDrop(drop.id, drop.zone.dataset.day || null);
    }

    function cancel() {
      finish();
      d = null;
    }
  }

  K.pages.calendar.closePop = closePop;
})(window.StudyApp);
