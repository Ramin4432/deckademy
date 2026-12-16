/* =========================================================================
   Deckademy: My Progress (#progress)
   Three tabs:
     Overview          ported from the AS Progress stats and monthly view:
                       readouts (today against the goal, streak, this month,
                       topics, quizzes, test average), the AS Progress boards
                       (Today, Hours this month, Subject by subject), a month
                       calendar shaded by study time, grades and topics.
     Tests and grades  class tests, coaching tests and past papers, with each
                       paper viewable in the app (js/pages/tests.js).
     Notebook          plain pages that save as you type (js/pages/notebook.js).
   Only the open tab is drawn, and a change redraws only that tab (or only
   the boards, when someone else's time changes), so the page never jumps.
   Chart colours: one blue, and one blue ramp for the calendar (steps
   checked for even lightness and contrast on the panel colour, #1C2632).
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const HEAT = ['#41699A', '#5A86BD', '#7EA6D8', '#A9C7EC'];     // calendar, low to high: one blue, checked as a ramp
  const BAR = '#5590CC';
  const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const TABS = [{ k: 'overview', t: 'Overview' }, { k: 'tests', t: 'Tests and grades' }, { k: 'notebook', t: 'Notebook' }];
  let ym = null;                                                  // month on show, "YYYY-MM"
  let tab = 'overview';

  K.pages.progress = function (user) {
    const ui = K.ui;
    const { esc, head } = K.kit;
    ui.app.innerHTML = ui.topbar(user) + `
      <main class="page enter prog-page">
        ${head('My Progress', 'Your hours, streak, tests and notebook, with the AS Progress board.')}
        <div class="subnav prog-tabs" role="tablist" aria-label="My Progress">
          ${TABS.map((x) => `<button type="button" class="subtab" role="tab" id="ptab-${x.k}" aria-controls="ptab-panel" aria-selected="${tab === x.k}" tabindex="${tab === x.k ? 0 : -1}" data-ptab="${x.k}">${esc(x.t)}</button>`).join('')}
        </div>
        <div class="prog-tab" id="ptab-panel" role="tabpanel" aria-labelledby="ptab-${tab}" data-part="tab"></div>
      </main>`;
    const main = ui.app.querySelector('main');
    drawTab(user, main);
    K.pages.tips(main);

    const tabs = Array.from(main.querySelectorAll('[data-ptab]'));
    const pick = (b) => {
      if (tab === 'notebook' && K.pages.notebook.flush) K.pages.notebook.flush();
      tab = b.dataset.ptab;
      tabs.forEach((x) => { const on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
      main.querySelector('[data-part="tab"]').setAttribute('aria-labelledby', `ptab-${tab}`);
      drawTab(K.store.currentUser() || user, main);
    };
    tabs.forEach((b) => {
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = tabs[(tabs.indexOf(b) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        pick(next);
      });
    });
  };

  // Redraws the open tab (or, for someone else's change, only the boards)
  K.pages.progress.refresh = function (user, why) {
    const main = K.ui.app.querySelector('main.prog-page');
    if (!main) return K.ui.render();
    const panel = main.querySelector('[data-part="tab"]');
    const busy = panel.contains(document.activeElement) && document.activeElement.matches('input, textarea, select');
    if (why === 'board' || busy) {
      if (tab === 'overview') drawBoards(panel);
      return;
    }
    const y = window.scrollY;
    drawTab(user, main);
    window.scrollTo(0, y);
  };

  function drawTab(user, main) {
    const panel = main.querySelector('[data-part="tab"]');
    if (K.board) K.board.reset();
    const redraw = () => {
      if (!document.contains(panel)) return;
      const y = window.scrollY;
      drawTab(K.store.currentUser() || user, main);
      window.scrollTo(0, y);
    };
    if (tab === 'tests') return K.pages.testsTab(user, panel, redraw);
    if (tab === 'notebook') return K.pages.notebook(user, panel, redraw);
    overview(user, panel, redraw);
  }

  /* ---------- Overview ---------- */
  function boardsHTML() {
    const people = K.board.people();
    const first = new Date(Number(ym.slice(0, 4)), Number(ym.slice(5)) - 1, 1);
    const monthLong = first.toLocaleDateString('en-GB', { month: 'long' });
    const { esc } = K.kit;
    return {
      today: K.board.today(people, { heading: '<h2 class="set-h" id="today-title">Today</h2>' }),
      month: K.board.month(people, ym, { heading: `<h3 class="bd-h">Hours in ${esc(monthLong)}</h3>` }),
      subjects: K.board.subjects(people, ym) || '<p class="hint">No subjects yet.</p>'
    };
  }
  function drawBoards(panel) {
    const b = boardsHTML();
    ['today', 'month', 'subjects'].forEach((k) => {
      const el = panel.querySelector(`[data-part="board-${k}"]`);
      if (el) el.innerHTML = b[k];
    });
  }

  function overview(user, panel, redraw) {
    const ui = K.ui;
    const { esc, stat, niceDay } = K.kit;
    const p = user.profile;
    const subjects = ui.selectedSubjects(p);
    const t = K.store.record();
    const set = T.settings();
    const today = T.dayKey();
    const nowYm = T.monthKey(today);
    if (!ym || ym > nowYm) ym = nowYm;

    // Readouts
    const day = T.daySplit(today, t);
    const st = T.streak(t);
    const thisMonth = T.month(nowYm, t);
    const scores = K.store.scores();
    const topicKeys = subjects.map((s) => ({
      s,
      keys: s.topicGroups.flatMap((g) => g.topics.map((tp) => K.notes.keyOf(p.board, p.level, s.key, g.name, tp))).filter((k) => K.notes.get(k))
    }));
    const allKeys = topicKeys.flatMap((x) => x.keys);
    const ticked = allKeys.filter((k) => t.deck.ticks[k]).length;
    const quizzed = allKeys.filter((k) => scores[k]);
    const quizAvg = quizzed.length ? Math.round(quizzed.reduce((a, k) => a + scores[k].best / scores[k].total, 0) / quizzed.length * 100) : 0;
    const goalPct = Math.min(100, Math.round((day.total / set.goal) * 100));
    const tests = T.testsOf(t);
    const testAvg = T.testStats(tests, p.board);

    // Month on show
    const m = T.month(ym, t);
    const [Y, M] = ym.split('-').map(Number);
    const first = new Date(Y, M - 1, 1);
    const daysIn = new Date(Y, M, 0).getDate();
    const lead = (first.getDay() + 6) % 7;                        // Monday first
    const monthName = first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    const monthLong = first.toLocaleDateString('en-GB', { month: 'long' });
    const bin = (mins) => (!mins ? 0 : mins < set.goal / 2 ? 1 : mins < set.goal ? 2 : mins < set.goal * 1.5 ? 3 : 4);
    let bestDay = null;
    Object.entries(m.days).forEach(([d, v]) => { if (!bestDay || v.total > bestDay.v.total) bestDay = { d, v }; });

    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<span class="cal-cell is-pad"></span>');
    for (let d = 1; d <= daysIn; d++) {
      const key = `${ym}-${String(d).padStart(2, '0')}`;
      const v = m.days[key];
      const b = bin(v ? v.total : 0);
      const future = key > today;
      const tip = v ? `${T.fmtDur(v.total)}|${niceDay(key, false)}: ${T.fmtDur(v.deep)} deep focus, ${T.fmtDur(v.desk)} at the desk` : future ? '' : `No study|${niceDay(key, false)}`;
      cells.push(`<span class="cal-cell${future ? ' is-future' : ''}${key === today ? ' is-today' : ''}" style="${b ? `--h:${HEAT[b - 1]}` : ''}" data-bin="${b}"${tip ? ` data-tip="${esc(tip)}"` : ''}><span class="cal-n">${d}</span></span>`);
    }

    // Grades: tests per grade band
    const bands = T.scheme(p.board);
    const gradeCounts = bands.map((b) => ({ g: b.g, n: tests.filter((x) => T.gradeFor(T.pctOf(x), p.board) === b.g).length }));
    const gradeMax = Math.max(1, ...gradeCounts.map((g) => g.n));

    K.board.load();
    const boards = boardsHTML();
    const prevYm = T.shiftMonth(ym, -1);
    const nextYm = T.shiftMonth(ym, 1);

    panel.innerHTML = `
      <div class="stat-row prog-stats">
        <div class="stat stat-goal">
          <span class="stat-v">${T.fmtDur(day.total)}</span>
          <span class="stat-k">Today, goal ${T.fmtDur(set.goal)}</span>
          <span class="meter-line" role="img" aria-label="${goalPct}% of today's goal"><i style="width:${goalPct}%"></i></span>
        </div>
        ${stat('Day streak', String(st.current), `Best ${st.best}${st.current && !st.doneToday ? '. Study today to keep it' : ''}`)}
        ${stat('This month', T.fmtDur(thisMonth.total.total), `${T.fmtDur(thisMonth.total.deep)} deep focus`)}
        ${stat('Topics done', `${ticked}/${allKeys.length}`, 'Ticked in My Learning')}
        ${stat('Quizzes taken', String(quizzed.length), quizzed.length ? `Best scores average ${quizAvg}%` : '')}
        ${stat('Test average', tests.length ? `${testAvg.average}%` : 'None yet', tests.length ? `${ui.plural(tests.length, 'test', 'tests')}, grade ${T.gradeFor(testAvg.average, p.board)}` : 'Record tests in Tests and grades')}
      </div>

      <section class="panel board-panel" aria-labelledby="today-title" data-part="board-today">${boards.today}</section>

      <section class="panel prog-month" aria-labelledby="month-title">
        <div class="pm-head">
          <h2 class="set-h" id="month-title">${esc(monthName)}</h2>
          <div class="pm-nav">
            <button type="button" class="btn btn-small btn-ghost" data-month="${prevYm}" aria-label="Previous month">Previous</button>
            <button type="button" class="btn btn-small btn-ghost" data-month="${nextYm}" aria-label="Next month"${nextYm > nowYm ? ' disabled' : ''}>Next</button>
          </div>
        </div>
        <div data-part="board-month">${boards.month}</div>
        <div class="pm-body">
          <div class="pm-cal">
            <div class="cal" role="img" aria-label="Calendar of study time for ${esc(monthName)}. Each day is shaded against your daily goal. The table lists every day.">
              ${WEEK.map((w) => `<span class="cal-w" aria-hidden="true">${w}</span>`).join('')}
              ${cells.join('')}
            </div>
            <div class="cal-key" aria-hidden="true">
              <span><i class="cal-sw"></i>None</span>
              <span><i class="cal-sw" style="--h:${HEAT[0]}"></i>Under half the goal</span>
              <span><i class="cal-sw" style="--h:${HEAT[1]}"></i>Half the goal</span>
              <span><i class="cal-sw" style="--h:${HEAT[2]}"></i>Goal met</span>
              <span><i class="cal-sw" style="--h:${HEAT[3]}"></i>One and a half times</span>
            </div>
          </div>
          <div class="pm-side">
            ${m.total.total ? `
              <dl class="pm-facts">
                <div><dt>Studied</dt><dd>${T.fmtDur(m.total.total)}</dd></div>
                <div><dt>Deep focus</dt><dd>${T.fmtDur(m.total.deep)}</dd></div>
                <div><dt>At the desk</dt><dd>${T.fmtDur(m.total.desk)}</dd></div>
                <div><dt>Days with study</dt><dd>${Object.keys(m.days).length} of ${ym === nowYm ? Number(today.slice(8)) : daysIn}</dd></div>
                <div><dt>Best day</dt><dd>${esc(niceDay(bestDay.d, false))}, ${T.fmtDur(bestDay.v.total)}</dd></div>
              </dl>` : '<p class="pm-sum">No study logged this month. Time a sitting in Focus Mode or log one by hand.</p>'}
            <details class="table-view">
              <summary>Show ${esc(monthName)} as a table</summary>
              ${Object.keys(m.days).length ? `
                <table>
                  <thead><tr><th scope="col">Day</th><th scope="col">Deep focus</th><th scope="col">At the desk</th><th scope="col">Total</th></tr></thead>
                  <tbody>${Object.keys(m.days).sort().map((d) => `
                    <tr><th scope="row">${esc(niceDay(d, false))}</th><td>${T.fmtDur(m.days[d].deep)}</td><td>${T.fmtDur(m.days[d].desk)}</td><td>${T.fmtDur(m.days[d].total)}</td></tr>`).join('')}
                  </tbody>
                </table>` : '<p class="hint">No days with study in this month.</p>'}
            </details>
          </div>
        </div>
      </section>

      <div class="prog-two">
        <section class="panel board-panel" aria-labelledby="subj-title">
          <h2 class="set-h" id="subj-title">Subject by subject, ${esc(monthLong)}</h2>
          <div data-part="board-subjects">${boards.subjects}</div>
        </section>
        <section class="panel board-panel" aria-labelledby="grade-title">
          <h2 class="set-h" id="grade-title">Grades</h2>
          ${tests.length ? `
            <div class="cols" role="list">
              ${gradeCounts.map((g) => `
                <div class="col" role="listitem" data-tip="${esc(`${ui.plural(g.n, 'test', 'tests')}|Grade ${g.g}`)}">
                  <span class="col-plot"><span class="col-bar" style="height:${(g.n / gradeMax) * 100}%;--bar:${BAR}" data-n="${g.n}">${g.n ? `<b>${g.n}</b>` : ''}</span></span>
                  <span class="col-x">${esc(g.g)}<span class="sr-only">: ${ui.plural(g.n, 'test', 'tests')}</span></span>
                </div>`).join('')}
            </div>
            <p class="hint">All ${ui.plural(tests.length, 'test', 'tests')}, by grade band.</p>` : `
            <p class="hint">No tests yet. Record them in <button type="button" class="link-btn" data-goto-tab="tests">Tests and grades</button> to see your grades here.</p>`}
        </section>
      </div>

      <section class="panel" aria-labelledby="topics-title">
        <div class="pm-head">
          <h2 class="set-h" id="topics-title">Topics</h2>
          <a class="btn btn-small btn-ghost" href="#learn">Tick topics in My Learning</a>
        </div>
        <ul class="meters">
          ${topicKeys.map(({ s, keys }) => {
            const done = keys.filter((k) => t.deck.ticks[k]).length;
            const q = keys.filter((k) => scores[k]).length;
            return `
              <li class="meter-row">
                <span class="meter-name">${esc(s.name)}</span>
                <span class="meter-line" role="img" aria-label="${done} of ${keys.length} topics done"><i style="width:${keys.length ? (done / keys.length) * 100 : 0}%"></i></span>
                <span class="meter-fig"><b>${done}/${keys.length}</b> done, ${q} quizzed</span>
              </li>`;
          }).join('')}
        </ul>
      </section>`;

    panel.querySelectorAll('[data-month]').forEach((b) => b.addEventListener('click', () => {
      ym = b.dataset.month;
      redraw();
      const again = panel.querySelector(`[data-month][aria-label="${b.getAttribute('aria-label')}"]`);
      if (again && !again.disabled) again.focus({ preventScroll: true });
    }));
    const goto = panel.querySelector('[data-goto-tab]');
    if (goto) goto.addEventListener('click', () => {
      const b = document.querySelector(`[data-ptab="${goto.dataset.gotoTab}"]`);
      if (b) { b.click(); b.focus(); }
    });
  }

  // One tooltip for every chart mark: the value first, then what it is
  K.pages.tips = tips;
  function tips(root) {
    let tip = document.getElementById('chart-tip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'chart-tip';
      tip.className = 'chart-tip';
      tip.setAttribute('aria-hidden', 'true');
      tip.innerHTML = '<b></b><span></span>';
      document.body.appendChild(tip);
    }
    tip.hidden = true;
    const show = (el) => {
      const [value, label] = el.dataset.tip.split('|');
      tip.querySelector('b').textContent = value;
      tip.querySelector('span').textContent = label || '';
      tip.hidden = false;
      const r = el.getBoundingClientRect();
      const w = tip.offsetWidth;
      const x = Math.max(8 + w / 2, Math.min(window.innerWidth - 8 - w / 2, r.left + r.width / 2));
      tip.style.left = `${x}px`;
      tip.style.top = `${r.top - 8}px`;
    };
    root.addEventListener('pointerover', (e) => { const el = e.target.closest('[data-tip]'); if (el) show(el); });
    root.addEventListener('pointerout', (e) => { if (e.target.closest('[data-tip]')) tip.hidden = true; });
  }

  const hideTip = () => { const tip = document.getElementById('chart-tip'); if (tip) tip.hidden = true; };
  window.addEventListener('scroll', hideTip, { passive: true });
  window.addEventListener('hashchange', hideTip);
})(window.StudyApp);
