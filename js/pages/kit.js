/* =========================================================================
   Deckademy: small building blocks shared by the pages in js/pages/
   (Focus Mode, My Calendar, My Progress, Settings). The pages are drawn as
   HTML strings, like the rest of the app, and wire up their own events.
   ========================================================================= */

window.StudyApp = window.StudyApp || {};
window.StudyApp.pages = window.StudyApp.pages || {};

(function (K) {
  'use strict';

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  // Page title, one line under it and buttons on the right.
  // back: where "Back" goes ('#home' by default; false for none).
  function head(title, lede, actions = '', back = '#home') {
    return `
      <div class="deck-head">
        <div>
          <h1 tabindex="-1">${esc(title)}</h1>
          ${lede ? `<p class="lede">${lede}</p>` : ''}
        </div>
        <div class="actions">
          ${actions}
          ${back ? `<a class="btn btn-ghost" href="${back}">${back === '#admin' ? 'Back to admin' : 'Back to home'}</a>` : ''}
        </div>
      </div>`;
  }

  // <option>s for the subjects in the deck, with "General" first
  function subjectOptions(subjects, selected, general = true) {
    return (general ? `<option value="">General</option>` : '') + subjects.map((s) =>
      `<option value="${esc(s.key)}"${s.key === selected ? ' selected' : ''}>${esc(s.name)}</option>`).join('');
  }

  // A row of pill buttons that behaves like radio buttons
  function seg(name, options, selected, label) {
    return `
      <fieldset class="seg" data-seg="${esc(name)}">
        <legend class="sr-only">${esc(label)}</legend>
        ${options.map((o) => `
          <label class="seg-opt">
            <input type="radio" name="${esc(name)}" value="${esc(o.value)}"${String(o.value) === String(selected) ? ' checked' : ''}>
            <span>${esc(o.label)}</span>
          </label>`).join('')}
      </fieldset>`;
  }

  // A labelled readout: the number large, what it counts underneath
  function stat(label, value, note = '', attrs = '') {
    return `
      <div class="stat" ${attrs}>
        <span class="stat-v">${value}</span>
        <span class="stat-k">${esc(label)}</span>
        ${note ? `<span class="stat-note">${note}</span>` : ''}
      </div>`;
  }

  // On/off switch for Settings
  function toggle(id, on, title, hint) {
    return `
      <div class="set-row">
        <div class="set-row-text">
          <p class="set-row-title" id="t-${esc(id)}">${esc(title)}</p>
          ${hint ? `<p class="hint" id="h-${esc(id)}">${esc(hint)}</p>` : ''}
        </div>
        <button type="button" class="toggle" role="switch" aria-checked="${on}" data-setting="${esc(id)}"
          aria-labelledby="t-${esc(id)}"${hint ? ` aria-describedby="h-${esc(id)}"` : ''}><span class="toggle-knob"></span></button>
      </div>`;
  }

  // Buttons that delete something ask for a second press
  function confirmTwice(btn, armedLabel, run) {
    if (btn.dataset.armed) {
      run();
      return;
    }
    const label = btn.textContent;
    btn.dataset.armed = '1';
    btn.classList.add('is-armed');
    btn.textContent = armedLabel;
    setTimeout(() => {
      if (!document.contains(btn)) return;
      delete btn.dataset.armed;
      btn.classList.remove('is-armed');
      btn.textContent = label;
    }, 4000);
  }

  // Shows error messages under fields marked data-err="name"
  function fieldErrors(form, errors) {
    let first = null;
    form.querySelectorAll('[data-err]').forEach((p) => {
      const name = p.dataset.err;
      const msg = errors[name];
      p.textContent = msg || '';
      p.hidden = !msg;
      form.querySelectorAll(`[name="${name}"]`).forEach((input) => {
        if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      });
      if (msg && !first) first = form.querySelector(`[name="${name}"]`);
    });
    if (first) first.focus();
  }

  // 2026-12-11 -> "11 Dec 2026"
  function niceDay(key, withYear = true) {
    const d = K.track.dayDate(key);
    return d.toLocaleDateString('en-GB', withYear ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' });
  }

  K.kit = { esc, head, subjectOptions, seg, stat, toggle, confirmTwice, fieldErrors, niceDay };
})(window.StudyApp);
