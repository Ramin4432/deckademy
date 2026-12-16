/* =========================================================================
   Deckademy: "Did you finish it?"
   -------------------------------------------------------------------------
   When a task's stop time passes, a card asks on whatever screen is open:
     Done        the task moves to Finished in My Calendar
     Not done    it comes off its day and waits in Pending, to be dragged
                 onto a new day
     Ask later   the card goes away for an hour
   Several waiting at once are asked one after another, oldest first.
   It also keeps My Calendar in step as time passes (an event moving to
   Finished, a task turning into a question), checking every 30 seconds.
   The card stays out of the way of the study screen, the paper viewer and
   the big screen, and comes back when they close.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const EVERY = 30000;
  const LATER = 60 * 60000;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let card = null;
  let shown = '';
  let lastSig = '';
  let snoozed = {};          // task id -> time to ask again

  // What the calendar shows as time passes; the calendar marks it as seen when it draws
  const stateSig = () => JSON.stringify(T.tasksOf().map((t) => [t.id, T.stateOf(t)]));
  function mark() { lastSig = stateSig(); }

  function ready() {
    const user = K.store.currentUser();
    return user && !user.admin && user.access === 'ok' && user.profile.complete;
  }

  function check() {
    if (!ready()) { hide(); return; }
    // Time passed (an event ended, a task's time is up): bring the calendar up to date
    const sig = stateSig();
    if (sig !== lastSig && !document.body.classList.contains('is-dragging')) {
      lastSig = sig;
      if (['calendar', 'home'].includes(document.body.dataset.screen) && K.ui) K.ui.refresh('mine');
      if (K.bigscreen) K.bigscreen.sync();
    }
    const now = Date.now();
    const due = T.dueAnswers().filter((t) => !(snoozed[t.id] > now));
    const busy = ['has-study', 'has-big', 'is-dragging'].some((c) => document.body.classList.contains(c));
    if (!due.length || busy) { hide(); return; }
    show(due[0], due.length);
  }

  function show(t, n) {
    const key = `${t.id}|${n}|${t.title}|${t.date}|${t.end}`;
    if (card && shown === key) return;
    const fresh = !card || card.dataset.task !== t.id;
    if (!card) {
      card = document.createElement('section');
      card.className = 'checkin';
      card.setAttribute('aria-labelledby', 'ci-title');
      card.addEventListener('click', onClick);
      document.body.appendChild(card);
    }
    shown = key;
    card.dataset.task = t.id;
    const subject = t.subject ? T.subjectName(t.subject) : '';
    const day = T.dayDate(t.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    card.innerHTML = `
      <p class="ci-head">Time is up${n > 1 ? `<span class="ci-count">1 of ${n} to answer</span>` : ''}</p>
      <h2 class="ci-title" id="ci-title">${esc(t.title)}</h2>
      <p class="ci-meta">${esc(day)}, ${esc(T.fmtTime(t.start))} to ${esc(T.fmtTime(t.end))}${subject ? `, ${esc(subject)}` : ''}</p>
      <p class="ci-q" ${fresh ? 'role="status"' : ''}>Did you finish it?</p>
      <div class="ci-acts">
        <button type="button" class="btn btn-small btn-primary" data-ci="done">Done</button>
        <button type="button" class="btn btn-small" data-ci="not">Not done</button>
        <button type="button" class="link-btn" data-ci="later">Ask me later</button>
      </div>`;
  }

  function hide() {
    if (!card) return;
    card.remove();
    card = null;
    shown = '';
  }

  function onClick(e) {
    const b = e.target.closest('[data-ci]');
    if (!b || !card) return;
    const id = card.dataset.task;
    const t = T.tasksOf().find((x) => x.id === id);
    const had = card.contains(document.activeElement);
    if (b.dataset.ci === 'later') {
      snoozed[id] = Date.now() + LATER;
      hide();
      check();
      return;
    }
    const done = b.dataset.ci === 'done';
    T.answerTask(id, done);
    hide();
    if (K.ui && t) K.ui.toast(done ? `${t.title} is in Finished.` : `${t.title} is in Pending. Drag it onto a new day in My Calendar.`);
    check();
    if (had && card) { const next = card.querySelector('[data-ci="done"]'); if (next) next.focus({ preventScroll: true }); }
  }

  setInterval(check, EVERY);
  window.addEventListener('deckademy:track', () => setTimeout(check, 0));
  window.addEventListener('hashchange', () => setTimeout(check, 0));
  window.addEventListener('focus', check);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  // After the study screen, a paper or the big screen closes
  new MutationObserver(() => { if (!card) check(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  K.checkin = { check, mark };
})(window.StudyApp);
