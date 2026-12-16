/* =========================================================================
   Deckademy: the assistant (a chat drawer on every screen)
   -------------------------------------------------------------------------
   Opened from "Ask AI" in the top bar or from the AI Helper screen. It sits
   on the right, outside the page, so it stays open while screens change.

   How a message is answered:
     1. The message (and any files attached) goes to Gemini through the
        server function, with the list of tools (js/ai-tools.js).
     2. Gemini either answers in words or asks for tools. Tools run here,
        their results go back to Gemini, and this repeats (at most 6 rounds)
        until it answers in words.
     3. Each change a tool makes shows as a line with Undo. Deleting shows a
        card instead, and only the Delete button on it deletes.
   The conversation is kept on this device for the signed-in account
   (localStorage "deckademy.ai.<id>"), at most the last 60 lines.
   ========================================================================= */

(function (K) {
  'use strict';

  const MAX_ROUNDS = 6;
  const KEEP_VIEW = 60;
  const KEEP_TURNS = 40;
  const MAX_FILES = 3;
  const SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>';
  const CLIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5l-8.6 8.6a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg>';
  const SUGGEST = [
    'What should I study today?',
    'Add a 2 hour Physics past paper tomorrow at 4 PM',
    'Start the timer on Chemistry',
    'What are my weakest question types?',
    'What grades am I on track for?'
  ];

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = () => K.track;

  let el = null;          // the drawer
  let opener = null;      // what had focus before it opened
  let state = null;       // { id, view, contents, files }
  let busy = false;
  const undos = new Map();      // view line id -> undo function (this visit only)
  const confirms = new Map();   // view line id -> confirm object
  let seq = 0;
  const lid = () => `l${Date.now().toString(36)}${(seq++).toString(36)}`;

  /* ---------- Saved conversation ---------- */
  const keyFor = (id) => `deckademy.ai.${id}`;
  function load() {
    const user = K.store.currentUser();
    if (!user) { state = null; return null; }
    if (state && state.id === user.id) return state;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(keyFor(user.id)) || 'null'); } catch (e) { /* none */ }
    state = { id: user.id, view: (saved && saved.view) || [], contents: (saved && saved.contents) || [], files: (saved && saved.files) || [] };
    state.view.forEach((v) => { if (v.who === 'ask' && v.state === 'open') v.state = 'gone'; });
    return state;
  }
  function save() {
    if (!state) return;
    state.view = state.view.filter((v) => v.who !== 'busy').slice(-KEEP_VIEW);
    // Keep whole exchanges: start at a turn the student typed
    let c = state.contents.slice(-KEEP_TURNS);
    while (c.length && !(c[0].role === 'user' && (c[0].parts || []).some((p) => typeof p.text === 'string'))) c.shift();
    state.contents = c;
    try { localStorage.setItem(keyFor(state.id), JSON.stringify({ view: state.view, contents: state.contents, files: state.files })); } catch (e) { /* full or blocked */ }
  }

  /* ---------- What Gemini is told ---------- */
  function system() {
    const user = K.store.currentUser();
    const p = user.profile;
    const C = K.curriculum;
    const now = new Date(Date.now() + 6 * 3600 * 1000);
    const day = now.toISOString().slice(0, 10);
    const weekday = now.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
    const time = now.toISOString().slice(11, 16);
    const board = p.board && C.board(p.board);
    const level = p.board && p.level && C.level(p.board, p.level);
    const deck = K.ui.selectedSubjects(p).map((s) => s.name);
    return [
      `You are the assistant inside Deckademy, a study app, helping one student (${user.nickname}).`,
      `Now: ${weekday} ${day}, ${time} in Dhaka (UTC+6). Tomorrow is ${T().shiftDay(day, 1)}.`,
      `Course: ${board ? board.name : 'unknown board'}${level ? `, ${level.name}` : ''}. Subjects in the deck: ${deck.join(', ') || 'none'}.`,
      'You can do everything the app does through the tools: the calendar, the timer, logging study time, ticking topics, opening notes and quizzes, saving tests and papers, reading papers for weak spots, predicted grades, notes, settings and music.',
      'Rules:',
      '- To change anything, call a tool. Never say something was done unless the tool returned ok.',
      '- Find ids with get_overview, calendar_list or tests_list. Never guess an id.',
      '- Calendar items need a start and a stop time. If the student gave none, ask one short question, or suggest a time and ask.',
      '- Dates are YYYY-MM-DD and times 24 hour HH:MM, in Dhaka time.',
      '- When the student uploads a paper and gives the marks, save it with test_record and attach, then offer to read it for weak spots (paper_read). Ask what the file holds (a marked script, unmarked answers with a mark scheme, or the question paper only) if it is not clear.',
      '- Deleting shows the student a card to confirm. Tell them to press Delete on it.',
      '- For study questions (a topic, or a question in an attached paper), explain clearly and step by step at the level of their course. Write maths in plain text, like x^2 + 3x.',
      '- Keep replies short: one to four sentences, unless you are explaining a question. No tables.',
      '- Do not mention tools or ids. The app already shows that AI can make mistakes; do not repeat it.'
    ].join('\n');
  }

  /* ---------- Drawing ---------- */
  function richText(text) {
    const lines = esc(text).split('\n');
    let html = '', list = null;
    const inline = (s) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
    lines.forEach((line) => {
      const m = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (m) {
        const tag = /^\s*\d/.test(line) ? 'ol' : 'ul';
        if (list !== tag) { if (list) html += `</${list}>`; html += `<${tag}>`; list = tag; }
        html += `<li>${inline(m[1])}</li>`;
        return;
      }
      if (list) { html += `</${list}>`; list = null; }
      if (line.trim()) html += `<p>${inline(line.replace(/^#+\s*/, ''))}</p>`;
    });
    if (list) html += `</${list}>`;
    return html;
  }

  function lineHTML(v) {
    if (v.who === 'me') {
      return `<div class="ai-line ai-me"><div class="ai-bubble">${v.files && v.files.length ? `<p class="ai-files">${v.files.map((f) => `<span class="ai-file-chip">${CLIP}${esc(f)}</span>`).join('')}</p>` : ''}${richText(v.text)}</div></div>`;
    }
    if (v.who === 'ai') return `<div class="ai-line ai-bot"><div class="ai-bubble">${richText(v.text)}</div></div>`;
    if (v.who === 'act') {
      const can = undos.has(v.id) && !v.undone;
      return `<div class="ai-line ai-act${v.undone ? ' is-undone' : ''}" data-line="${v.id}"><span class="ai-act-mark" aria-hidden="true">${v.undone ? '↺' : '✓'}</span><span class="ai-act-text">${esc(v.text)}${v.undone ? ' <em>Undone.</em>' : ''}</span>${can ? `<button type="button" class="btn btn-small btn-quiet" data-ai-undo="${v.id}">Undo</button>` : ''}</div>`;
    }
    if (v.who === 'ask') {
      return `<div class="ai-line ai-ask" data-line="${v.id}"><p>${esc(v.text)}</p>${v.state === 'open' && confirms.has(v.id)
        ? `<div class="ai-ask-btns"><button type="button" class="btn btn-small btn-danger" data-ai-yes="${v.id}">Delete</button><button type="button" class="btn btn-small btn-quiet" data-ai-no="${v.id}">Keep it</button></div>`
        : `<p class="ai-ask-state">${v.state === 'done' ? 'Deleted.' : v.state === 'cancelled' ? 'Kept.' : 'No longer open.'}</p>`}</div>`;
    }
    if (v.who === 'err') return `<div class="ai-line ai-err" role="alert">${esc(v.text)}</div>`;
    if (v.who === 'busy') return `<div class="ai-line ai-busy"><span class="ai-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(v.text || 'Thinking…')}</span></div>`;
    return '';
  }

  function paint(scroll = true) {
    if (!el || !state) return;
    const log = el.querySelector('.ai-log');
    log.innerHTML = state.view.length ? state.view.map(lineHTML).join('') : emptyHTML();
    if (scroll) log.scrollTop = log.scrollHeight;
    paintFiles();
    const send = el.querySelector('.ai-send');
    if (send) send.disabled = busy;
  }
  function emptyHTML() {
    return `
      <div class="ai-empty">
        <p>Ask for anything you would do in the app, or a question about your subjects.</p>
        <div class="ai-suggest">${SUGGEST.map((s) => `<button type="button" class="ai-chip" data-ai-say="${esc(s)}">${esc(s)}</button>`).join('')}</div>
      </div>`;
  }
  function paintFiles() {
    const row = el.querySelector('.ai-attached');
    const waiting = state.files.filter((f) => f.pending);
    row.hidden = !waiting.length;
    row.innerHTML = waiting.map((f) => `<span class="ai-file-chip">${CLIP}<span>File ${f.n}: ${esc(f.name)}</span><button type="button" class="ai-file-x" data-ai-unattach="${f.n}" aria-label="Remove ${esc(f.name)}">×</button></span>`).join('');
  }
  function add(v) {
    v.id = v.id || lid();
    state.view.push(v);
    paint();
    return v;
  }
  function setBusy(text) {
    state.view = state.view.filter((v) => v.who !== 'busy');
    if (text) state.view.push({ who: 'busy', text, id: lid() });
    paint();
  }

  async function paintStatus() {
    if (!el) return;
    const box = el.querySelector('.ai-status');
    const st = await K.ai.status();
    if (st.ready) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<strong>The AI is not connected yet.</strong> ${esc(st.error || 'Set up the server function as the README describes.')}`;
  }

  /* ---------- The drawer ---------- */
  function build() {
    if (el) return el;
    el = document.createElement('aside');
    el.className = 'aidrawer';
    el.id = 'ai-drawer';
    el.hidden = true;
    el.setAttribute('aria-labelledby', 'ai-title');
    el.innerHTML = `
      <header class="ai-head">
        <span class="ai-mark" aria-hidden="true">${SPARK}</span>
        <div class="ai-head-text"><h2 id="ai-title">AI Helper</h2><p class="ai-note">${esc(K.ai.NOTE)}</p></div>
        <button type="button" class="btn btn-small btn-quiet" data-ai-clear>Clear</button>
        <button type="button" class="ai-x" data-ai-close aria-label="Close the AI Helper">×</button>
      </header>
      <p class="ai-status" hidden></p>
      <div class="ai-log" role="log" aria-live="polite" aria-label="Conversation"></div>
      <form class="ai-form" novalidate>
        <div class="ai-attached" hidden></div>
        <div class="ai-compose">
          <label class="ai-clip" title="Attach a PDF or photo">
            ${CLIP}<span class="sr-only">Attach a PDF or photo</span>
            <input type="file" accept="application/pdf,image/png,image/jpeg,image/webp" multiple hidden data-ai-file>
          </label>
          <label class="sr-only" for="ai-input">Message</label>
          <textarea id="ai-input" class="ai-input" rows="1" maxlength="4000" placeholder="Ask or tell me what to do"></textarea>
          <button type="submit" class="ai-send" aria-label="Send">${SEND}</button>
        </div>
      </form>`;
    document.body.appendChild(el);
    wire();
    return el;
  }

  function wire() {
    const input = el.querySelector('.ai-input');
    const grow = () => { input.style.height = 'auto'; input.style.height = `${Math.min(160, input.scrollHeight)}px`; };
    input.addEventListener('input', grow);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); el.querySelector('.ai-form').requestSubmit(); }
    });
    el.querySelector('.ai-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text || busy) return;
      input.value = '';
      grow();
      send(text);
    });
    el.querySelector('[data-ai-file]').addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      for (const f of files) await attach(f);
    });
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    el.addEventListener('click', (e) => {
      const t = e.target;
      if (t.closest('[data-ai-close]')) return close();
      const clear = t.closest('[data-ai-clear]');
      if (clear) return K.kit.confirmTwice(clear, 'Press again to clear', clearAll);
      const say = t.closest('[data-ai-say]');
      if (say) return send(say.dataset.aiSay);
      const un = t.closest('[data-ai-undo]');
      if (un) return doUndo(un.dataset.aiUndo);
      const yes = t.closest('[data-ai-yes]');
      if (yes) return answer(yes.dataset.aiYes, true);
      const no = t.closest('[data-ai-no]');
      if (no) return answer(no.dataset.aiNo, false);
      const x = t.closest('[data-ai-unattach]');
      if (x) {
        const f = state.files.find((y) => String(y.n) === x.dataset.aiUnattach);
        if (f) { f.pending = false; if (!f.kept) K.cloud.removeFile(f.path); state.files = state.files.filter((y) => y !== f); save(); paintFiles(); }
      }
    });
  }

  function open(prompt) {
    const user = K.store.currentUser();
    if (!user || user.admin || !user.profile.complete) return;
    load();
    build();
    if (el.hidden) opener = document.activeElement;
    el.hidden = false;
    document.body.classList.add('has-ai');
    requestAnimationFrame(() => el.classList.add('is-open'));
    paint();
    paintStatus();
    const input = el.querySelector('.ai-input');
    if (prompt) send(prompt); else input.focus({ preventScroll: true });
    document.querySelectorAll('[data-ai-open]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  }
  function close() {
    if (!el || el.hidden) return;
    el.classList.remove('is-open');
    el.hidden = true;
    document.body.classList.remove('has-ai');
    document.querySelectorAll('[data-ai-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  }
  const isOpen = () => Boolean(el && !el.hidden);

  function clearAll() {
    (state.files || []).forEach((f) => { if (!f.kept) K.cloud.removeFile(f.path); });
    state.view = [];
    state.contents = [];
    state.files = [];
    undos.clear();
    confirms.clear();
    save();
    paint();
  }

  async function attach(file) {
    if (state.files.filter((f) => f.pending).length >= MAX_FILES) { add({ who: 'err', text: `Attach up to ${MAX_FILES} files at a time.` }); return; }
    setBusy(`Uploading ${file.name}…`);
    const up = await K.ai.upload(file);
    setBusy(null);
    if (!up.ok) { add({ who: 'err', text: up.error }); return; }
    const n = state.files.reduce((m, f) => Math.max(m, f.n), 0) + 1;
    state.files.push(Object.assign({ n, pending: true, kept: false }, up));
    save();
    paintFiles();
  }

  /* ---------- Talking to Gemini ---------- */
  function refreshScreen() {
    if (K.ui && K.ui.refresh) K.ui.refresh('mine');
    if (K.ui && K.ui.refreshStreak) K.ui.refreshStreak();
    if (K.timer) K.timer.sync();
  }

  async function send(text) {
    if (busy) return;
    const user = K.store.currentUser();
    if (!user) return;
    load();
    build();
    busy = true;
    const fresh = state.files.filter((f) => f.pending);
    fresh.forEach((f) => { f.pending = false; f.sentAt = Date.now(); });
    const prefix = fresh.map((f) => `[Attached file ${f.n}: ${f.name}, ${f.type}]`).join('\n');
    add({ who: 'me', text, files: fresh.map((f) => `File ${f.n}: ${f.name}`) });
    const startLen = state.contents.length;
    state.contents.push({ role: 'user', parts: [{ text: prefix ? `${prefix}\n${text}` : text }] });
    // Files go with this message and the one after it, so follow-up questions can see them
    const recent = state.files.filter((f) => f.sentAt && Date.now() - f.sentAt < 30 * 60 * 1000).slice(-MAX_FILES);
    const ctx = {
      file: (n) => state.files.find((f) => f.n === Number(n)) || null,
      busy: (t) => setBusy(t)
    };
    let changed = false;
    try {
      for (let round = 0; round < MAX_ROUNDS; round++) {
        setBusy(round ? 'Working…' : 'Thinking…');
        const res = await K.ai.call('chat', {
          system: system(),
          contents: state.contents,
          tools: K.aiTools.declarations(),
          files: recent.map((f) => f.url)
        });
        if (!res.ok) {
          if (round === 0) state.contents.length = startLen;       // nothing was answered: forget the turn
          else state.contents.push({ role: 'model', parts: [{ text: '(No answer: the request failed.)' }] });
          add({ who: 'err', text: res.error || 'The AI did not answer. Try again.' });
          if (res.status === 404 || res.setup) paintStatus();
          break;
        }
        const content = { role: 'model', parts: (res.content.parts || []) };
        state.contents.push(content);
        const said = K.ai.textOf(content);
        const calls = content.parts.filter((p) => p.functionCall);
        if (said) add({ who: 'ai', text: said });
        if (!calls.length) break;
        const answers = [];
        for (const p of calls) {
          const call = p.functionCall;
          const out = await K.aiTools.run(call.name, call.args, ctx);
          if (out.confirm) {
            const v = add({ who: 'ask', text: out.confirm.ask, state: 'open' });
            confirms.set(v.id, out.confirm);
          } else if (out.result && out.result.ok && out.result.done) {
            const v = { who: 'act', text: out.result.done, id: lid() };
            if (out.undo) undos.set(v.id, out.undo);
            add(v);
            changed = true;
          }
          const fr = { name: call.name, response: out.result };
          if (call.id) fr.id = call.id;
          answers.push({ functionResponse: fr });
        }
        state.contents.push({ role: 'user', parts: answers });
        if (changed) refreshScreen();
        if (round === MAX_ROUNDS - 1) add({ who: 'err', text: 'That took too many steps. Try asking in smaller parts.' });
      }
    } finally {
      busy = false;
      setBusy(null);
      save();
      paint();
      if (changed) refreshScreen();
    }
  }

  function doUndo(id) {
    const fn = undos.get(id);
    const v = state.view.find((x) => x.id === id);
    if (!fn || !v) return;
    fn();
    undos.delete(id);
    v.undone = true;
    // Tell Gemini, so it does not think the change still stands
    state.contents.push({ role: 'user', parts: [{ text: `(The student pressed Undo on: ${v.text})` }] }, { role: 'model', parts: [{ text: 'Noted, that change was undone.' }] });
    save();
    paint(false);
    refreshScreen();
    K.ui.toast('Undone.');
  }

  function answer(id, yes) {
    const c = confirms.get(id);
    const v = state.view.find((x) => x.id === id);
    if (!c || !v) return;
    confirms.delete(id);
    if (yes) {
      const out = K.aiTools.runConfirmed(c);
      v.state = 'done';
      const line = { who: 'act', text: out.text, id: lid() };
      if (out.undo) undos.set(line.id, out.undo);
      state.view.push(line);
      state.contents.push({ role: 'user', parts: [{ text: `(The student confirmed: ${out.text})` }] }, { role: 'model', parts: [{ text: 'Done.' }] });
      refreshScreen();
    } else {
      v.state = 'cancelled';
      state.contents.push({ role: 'user', parts: [{ text: '(The student chose to keep it.)' }] }, { role: 'model', parts: [{ text: 'Kept.' }] });
    }
    save();
    paint();
  }

  // "Ask AI" buttons anywhere (the top bar, the AI Helper screen)
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ai-open]');
    if (!b) return;
    e.preventDefault();
    if (isOpen() && !b.dataset.aiPrompt) close(); else open(b.dataset.aiPrompt || '');
  });

  // Logging out closes the drawer and forgets the conversation in memory
  if (K.store && K.store.logout) {
    const out = K.store.logout;
    K.store.logout = function () { close(); state = null; undos.clear(); confirms.clear(); return out.apply(this, arguments); };
  }

  K.aiChat = { open, close, isOpen, send, _state: () => state, _richText: richText };
})(window.StudyApp);
