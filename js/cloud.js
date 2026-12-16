/* =========================================================================
   Deckademy: sync with the AS Progress database (Supabase)
   -------------------------------------------------------------------------
   Deckademy and AS Progress share one Supabase table, app_storage, with one
   row per key. A person's whole record is the row "u:<id>"; the list of
   accounts is the row "roster". Deckademy reads and writes the same rows, so
   sessions, the running timer and tests are the same in both apps.
   Deckademy keeps its own extra data (deck, quiz scores, ticked topics,
   notebook, settings) inside the record, under "deck". AS Progress keeps
   fields it does not know, so nothing is lost either way.

   How a change travels:
     1. It is saved on this device at once (localStorage), so the app works
        offline and never waits for the network.
     2. Shortly after, the row is read from Supabase and merged before it is
        written back. The merge compares three copies: the last copy this
        device saw from the server, this device's copy, and the server's
        copy now. Only what this device changed is applied, so a session
        logged in AS Progress in the meantime is kept.
     3. If the network is down, the change waits and is retried every 15
        seconds and whenever the browser comes back online.
   Changes made elsewhere arrive over Supabase Realtime within a second.
   ========================================================================= */

window.StudyApp = window.StudyApp || {};

(function (K) {
  'use strict';

  // Same project and key as AS Progress (app.js, "SUPABASE CONFIGURATION")
  const SUPABASE_URL = 'https://imfckpsdajbuhqtjmlbr.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_wDL_5oEFnop4UMsTID1bzg_vejF5oOk';
  const TABLE = 'app_storage';
  const CACHE_PREFIX = 'deckademy.cloud.v2:';   // one localStorage item per row
  const OLD_CACHE_KEY = 'deckademy.cloud.v1';    // the earlier single item, moved across once
  const RETRY_MS = 15000;
  const LISTS = ['sessions', 'tests', 'subjects', 'feed', 'praise'];

  let client = null;
  try {
    if (window.supabase && window.supabase.createClient) {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    }
  } catch (e) {
    client = null;
  }

  const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

  // Postgres (jsonb) hands rows back with their keys in its own order, so two
  // copies of the same record can differ as text. Comparing them as text made
  // every save look like news from the server and redrew the page for nothing.
  // stable() writes keys in sorted order, so equal content compares equal.
  function stable(v) {
    if (v === null || typeof v !== 'object') return v === undefined ? 'null' : JSON.stringify(v);
    if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
    // a field set to null counts the same as a field left out
    return `{${Object.keys(v).filter((k) => v[k] !== undefined && v[k] !== null).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}`;
  }
  const same = (a, b) => a === b || stable(a) === stable(b);

  // Goes up whenever any row held here changes; lets readers reuse their work
  let revision = 0;
  const bump = () => { revision++; };

  /* ---------- The copy on this device ----------
     rows[key] = { value, base, dirty }
       value  this device's copy
       base   the last copy seen from the server (what value was built on)
       dirty  value has changes not yet on the server */
  let rows = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(CACHE_PREFIX)) rows[k.slice(CACHE_PREFIX.length)] = JSON.parse(localStorage.getItem(k));
    }
    const old = JSON.parse(localStorage.getItem(OLD_CACHE_KEY) || 'null');
    if (old) {
      Object.keys(old).forEach((k) => { if (!rows[k]) { rows[k] = old[k]; localStorage.setItem(CACHE_PREFIX + k, JSON.stringify(old[k])); } });
      localStorage.removeItem(OLD_CACHE_KEY);
    }
  } catch (e) { /* storage blocked: work from memory */ }

  // Saves one row's copy. (Writing every row on every change grew slow once
  // the board's records were held here too.)
  function persist(key) {
    bump();
    try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(rows[key])); } catch (e) { /* full or blocked: the copy in memory still works */ }
  }

  /* ---------- Who wants to hear about changes ---------- */
  const listeners = new Set();
  const emit = (key, origin) => listeners.forEach((f) => { try { f(key, origin); } catch (e) { console.error(e); } });
  const on = (f) => { listeners.add(f); return () => listeners.delete(f); };

  let online = true;
  let lastError = '';
  const statusSubs = new Set();
  function state() {
    return { configured: Boolean(client), online, pending: Object.values(rows).filter((r) => r.dirty).length, error: lastError };
  }
  function announce() {
    const s = state();
    statusSubs.forEach((f) => { try { f(s); } catch (e) { /* ignore */ } });
  }
  function setOnline(yes, err) {
    online = yes;
    lastError = yes ? '' : String((err && err.message) || err || 'Offline');
    announce();
  }

  /* ---------- Server calls ---------- */
  async function read(key) {
    if (!client) throw new Error('Supabase is not loaded');
    const { data, error } = await client.from(TABLE).select('value').eq('key', key).maybeSingle();
    if (error) throw error;
    if (!data || data.value == null) return null;
    return typeof data.value === 'string' ? JSON.parse(data.value) : data.value;
  }

  const lastWrite = {};
  async function write(key, value) {
    if (!client) throw new Error('Supabase is not loaded');
    lastWrite[key] = stable(value);
    const { error } = await client.from(TABLE).upsert({ key, value });
    if (error) throw error;
  }

  /* ---------- Merging ---------- */
  // Items are matched by id; one without an id is matched by its content
  const idOf = (x) => (x && typeof x === 'object' ? x.id || `~${stable(x)}` : `~${stable(x)}`);

  // Lists of things with ids (sessions, tests, subjects): this device's list,
  // with what it changed or deleted, plus what was added elsewhere meanwhile.
  // Additions from elsewhere go first (new sessions and tests are added at the
  // top in both apps) except for subjects, which keep their order and grow at the end.
  function mergeList(base, mine, server, field) {
    const bm = new Map(base.map((x) => [idOf(x), x]));
    const mm = new Map(mine.map((x) => [idOf(x), x]));
    const sm = new Map(server.map((x) => [idOf(x), x]));
    const out = [];
    mine.forEach((x) => {
      const id = idOf(x);
      const b = bm.get(id);
      const sv = sm.get(id);
      if (b && !sv) return;                                  // deleted elsewhere, untouched here
      out.push(sv && b && same(x, b) ? sv : x);              // unchanged here: the server's copy
    });
    const elsewhere = server.filter((x) => !mm.has(idOf(x)) && !bm.has(idOf(x)));
    return field === 'subjects' ? out.concat(elsewhere) : elsewhere.concat(out);
  }

  // A record: fields this device did not touch come from the server
  function merge(base, mine, server) {
    if (server == null) return mine;
    if (mine == null) return server;
    if (Array.isArray(mine) || Array.isArray(server)) {
      return mergeList(Array.isArray(base) ? base : [], Array.isArray(mine) ? mine : [], Array.isArray(server) ? server : [], 'subjects');
    }
    const b = base && typeof base === 'object' ? base : null;
    const out = Object.assign({}, server);
    new Set(Object.keys(mine).concat(b ? Object.keys(b) : [])).forEach((f) => {
      if (b && same(b[f], mine[f])) return;                  // untouched here
      if (LISTS.includes(f) && Array.isArray(mine[f])) {
        out[f] = mergeList(b && Array.isArray(b[f]) ? b[f] : [], mine[f], Array.isArray(server[f]) ? server[f] : [], f);
      } else if (f === 'awards') {
        out[f] = Array.from(new Set([].concat(server.awards || [], mine.awards || [])));
      } else if (f === 'deck' && plain(mine.deck) && plain(server.deck)) {
        out.deck = mergeDeck(b && plain(b.deck) ? b.deck : {}, mine.deck, server.deck);
      } else if (!(f in mine)) {
        delete out[f];
      } else {
        out[f] = mine[f];
      }
    });
    return out;
  }

  // Deckademy's part, one level down, so two devices of the same student can
  // add tasks, notebook pages or notes at once and keep both
  const plain = (v) => v != null && typeof v === 'object' && !Array.isArray(v);
  const DECK_LISTS = ['notes', 'tasks'];
  const DECK_MAPS = ['scores', 'ticks', 'days', 'study', 'settings', 'reads'];
  function mergeDeck(base, mine, server) {
    const out = Object.assign({}, server);
    new Set(Object.keys(mine).concat(Object.keys(base))).forEach((f) => {
      if (same(base[f], mine[f])) return;
      if (DECK_LISTS.includes(f) && Array.isArray(mine[f])) {
        out[f] = mergeList(Array.isArray(base[f]) ? base[f] : [], mine[f], Array.isArray(server[f]) ? server[f] : [], 'subjects');
      } else if (DECK_MAPS.includes(f) && plain(mine[f]) && plain(server[f])) {
        // key by key: this device's changes over the server's copy
        const bm = plain(base[f]) ? base[f] : {};
        const o = Object.assign({}, server[f]);
        new Set(Object.keys(mine[f]).concat(Object.keys(bm))).forEach((k) => {
          if (same(bm[k], mine[f][k])) return;
          if (!(k in mine[f])) delete o[k]; else o[k] = mine[f][k];
        });
        out[f] = o;
      } else if (!(f in mine)) {
        delete out[f];
      } else {
        out[f] = mine[f];
      }
    });
    return out;
  }

  /* ---------- Sending changes ---------- */
  const timers = {};
  const busy = {};
  function schedule(key, wait) {
    clearTimeout(timers[key]);
    timers[key] = setTimeout(() => push(key), wait == null ? 600 : wait);
  }

  async function push(key) {
    const r = rows[key];
    if (!r || !r.dirty || !client) return;
    if (busy[key]) { busy[key].again = true; return; }
    const job = busy[key] = { again: false };
    const mine = r.value;
    try {
      const server = await read(key);
      const merged = merge(r.base, mine, server);
      await write(key, merged);
      setOnline(true);
      const cur = rows[key];
      if (cur.value === mine) {
        cur.value = merged;
        cur.base = clone(merged);
        cur.dirty = false;
        if (!same(merged, mine)) emit(key, 'merge');         // the server had news
      } else {
        cur.value = merge(mine, cur.value, merged);          // edits made while this was sending
        cur.base = clone(merged);
        job.again = true;
      }
      persist(key);
    } catch (e) {
      setOnline(false, e);
    } finally {
      delete busy[key];
      if (job.again) schedule(key, 50);
      announce();
    }
  }

  function flushAll() {
    Object.keys(rows).forEach((k) => { if (rows[k].dirty) push(k); });
  }
  setInterval(() => { if (state().pending) flushAll(); }, RETRY_MS);
  window.addEventListener('online', flushAll);

  /* ---------- Reading ---------- */
  function get(key) {
    const r = rows[key];
    return r ? clone(r.value) : null;
  }

  // The value held here, without a copy. Read only: never change what it returns.
  function peek(key) {
    const r = rows[key];
    return r ? r.value : null;
  }

  // A local change: saved here now, sent soon
  function put(key, value) {
    const r = rows[key] || (rows[key] = { value: null, base: null, dirty: false });
    r.value = clone(value);
    r.dirty = true;
    persist(key);
    schedule(key);
    announce();
  }

  // Takes a copy fresh from the server as the starting point (after a login)
  function adopt(key, value) {
    const r = rows[key];
    if (r && r.dirty) {
      const v = merge(r.base, r.value, value);
      r.base = clone(value);
      r.value = v;
      schedule(key, 0);
    }
    else rows[key] = { value: clone(value), base: clone(value), dirty: false };
    persist(key);
  }

  // Fetches a row and folds it in. Resolves to the value now held here.
  async function pull(key) {
    if (!client) return get(key);
    try {
      const server = await read(key);
      setOnline(true);
      const r = rows[key];
      if (r && r.dirty) { schedule(key, 0); return get(key); }
      const changed = !r || !same(r.value, server);
      rows[key] = { value: server, base: clone(server), dirty: false };
      persist(key);
      if (changed) emit(key, 'pull');
      return clone(server);
    } catch (e) {
      setOnline(false, e);
      return get(key);
    }
  }

  // Writes a brand new row straight away (registering)
  async function create(key, value) {
    await write(key, value);
    rows[key] = { value: clone(value), base: clone(value), dirty: false };
    persist(key);
    setOnline(true);
  }

  // Read, change and write back the shared roster row in one go
  async function updateRoster(change) {
    const current = (await read('roster')) || [];
    const next = change(Array.isArray(current) ? current : []);
    await write('roster', next);
    return next;
  }

  /* ---------- Live changes from AS Progress and other devices ---------- */
  const watched = new Set();
  let channel = null;
  function watch(key) {
    watched.add(key);
    if (channel || !client || !client.channel) return;
    try {
      channel = client.channel('deckademy-app-storage')
        .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, (payload) => {
          const row = payload && payload.new;
          if (!row || !row.key || !watched.has(row.key)) return;
          let v = row.value;
          if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { return; } }
          if (v == null || lastWrite[row.key] === stable(v)) return;           // our own write coming back
          const r = rows[row.key];
          if (r && r.dirty) { schedule(row.key, 0); return; }                  // our change goes up merged with it
          if (r && same(r.value, v)) return;                                   // nothing new
          rows[row.key] = { value: v, base: clone(v), dirty: false };
          persist(row.key);
          emit(row.key, 'live');
        })
        .subscribe();
    } catch (e) {
      channel = null;
    }
  }
  function unwatch(key) { watched.delete(key); }

  /* ---------- Files: the AS Progress "pdfs" bucket ----------
     Papers attached to tests, the same bucket AS Progress uses. It is public,
     so a file opens from a plain address. */
  const BUCKET = 'pdfs';
  function fileUrl(path) {
    if (client && client.storage && client.storage.from) {
      try {
        const { data } = client.storage.from(BUCKET).getPublicUrl(path);
        if (data && data.publicUrl) return data.publicUrl;
      } catch (e) { /* build it by hand below */ }
    }
    return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${String(path).split('/').map(encodeURIComponent).join('/')}`;
  }
  async function uploadFile(path, file) {
    if (!client || !client.storage) throw new Error('Supabase is not loaded');
    const { error } = await client.storage.from(BUCKET).upload(path, file, {
      upsert: true, contentType: file.type || 'application/octet-stream', cacheControl: '3600'
    });
    if (error) { setOnline(Boolean(error.statusCode), error); throw error; }
    setOnline(true);
  }
  async function removeFile(path) {
    if (!client || !client.storage || !path) return;
    try { await client.storage.from(BUCKET).remove([path]); } catch (e) { /* a leftover file does no harm */ }
  }

  K.cloud = {
    configured: () => Boolean(client),
    get, peek, put, pull, adopt, create, read, updateRoster, push, flushAll,
    revision: () => revision, same,
    watch, unwatch, on, state, onStatus: (f) => { statusSubs.add(f); return () => statusSubs.delete(f); },
    fileUrl, uploadFile, removeFile, merge,
    url: SUPABASE_URL, key: SUPABASE_KEY      // for the AI server function (js/ai.js)
  };
})(window.StudyApp);
