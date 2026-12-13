/* =========================================================================
   Deckademy: the study screen
   -------------------------------------------------------------------------
   Opens over any page for one syllabus topic, with three modes:
     Notes       the key points
     Flashcards  flip a card to check yourself, step through the set
     Quiz        multiple choice, one question at a time, with a score

   Notes come from js/notes/*.js. They were written with AI help, so the
   screen always says so (hackathon rule). Answer options are shuffled on
   every attempt, so the position of the right answer gives nothing away.

   "Edit notes" and "Edit flashcards" let the student take out built-in
   notes or cards they do not want, and add their own: typed in, or from a
   file (.txt or .md for notes, one per line; .csv or .txt for cards, one
   "question, answer" per line). Their own are marked "Yours" and saved in
   their record (js/track.js, studyOf). Built-in ones can be brought back.
   ========================================================================= */

(function (K) {
  'use strict';

  const NT = K.notes;
  const S = K.store;
  const AI_NOTE = 'Written with AI help. AI can make mistakes, so check anything important against your textbook or teacher.';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const ICON = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    spark: '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>'
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;

  let st = null;   // state of the open study screen

  /* ---------- Open and close ---------- */
  function open({ key, topic, subject, colour, opener, onClose, tab }) {
    const built = NT.get(key);
    if (!built) return false;
    if (st) close(true);

    const own = K.track.studyOf(key);
    st = {
      key, topic, subject, opener, onClose,
      data: { points: own.points, cards: own.cards, quiz: built.quiz },
      own,
      tab: tab || 'notes',
      cards: own.cards.slice(), card: 0, flipped: false,
      editing: null,
      quiz: null
    };

    const root = document.createElement('div');
    root.className = 'study';
    root.innerHTML = `
      <div class="study-backdrop" data-study-close></div>
      <section class="study-panel" role="dialog" aria-modal="true" aria-labelledby="study-title" style="--c:${esc(colour || '#8FB4DE')}">
        <header class="study-head">
          <div class="study-titles">
            <p class="study-subject">${esc(subject)}</p>
            <h2 id="study-title" tabindex="-1">${esc(topic)}</h2>
          </div>
          <button type="button" class="study-x" data-study-close aria-label="Close study screen">${svg('close')}</button>
        </header>
        <p class="study-ai">${svg('spark')}<span>${esc(AI_NOTE)}</span></p>
        <div class="study-tabs" role="tablist" aria-label="Study mode">
          ${tabButton('notes', 'Notes')}
          ${tabButton('cards', 'Flashcards')}
          ${tabButton('quiz', 'Quiz')}
        </div>
        <div class="study-body" id="study-body" role="tabpanel"></div>
      </section>`;

    document.body.appendChild(root);
    document.body.classList.add('has-study');
    Array.from(document.body.children).forEach((el) => {
      if (el !== root && el.tagName !== 'SCRIPT') { el.dataset.studyInert = el.inert ? 'keep' : 'set'; el.inert = true; }
    });

    st.root = root;
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    root.addEventListener('change', onUpload);
    show(st.tab, false);
    requestAnimationFrame(() => root.querySelector('#study-title').focus({ preventScroll: true }));
    return true;
  }

  function close(silent) {
    if (!st) return;
    const { root, opener, onClose } = st;
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKey);
    root.removeEventListener('change', onUpload);
    Array.from(document.body.children).forEach((el) => {
      if (el.dataset.studyInert === 'set') el.inert = false;
      delete el.dataset.studyInert;
    });
    document.body.classList.remove('has-study');
    st = null;

    if (reducedMotion || silent) root.remove();
    else {
      root.classList.add('is-leaving');
      setTimeout(() => root.remove(), 220);
    }
    if (!silent) {
      const openerKey = opener && opener.getAttribute && opener.getAttribute('data-study-key');
      if (onClose) onClose();
      // The page may have redrawn; find the same topic button again
      const target = opener && document.contains(opener) ? opener
        : openerKey ? document.querySelector(`[data-study-key="${CSS.escape(openerKey)}"]`) : null;
      if (target) target.focus({ preventScroll: true });
    }
  }

  function tabButton(id, label) {
    return `<button type="button" role="tab" class="study-tab" id="tab-${id}" data-tab="${id}" aria-controls="study-body">${label}<span class="tab-extra" data-extra="${id}"></span></button>`;
  }

  /* ---------- Tabs ---------- */
  function show(tab, moveFocus = true) {
    st.tab = tab;
    st.root.querySelectorAll('.study-tab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    const body = st.root.querySelector('.study-body');
    body.setAttribute('aria-labelledby', `tab-${tab}`);
    updateExtras();
    if (tab !== st.editing) st.editing = null;
    if (tab === 'notes') body.innerHTML = notesHTML();
    if (tab === 'cards') { st.flipped = false; body.innerHTML = cardsHTML(); }
    if (tab === 'quiz') { if (!st.quiz || st.quiz.done) startQuiz(); body.innerHTML = quizHTML(); }
    body.scrollTop = 0;
    if (moveFocus) {
      const first = body.querySelector('[data-autofocus]');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function updateExtras() {
    const score = S.scores()[st.key];
    st.root.querySelector('[data-extra="cards"]').textContent = String(st.cards.length);
    st.root.querySelector('[data-extra="quiz"]').textContent = score ? `Best ${score.best}/${score.total}` : '';
  }

  /* ---------- Notes ---------- */
  const YOURS = '<span class="own-tag">Yours</span>';
  function notesHTML() {
    const pts = st.data.points;
    const editingNow = st.editing === 'notes';
    return `
      <div class="own-bar">
        <p class="own-count">${pts.length ? `${pts.length} ${pts.length === 1 ? 'note' : 'notes'}` : 'No notes'}</p>
        <button type="button" class="btn btn-small${editingNow ? ' btn-primary' : ' btn-ghost'}" data-own="edit-notes" aria-pressed="${editingNow}">${editingNow ? 'Done editing' : 'Edit notes'}</button>
      </div>
      ${pts.length ? `
        <ul class="study-points${editingNow ? ' is-editing' : ''}">
          ${pts.map((p) => `<li><span class="pt-text">${esc(p.text)}${p.own ? YOURS : ''}</span>${editingNow ? `<button type="button" class="pt-del" data-del-point="${esc(p.id)}" aria-label="Delete note: ${esc(p.text.slice(0, 60))}">${svg('close')}</button>` : ''}</li>`).join('')}
        </ul>` : `<p class="own-empty">${st.own.hidden.points ? 'You took out the built-in notes for this topic.' : 'No notes for this topic yet.'} Add your own with Edit notes.</p>`}
      ${editingNow ? ownNotesForm() : `
        <div class="study-next">
          <p>Read them through, then test yourself.</p>
          <div class="study-next-btns">
            <button type="button" class="btn btn-ghost btn-small" data-go="cards" data-autofocus>Flashcards</button>
            <button type="button" class="btn btn-primary btn-small" data-go="quiz">Take the quiz</button>
          </div>
        </div>`}`;
  }

  function builtButtons(kind, label) {
    const shown = st.own.builtShown[kind];
    const hidden = st.own.hidden[kind];
    return `
      <div class="own-row own-built">
        ${shown ? `<button type="button" class="btn btn-small btn-ghost btn-danger" data-own="hide-${kind}">Take out all built-in ${label}</button>` : ''}
        ${hidden ? `<button type="button" class="btn btn-small btn-ghost" data-own="restore-${kind}">Bring back ${hidden} built-in ${hidden === 1 ? label.replace(/s$/, '') : label}</button>` : ''}
      </div>`;
  }

  function ownNotesForm() {
    return `
      <div class="own-add">
        <label class="f-label" for="own-points">Add your own notes</label>
        <p class="hint">One note per line.</p>
        <textarea class="f-input" id="own-points" rows="4" maxlength="20000" data-autofocus></textarea>
        <p class="f-err" data-own-err hidden></p>
        <div class="own-row">
          <button type="button" class="btn btn-small btn-primary" data-own="add-points">Add notes</button>
          <label class="btn btn-small btn-ghost file-btn">Upload notes<input type="file" accept=".txt,.md,text/plain,text/markdown" data-upload="points"></label>
        </div>
        <p class="hint">Upload a .txt or .md file. Each line becomes a note; bullet marks are dropped.</p>
        ${builtButtons('points', 'notes')}
      </div>`;
  }

  /* ---------- Flashcards ---------- */
  function cardsHTML() {
    if (st.editing === 'cards') return cardsEditHTML();
    const n = st.cards.length;
    const bar = `
      <div class="own-bar">
        <p class="own-count">${n ? `${n} ${n === 1 ? 'card' : 'cards'}` : 'No flashcards'}</p>
        <button type="button" class="btn btn-small btn-ghost" data-own="edit-cards" aria-pressed="false">Edit flashcards</button>
      </div>`;
    if (!n) return `${bar}<p class="own-empty">${st.own.hidden.cards ? 'You took out the built-in flashcards for this topic.' : 'No flashcards for this topic yet.'} Add your own with Edit flashcards.</p>`;
    if (st.card >= n) st.card = n - 1;
    const c = st.cards[st.card];
    return `
      ${bar}
      <div class="fc-stage">
        <button type="button" class="fc ${st.flipped ? 'is-flipped' : ''}" data-fc="flip" data-autofocus
          aria-label="${st.flipped ? `Answer: ${esc(c.a)}. Press to see the question again.` : `Question: ${esc(c.q)}. Press to reveal the answer.`}">
          <span class="fc-inner" aria-hidden="true">
            <span class="fc-face fc-front">
              <span class="fc-tag">Question${c.own ? ', yours' : ''}</span>
              <span class="fc-text">${esc(c.q)}</span>
              <span class="fc-hint">Tap or press Space to flip</span>
            </span>
            <span class="fc-face fc-back">
              <span class="fc-tag">Answer</span>
              <span class="fc-text">${esc(c.a)}</span>
            </span>
          </span>
        </button>
      </div>
      <div class="fc-nav">
        <button type="button" class="round-btn" data-fc="prev" aria-label="Previous card" ${st.card === 0 ? 'disabled' : ''}>${svg('prev')}</button>
        <div class="fc-dots" aria-label="Card ${st.card + 1} of ${n}">
          ${n <= 24 ? st.cards.map((_, i) => `<span class="${i === st.card ? 'on' : ''}"></span>`).join('') : ''}
        </div>
        <button type="button" class="round-btn" data-fc="next" aria-label="Next card" ${st.card === n - 1 ? 'disabled' : ''}>${svg('next')}</button>
      </div>
      <p class="fc-count" aria-live="polite">Card ${st.card + 1} of ${n}</p>
      <div class="fc-tools">
        <button type="button" class="link-btn" data-fc="shuffle">${svg('shuffle')}Shuffle</button>
        ${st.card === n - 1 ? '<button type="button" class="btn btn-primary btn-small" data-go="quiz">Take the quiz</button>' : ''}
      </div>`;
  }

  function cardsEditHTML() {
    const list = st.data.cards;
    return `
      <div class="own-bar">
        <p class="own-count">${list.length ? `${list.length} ${list.length === 1 ? 'card' : 'cards'}` : 'No flashcards'}</p>
        <button type="button" class="btn btn-small btn-primary" data-own="edit-cards" aria-pressed="true">Done editing</button>
      </div>
      ${list.length ? `
        <ul class="own-cards">
          ${list.map((c) => `
            <li class="own-card">
              <span class="own-q">${esc(c.q)}${c.own ? YOURS : ''}</span>
              <span class="own-a">${esc(c.a)}</span>
              <button type="button" class="pt-del" data-del-card="${esc(c.id)}" aria-label="Delete card: ${esc(c.q.slice(0, 60))}">${svg('close')}</button>
            </li>`).join('')}
        </ul>` : ''}
      <div class="own-add">
        <p class="f-label">Add a flashcard</p>
        <div class="own-two">
          <label><span class="sr-only">Question</span><textarea class="f-input" id="own-q" rows="2" maxlength="300" placeholder="Question" data-autofocus></textarea></label>
          <label><span class="sr-only">Answer</span><textarea class="f-input" id="own-a" rows="2" maxlength="300" placeholder="Answer"></textarea></label>
        </div>
        <p class="f-err" data-own-err hidden></p>
        <div class="own-row">
          <button type="button" class="btn btn-small btn-primary" data-own="add-card">Add card</button>
          <label class="btn btn-small btn-ghost file-btn">Upload flashcards<input type="file" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values" data-upload="cards"></label>
        </div>
        <p class="hint">Upload a .csv or .txt file with one card per line: the question, a comma, then the answer. A tab, " | " or " - " between them works too.</p>
        ${builtButtons('cards', 'flashcards')}
      </div>`;
  }

  /* ---------- Your own notes and cards ---------- */
  // Reads the topic's notes and cards again after a change, keeping the card in view where it can
  function reload() {
    const built = NT.get(st.key);
    st.own = K.track.studyOf(st.key);
    st.data = { points: st.own.points, cards: st.own.cards, quiz: built.quiz };
    const ids = new Set(st.own.cards.map((c) => c.id));
    const kept = st.cards.filter((c) => ids.has(c.id));
    const known = new Set(kept.map((c) => c.id));
    st.cards = kept.concat(st.own.cards.filter((c) => !known.has(c.id)));
    if (st.card >= st.cards.length) st.card = Math.max(0, st.cards.length - 1);
    updateExtras();
  }
  function redrawBody(focusSel) {
    const body = st.root.querySelector('.study-body');
    const y = body.scrollTop;
    body.innerHTML = st.tab === 'notes' ? notesHTML() : cardsHTML();
    body.scrollTop = y;
    const el = focusSel && body.querySelector(focusSel);
    if (el) el.focus({ preventScroll: true });
  }
  function ownError(text) {
    const p = st.root.querySelector('[data-own-err]');
    if (!p) return;
    p.textContent = text || '';
    p.hidden = !text;
  }

  // One note per line; bullets and numbers at the start are dropped
  function parseNotes(text) {
    return String(text).split(/\r?\n/).map((l) => l.replace(/^\s*(?:[-*•·]|\d+[.)])\s+/, '').trim()).filter(Boolean);
  }
  // One card per line: question and answer split by a tab, a comma (CSV, quotes allowed), " | " or " - "
  function parseCards(text) {
    const out = [];
    String(text).split(/\r?\n/).forEach((line, i) => {
      const l = line.trim();
      if (!l) return;
      let pair = null;
      if (l.includes('\t')) pair = splitOnce(l, '\t');
      else if (l.includes(',')) pair = csvPair(l);
      else if (l.includes(' | ')) pair = splitOnce(l, ' | ');
      else if (l.includes(' - ')) pair = splitOnce(l, ' - ');
      if (!pair || !pair[0] || !pair[1]) return;
      if (i === 0 && /^question$/i.test(pair[0]) && /^answer$/i.test(pair[1])) return;     // a header row
      out.push(pair);
    });
    return out;
  }
  function splitOnce(l, sep) {
    const at = l.indexOf(sep);
    return [l.slice(0, at).trim(), l.slice(at + sep.length).trim()];
  }
  function csvPair(l) {
    const cells = [];
    let cur = '', quoted = false;
    for (let i = 0; i < l.length; i++) {
      const ch = l[i];
      if (quoted) {
        if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cur += ch;
      } else if (ch === '"' && !cur.trim()) quoted = true;
      else if (ch === ',' && cells.length === 0) { cells.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    cells.push(cur.trim());
    return cells.length >= 2 ? [cells[0], cells[1].replace(/^"|"$/g, '')] : null;
  }

  function ownAction(what) {
    const T = K.track;
    const toast = (t) => { if (K.ui) K.ui.toast(t); };
    if (what === 'edit-notes' || what === 'edit-cards') {
      const kind = what === 'edit-notes' ? 'notes' : 'cards';
      st.editing = st.editing === kind ? null : kind;
      st.flipped = false;
      redrawBody(st.editing ? '[data-autofocus]' : `[data-own="${what}"]`);
      return;
    }
    if (what === 'add-points') {
      const box = st.root.querySelector('#own-points');
      const items = parseNotes(box.value);
      if (!items.length) { ownError('Type a note first.'); box.focus(); return; }
      const n = T.addStudy(st.key, 'points', items);
      reload();
      redrawBody('#own-points');
      toast(n ? `Added ${n} ${n === 1 ? 'note' : 'notes'}.` : 'This topic has the most notes it can hold.');
      return;
    }
    if (what === 'add-card') {
      const q = st.root.querySelector('#own-q');
      const a = st.root.querySelector('#own-a');
      if (!q.value.trim()) { ownError('Type the question.'); q.focus(); return; }
      if (!a.value.trim()) { ownError('Type the answer.'); a.focus(); return; }
      const n = T.addStudy(st.key, 'cards', [[q.value, a.value]]);
      reload();
      redrawBody('#own-q');
      toast(n ? 'Card added.' : 'This topic has the most cards it can hold.');
      return;
    }
    const m = what.match(/^(hide|restore)-(points|cards)$/);
    if (m) {
      if (m[1] === 'hide') T.removeStudy(st.key, m[2], 'built'); else T.restoreStudy(st.key, m[2]);
      reload();
      redrawBody('[data-own^="edit-"]');
      toast(m[1] === 'hide' ? `Built-in ${m[2] === 'points' ? 'notes' : 'flashcards'} taken out. You can bring them back here.` : `Built-in ${m[2] === 'points' ? 'notes' : 'flashcards'} are back.`);
    }
  }

  function removeOne(kind, id) {
    K.track.removeStudy(st.key, kind, id);
    reload();
    const list = st.root.querySelectorAll(kind === 'points' ? '[data-del-point]' : '[data-del-card]');
    const ids = Array.from(list, (b) => b.dataset.delPoint || b.dataset.delCard);
    const next = ids[ids.indexOf(id) + 1] || ids[ids.indexOf(id) - 1];
    redrawBody(next ? `[data-del-${kind === 'points' ? 'point' : 'card'}="${CSS.escape(next)}"]` : '[data-own^="edit-"]');
  }

  async function onUpload(e) {
    const input = e.target.closest('[data-upload]');
    if (!input || !st) return;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    if (file.size > 200 * 1024) { ownError('That file is over 200 KB. Split it into smaller files.'); return; }
    let text = '';
    try { text = await file.text(); } catch (err) { ownError('That file could not be read.'); return; }
    if (!st) return;
    const kind = input.dataset.upload;
    const items = kind === 'points' ? parseNotes(text) : parseCards(text);
    if (!items.length) {
      ownError(kind === 'points' ? 'No notes found in that file. Put one note on each line.' : 'No cards found in that file. Put one card on each line: question, answer.');
      return;
    }
    const n = K.track.addStudy(st.key, kind, items);
    reload();
    redrawBody(kind === 'points' ? '#own-points' : '#own-q');
    if (K.ui) K.ui.toast(`Added ${n} ${kind === 'points' ? (n === 1 ? 'note' : 'notes') : (n === 1 ? 'flashcard' : 'flashcards')} from ${file.name}.${n < items.length ? ` ${items.length - n} did not fit.` : ''}`);
  }

  function flip() {
    const fc = st.root.querySelector('.fc');
    if (!fc) return;
    st.flipped = !st.flipped;
    fc.classList.toggle('is-flipped', st.flipped);
    const { q, a } = st.cards[st.card];
    fc.setAttribute('aria-label', st.flipped
      ? `Answer: ${a}. Press to see the question again.`
      : `Question: ${q}. Press to reveal the answer.`);
  }

  function moveCard(step) {
    const next = st.card + step;
    if (next < 0 || next >= st.cards.length) return;
    st.card = next;
    st.flipped = false;
    st.root.querySelector('.study-body').innerHTML = cardsHTML();
    const fc = st.root.querySelector('.fc');
    fc.classList.add(step > 0 ? 'from-right' : 'from-left');
    fc.focus({ preventScroll: true });
  }

  /* ---------- Quiz ---------- */
  function startQuiz() {
    st.quiz = {
      items: shuffle(st.data.quiz).map(([q, options, answer, why]) => {
        const order = shuffle([0, 1, 2, 3]);
        return { q, why, options: order.map((i) => options[i]), answer: order.indexOf(answer) };
      }),
      i: 0, picked: null, score: 0, done: false, result: null
    };
  }

  function quizHTML() {
    const z = st.quiz;
    if (z.done) return resultHTML();
    const item = z.items[z.i];
    const n = z.items.length;
    const answered = z.picked !== null;
    return `
      <div class="qz">
        <div class="qz-top">
          <p class="qz-count">Question ${z.i + 1} of ${n}</p>
          <p class="qz-score">Score ${z.score}</p>
        </div>
        <div class="qz-bar" aria-hidden="true"><span style="width:${((z.i + (answered ? 1 : 0)) / n) * 100}%"></span></div>
        <h3 class="qz-q" id="qz-q" tabindex="-1">${esc(item.q)}</h3>
        <div class="qz-opts" role="group" aria-labelledby="qz-q">
          ${item.options.map((o, i) => {
            const state = !answered ? '' : i === item.answer ? 'is-right' : i === z.picked ? 'is-wrong' : 'is-dim';
            return `<button type="button" class="qz-opt ${state}" data-opt="${i}" ${answered ? 'aria-disabled="true"' : ''} ${i === 0 && !answered ? 'data-autofocus' : ''}>
              <span class="qz-letter" aria-hidden="true">${LETTERS[i]}</span><span class="qz-text">${esc(o)}</span>
              ${state === 'is-right' ? '<span class="qz-mark" aria-hidden="true">✓</span>' : state === 'is-wrong' ? '<span class="qz-mark" aria-hidden="true">✗</span>' : ''}
            </button>`;
          }).join('')}
        </div>
        <div class="qz-feedback" aria-live="polite">${answered ? feedbackHTML(item) : ''}</div>
        ${answered ? `<div class="qz-actions"><button type="button" class="btn btn-primary" data-qz="next">${z.i === n - 1 ? 'See my score' : 'Next question'}</button></div>` : '<p class="qz-tip">Pick an answer. Keys A to D work too.</p>'}
      </div>`;
  }

  function feedbackHTML(item) {
    const right = st.quiz.picked === item.answer;
    return `
      <div class="qz-why ${right ? 'good' : 'bad'}">
        <p class="qz-verdict">${right ? 'Correct.' : `Not quite. The answer is ${LETTERS[item.answer]}.`}</p>
        <p>${esc(item.why)}</p>
      </div>`;
  }

  function pick(i) {
    const z = st.quiz;
    if (z.picked !== null || z.done) return;
    z.picked = i;
    if (i === z.items[z.i].answer) z.score++;
    st.root.querySelector('.study-body').innerHTML = quizHTML();
    st.root.querySelector('[data-qz="next"]').focus({ preventScroll: true });
  }

  function nextQuestion() {
    const z = st.quiz;
    if (z.i < z.items.length - 1) {
      z.i++;
      z.picked = null;
      st.root.querySelector('.study-body').innerHTML = quizHTML();
      st.root.querySelector('#qz-q').focus({ preventScroll: true });
    } else {
      z.done = true;
      z.result = S.saveScore(st.key, z.score, z.items.length);
      updateExtras();
      st.root.querySelector('.study-body').innerHTML = resultHTML();
      st.root.querySelector('.qz-result h3').focus({ preventScroll: true });
    }
  }

  function resultHTML() {
    const z = st.quiz;
    const n = z.items.length;
    const msg = z.score === n ? 'Full marks. This topic is locked in.'
      : z.score >= n - 1 ? 'Nearly there. Check the one you missed in the notes.'
        : 'Worth another go after a quick read of the notes.';
    const best = z.result ? z.result.best : z.score;
    return `
      <div class="qz-result ${z.score === n ? 'is-full' : ''}">
        <div class="qz-ring" style="--p:${(z.score / n) * 100}"><span><b>${z.score}</b>/${n}</span></div>
        <h3 tabindex="-1">${esc(msg)}</h3>
        <p class="qz-best">${z.result && z.result.tries > 1 ? `Best so far ${best}/${n}, after ${z.result.tries} tries.` : 'Score saved to your account on this device.'}</p>
        <div class="study-next-btns">
          <button type="button" class="btn btn-ghost btn-small" data-go="notes">Read the notes</button>
          <button type="button" class="btn btn-primary btn-small" data-qz="again">Try again</button>
        </div>
      </div>`;
  }

  /* ---------- Events ---------- */
  function onClick(e) {
    if (e.target.closest('[data-study-close]')) return close();
    const own = e.target.closest('[data-own]');
    if (own) return ownAction(own.dataset.own);
    const dp = e.target.closest('[data-del-point]');
    if (dp) return removeOne('points', dp.dataset.delPoint);
    const dc = e.target.closest('[data-del-card]');
    if (dc) return removeOne('cards', dc.dataset.delCard);
    const tab = e.target.closest('[data-tab]');
    if (tab) return show(tab.dataset.tab);
    const go = e.target.closest('[data-go]');
    if (go) return show(go.dataset.go);

    const fc = e.target.closest('[data-fc]');
    if (fc) {
      const a = fc.dataset.fc;
      if (a === 'flip') flip();
      else if (a === 'prev') moveCard(-1);
      else if (a === 'next') moveCard(1);
      else if (a === 'shuffle') {
        st.cards = shuffle(st.cards);
        st.card = 0;
        st.flipped = false;
        st.root.querySelector('.study-body').innerHTML = cardsHTML();
        st.root.querySelector('.fc').focus({ preventScroll: true });
      }
      return;
    }

    const opt = e.target.closest('[data-opt]');
    if (opt) return pick(Number(opt.dataset.opt));
    const qz = e.target.closest('[data-qz]');
    if (qz) {
      if (qz.dataset.qz === 'next') nextQuestion();
      if (qz.dataset.qz === 'again') {
        startQuiz();
        st.root.querySelector('.study-body').innerHTML = quizHTML();
        st.root.querySelector('#qz-q').focus({ preventScroll: true });
      }
    }
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); return close(); }

    // Arrow keys move between tabs when a tab has focus
    const tab = e.target.closest && e.target.closest('[role="tab"]');
    if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      const tabs = Array.from(st.root.querySelectorAll('[role="tab"]'));
      const i = (tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      show(tabs[i].dataset.tab, false);
      tabs[i].focus();
      return;
    }

    if (st.tab === 'cards' && !tab && !st.editing && !(e.target.matches && e.target.matches('input, textarea'))) {
      if (e.key === 'ArrowRight') { e.preventDefault(); moveCard(1); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); moveCard(-1); return; }
    }

    if (st.tab === 'quiz' && st.quiz && !st.quiz.done && st.quiz.picked === null && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const i = LETTERS.indexOf(e.key.toUpperCase());
      if (i !== -1 && !(e.target.matches && e.target.matches('input, textarea'))) { e.preventDefault(); pick(i); return; }
    }

    // Keep Tab inside the dialog
    if (e.key === 'Tab') {
      const focusable = Array.from(st.root.querySelectorAll('button:not([disabled]), [href], textarea, input:not([type="file"]), [tabindex]:not([tabindex="-1"])'))
        .filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  K.study = { open, close, isOpen: () => Boolean(st), AI_NOTE };
})(window.StudyApp);
