// Coverage checker: every topic in curriculum.js must have notes, cards and a quiz.
// Usage: node check-notes.js /path/to/project
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || ".");
global.window = {};
require(path.join(root, 'js/curriculum.js'));
require(path.join(root, 'js/notes/_core.js'));
const dir = path.join(root, 'js/notes');
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js') && f !== '_core.js').sort()) require(path.join(dir, f));

const C = window.StudyApp.curriculum;
const NT = window.StudyApp.notes;
let total = 0;
const missing = [];
const problems = [];
const used = new Set();
for (const b of C.boards.map((x) => x.id)) {
  for (const l of C.board(b).levels) {
    for (const s of C.subjectsFor(b, l)) {
      if (s.unavailable) continue;
      for (const g of s.topicGroups) {
        for (const t of g.topics) {
          total++;
          const key = NT.keyOf(b, l, s.key, g.name, t);
          const n = NT.get(key);
          if (!n) { missing.push(key); continue; }
          used.add(key);
          if (!Array.isArray(n.points) || n.points.length < 4) problems.push(`${key}: fewer than 4 points`);
          if (!Array.isArray(n.cards) || n.cards.length < 3) problems.push(`${key}: fewer than 3 cards`);
          (n.cards || []).forEach((c, i) => { if (!c[0] || !c[1]) problems.push(`${key}: card ${i} empty`); });
          if (!Array.isArray(n.quiz) || n.quiz.length < 3) problems.push(`${key}: fewer than 3 quiz questions`);
          (n.quiz || []).forEach((q, i) => {
            if (!q[0] || !Array.isArray(q[1]) || q[1].length !== 4) problems.push(`${key}: quiz ${i} needs 4 options`);
            else if (!(q[2] >= 0 && q[2] < 4)) problems.push(`${key}: quiz ${i} answer index out of range`);
            else if (new Set(q[1]).size !== 4) problems.push(`${key}: quiz ${i} has repeated options`);
            if (!q[3]) problems.push(`${key}: quiz ${i} has no explanation`);
          });
        }
      }
    }
  }
}
const extra = Object.keys(NT.all()).filter((k) => !used.has(k));
const uniq = new Set(Object.values(NT.all())).size;
console.log(`Topics: ${total}. Covered: ${total - missing.length}. Missing: ${missing.length}. Distinct note sets: ${uniq}.`);
if (missing.length) console.log('MISSING:\n  ' + missing.join('\n  '));
if (problems.length) console.log('PROBLEMS:\n  ' + problems.join('\n  '));
if (extra.length) console.log('KEYS NOT IN CURRICULUM (typos?):\n  ' + extra.join('\n  '));
process.exit(missing.length || problems.length || extra.length ? 1 : 0);
