/* =========================================================================
   Deckademy: the paper viewer
   -------------------------------------------------------------------------
   Opens the file attached to a test inside the app, over the page:
     PDF     in the browser's own PDF viewer where it has one; otherwise each
             page is drawn by pdf.js (js/vendor/pdfjs, loaded the first time
             it is needed), which works on phones too.
     Photo   shown as a picture.
   "Swap file" puts a different PDF or photo on the test (AS Progress shows
   the new one too). The file lives in the AS Progress "pdfs" bucket.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ACCEPT = 'application/pdf,.pdf,image/png,image/jpeg,image/webp,image/gif,.png,.jpg,.jpeg,.webp,.gif';
  const PDFJS = 'js/vendor/pdfjs/pdf.min.js';
  const PDFJS_WORKER = 'js/vendor/pdfjs/pdf.worker.min.js';
  const MAX_PAGES = 80;

  let root = null;
  let st = null;            // { testId, title, canSwap, opener, onChange, job }

  /* ---------- Open and close ---------- */
  // opts: { testId, canSwap, opener, onChange }
  function open(opts) {
    const test = find(opts.testId);
    if (!test) return;
    if (root) close(true);
    st = Object.assign({ job: 0 }, opts);
    root = document.createElement('div');
    root.className = 'paper';
    root.innerHTML = `
      <div class="paper-backdrop" data-paper-close></div>
      <section class="paper-panel" role="dialog" aria-modal="true" aria-labelledby="paper-title">
        <header class="paper-head">
          <div class="paper-titles">
            <h2 id="paper-title" tabindex="-1"></h2>
            <p class="paper-file" data-paper="file"></p>
          </div>
          <div class="paper-acts" data-paper="acts"></div>
          <button type="button" class="study-x" data-paper-close aria-label="Close the paper">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </header>
        <p class="f-err paper-err" role="alert" data-paper="err" hidden></p>
        <div class="paper-view" data-paper="view"></div>
        <input type="file" accept="${ACCEPT}" data-paper="input" hidden>
      </section>`;
    document.body.appendChild(root);
    document.body.classList.add('has-study');
    Array.from(document.body.children).forEach((el) => {
      if (el !== root && el.tagName !== 'SCRIPT') { el.dataset.paperInert = el.inert ? 'keep' : 'set'; el.inert = true; }
    });
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    root.querySelector('[data-paper="input"]').addEventListener('change', onFile);
    show(test);
    requestAnimationFrame(() => { if (root) root.querySelector('#paper-title').focus({ preventScroll: true }); });
  }

  function close(silent) {
    if (!root) return;
    const { testId } = st;
    const opener = st.opener && document.contains(st.opener) ? st.opener
      : document.querySelector(`[data-paper-open="${CSS.escape(testId)}"]`);
    st.job++;                                  // stops a pdf.js drawing still going
    root.remove();
    root = null;
    st = null;
    document.body.classList.remove('has-study');
    Array.from(document.body.children).forEach((el) => {
      if (el.dataset.paperInert === 'set') el.inert = false;
      delete el.dataset.paperInert;
    });
    if (!silent && opener) opener.focus({ preventScroll: true });
  }

  const find = (id) => T.testsOf().find((t) => t.id === id) || null;

  /* ---------- Drawing ---------- */
  function show(test) {
    st.title = T.testTitle(test);
    root.querySelector('#paper-title').textContent = st.title;
    const url = T.paperUrl(test);
    const file = test.pdf || null;
    root.querySelector('[data-paper="file"]').textContent = file ? `${file.name || 'Paper'}${file.size ? `, ${size(file.size)}` : ''}` : 'No paper attached yet';
    root.querySelector('[data-paper="acts"]').innerHTML = `
      ${st.canSwap ? `<button type="button" class="btn btn-small" data-paper-act="swap">${file ? 'Swap file' : 'Attach a paper'}</button>` : ''}
      ${url ? `<a class="btn btn-small btn-ghost" href="${esc(url)}" target="_blank" rel="noopener">Open in a new tab</a>
      <a class="btn btn-small btn-ghost" href="${esc(url)}" download="${esc((file && file.name) || 'paper.pdf')}">Download</a>` : ''}`;
    const view = root.querySelector('[data-paper="view"]');
    const job = ++st.job;
    if (!url) {
      view.innerHTML = `<div class="paper-empty"><p>No paper is attached to this test.</p>${st.canSwap ? '<p>Attach a PDF or a photo of the paper, up to 15 MB.</p>' : ''}</div>`;
      return;
    }
    const image = T.isImageType(file && file.type) || /\.(png|jpe?g|webp|gif)$/i.test((file && file.name) || '');
    if (image) {
      view.innerHTML = `<img class="paper-img" src="${esc(url)}" alt="${esc(st.title)}">`;
      return;
    }
    if (navigator.pdfViewerEnabled) {
      view.innerHTML = `<iframe class="paper-frame" src="${esc(url)}#view=FitH" title="${esc(st.title)}"></iframe>`;
      return;
    }
    view.innerHTML = '<p class="paper-wait" role="status">Loading the paper…</p>';
    drawPdf(url, view, job);
  }

  function size(bytes) {
    return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  // pdf.js, loaded the first time a browser without a PDF viewer opens a paper
  let pdfjs = null;
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Could not load ${src}`));
      document.head.appendChild(s);
    });
  }
  function loadPdfjs() {
    if (!pdfjs) {
      pdfjs = loadScript(PDFJS).then(async () => {
        const lib = window.pdfjsLib;
        // Opened from a file there is no worker thread, so the drawing runs on the page itself
        if (location.protocol === 'file:') await loadScript(PDFJS_WORKER);
        lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        return lib;
      }).catch((e) => { pdfjs = null; throw e; });
    }
    return pdfjs;
  }

  async function drawPdf(url, view, job) {
    const stale = () => !st || st.job !== job;
    try {
      const lib = await loadPdfjs();
      if (stale()) return;
      const doc = await lib.getDocument({ url, isEvalSupported: false }).promise;
      if (stale()) { doc.destroy(); return; }
      view.innerHTML = '';
      const pages = Math.min(doc.numPages, MAX_PAGES);
      const width = Math.max(280, view.clientWidth - 8);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      for (let n = 1; n <= pages; n++) {
        const page = await doc.getPage(n);
        if (stale()) { doc.destroy(); return; }
        const base = page.getViewport({ scale: 1 });
        const vp = page.getViewport({ scale: (width / base.width) * ratio });
        const canvas = document.createElement('canvas');
        canvas.className = 'paper-page';
        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        canvas.style.width = `${Math.floor(vp.width / ratio)}px`;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', `Page ${n} of ${doc.numPages}`);
        view.appendChild(canvas);
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      }
      if (doc.numPages > pages) view.insertAdjacentHTML('beforeend', `<p class="paper-wait">Showing the first ${pages} of ${doc.numPages} pages. Open it in a new tab for the rest.</p>`);
    } catch (e) {
      if (stale()) return;
      view.innerHTML = `<div class="paper-empty"><p>The paper could not be shown here.</p><p>Check the internet connection, or open it in a new tab.</p></div>`;
    }
  }

  /* ---------- Swapping the file ---------- */
  async function onFile(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file || !st) return;
    const err = root.querySelector('[data-paper="err"]');
    const problem = T.fileProblem(file);
    if (problem) { err.textContent = problem; err.hidden = false; return; }
    err.hidden = true;
    const btn = root.querySelector('[data-paper-act="swap"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Uploading…'; }
    const id = st.testId;
    const res = await T.attachPaper(id, file);
    if (!root || !st || st.testId !== id) return;
    if (!res.ok) {
      err.textContent = res.error;
      err.hidden = false;
      if (btn) { btn.disabled = false; btn.textContent = 'Swap file'; }
      return;
    }
    if (st.onChange) st.onChange();
    const test = find(id);
    if (test) show(test);
    const again = root.querySelector('[data-paper-act="swap"]');
    if (again) again.focus({ preventScroll: true });
    if (K.ui) K.ui.toast('Paper saved. AS Progress shows the new one too.');
  }

  /* ---------- Events ---------- */
  function onClick(e) {
    if (e.target.closest('[data-paper-close]')) return close();
    const act = e.target.closest('[data-paper-act]');
    if (act && act.dataset.paperAct === 'swap') root.querySelector('[data-paper="input"]').click();
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const list = Array.from(root.querySelectorAll('button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  K.paper = { open, close, isOpen: () => Boolean(root) };
})(window.StudyApp);
