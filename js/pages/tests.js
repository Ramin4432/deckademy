/* =========================================================================
   Deckademy: tests and grades (a tab of My Progress)
   Laid out like AS Progress: Class tests, Coaching tests and Past papers
   (Topical or Yearly).
     Record a test   name (or topic, or series and year), subject, marks out
                     of the total with a live percentage and grade, date,
                     points for improvement, and the paper (optional).
     The list        tests grouped by subject (average, best, A* count), with
                     subject filters and groups that fold away. Each test opens
                     its paper inside the app (js/paper.js), where the file
                     can be swapped.
   Tests are saved in the AS Progress record exactly as AS Progress saves
   them, so both apps show the same tests and papers.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const APLUS = 90;
  const KIND_TABS = [{ k: 'class', t: 'Class tests' }, { k: 'coaching', t: 'Coaching tests' }, { k: 'papers', t: 'Past papers' }];
  const filters = {}, shut = {};
  let kindTab = 'class';
  let paperKind = 'topical';
  let editing = null;

  // Draws the tests tab into panel. redraw() draws it again (after a change).
  K.pages.testsTab = function (user, panel, redraw) {
    const { esc } = K.kit;
    const kind = kindTab === 'papers' ? paperKind : kindTab;
    panel.innerHTML = `
      <div class="subnav" role="tablist" aria-label="Kind of test">
        ${KIND_TABS.map((x) => `<button type="button" class="subtab" role="tab" aria-selected="${kindTab === x.k}" data-kind-tab="${x.k}">${esc(x.t)}</button>`).join('')}
      </div>
      ${kindTab === 'papers' ? `
        <div class="subnav inner" role="group" aria-label="Kind of past paper">
          <button type="button" class="subtab" aria-pressed="${paperKind === 'topical'}" data-paper-kind="topical">Topical</button>
          <button type="button" class="subtab" aria-pressed="${paperKind === 'yearly'}" data-paper-kind="yearly">Yearly</button>
        </div>` : ''}
      <div class="tests-body"></div>`;
    panel.querySelectorAll('[data-kind-tab]').forEach((b) => b.addEventListener('click', () => {
      kindTab = b.dataset.kindTab;
      editing = null;
      redraw();
      const again = panel.querySelector(`[data-kind-tab="${kindTab}"]`);
      if (again) again.focus({ preventScroll: true });
    }));
    panel.querySelectorAll('[data-paper-kind]').forEach((b) => b.addEventListener('click', () => {
      paperKind = b.dataset.paperKind;
      editing = null;
      redraw();
      const again = panel.querySelector(`[data-paper-kind="${paperKind}"]`);
      if (again) again.focus({ preventScroll: true });
    }));
    tests(user, panel.querySelector('.tests-body'), kind, redraw, panel);
  };

  /* ---------- One kind of test ---------- */
  function tests(user, body, kind, redraw, panel) {
    const ui = K.ui;
    const { esc, stat, confirmTwice, niceDay } = K.kit;
    const board = user.profile.board;
    const rec = K.store.record();
    const subjects = T.subjects(rec);
    const canTests = user.perms.tests !== false;
    const canFiles = user.perms.files !== false;
    const label = T.KINDS[kind].tag;
    const list = T.testsOf(rec).filter((x) => x.kind === kind);
    const edit = editing ? list.find((x) => x.id === editing) : null;
    if (!edit) editing = null;
    const filter = filters[kind] || '';
    const totals = T.testStats(list, board);
    const thisYear = new Date().getFullYear();
    const years = Array.from({ length: thisYear - 2009 }, (_, i) => thisYear - i);
    const bands = T.scheme(board).slice(0, -1).map((b) => `${b.g} ${b.min}%`).join(', ');
    const dotFor = (name) => { const k = T.deckKeyFor(name); return `<span class="dot" style="--c:${k ? ui.look(k).c : '#8A9BB0'}" aria-hidden="true"></span>`; };

    // One group per subject, in the order of the account's subjects; anything else after, alphabetically
    const order = subjects.map((s) => s.name);
    const by = new Map();
    list.forEach((x) => {
      const k = x.subject || 'No subject';
      if (!by.has(k)) by.set(k, []);
      by.get(k).push(x);
    });
    const groups = Array.from(by.keys()).sort((a, b) => {
      if (a === 'No subject') return 1;
      if (b === 'No subject') return -1;
      const ia = order.indexOf(a), ib = order.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    }).map((name) => ({ name, list: by.get(name), s: T.testStats(by.get(name), board) }));
    const shown = filter ? groups.filter((g) => g.name === filter) : groups;
    const closed = shut[kind] || (shut[kind] = {});

    const subjectSel = edit ? edit.subject : (filter || (subjects[0] && subjects[0].name) || '');
    const defaultYear = edit && edit.year ? Number(edit.year) : thisYear - 1;

    body.innerHTML = `
      ${list.length ? `
        <div class="stat-row">
          ${stat('Tests recorded', String(totals.count))}
          ${stat('Average', `${totals.average}%`, `Grade ${T.gradeFor(totals.average, board)}`)}
          ${stat('Best', `${totals.best}%`)}
        </div>` : ''}

      ${!canTests ? `
        <p class="notice">Recording tests is switched off for your account in AS Progress. Ask the AS Progress admin to turn it on.</p>` : !subjects.length ? `
        <p class="notice">Your account has no subjects yet. Save your deck in My Subjects and they are added here and in AS Progress.</p>` : `
        <section class="panel rec-panel" aria-labelledby="rec-title">
          <h2 class="rec-label" id="rec-title">${edit ? `Edit this ${esc(label)}` : `Record a ${esc(label)}`}</h2>
          <form class="rec-form" novalidate>
            <div class="log-grid">
              ${kind === 'topical' ? `
                <label class="grow"><span class="sr-only">Topic</span><select class="f-input" name="topic"></select></label>` : kind === 'yearly' ? `
                <div class="marks">
                  <label><span class="sr-only">${board === 'nctb' ? 'Board' : 'Series'}</span><select class="f-input f-mid" name="sitting">${T.seriesFor(board).map((x) => `<option${edit && edit.sitting === x ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
                  <label><span class="sr-only">Year</span><select class="f-input f-mid" name="year">${years.map((y) => `<option${y === defaultYear ? ' selected' : ''}>${y}</option>`).join('')}</select></label>
                </div>` : `
                <label class="grow"><span class="sr-only">Test name</span><input class="f-input" name="title" maxlength="60" placeholder="${kind === 'class' ? 'Test name, e.g. Chapter 6 quadratics' : 'Test name, e.g. Weekly coaching test 12'}" value="${esc(edit ? edit.title : '')}"></label>`}
              <label><span class="sr-only">Subject</span><select class="f-input f-mid" name="subject">${subjects.map((s) => `<option${s.name === subjectSel ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
            </div>
            <div class="log-grid">
              <div class="marks">
                <span class="hint">Marks</span>
                <label><span class="sr-only">Your mark</span><input class="f-input f-mini" type="number" name="score" min="0" step="any" inputmode="decimal" placeholder="34" value="${edit ? edit.score : ''}"></label>
                <span class="slash">out of</span>
                <label><span class="sr-only">Total marks</span><input class="f-input f-mini" type="number" name="outOf" min="1" step="any" inputmode="decimal" placeholder="50" value="${edit ? edit.outOf : ''}"></label>
                <output class="pct-badge" aria-live="polite" hidden></output>
              </div>
              <label><span class="sr-only">Date of test</span><input class="f-input f-mid" type="date" name="day" max="${T.dayKey()}" value="${edit ? T.testDay(edit) : T.dayKey()}"></label>
            </div>
            <label><span class="sr-only">Points for improvement</span><textarea class="f-input" name="improve" rows="3" maxlength="1000" placeholder="Points for improvement: recurring errors, weak topics, timing.">${esc(edit ? edit.improve || '' : '')}</textarea></label>
            ${canFiles && !edit ? `
              <label class="rec-file">
                <span class="f-label">The paper <span class="opt">(optional, PDF or photo, up to 15 MB)</span></span>
                <input class="f-input" type="file" name="paper" accept="application/pdf,.pdf,image/png,image/jpeg,image/webp,image/gif">
              </label>` : ''}
            <p class="f-err" role="alert" data-form-err hidden></p>
            <div class="log-foot">
              <button type="submit" class="btn btn-primary">${edit ? 'Save changes' : `Save ${esc(label)}`}</button>
              ${edit ? '<button type="button" class="btn btn-ghost" data-cancel>Cancel</button>' : ''}
            </div>
          </form>
        </section>`}

      <section class="panel list-panel" aria-labelledby="list-title">
        <div class="panel-head">
          <h2 class="rec-label" id="list-title">${esc(T.KINDS[kind].plural)}</h2>
          ${groups.length ? `
            <div class="chips subj-filter" role="group" aria-label="Show subject">
              <button type="button" class="chip-btn" aria-pressed="${!filter}" data-filter="">All <span>${list.length}</span></button>
              ${groups.map((g) => `<button type="button" class="chip-btn" aria-pressed="${filter === g.name}" data-filter="${esc(g.name)}">${esc(g.name)} <span>${g.list.length}</span></button>`).join('')}
            </div>` : ''}
        </div>
        ${list.length ? '' : '<p class="empty">Nothing recorded yet.</p>'}
        ${shown.map((g) => `
          <div class="subj-group${closed[g.name] ? ' shut' : ''}">
            <button type="button" class="subj-head" aria-expanded="${!closed[g.name]}" data-group="${esc(g.name)}">
              <span class="subj-caret" aria-hidden="true"></span>
              ${dotFor(g.name)}
              <span class="subj-name">${esc(g.name)}</span>
              <span class="subj-meta">${ui.plural(g.s.count, 'test', 'tests')}, average <b>${g.s.average}%</b>, best <b>${g.s.best}%</b></span>
              ${g.list.filter((x) => T.pctOf(x) >= APLUS).length ? `<span class="subj-astar">${g.list.filter((x) => T.pctOf(x) >= APLUS).length} A*</span>` : ''}
            </button>
            ${closed[g.name] ? '' : `
              <div class="subj-body">
                ${g.list.map((x) => {
                  const pct = T.pctOf(x);
                  const grade = T.gradeFor(pct, board);
                  return `
                    <article class="test${editing === x.id ? ' is-editing' : ''}">
                      <div class="test-head">
                        <div>
                          <strong class="test-title">${esc(T.testTitle(x))}</strong>
                          <div class="row-sub">${kind === 'topical' && x.topic && x.topic !== x.title ? `${esc(x.topic)}, ` : ''}${esc(niceDay(T.testDay(x)))}</div>
                        </div>
                        <div class="test-score">
                          <span class="test-frac">${fmtNum(x.score)}/${fmtNum(x.outOf)}</span>
                          <span class="test-pct">${pct}%</span>
                          <span class="grade${pct >= APLUS ? ' is-top' : ''}" title="Grade ${esc(grade)}"><span class="sr-only">Grade </span>${esc(grade)}</span>
                        </div>
                      </div>
                      <span class="score-bar" aria-hidden="true"><i style="width:${Math.min(100, pct)}%"></i></span>
                      ${x.improve ? `<p class="improve"><span class="improve-tag">To improve</span>${esc(x.improve)}</p>` : ''}
                      <div class="test-foot">
                        ${x.pdf
                          ? `<button type="button" class="btn btn-small" data-paper-open="${esc(x.id)}">View paper${x.pdf.name ? `<span class="paper-name">${esc(x.pdf.name)}</span>` : ''}</button>`
                          : canFiles ? `<button type="button" class="btn btn-small btn-ghost" data-paper-open="${esc(x.id)}">Attach a paper</button>` : '<span class="hint">No paper attached</span>'}
                        ${canTests ? `
                          <span class="tr-acts">
                            <button type="button" class="btn btn-small btn-ghost" data-edit="${esc(x.id)}" aria-label="Edit ${esc(T.testTitle(x))}">Edit</button>
                            <button type="button" class="btn btn-small btn-ghost btn-danger" data-del="${esc(x.id)}" aria-label="Delete ${esc(T.testTitle(x))}">Delete</button>
                          </span>` : ''}
                      </div>
                    </article>`;
                }).join('')}
              </div>`}
          </div>`).join('')}
        <p class="hint grade-note">Grades use fixed bands as a guide: ${esc(bands)}. Real grade boundaries change from paper to paper.</p>
      </section>`;

    const form = body.querySelector('.rec-form');
    if (form) wireForm(user, form, kind, edit, redraw);

    body.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
      filters[kind] = filter === b.dataset.filter ? '' : b.dataset.filter;
      redraw();
      const again = panel.querySelector(`[data-filter="${CSS.escape(filters[kind])}"]`);
      if (again) again.focus({ preventScroll: true });
    }));
    body.querySelectorAll('[data-group]').forEach((b) => b.addEventListener('click', () => {
      closed[b.dataset.group] = !closed[b.dataset.group];
      redraw();
      const again = panel.querySelector(`[data-group="${CSS.escape(b.dataset.group)}"]`);
      if (again) again.focus({ preventScroll: true });
    }));
    body.querySelectorAll('[data-paper-open]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.paperOpen;
      K.paper.open({
        testId: id,
        canSwap: canFiles,
        opener: b,
        onChange: redraw
      });
    }));
    body.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => {
      editing = b.dataset.edit;
      redraw();
      const f = panel.querySelector('.rec-panel');
      f.scrollIntoView({ behavior: ui.reducedMotion ? 'auto' : 'smooth', block: 'start' });
      f.querySelector('input[name="score"]').focus({ preventScroll: true });
    }));
    body.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      confirmTwice(b, 'Press again', () => {
        if (editing === b.dataset.del) editing = null;
        T.removeTest(b.dataset.del);
        redraw();
        ui.toast('Test deleted.');
      });
    }));
  }

  // Topics for a topical paper: the AS Progress subject's own topics (by unit),
  // or the Deckademy syllabus when the AS Progress subject has none
  function topicChoices(user, subjectName) {
    const s = T.subjects().find((x) => x.name === subjectName);
    if (s && s.topics.length) {
      const units = [];
      s.topics.forEach((t) => {
        let u = units.find((x) => x.name === (t.unit || ''));
        if (!u) units.push(u = { name: t.unit || '', items: [] });
        u.items.push({ value: `id:${t.id}`, label: t.name });
      });
      return units;
    }
    const key = T.deckKeyFor(subjectName);
    const deck = key && K.ui.selectedSubjects(user.profile).find((x) => x.key === key);
    return deck ? deck.topicGroups.map((g) => ({ name: g.name || '', items: g.topics.map((t) => ({ value: `name:${t}`, label: t })) })) : [];
  }

  function wireForm(user, form, kind, edit, redraw) {
    const ui = K.ui;
    const { esc } = K.kit;
    const err = form.querySelector('[data-form-err]');
    const badge = form.querySelector('.pct-badge');

    function fillTopics() {
      if (kind !== 'topical') return;
      const sel = form.topic;
      const keep = sel.value || (edit && edit.subject === form.subject.value ? (edit.topicId ? `id:${edit.topicId}` : `name:${edit.topic}`) : '');
      const units = topicChoices(user, form.subject.value);
      sel.innerHTML = '<option value="">Choose a topic…</option>' + units.map((u) => {
        const opts = u.items.map((i) => `<option value="${esc(i.value)}"${i.value === keep ? ' selected' : ''}>${esc(i.label)}</option>`).join('');
        return u.name ? `<optgroup label="${esc(u.name)}">${opts}</optgroup>` : opts;
      }).join('');
      if (keep && sel.value !== keep && keep.startsWith('name:')) {
        sel.insertAdjacentHTML('beforeend', `<option value="${esc(keep)}" selected>${esc(keep.slice(5))}</option>`);
      }
    }

    function live() {
      const score = Number(form.score.value);
      const total = Number(form.outOf.value);
      const ok = form.score.value !== '' && total > 0 && score >= 0 && score <= total;
      badge.hidden = !ok;
      if (!ok) return;
      const pct = Math.round((score / total) * 100);
      badge.textContent = `${pct}%, ${T.gradeFor(pct, user.profile.board)}`;
      badge.classList.toggle('is-top', pct >= APLUS);
    }

    fillTopics();
    live();
    form.subject.addEventListener('change', () => { if (form.topic) form.topic.value = ''; fillTopics(); });
    form.score.addEventListener('input', live);
    form.outOf.addEventListener('input', live);

    const cancel = form.querySelector('[data-cancel]');
    if (cancel) cancel.addEventListener('click', () => { editing = null; redraw(); });

    const fail = (name, message) => {
      err.textContent = message;
      err.hidden = false;
      form.querySelectorAll('[aria-invalid]').forEach((x) => x.removeAttribute('aria-invalid'));
      const field = name && form.querySelector(`[name="${name}"]`);
      if (field) { field.setAttribute('aria-invalid', 'true'); field.focus(); }
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const file = form.paper && form.paper.files && form.paper.files[0];
      if (file) {
        const problem = T.fileProblem(file);
        if (problem) return fail('paper', problem);
      }
      const topicVal = form.topic ? form.topic.value : '';
      let topic = '', topicId = '';
      if (topicVal.startsWith('id:')) {
        topicId = topicVal.slice(3);
        const s = T.subjects().find((x) => x.name === form.subject.value);
        const t = s && s.topics.find((x) => x.id === topicId);
        topic = t ? t.name : '';
      } else if (topicVal.startsWith('name:')) topic = topicVal.slice(5);
      const res = T.saveTest({
        id: editing || undefined,
        kind,
        subject: form.subject.value,
        title: form.title ? form.title.value : '',
        topic, topicId,
        sitting: form.sitting ? form.sitting.value : '',
        year: form.year ? form.year.value : '',
        score: form.score.value === '' ? NaN : form.score.value,
        outOf: form.outOf.value === '' ? NaN : form.outOf.value,
        day: form.day.value,
        improve: form.improve.value
      });
      if (!res.ok) {
        const order = ['title', 'topic', 'year', 'subject', 'outOf', 'score', 'day', 'kind'];
        const first = order.find((k) => res.errors[k]);
        return fail(first, res.errors[first]);
      }
      const wasEditing = Boolean(editing);
      editing = null;
      filters[kind] = filters[kind] && filters[kind] !== res.test.subject ? '' : filters[kind];
      redraw();
      const pct = T.pctOf(res.test);
      ui.toast(`${wasEditing ? 'Updated' : 'Saved'}: ${pct}%, grade ${T.gradeFor(pct, user.profile.board)}.${file ? ' Uploading the paper…' : ''}`);
      if (file) {
        const up = await T.attachPaper(res.test.id, file);
        ui.toast(up.ok ? 'Paper attached.' : `Marks saved. ${up.error}`);
        redraw();
      }
    });
  }

  const fmtNum = (n) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100));
})(window.StudyApp);
