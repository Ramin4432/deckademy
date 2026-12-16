/* =========================================================================
   Deckademy: the notebook (a tab of My Progress)
   Plain pages with an optional subject, saved as you type, kept in
   Deckademy's part of the record. Used to be the My Work screen.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  let openNote = null;
  let flushNote = null;       // saves a notebook page that is still waiting to save

  // Registered before app.js, so it runs before the next screen is drawn
  window.addEventListener('hashchange', () => { if (flushNote) flushNote(); });
  window.addEventListener('pagehide', () => { if (flushNote) flushNote(); });

  // Draws the notebook into panel. redraw() draws it again.
  K.pages.notebook = function (user, panel, redraw) {
    if (flushNote) flushNote();
    flushNote = null;
    notebook(user, panel, redraw);
  };
  K.pages.notebook.flush = () => { if (flushNote) flushNote(); };

  /* ---------- Notebook ---------- */
  function notebook(user, panel, redraw) {
    const ui = K.ui;
    const { esc, subjectOptions, confirmTwice } = K.kit;
    const subjects = ui.selectedSubjects(user.profile);
    const notes = T.notesOf();
    if (!notes.find((n) => n.id === openNote)) openNote = notes[0] ? notes[0].id : null;
    const note = notes.find((n) => n.id === openNote);
    const when = (ts) => new Date(ts).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

    panel.innerHTML = `
      <div class="nb">
        <aside class="nb-side" aria-label="Notebook pages">
          <button type="button" class="btn nb-new" data-new>New page</button>
          ${notes.length ? `
            <ul class="nb-list">
              ${notes.map((n) => `
                <li><button type="button" class="nb-item" aria-current="${n.id === openNote}" data-open="${esc(n.id)}">
                  <span class="nb-item-title">${esc(n.title || 'Untitled page')}</span>
                  <span class="nb-item-meta">${n.subject ? `${esc(ui.subjectName(n.subject))}, ` : ''}${esc(when(n.updated))}</span>
                </button></li>`).join('')}
            </ul>` : ''}
        </aside>
        <section class="panel nb-page">
          ${note ? `
            <label class="sr-only" for="nb-title">Page title</label>
            <input class="nb-title" id="nb-title" maxlength="120" placeholder="Untitled page" value="${esc(note.title)}">
            <div class="nb-bar">
              <label class="nb-subject"><span>Subject</span>
                <select class="f-input" name="subject">${subjectOptions(subjects, note.subject)}</select>
              </label>
              <span class="nb-saved" role="status">Saved</span>
              <button type="button" class="btn btn-small btn-ghost btn-danger" data-del-note>Delete page</button>
            </div>
            <label class="sr-only" for="nb-body">Notes</label>
            <textarea class="nb-body" id="nb-body" maxlength="20000" placeholder="Write anything: formulas to learn, mistakes to avoid, questions for your teacher.">${esc(note.body)}</textarea>` : `
            <div class="empty-panel">
              <p class="empty-title">Your notebook is empty</p>
              <p>Pages save as you type, on this device and in your account. Use them for formulas to learn, mistakes to avoid or questions for your teacher.</p>
            </div>`}
        </section>
      </div>`;

    panel.querySelector('[data-new]').addEventListener('click', () => {
      const n = T.addNote(null);
      openNote = n.id;
      redraw();
      panel.querySelector('#nb-title').focus();
    });
    panel.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
      openNote = b.dataset.open;
      redraw();
      const again = panel.querySelector(`[data-open="${CSS.escape(openNote)}"]`);
      if (again) again.focus({ preventScroll: true });
    }));
    if (!note) return;

    const title = panel.querySelector('#nb-title');
    const body = panel.querySelector('#nb-body');
    const subject = panel.querySelector('.nb-bar select');
    const saved = panel.querySelector('.nb-saved');
    const item = panel.querySelector(`[data-open="${CSS.escape(note.id)}"] .nb-item-title`);
    let timer = 0;
    const saveNow = () => {
      clearTimeout(timer);
      timer = 0;
      T.saveNote(note.id, { title: title.value, body: body.value, subject: subject.value });
      saved.textContent = 'Saved';
    };
    const save = () => {
      clearTimeout(timer);
      saved.textContent = 'Saving';
      timer = setTimeout(saveNow, 350);
    };
    flushNote = () => { if (timer) saveNow(); };
    title.addEventListener('input', () => { if (item) item.textContent = title.value || 'Untitled page'; save(); });
    body.addEventListener('input', save);
    subject.addEventListener('change', save);

    panel.querySelector('[data-del-note]').addEventListener('click', (e) => {
      confirmTwice(e.currentTarget, 'Press again to delete', () => {
        clearTimeout(timer);
        timer = 0;
        T.removeNote(note.id);
        openNote = null;
        redraw();
        ui.toast('Page deleted.');
      });
    });
  }
})(window.StudyApp);
