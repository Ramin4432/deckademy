/* =========================================================================
   Study notes: storage and lookup
   -------------------------------------------------------------------------
   Every topic in curriculum.js has notes, flashcards and a quiz here.

   Each topic has a key:  board/level/subject/group/topic
     e.g. "cie/as/math/Pure Mathematics 1/Quadratics"
     The group is "-" when the subject has no groups.

   N(keys, points, cards, quiz) adds one set of notes.
     keys   : one key, or a list of keys that share the same notes
              (used where two boards teach exactly the same topic)
     points : the key points, as short sentences
     cards  : flashcards, as [question, answer]
     quiz   : questions, as [question, [4 options], index of the right option, why]

   The notes were written with AI help from the syllabus. Check anything
   important against your textbook or teacher.
   ========================================================================= */

window.StudyApp = window.StudyApp || {};

(function (K) {
  'use strict';

  const lib = {};
  const keyOf = (board, level, subject, group, topic) => [board, level, subject, group || '-', topic].join('/');

  function N(keys, points, cards, quiz) {
    const list = Array.isArray(keys) ? keys : [keys];
    const entry = { points, cards, quiz, keys: list };
    list.forEach((k) => {
      if (lib[k]) console.warn('Notes defined twice for', k);
      lib[k] = entry;
    });
  }

  K.notes = {
    N,
    keyOf,
    get: (key) => lib[key] || null,
    all: () => lib
  };
})(window.StudyApp);
