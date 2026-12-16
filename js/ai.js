/* =========================================================================
   Deckademy: talking to the AI server function
   -------------------------------------------------------------------------
   Every AI request goes to the Supabase Edge Function "ai"
   (supabase/functions/ai/index.ts). That function holds the Gemini key,
   so no key is ever in this browser. Each request carries the
   signed-in account and its password code, which the function checks.

     K.ai.call(task, body)   task 'chat' or 'read' (a paper read, counted on its own); both Gemini
     K.ai.status()           { ready, gemini, error } (checked once a few minutes)
     K.ai.upload(file)       puts a chat attachment in the papers bucket, gives its URL
     K.ai.NOTE               the line shown with every live AI answer
   ========================================================================= */

window.StudyApp = window.StudyApp || {};

(function (K) {
  'use strict';

  const NOTE = 'AI can make mistakes. Check anything important against your notes, the mark scheme or your teacher.';
  const STATUS_MS = 5 * 60 * 1000;
  const cfg = () => window.DECKADEMY_CONFIG || {};
  const endpoint = () => cfg().aiUrl || (K.cloud && K.cloud.url ? `${K.cloud.url}/functions/v1/ai` : '');

  function who() {
    const s = K.store;
    const rec = s && s.record();
    const user = s && s.currentUser();
    if (!rec || !user) return null;
    return { user: user.id, hash: rec.pwHash || '' };
  }

  // Sends one request. Always resolves to { ok, ... } or { ok: false, error, status }.
  async function call(task, body = {}) {
    const me = who();
    if (!me) return { ok: false, error: 'Log in to use the AI.', status: 401 };
    const url = endpoint();
    if (!url) return { ok: false, error: 'The AI is not connected. See the README.', status: 0 };
    if (navigator.onLine === false) return { ok: false, error: 'You are offline. The AI needs the internet.', status: 0 };
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: K.cloud.key },
        body: JSON.stringify(Object.assign({}, body, { task, user: me.user, hash: me.hash }))
      });
    } catch (e) {
      return { ok: false, error: 'Could not reach the AI. Check the internet connection.', status: 0 };
    }
    let out = null;
    try { out = await res.json(); } catch (e) { /* not JSON */ }
    if (res.status === 404) return { ok: false, error: 'The AI server function is not set up yet. See "AI Helper" in the README.', status: 404 };
    if (!out) return { ok: false, error: `The AI server answered with an error (${res.status}).`, status: res.status };
    if (!res.ok || out.ok === false) return Object.assign({ ok: false, error: out.error || out.message || `Error ${res.status}`, status: res.status }, out);
    return out;
  }

  let cached = null;
  let cachedAt = 0;
  let asking = null;
  async function status(force) {
    if (!force && cached && Date.now() - cachedAt < STATUS_MS) return cached;
    if (asking) return asking;
    asking = call('ping').then((r) => {
      cached = r.ok ? { ready: Boolean(r.gemini), gemini: Boolean(r.gemini), models: r.models || {} }
        : { ready: false, gemini: false, error: r.error };
      cachedAt = Date.now();
      asking = null;
      subs.forEach((f) => { try { f(cached); } catch (e) { /* ignore */ } });
      return cached;
    });
    return asking;
  }
  const subs = new Set();
  const onStatus = (f) => { subs.add(f); return () => subs.delete(f); };

  // A file attached in the chat goes to the papers bucket, so the server
  // function can read it and so it can be put on a test without a second upload.
  async function upload(file) {
    const T = K.track;
    const problem = T.fileProblem(file);
    if (problem) return { ok: false, error: problem };
    const me = who();
    if (!me) return { ok: false, error: 'Log in first.' };
    const ext = (String(file.name || '').match(/\.([a-z0-9]{1,5})$/i) || [])[1] || (file.type === 'application/pdf' ? 'pdf' : 'jpg');
    const path = `papers/chat-${me.user}-${Date.now().toString(36)}.${ext.toLowerCase()}`;    // same folder as test papers
    try {
      await K.cloud.uploadFile(path, file);
    } catch (e) {
      return { ok: false, error: 'The file could not be uploaded. Check the internet connection and try again.' };
    }
    const type = file.type || (/\.pdf$/i.test(file.name) ? 'application/pdf' : 'image/jpeg');
    return { ok: true, path, url: K.cloud.fileUrl(path), name: String(file.name || 'file').slice(0, 120), size: file.size, type };
  }

  // Pulls the first JSON object out of a model's text answer
  function jsonFrom(text) {
    if (!text) return null;
    try { return JSON.parse(text); } catch (e) { /* look inside */ }
    const a = text.indexOf('{');
    const b = text.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    try { return JSON.parse(text.slice(a, b + 1)); } catch (e) { return null; }
  }
  const textOf = (content) => ((content && content.parts) || []).filter((p) => typeof p.text === 'string' && !p.thought).map((p) => p.text).join('').trim();

  K.ai = { NOTE, call, status, onStatus, upload, jsonFrom, textOf, endpoint };
})(window.StudyApp);
