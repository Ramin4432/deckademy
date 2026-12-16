/* =========================================================================
   Deckademy: the AS Progress board chart
   -------------------------------------------------------------------------
   The chart from AS Progress, brought across: one highlighter bar per person,
   pale for time at the desk with a solid core for deep focus, on a scale
   with hour marks. Bars of anyone with a timer running grow as it runs.
     today(people)        the "Today" board
     month(people, ym)    "Hours this month"
     subjects(people, ym) "Subject by subject", one small chart per subject
   People on the board are the signed-in student and everyone admitted with
   the board switch on, as in AS Progress. The admin is never on it.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const S = K.store;
  const C = K.cloud;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Who is on the board ---------- */
  let loadedAt = 0;

  // Fetches the roster and everyone's records (at most once a minute; live changes keep them fresh after that)
  async function load(force) {
    if (!C.configured()) return;
    if (!force && Date.now() - loadedAt < 60000) return;
    loadedAt = Date.now();
    const me = S.currentUser();
    C.watch('roster');
    const roster = (await C.pull('roster')) || [];
    await Promise.all((Array.isArray(roster) ? roster : [])
      .filter((p) => p && p.id && (!me || p.id !== me.id))
      .map((p) => { C.watch(`u:${p.id}`); return C.pull(`u:${p.id}`); }));
  }

  const views = new WeakMap();                     // raw record -> tidied copy, worked out once
  function viewOf(raw) {
    if (!views.has(raw)) views.set(raw, S.viewOf(raw));
    return views.get(raw);
  }
  const stateOf = (raw) => ((raw && raw.access && raw.access.state) || 'ok');
  const permOf = (raw, k) => !(raw && raw.access && raw.access.perms && raw.access.perms[k] === false);

  // Everyone else in the roster, with their records (the admin left out)
  function members() {
    const roster = C.peek('roster');
    return (Array.isArray(roster) ? roster : [])
      .filter((p) => p && p.id && !S.isAdminId(p.id))
      .map((p) => ({ id: p.id, entry: p, raw: C.peek(`u:${p.id}`) }));
  }

  function people() {
    const me = S.currentUser();
    if (!me) return [];
    const out = [];
    const mine = S.record();
    if (!me.admin && mine) out.push({ id: me.id, name: me.nickname, color: mine.color || '#ECE8D6', rec: mine, me: true });
    if (!me.admin && me.perms.board === false) return out;          // no board: just your own bar
    members().forEach(({ id, entry, raw }) => {
      if (id === me.id || !raw || stateOf(raw) !== 'ok' || !permOf(raw, 'board')) return;
      out.push({ id, name: raw.name || entry.name || id, color: raw.color || entry.color || '#ECE8D6', rec: viewOf(raw), me: false });
    });
    return out;
  }

  /* ---------- Numbers ---------- */
  const MIN = 6e4;
  const todayOf = (rec) => T.daySplit(T.dayKey(), rec);
  function monthOf(rec, ym) {
    const s = Object.assign({}, T.month(ym, rec).total);
    const live = T.sitting(rec);
    if (live && ym === T.monthKey(T.dayKey())) {
      s.deep += live.deep / MIN;
      s.desk += live.desk / MIN;
      s.total += (live.deep + live.desk) / MIN;
    }
    return s;
  }

  // The AS Progress scale: round hour steps that grow with the longest bar
  function scaleFor(best) {
    const h = best / 60;
    const step = h < 4 ? 60 : h < 10 ? 120 : h < 24 ? 300 : h < 60 ? 600 : 1200;
    const top = Math.max(step, Math.ceil((best + 1) / step) * step);
    const marks = [];
    for (let v = step; v < top; v += step) marks.push(v);
    return { top, step, marks };
  }

  const pct = (v, top) => `${Math.min(100, Math.max(0, (v / (top || 1)) * 100)).toFixed(2)}%`;

  /* ---------- Drawing ---------- */
  // One chart. kind: 'today', 'month' or 'subject'; splitOf(rec) gives { deep, desk, total } in minutes.
  function chart(title, rows, opts) {
    const splits = rows.map((p) => opts.splitOf(p.rec));
    const scale = scaleFor(Math.max(0, ...splits.map((s) => s.total)));
    const id = `bd-${Math.random().toString(36).slice(2, 8)}`;
    registry.push({ id, rows, splitOf: opts.splitOf, top: scale.top, live: opts.live !== false });
    start();
    if (!rows.length) return '';
    return `
      <div class="bd${opts.small ? ' bd-small' : ''}" id="${id}">
        ${title ? `
          <div class="bd-head">
            ${opts.heading || `<h2 class="set-h">${esc(title)}</h2>`}
            <span class="bd-scale">Scale 0 to ${T.fmtDur(scale.top)}</span>
          </div>` : ''}
        ${rows.map((p, i) => {
          const s = splits[i];
          const live = Boolean(T.sitting(p.rec)) && opts.live !== false;
          return `
            <div class="bd-row" data-bd-row="${esc(p.id)}" style="--c:${esc(p.color)}"
              data-tip="${esc(`${T.fmtDur(s.deep)} deep focus|${p.name}: ${T.fmtDur(s.desk)} at the desk, ${T.fmtDur(s.total)} in all`)}">
              <div class="bd-name">${esc(p.name)}${p.me ? '<span class="bd-you">you</span>' : ''}</div>
              <div class="bd-bar">
                ${scale.marks.map((v) => `<span class="bd-tick" style="left:${pct(v, scale.top)}"></span>`).join('')}
                <div class="hl-track" style="height:${opts.small ? 13 : 28}px">
                  <i class="hl-fill light${live ? ' ticking' : ''}" style="width:${pct(s.total, scale.top)};transition-delay:${live ? 0 : i * 90}ms"></i>
                  <i class="hl-fill deep${live ? ' live ticking' : ''}" style="width:${pct(s.deep, scale.top)};transition-delay:${live ? 0 : i * 90 + 130}ms"></i>
                </div>
              </div>
              <div class="bd-num"><b>${T.fmtDur(s.deep)}</b><span>/ ${T.fmtDur(s.total)}</span></div>
            </div>`;
        }).join('')}
        ${opts.small ? '' : `
          <div class="bd-row bd-axis-row" aria-hidden="true">
            <span></span>
            <div class="bd-axis">
              <span class="bd-lab">0</span>
              ${scale.marks.map((v) => `<span class="bd-lab" style="left:${pct(v, scale.top)}">${T.fmtDur(v)}</span>`).join('')}
              <span class="bd-lab end">${T.fmtDur(scale.top)}</span>
            </div>
            <span></span>
          </div>`}
      </div>`;
  }

  const key = () => `
    <div class="bd-key">
      <span><i class="bd-sw deep"></i>Deep focus</span>
      <span><i class="bd-sw light"></i>At the desk</span>
    </div>`;

  function today(rows, opts = {}) {
    return chart('Today', rows, Object.assign({ splitOf: todayOf }, opts)) + (rows.length ? key() : '');
  }

  function month(rows, ym, opts = {}) {
    return chart(opts.title || 'Hours this month', rows, Object.assign({ splitOf: (rec) => monthOf(rec, ym), live: ym === T.monthKey(T.dayKey()) }, opts)) + (rows.length ? key() : '');
  }

  // One small chart per subject anyone on the board takes
  function subjects(rows, ym) {
    const names = [];
    rows.forEach((p) => T.subjects(p.rec).forEach((s) => { if (!names.includes(s.name)) names.push(s.name); }));
    return names.map((name) => {
      const takers = rows.filter((p) => T.subjects(p.rec).some((s) => s.name === name));
      const splitOf = (rec) => {
        const ids = T.subjects(rec).filter((s) => s.name === name).map((s) => s.id);
        const out = { deep: 0, desk: 0, total: 0 };
        rec.sessions.forEach((x) => {
          if (!ids.includes(x.subjectId) || T.monthKey(T.dayKey(x.ts)) !== ym) return;
          out[x.mode === 'desk' ? 'desk' : 'deep'] += x.minutes;
          out.total += x.minutes;
        });
        return out;
      };
      return `
        <div class="bd-subject">
          <p class="bd-subject-name">${esc(name)}</p>
          ${chart('', takers, { splitOf, small: true, live: false })}
        </div>`;
    }).join('');
  }

  /* ---------- Live bars ----------
     While anyone on a chart has a timer running, their bar and figures are
     moved on every second. If a bar outgrows its scale, the boards are
     drawn again with a bigger scale. */
  let registry = [];
  let ticker = 0;
  function reset() { registry = []; }

  function tick() {
    registry = registry.filter((c) => document.getElementById(c.id));
    let outgrown = false;
    registry.forEach((c) => {
      if (!c.live) return;
      const el = document.getElementById(c.id);
      c.rows.forEach((p) => {
        const rec = p.me ? S.record() : p.rec;
        if (!T.sitting(rec)) return;
        const s = c.splitOf(rec);
        if (s.total > c.top) outgrown = true;
        const row = el.querySelector(`[data-bd-row="${CSS.escape(p.id)}"]`);
        if (!row) return;
        row.querySelector('.hl-fill.light').style.width = pct(s.total, c.top);
        row.querySelector('.hl-fill.deep').style.width = pct(s.deep, c.top);
        row.querySelector('.bd-num').innerHTML = `<b>${T.fmtDur(s.deep)}</b><span>/ ${T.fmtDur(s.total)}</span>`;
      });
    });
    if (outgrown && K.ui) K.ui.refresh('board');          // a bigger scale: only the boards are drawn again
  }

  function start() {
    if (!ticker) ticker = setInterval(tick, 1000);
  }

  function waitingCount() {
    return members().filter(({ raw }) => raw && stateOf(raw) === 'pending').length;
  }

  K.board = { load, people, members, today, month, subjects, reset, start, waitingCount, stateOf, permOf, viewOf };
})(window.StudyApp);
