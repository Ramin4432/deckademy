/* =========================================================================
   Deckademy: Weakness Spotter
   -------------------------------------------------------------------------
   1. Reading a paper (AI). A test's paper is read once and what was read is
      kept in record.deck.reads[test id]:
        { at, mode, by, model, score, outOf, notes,
          items: [{ q, got, max, topic, sub, type, mistake, cause }] }
      Three ways in, by what the file holds:
        marked     a script the teacher marked: Gemini reads the ticks and marks
        answers    the student's unmarked answers plus the mark scheme (a
                   second file): Gemini marks them against the scheme
        questions  only the question paper: the student types the marks lost
                   per question, Gemini reads the questions to sort them
      Gemini reads PDFs and photos directly, handwriting included.
      For every question part the AI names the syllabus topic (from the
      subject's own list), a subtopic, and the TYPE of question, specific
      enough to practise ("Range of a composite function fg(x)", not
      "Functions"). The types already used for the subject are sent with each
      read, so the same kind of question keeps the same name across papers.

   2. Weak spots (plain arithmetic, no AI). Every question part read off any
      paper, plus topical paper scores, is pooled:
        weight w   = 0.5 ^ (days since the test / 60)   recent papers count more
        attempted  = sum of w x marks available
        lost       = sum of w x marks lost
        loss rate  = lost / attempted
        confidence = attempted / (attempted + 4)        a few marks is weak evidence
        priority   = loss rate x confidence x 100
      Question types with a loss rate of 25% or more and at least one mark
      lost are listed, worst first, under their topic. Topical papers that
      were never read count at topic level from their score.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const DAY = 86400000;
  const HALF_LIFE = 60;
  const MAX_ITEMS = 80;
  const CAUSES = ['concept', 'method', 'careless', 'incomplete', 'reading', 'none'];
  const CAUSE_TEXT = {
    concept: 'did not know the method', method: 'right idea, working went wrong', careless: 'slip or arithmetic',
    incomplete: 'left blank or unfinished', reading: 'misread the question', none: 'full marks'
  };
  const MODES = {
    marked: { label: 'Marked script', hint: 'Your answers with the marker\'s ticks and marks.', by: 'gemini' },
    answers: { label: 'My answers and the mark scheme', hint: 'Unmarked answers. Add the mark scheme as a second file.', by: 'gemini' },
    questions: { label: 'Question paper only', hint: 'Type the marks you lost on each question.', by: 'gemini' }
  };

  const clean = (s, n) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n);
  const norm = (s) => clean(s, 120).toLowerCase();
  const readsOf = (r = K.store.record()) => (r ? r.deck.reads || {} : {});
  const readOf = (testId) => readsOf()[testId] || null;
  const testById = (id) => T.testsOf().find((t) => t.id === id) || null;

  /* ---------- What the AI is told about the subject ---------- */
  function topicList(subjectName) {
    const s = T.subjects().find((x) => x.name === subjectName);
    if (s && s.topics.length) return s.topics.map((t) => (t.unit ? `${t.unit}: ${t.name}` : t.name));
    const user = K.store.currentUser();
    const key = T.deckKeyFor(subjectName);
    const deck = user && key && K.ui.selectedSubjects(user.profile).find((x) => x.key === key);
    return deck ? deck.topicGroups.flatMap((g) => g.topics.map((t) => (g.name ? `${g.name}: ${t}` : t))) : [];
  }
  // The topic names alone (the part after "Unit: ")
  const bareTopics = (subjectName) => topicList(subjectName).map((t) => t.replace(/^[^:]*:\s*/, ''));

  // Types and subtopics already used for this subject, most used first
  function knownLabels(subjectName) {
    const count = {};
    const reads = readsOf();
    T.testsOf().filter((t) => t.subject === subjectName && reads[t.id]).forEach((t) => {
      reads[t.id].items.forEach((it) => {
        if (!it.type) return;
        const k = `${it.topic} > ${it.sub ? it.sub + ' > ' : ''}${it.type}`;
        count[k] = (count[k] || 0) + 1;
      });
    });
    return Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 120);
  }

  function courseLine(subjectName) {
    const user = K.store.currentUser();
    const p = user ? user.profile : {};
    const C = K.curriculum;
    const board = p.board && C.board(p.board);
    const level = p.board && p.level && C.level(p.board, p.level);
    return `${subjectName}, ${board ? board.name : 'exam board unknown'}${level ? `, ${level.name}` : ''}`;
  }

  const ITEM_SCHEMA = {
    type: 'object',
    properties: {
      q: { type: 'string', description: 'Question part as printed, e.g. "3(b)(ii)"' },
      got: { type: 'number', description: 'Marks scored on this part' },
      max: { type: 'number', description: 'Marks available for this part' },
      topic: { type: 'string', description: 'One topic from the syllabus list, copied exactly' },
      sub: { type: 'string', description: 'Subtopic, a few words' },
      type: { type: 'string', description: 'The specific kind of question, specific enough to practise' },
      mistake: { type: 'string', description: 'What went wrong in one short sentence, or "" when full marks' },
      cause: { type: 'string', enum: CAUSES }
    },
    required: ['q', 'got', 'max', 'topic', 'type', 'cause']
  };
  const RESULT_SCHEMA = {
    type: 'object',
    properties: {
      score: { type: 'number', description: 'Total marks scored on the paper' },
      outOf: { type: 'number', description: 'Total marks available' },
      notes: { type: 'string', description: 'Anything unclear: pages that could not be read, marks guessed' },
      questions: { type: 'array', items: ITEM_SCHEMA }
    },
    required: ['questions']
  };

  function instructions(t, mode, lostText) {
    const subject = t.subject;
    const topics = topicList(subject);
    const labels = knownLabels(subject);
    const what = mode === 'marked'
      ? 'The file is the student\'s own script, already marked by a teacher. Read the marks the marker gave for every question part (ticks, crosses, numbers in the margin, totals). Where a part has no visible mark, judge it from the working and say so in notes.'
      : mode === 'answers'
        ? 'The first file is the student\'s unmarked answers. The second file is the official mark scheme. Mark every question part strictly against the mark scheme, the way a Cambridge examiner would (method marks, accuracy marks, follow through).'
        : `The file is the question paper only. The student lost marks on these parts (anything not listed got full marks):\n${lostText || '(none typed)'}\nRead each question to find its topic, subtopic, type and the marks available, and use the student's numbers for the marks scored.`;
    return [
      `Course: ${courseLine(subject)}. Paper: ${T.testTitle(t)} (${T.KINDS[t.kind].label}${t.kind === 'topical' && t.topic ? `, topic ${t.topic}` : ''}).`,
      what,
      'Return one entry per question part that carries marks. For each part give:',
      '  topic: copied exactly from the syllabus topic list below (pick the closest).',
      '  sub: a subtopic in a few words.',
      '  type: the specific kind of question, specific enough that the student could practise just that kind. Good: "Range of a composite function fg(x)", "Inverse of a function with a restricted domain", "Solving |ax + b| = cx + d using a sketch". Too broad: "Functions", "Graphs".',
      '  mistake: what went wrong, one short sentence ("" for full marks).',
      '  cause: concept (did not know the method), method (right idea, working went wrong), careless (slip or arithmetic), incomplete (blank or unfinished), reading (misread the question), none (full marks).',
      labels.length ? `Reuse one of these existing labels whenever the question is the same kind (topic > subtopic > type):\n${labels.map((l) => `- ${l}`).join('\n')}` : '',
      `Syllabus topics:\n${topics.length ? topics.map((x) => `- ${x}`).join('\n') : '(no list: name the topic as the syllabus does)'}`,
      'Never invent marks you cannot see. If a page is unreadable, say which in notes.'
    ].filter(Boolean).join('\n\n');
  }

  // Tidies what the AI returned and keeps it within bounds
  function tidy(result, t, mode, by, model) {
    const topics = bareTopics(t.subject);
    const findTopic = (name) => topics.find((x) => norm(x) === norm(name)) || topics.find((x) => norm(name).includes(norm(x)) || norm(x).includes(norm(name))) || clean(name, 80) || 'Other';
    const items = (Array.isArray(result && result.questions) ? result.questions : []).slice(0, MAX_ITEMS).map((x) => {
      const max = Math.max(0, Math.min(50, Number(x.max) || 0));
      const got = Math.max(0, Math.min(max, Number(x.got) || 0));
      return {
        q: clean(x.q, 16) || '?', got, max,
        topic: findTopic(x.topic), sub: clean(x.sub, 80), type: clean(x.type, 100) || clean(x.sub, 100) || 'Unsorted',
        mistake: got < max ? clean(x.mistake, 200) : '',
        cause: got >= max ? 'none' : CAUSES.includes(x.cause) && x.cause !== 'none' ? x.cause : 'method'
      };
    }).filter((x) => x.max > 0);
    const sum = (f) => items.reduce((a, x) => a + x[f], 0);
    return {
      at: Date.now(), mode, by, model: model || '',
      score: Number(result && result.score) >= 0 && result.score !== '' ? Number(result.score) : sum('got'),
      outOf: Number(result && result.outOf) > 0 ? Number(result.outOf) : sum('max'),
      notes: clean(result && result.notes, 400),
      items
    };
  }

  // Reads a test's paper. opts: { mode, scheme: { url } (answers), lost: "text" (questions) }
  async function read(testId, opts = {}) {
    const t = testById(testId);
    if (!t) return { ok: false, error: 'That test is no longer there.' };
    const mode = MODES[opts.mode] ? opts.mode : 'marked';
    const paper = opts.url || T.paperUrl(t);
    if (!paper) return { ok: false, error: 'This test has no paper attached. Attach the PDF or photo first.' };
    if (mode === 'answers' && !(opts.scheme && opts.scheme.url)) return { ok: false, error: 'Add the mark scheme as a second file.' };
    if (mode === 'questions' && !String(opts.lost || '').trim()) return { ok: false, error: 'Type the marks you lost, one question per line, for example "3(b) 1/4".' };
    const prompt = instructions(t, mode, opts.lost);
    const res = await K.ai.call('read', {
      system: 'You are an experienced Cambridge examiner helping one student find exactly which kinds of question cost them marks. Read handwriting carefully. Be precise and honest about anything you cannot read. Answer only with the JSON asked for.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      files: mode === 'answers' ? [paper, opts.scheme.url] : [paper],
      json: RESULT_SCHEMA
    });
    if (!res.ok) return res;
    const result = K.ai.jsonFrom(K.ai.textOf(res.content));
    if (!result) return { ok: false, error: 'The AI answer could not be understood. Try again.' };
    const saved = tidy(result, t, mode, MODES[mode].by, res.model);
    if (opts.scheme && opts.scheme.path) saved.scheme = opts.scheme.path;
    if (mode === 'questions') saved.lost = clean(opts.lost, 1000);
    if (!saved.items.length) return { ok: false, error: 'No questions could be read from that file. Check it is the right paper and try again.' };
    const before = readOf(testId);
    K.store.updateRecord((r) => { r.deck.reads[testId] = saved; });
    if (before && before.scheme && before.scheme !== saved.scheme) K.cloud.removeFile(before.scheme);
    return { ok: true, read: saved, test: t };
  }
  function forget(testId) {
    const old = readOf(testId);
    K.store.updateRecord((r) => { delete r.deck.reads[testId]; });
    if (old && old.scheme) K.cloud.removeFile(old.scheme);
  }

  /* ---------- Weak spots ---------- */
  function spots(opts = {}) {
    const now = opts.now || Date.now();
    const reads = readsOf();
    const tests = T.testsOf().filter((t) => !opts.subject || t.subject === opts.subject);
    const bySubject = {};
    const subjectOf = (name) => bySubject[name] || (bySubject[name] = { subject: name, topics: {}, papers: 0, items: 0 });
    const topicOf = (s, name) => s.topics[norm(name)] || (s.topics[norm(name)] = { topic: name, attempted: 0, lost: 0, types: {}, fromScores: 0 });
    const weight = (t) => Math.pow(0.5, Math.max(0, (now - (t.date || now)) / DAY) / HALF_LIFE);

    tests.forEach((t) => {
      const w = weight(t);
      const rd = reads[t.id];
      if (rd && rd.items.length) {
        const s = subjectOf(t.subject);
        s.papers++;
        rd.items.forEach((it) => {
          s.items++;
          const tp = topicOf(s, it.topic);
          tp.attempted += w * it.max;
          tp.lost += w * (it.max - it.got);
          const key = norm(it.type);
          const ty = tp.types[key] || (tp.types[key] = { type: it.type, sub: it.sub, attempted: 0, lost: 0, count: 0, causes: {}, examples: [] });
          ty.attempted += w * it.max;
          ty.lost += w * (it.max - it.got);
          ty.count++;
          if (it.got < it.max) {
            ty.causes[it.cause] = (ty.causes[it.cause] || 0) + w * (it.max - it.got);
            ty.examples.push({ q: it.q, test: T.testTitle(t), testId: t.id, date: t.date || 0, got: it.got, max: it.max, mistake: it.mistake });
          }
        });
      } else if (t.kind === 'topical' && t.topic && t.outOf > 0) {
        const s = subjectOf(t.subject);
        const tp = topicOf(s, t.topic);
        tp.attempted += w * t.outOf;
        tp.lost += w * (t.outOf - t.score);
        tp.fromScores++;
      }
    });

    const rate = (x) => (x.attempted > 0 ? x.lost / x.attempted : 0);
    const prio = (x) => Math.round(rate(x) * (x.attempted / (x.attempted + 4)) * 100);
    const subjects = Object.values(bySubject).map((s) => {
      const topics = Object.values(s.topics).map((tp) => {
        const types = Object.values(tp.types).map((ty) => {
          const total = Object.values(ty.causes).reduce((a, b) => a + b, 0) || 1;
          const causes = Object.keys(ty.causes).sort((a, b) => ty.causes[b] - ty.causes[a]).map((c) => ({ cause: c, text: CAUSE_TEXT[c], share: Math.round((ty.causes[c] / total) * 100) }));
          return {
            type: ty.type, sub: ty.sub, count: ty.count, lossRate: Math.round(rate(ty) * 100), priority: prio(ty),
            attempted: +ty.attempted.toFixed(1), lost: +ty.lost.toFixed(1), causes,
            examples: ty.examples.sort((a, b) => b.date - a.date).slice(0, 3)
          };
        }).filter((ty) => ty.lossRate >= 25 && ty.lost >= 0.5).sort((a, b) => b.priority - a.priority);
        return { topic: tp.topic, lossRate: Math.round(rate(tp) * 100), priority: prio(tp), attempted: +tp.attempted.toFixed(1), lost: +tp.lost.toFixed(1), fromScores: tp.fromScores, types };
      }).filter((tp) => tp.types.length || (tp.lossRate >= 30 && tp.lost >= 0.5)).sort((a, b) => b.priority - a.priority);
      return { subject: s.subject, papers: s.papers, items: s.items, topics };
    }).sort((a, b) => (b.topics[0] ? b.topics[0].priority : 0) - (a.topics[0] ? a.topics[0].priority : 0));

    const unread = tests.filter((t) => t.pdf && !reads[t.id]);
    return { subjects, unread, readCount: tests.filter((t) => reads[t.id]).length };
  }

  // The worst question types across everything, for the assistant and the write-up
  function top(n = 8, subject) {
    const out = [];
    spots({ subject }).subjects.forEach((s) => s.topics.forEach((tp) => {
      if (tp.types.length) tp.types.forEach((ty) => out.push({ subject: s.subject, topic: tp.topic, type: ty.type, sub: ty.sub, lossRate: ty.lossRate, priority: ty.priority, seen: ty.count, cause: ty.causes[0] ? ty.causes[0].text : '', example: ty.examples[0] ? `${ty.examples[0].test} Q${ty.examples[0].q}: ${ty.examples[0].mistake}` : '' }));
      else out.push({ subject: s.subject, topic: tp.topic, type: '(whole topic, from topical paper scores)', lossRate: tp.lossRate, priority: tp.priority, seen: tp.fromScores });
    }));
    return out.sort((a, b) => b.priority - a.priority).slice(0, n);
  }

  // A short study plan for the worst spots, written live by Gemini
  async function plan(subject) {
    const list = top(8, subject);
    if (!list.length) return { ok: false, error: 'There are no weak spots yet. Read a paper first.' };
    const res = await K.ai.call('chat', {
      system: 'You coach one secondary school student. Be specific, brief and practical. Plain text, no tables. Never invent past paper references.',
      contents: [{ role: 'user', parts: [{ text: `Course: ${courseLine(list[0].subject)}${subject ? '' : ' (and other subjects)'}.\nMy weakest question types, worst first, from my marked papers:\n${list.map((x, i) => `${i + 1}. ${x.subject} > ${x.topic} > ${x.type}: ${x.lossRate}% of marks lost over ${x.seen} part(s)${x.cause ? `, mostly ${x.cause}` : ''}${x.example ? `. Example: ${x.example}` : ''}`).join('\n')}\n\nFor the top 3 to 5, tell me in one or two lines each what the examiner wants in that kind of question and one concrete way to practise it this week. End with one line on which to do first.` }] }]
    });
    if (!res.ok) return res;
    return { ok: true, text: K.ai.textOf(res.content) };
  }

  K.weakness = { MODES, CAUSE_TEXT, read, forget, readOf, readsOf, spots, top, plan, topicList, knownLabels, _tidy: tidy, _instructions: instructions };
})(window.StudyApp);
