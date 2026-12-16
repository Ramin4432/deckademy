/* =========================================================================
   Deckademy: music while you study (YouTube or Spotify)
   -------------------------------------------------------------------------
   The student pastes a link on the Music card in Focus Mode: a YouTube
   playlist or video, or a Spotify playlist, album, song, podcast or artist.
   The links are saved in Deckademy's part of the record (deck.settings.music)
   so every device has them. There is nothing to connect: no account, key or
   sign-in, and no setup for the site owner.

   The player sits in its own corner (bottom left), outside the screens, so
   the music carries on while the student moves between pages. Screens never
   redraw it; only its title and buttons change.

   YouTube   Google's IFrame Player API, playing from youtube-nocookie.com
             (no tracking cookies until the student presses play). Deckademy
             can play, pause and skip it, so it follows the timer: pausing or
             stopping the timer pauses the music, and resuming or starting it
             plays the music again (switch on the Music card). YouTube must
             know which site the player is on, so it only plays from a web
             address (localhost or the site), not from index.html opened as a
             file. YouTube's rules want the video visible, so the player stays
             on screen. Videos whose owners block other sites are skipped.
   Spotify   Spotify's own player. Whole songs only when the student is signed
             in to Spotify in this browser on a computer; otherwise 30 second
             previews. Deckademy cannot control it, so it does not follow the
             timer. Private Spotify playlists cannot play here.

   Saved links come from the shared database, so each one is checked before
   any player address is built from it.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const MAX = 12;
  const YT_HOST = 'https://www.youtube-nocookie.com';
  const YT_API = 'https://www.youtube.com/iframe_api';
  const SOURCE = { youtube: 'YouTube', spotify: 'Spotify' };
  const TYPES = {
    youtube: { playlist: 'Playlist', video: 'Video' },
    spotify: { playlist: 'Playlist', album: 'Album', track: 'Song', episode: 'Podcast episode', show: 'Podcast', artist: 'Artist' }
  };
  const SKIP_LIMIT = 5;                 // videos in a row that will not play before giving up
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fileMode = () => !/^https?:$/.test(location.protocol);
  const FILE_NOTE = 'YouTube only plays when Deckademy is opened from a web address, such as http://localhost:8080 or your site, not from the file.';

  /* ---------- Reading a pasted link ---------- */
  const isVideo = (v) => /^[A-Za-z0-9_-]{11}$/.test(v || '');
  const isList = (v) => /^[A-Za-z0-9_-]{10,80}$/.test(v || '');
  const isSpotifyId = (v) => /^[A-Za-z0-9]{22}$/.test(v || '');

  function parse(raw) {
    const s = String(raw || '').trim();
    if (!s) return { error: 'Paste a YouTube or Spotify link.' };
    const uri = s.match(/^spotify:(playlist|album|track|episode|show|artist):([A-Za-z0-9]{22})$/i);
    if (uri) return { src: 'spotify', type: uri[1].toLowerCase(), ref: uri[2] };
    let u;
    try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) ? s : `https://${s}`); } catch (e) { return { error: 'That does not look like a link. Copy it again from YouTube or Spotify.' }; }
    if (!/^https?:$/.test(u.protocol)) return { error: 'That does not look like a link. Copy it again from YouTube or Spotify.' };
    const host = u.hostname.toLowerCase().replace(/^(www|m)\./, '');
    const parts = u.pathname.split('/').filter(Boolean);

    if (host === 'open.spotify.com' || host === 'play.spotify.com') {
      const i = parts.findIndex((p) => Object.prototype.hasOwnProperty.call(TYPES.spotify, p));
      if (i < 0 || !isSpotifyId(parts[i + 1])) return { error: 'That Spotify link has no playlist, album or song in it.' };
      return { src: 'spotify', type: parts[i], ref: parts[i + 1] };
    }
    if (host === 'spotify.link' || host === 'spoti.fi') {
      return { error: 'That is a short Spotify link. Open it, then copy the full open.spotify.com address, or use Share, Copy link in Spotify on a computer.' };
    }
    if (['youtube.com', 'music.youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) {
      let v = u.searchParams.get('v');
      if (host === 'youtu.be') v = parts[0];
      else if (['embed', 'shorts', 'live', 'v'].includes(parts[0])) v = parts[1];
      const list = u.searchParams.get('list');
      if (list === 'WL' || list === 'LL' || list === 'LM') return { error: 'That is your private Watch later or Liked list. Make a public or unlisted playlist and paste its link instead.' };
      if (isList(list)) return { src: 'youtube', type: 'playlist', ref: list, start: isVideo(v) ? v : '' };
      if (isVideo(v)) return { src: 'youtube', type: 'video', ref: v };
      return { error: 'That YouTube link has no video or playlist in it.' };
    }
    return { error: 'Deckademy plays YouTube and Spotify links only.' };
  }

  /* ---------- Saved links (deck.settings.music) ---------- */
  function valid(l) {
    if (!l || typeof l.id !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(l.id) || typeof l.name !== 'string') return false;
    if (l.src === 'youtube') {
      if (l.type === 'playlist') return isList(l.ref) && (!l.start || isVideo(l.start));
      return l.type === 'video' && isVideo(l.ref);
    }
    return l.src === 'spotify' && Object.prototype.hasOwnProperty.call(TYPES.spotify, l.type) && isSpotifyId(l.ref);
  }
  function data() {
    const m = T.settings().music;
    return {
      links: m && Array.isArray(m.links) ? m.links.filter(valid).slice(0, MAX) : [],
      followTimer: !(m && m.followTimer === false)
    };
  }
  const save = (d) => T.setSetting('music', { links: d.links, followTimer: d.followTimer });
  const typeName = (l) => TYPES[l.src][l.type];

  function add(raw, name) {
    const p = parse(raw);
    if (p.error) return { error: p.error };
    const d = data();
    const same = d.links.find((l) => l.src === p.src && l.type === p.type && l.ref === p.ref && (l.start || '') === (p.start || ''));
    if (same) return { error: `That link is already saved, as ${same.name}.`, id: same.id };
    if (d.links.length >= MAX) return { error: `You can keep up to ${MAX} links. Remove one first.` };
    let label = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!label) {
      const base = `${SOURCE[p.src]} ${typeName(p).toLowerCase()}`;
      const n = d.links.filter((l) => l.name === base || l.name.startsWith(`${base} `)).length;
      label = n ? `${base} ${n + 1}` : base;
    }
    const link = Object.assign({ id: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, name: label, at: Date.now() }, p);
    if (!link.start) delete link.start;
    d.links.push(link);
    save(d);
    tell();
    return { ok: true, link };
  }
  function remove(id) {
    const d = data();
    d.links = d.links.filter((l) => l.id !== id);
    save(d);
    if (now && now.link.id === id) close();
    tell();
  }
  function setFollow(on) {
    const d = data();
    d.followTimer = Boolean(on);
    save(d);
    tell();
  }

  /* ---------- The player in the corner ---------- */
  let now = null;        // { link, gen, state, title, message, player (YouTube), byTimer, skips }
  let gen = 0;
  let dock = null;
  const subs = new Set();
  function tell() { subs.forEach((f) => { try { f(); } catch (e) { /* a card that has gone */ } }); }

  const ICON = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 19 9 12l9-7v14zM6 5v14"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 19 9-7-9-7v14zM18 5v14"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };
  const sounding = () => Boolean(now && (now.state === 'playing' || now.state === 'buffering'));

  function dockEl() {
    if (dock) return dock;
    dock = document.getElementById('music-dock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'music-dock';
      document.body.appendChild(dock);
    }
    dock.className = 'mdock';
    dock.hidden = true;
    dock.setAttribute('role', 'region');
    dock.setAttribute('aria-label', 'Music player');
    dock.innerHTML = '<div class="mdock-head" data-mdock-head></div><div class="mdock-frame" data-mdock-frame></div>';
    dock.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mdock]');
      if (!b) return;
      const act = b.dataset.mdock;
      if (act === 'toggle') toggle();
      else if (act === 'next') skip(1);
      else if (act === 'prev') skip(-1);
      else if (act === 'close') close();
    });
    return dock;
  }

  function headHTML() {
    if (!now) return '';
    const l = now.link;
    const yt = l.src === 'youtube';
    const list = yt && l.type === 'playlist';
    const title = now.title || l.name;
    const on = sounding() || (yt && now.state === 'loading');
    return `
      <span class="mdock-src" data-src="${l.src}">${SOURCE[l.src]}</span>
      <p class="mdock-title" title="${esc(title)}">${esc(title)}</p>
      <div class="mdock-acts">
        ${list ? `<button type="button" class="dock-icon" data-mdock="prev" aria-label="Previous video">${ICON.prev}</button>` : ''}
        ${yt ? `<button type="button" class="dock-icon" data-mdock="toggle" aria-label="${on ? 'Pause the music' : 'Play the music'}">${on ? ICON.pause : ICON.play}</button>` : ''}
        ${list ? `<button type="button" class="dock-icon" data-mdock="next" aria-label="Next video">${ICON.next}</button>` : ''}
        <button type="button" class="dock-icon" data-mdock="close" aria-label="Stop the music and close the player">${ICON.close}</button>
      </div>
      ${now.message ? `<p class="mdock-msg" role="status">${esc(now.message)}</p>` : ''}`;
  }
  function paintHead() {
    if (!dock) return;
    const head = dock.querySelector('[data-mdock-head]');
    const html = headHTML();
    if (head.__html === html) return;
    const had = head.contains(document.activeElement) && document.activeElement.dataset.mdock;
    head.__html = html;
    head.innerHTML = html;
    if (had) {
      const back = head.querySelector(`[data-mdock="${had}"]`);
      if (back) back.focus({ preventScroll: true });
    }
  }
  function changed() { paintHead(); tell(); }

  // Plays a saved link. The same link again just carries on.
  function play(id) {
    const link = data().links.find((l) => l.id === id) || (now && now.link.id === id ? now.link : null);
    if (!link) return { error: 'That link is not saved any more.' };
    if (now && now.link.id === id) { resume(); return { ok: true }; }
    if (link.src === 'youtube' && fileMode()) return { error: FILE_NOTE };
    close(true);
    gen += 1;
    now = { link, gen, state: 'loading', title: '', message: '', player: null, byTimer: false, skips: 0 };
    const d = dockEl();
    d.dataset.src = link.src;
    d.dataset.type = link.type;
    d.hidden = false;
    const frame = d.querySelector('[data-mdock-frame]');
    frame.innerHTML = '<div data-mdock-slot></div>';
    if (link.src === 'spotify') {
      const f = document.createElement('iframe');
      f.src = `https://open.spotify.com/embed/${link.type}/${link.ref}?utm_source=generator&theme=0`;
      f.title = `Spotify player: ${link.name}`;
      f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      f.loading = 'lazy';
      frame.replaceChildren(f);
      now.state = 'ready';
    } else {
      startYouTube(link, gen);
    }
    changed();
    return { ok: true };
  }

  let apiLoading = null;
  function youTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (apiLoading) return apiLoading;
    apiLoading = new Promise((resolve, reject) => {
      const before = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof before === 'function') { try { before(); } catch (e) { /* not ours */ } }
        resolve(window.YT);
      };
      const s = document.createElement('script');
      s.src = YT_API;
      s.async = true;
      s.onerror = () => { apiLoading = null; reject(new Error('YouTube could not load. Check the internet connection.')); };
      document.head.appendChild(s);
    });
    return apiLoading;
  }

  const YT_STATE = { '-1': 'ready', 0: 'ended', 1: 'playing', 2: 'paused', 3: 'buffering', 5: 'ready' };
  const YT_ERROR = {
    2: 'YouTube did not accept that link.',
    5: 'This browser cannot play that video.',
    100: 'That video is private or was removed.',
    101: 'The owner of that video does not let it play on other sites.',
    150: 'The owner of that video does not let it play on other sites.',
    153: FILE_NOTE
  };

  function startYouTube(link, g) {
    youTubeApi().then((YT) => {
      if (!now || now.gen !== g) return;
      const slot = dock.querySelector('[data-mdock-slot]');
      const vars = { playsinline: 1, rel: 0, autoplay: 1, origin: location.origin };
      const opts = { host: YT_HOST, width: '100%', height: '100%', playerVars: vars, events: {} };
      if (link.type === 'playlist') {
        vars.listType = 'playlist';
        vars.list = link.ref;
        if (link.start) opts.videoId = link.start;
      } else {
        opts.videoId = link.ref;
      }
      const mine = () => now && now.gen === g;
      opts.events.onReady = (e) => {
        if (!mine()) return;
        try { e.target.playVideo(); } catch (err) { /* the player shows its own play button */ }
      };
      opts.events.onStateChange = (e) => {
        if (!mine()) return;
        now.state = YT_STATE[e.data] || now.state;
        if (now.state === 'playing') {
          now.skips = 0;
          now.message = '';
          if (!timerHolding()) now.byTimer = false;      // pressed play in the player itself
          try { const v = e.target.getVideoData && e.target.getVideoData(); if (v && v.title) now.title = v.title; } catch (err) { /* no title */ }
        }
        changed();
      };
      opts.events.onError = (e) => {
        if (!mine()) return;
        const code = Number(e.data);
        if (link.type === 'playlist' && [100, 101, 150].includes(code) && now.skips < SKIP_LIMIT) {
          now.skips += 1;
          now.message = 'Skipped a video that cannot play here.';
          changed();
          try { e.target.nextVideo(); } catch (err) { /* stays on it */ }
          return;
        }
        now.state = 'error';
        now.message = now.skips >= SKIP_LIMIT ? 'Several videos in a row would not play here, so it stopped.' : (YT_ERROR[code] || 'YouTube could not play that.');
        changed();
      };
      now.player = new YT.Player(slot, opts);
    }, (err) => {
      if (!now || now.gen !== g) return;
      now.state = 'error';
      now.message = err.message;
      changed();
    });
  }

  function call(fn) {
    if (!now || !now.player || typeof now.player[fn] !== 'function') return false;
    try { now.player[fn](); return true; } catch (e) { return false; }
  }
  function resume() { if (call('playVideo')) now.byTimer = false; }
  function pause(byTimer) { if (call('pauseVideo')) now.byTimer = Boolean(byTimer); }
  function toggle() { if (sounding() || (now && now.state === 'loading')) pause(false); else resume(); }
  function skip(dir) { call(dir > 0 ? 'nextVideo' : 'previousVideo'); }

  function close(quiet) {
    if (!now) return;
    if (now.player && typeof now.player.destroy === 'function') { try { now.player.destroy(); } catch (e) { /* gone */ } }
    now = null;
    gen += 1;
    if (dock) {
      dock.hidden = true;
      dock.querySelector('[data-mdock-frame]').innerHTML = '';
      const head = dock.querySelector('[data-mdock-head]');
      head.innerHTML = '';
      head.__html = '';
    }
    if (!quiet) tell();
  }

  /* ---------- Following the timer (YouTube only) ---------- */
  let lastTimer;          // 'running', 'paused' or null; undefined until first seen
  const timerState = () => { const s = K.store.currentUser() ? T.sitting() : null; return s ? (s.paused ? 'paused' : 'running') : null; };
  const timerHolding = () => Boolean(now && now.byTimer && timerState() !== 'running');
  function watchTimer() {
    const st = timerState();
    if (lastTimer === undefined || st === lastTimer) { lastTimer = st; return; }
    const before = lastTimer;
    lastTimer = st;
    if (!now || now.link.src !== 'youtube' || !now.player || !data().followTimer) return;
    if (before === 'running' && st !== 'running') {
      if (sounding()) pause(true);
    } else if (st === 'running' && now.byTimer) {
      resume();
    }
  }
  window.addEventListener('deckademy:track', watchTimer);
  setInterval(watchTimer, 1500);           // also catches a pause made on another device

  // Logging out stops the music
  const storeLogout = K.store.logout;
  K.store.logout = function () {
    close();
    lastTimer = undefined;
    return storeLogout.apply(this, arguments);
  };

  /* ---------- The Music card (Focus Mode) ---------- */
  function cardHTML() {
    return `
      <h2 class="set-h" id="music-title">Music</h2>
      <p class="hint">Paste a link to a YouTube playlist or video, or a Spotify playlist, album or song. It plays in the bottom left corner and keeps going while you move between pages.</p>
      <form class="music-add" data-music-form novalidate>
        <div class="music-fields">
          <label class="sr-only" for="music-url">YouTube or Spotify link</label>
          <input class="f-input" id="music-url" name="url" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="Paste a YouTube or Spotify link">
          <label class="sr-only" for="music-name">Name, optional</label>
          <input class="f-input" id="music-name" name="name" type="text" maxlength="60" autocomplete="off" placeholder="Name (optional)">
          <button type="submit" class="btn">Add</button>
        </div>
        <p class="f-err" data-music-err role="alert" hidden></p>
      </form>
      <div data-music-list></div>
      ${fileMode() ? `<p class="hint music-note">${esc(FILE_NOTE)}</p>` : ''}
      <p class="hint music-note">Spotify plays whole songs only when you are signed in to Spotify in this browser on a computer; otherwise 30 second previews. Private Spotify playlists cannot play here, so make them public first.</p>`;
  }

  function listHTML() {
    const d = data();
    const rows = d.links.map((l) => {
      const on = now && now.link.id === l.id;
      const yt = l.src === 'youtube';
      const label = on ? (yt ? (sounding() || now.state === 'loading' ? 'Pause' : 'Play') : 'Close') : 'Play';
      const act = on && !yt ? 'close' : 'play';
      return `
        <li class="music-item${on ? ' is-on' : ''}">
          <span class="music-src" data-src="${l.src}">${SOURCE[l.src]}</span>
          <span class="music-text">
            <span class="music-name">${esc(l.name)}</span>
            <span class="music-type">${esc(typeName(l))}${on ? (sounding() ? ', playing' : ', in the player') : ''}</span>
          </span>
          <button type="button" class="btn btn-small${on ? '' : ' btn-ghost'}" data-music="${act}" data-id="${esc(l.id)}"
            aria-label="${esc(`${label} ${l.name}`)}">${label}</button>
          <button type="button" class="btn btn-small btn-ghost btn-danger" data-music="remove" data-id="${esc(l.id)}" aria-label="${esc(`Remove ${l.name}`)}">Remove</button>
        </li>`;
    }).join('');
    const sw = `
      <div class="set-row music-follow">
        <div class="set-row-text">
          <p class="set-row-title" id="t-music-follow">Music follows the timer</p>
          <p class="hint" id="h-music-follow">Pausing or stopping the timer pauses YouTube music, and resuming or starting it plays the music again. Spotify keeps playing; Deckademy cannot control it.</p>
        </div>
        <button type="button" class="toggle" role="switch" aria-checked="${d.followTimer}" data-music="follow"
          aria-labelledby="t-music-follow" aria-describedby="h-music-follow"><span class="toggle-knob"></span></button>
      </div>`;
    return (rows ? `<ul class="music-list">${rows}</ul>` : '<p class="empty">No music yet. Paste a link above.</p>') + sw;
  }

  function paintList(card) {
    const box = card && card.querySelector('[data-music-list]');
    if (!box) return;
    const html = listHTML();
    if (box.__html === html) return;
    const a = document.activeElement;
    const back = box.contains(a) && a.dataset.music ? `[data-music="${a.dataset.music}"]${a.dataset.id ? `[data-id="${a.dataset.id}"]` : ''}` : null;
    box.__html = html;
    box.innerHTML = html;
    if (back) {
      const el = box.querySelector(back) || box.querySelector('[data-music-form] input') || card.querySelector('#music-url');
      if (el) el.focus({ preventScroll: true });
    }
  }

  // Draws the card into el and keeps it up to date. Call again after a full redraw.
  function mountCard(el) {
    el.innerHTML = cardHTML();
    paintList(el);
    const err = el.querySelector('[data-music-err]');
    const say = (text) => { err.textContent = text || ''; err.hidden = !text; };
    el.querySelector('[data-music-form]').addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const res = add(form.url.value, form.name.value);
      if (res.error) { say(res.error); form.url.focus(); return; }
      say('');
      form.reset();
      paintList(el);
      if (K.ui && K.ui.toast) K.ui.toast(`Added ${res.link.name}. Press Play to start it.`);
      const b = el.querySelector(`[data-music="play"][data-id="${res.link.id}"]`);
      if (b) b.focus({ preventScroll: true });
    });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-music]');
      if (!b) return;
      const act = b.dataset.music;
      if (act === 'play') {
        if (now && now.link.id === b.dataset.id && now.link.src === 'youtube') toggle();
        else { const res = play(b.dataset.id); say(res.error || ''); }
      } else if (act === 'close') close();
      else if (act === 'remove') remove(b.dataset.id);
      else if (act === 'follow') setFollow(b.getAttribute('aria-checked') !== 'true');
      paintList(el);
    });
    const off = on(() => { if (!el.isConnected) { off(); return; } paintList(el); });
  }
  function on(f) { subs.add(f); return () => subs.delete(f); }

  K.music = {
    parse, add, remove, setFollow, links: () => data().links, followTimer: () => data().followTimer,
    play, pause: () => pause(false), resume, toggle, next: () => skip(1), previous: () => skip(-1), close,
    current: () => (now ? { id: now.link.id, src: now.link.src, state: now.state, title: now.title || now.link.name, message: now.message, byTimer: now.byTimer } : null),
    mountCard, refreshCard: paintList, on
  };
})(window.StudyApp);
