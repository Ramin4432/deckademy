/* O Level / International GCSE English Language and Bangla (notes written in English) */
(function (N) {
  const ce = (t) => `cie/o/english/-/${t}`;
  const oe = (t) => `oxaqa/o/english/-/${t}`;
  const ee = (t) => `edexcel/o/english/-/${t}`;
  const cb = (t) => `cie/o/bangla/-/${t}`;
  const eb = (t) => `edexcel/o/bangla/-/${t}`;

  /* ---------- English ---------- */

  N([ce('Reading for Ideas and Meaning'), oe('Source-based Reading'), ee('Non-Fiction Texts (Anthology and Unseen Reading)')], [
    'Read the questions first, then the text, so you know what to look for.',
    'Explicit information is stated directly; implicit meaning must be inferred from clues such as word choice and tone.',
    'Answer in your own words when asked; quote briefly when asked to use evidence.',
    'Use the PEE or PEA structure: Point, Evidence (short quotation), Explain or Analyse the effect on the reader.',
    'Identify purpose (inform, persuade, argue, advise, entertain), audience and form (article, speech, letter, memoir).',
    'When comparing two texts, compare ideas and perspectives as well as methods, using linking words (similarly, whereas, however).',
    'Match the length and detail of your answer to the marks available.'
  ], [
    ['What is implicit meaning?', 'Meaning that is suggested rather than stated, which the reader must infer.'],
    ['What does PEE stand for?', 'Point, Evidence, Explain.'],
    ['Name four purposes of a non-fiction text.', 'Inform, persuade, argue and advise (also entertain, describe).'],
    ['Give two comparison connectives.', 'Similarly and whereas (also however, in contrast).']
  ], [
    ['“The streets were silent, shutters closed tight.” This most strongly implies', ['a festival', 'fear or danger', 'a busy market', 'sunny weather'], 1, 'Silence and closed shutters suggest people are hiding.'],
    ['A question says “in your own words”. You should', ['copy whole sentences', 'paraphrase the ideas', 'write a story', 'list quotations'], 1, 'Rephrase the meaning without copying.'],
    ['How long should a quotation usually be?', ['A full paragraph', 'Short, a few words', 'The whole text', 'None needed'], 1, 'Short, precise quotations are easier to analyse.']
  ]);

  N(ce('Summary Writing'), [
    'Read the question to find exactly which content points are required.',
    'Underline relevant points in the text, ignoring examples, repetition and description.',
    'Rewrite the points in your own words, combining related ideas into single sentences.',
    'Write in continuous prose with a formal tone and stay within the word limit.',
    'Do not add your own opinions, comments or new information.',
    'Check that each sentence carries a separate point to gain marks efficiently.'
  ], [
    ['What should you leave out of a summary?', 'Examples, repetition, description and your own opinions.'],
    ['Why use your own words?', 'To show understanding and to compress the ideas.'],
    ['Should a summary be in note form?', 'No, write in continuous prose unless told otherwise.'],
    ['What is the first step?', 'Read the question carefully to identify what content is needed.']
  ], [
    ['Which belongs in a summary about the benefits of exercise?', ['“I love running.”', 'Exercise improves heart health.', 'A story about a marathon', 'A list of gym brands'], 1, 'It is a relevant content point.'],
    ['Going over the word limit usually', ['gains marks', 'loses marks for concision', 'has no effect', 'is required'], 1, 'Concision is assessed.'],
    ['Combining two related points in one sentence shows', ['repetition', 'concise writing', 'lifting', 'opinion'], 1, 'It saves words and shows control.']
  ]);

  N(ce('Language Analysis'), [
    'Choose words or phrases with strong connotations and explain their effect.',
    'Comment on literal and figurative meaning: metaphor, simile, personification, hyperbole, imagery.',
    'Analyse how sound (alliteration, onomatopoeia) and sentence structure (short sentences, lists, repetition) shape meaning.',
    'Discuss the effect on the reader: the atmosphere, mood or feeling created.',
    'Zoom in on single words and explain their associations; avoid vague comments like “it makes the reader want to read on”.',
    'Link several language choices together to show the writer’s overall purpose.'
  ], [
    ['What is a connotation?', 'An idea or feeling a word suggests beyond its literal meaning.'],
    ['Define personification.', 'Giving human qualities to something non-human.'],
    ['What effect can a short sentence have?', 'It can create tension, shock or emphasis.'],
    ['Why avoid “it makes the reader want to read on”?', 'It is generic and does not analyse the specific effect.']
  ], [
    ['“The wind howled like a wounded animal” uses', ['metaphor', 'simile', 'alliteration', 'onomatopoeia only'], 1, '“Like” makes it a simile.'],
    ['“Time is a thief” is a', ['simile', 'metaphor', 'hyperbole', 'list'], 1, 'Direct comparison without like or as.'],
    ['The word “crept” suggests', ['speed and noise', 'slowness and secrecy', 'joy', 'confidence'], 1, 'Connotations of quiet, careful movement.']
  ]);

  N([ce('Directed Writing (Letters, Reports, Speeches, Articles)'), ee('Transactional Writing (Letters, Articles, Speeches, Guides)')], [
    'Identify the form, audience and purpose (FAP) before writing.',
    'Letters: formal ones open “Dear Sir or Madam” and close “Yours faithfully”; use “Yours sincerely” with a name.',
    'Reports use a title, headings, an objective tone and recommendations.',
    'Speeches address the audience directly, use rhetorical questions, the rule of three and a strong ending.',
    'Articles have a headline, engaging opening, paragraphs that develop one idea each and a memorable conclusion.',
    'Persuasive techniques: facts and statistics, expert opinion, emotive language, anecdotes, counter-arguments.',
    'In directed writing, use and develop the ideas from the reading texts, evaluating them rather than copying.'
  ], [
    ['What does FAP stand for?', 'Form, audience, purpose.'],
    ['How do you end a formal letter that began “Dear Sir”?', 'Yours faithfully.'],
    ['What is the rule of three?', 'Grouping ideas in threes for emphasis and rhythm.'],
    ['Name a feature of a report.', 'Headings and a formal, objective tone with recommendations.']
  ], [
    ['Which suits a speech to classmates?', ['Footnotes', 'Direct address with “you”', 'Bibliography', 'Bullet tables only'], 1, 'Speeches engage the audience directly.'],
    ['A letter to the head teacher should be', ['informal with slang', 'formal and polite', 'written as a poem', 'in note form'], 1, 'Match register to audience.'],
    ['“Wouldn’t you want a cleaner city?” is', ['a rhetorical question', 'a statistic', 'an anecdote', 'an expert view'], 0, 'It persuades without expecting an answer.']
  ]);

  N([ce('Narrative and Descriptive Composition'), oe('Writing for Audience and Purpose (Descriptive, Narrative, Discursive)'), ee('Imaginative Writing')], [
    'Narrative: plan a clear structure (opening, build-up, climax, resolution) with a focused plot and few characters.',
    'Start strongly: in the middle of the action, with dialogue or with a striking description.',
    'Descriptive writing focuses on a place or moment using the five senses, rather than a plot.',
    'Show, don’t tell: reveal emotions through actions and details rather than stating them.',
    'Vary sentence length and openings; use precise vocabulary and figurative language sparingly.',
    'Discursive writing explores several sides of an issue in a balanced way before reaching a conclusion.',
    'Leave time to proofread for spelling, punctuation and paragraphing.'
  ], [
    ['What does “show, don’t tell” mean?', 'Reveal feelings through actions, dialogue and details instead of naming them.'],
    ['How is descriptive writing different from narrative?', 'It builds a picture of a scene rather than telling a sequence of events.'],
    ['Give two ways to start a story effectively.', 'Begin with dialogue or in the middle of the action.'],
    ['What is discursive writing?', 'Writing that discusses different viewpoints on an issue in a balanced way.']
  ], [
    ['Which line shows rather than tells?', ['She was nervous.', 'Her hands trembled as she reached for the door.', 'He felt sad.', 'It was scary.'], 1, 'Details let the reader infer emotion.'],
    ['A descriptive piece should mainly use', ['many plot twists', 'sensory detail', 'statistics', 'headings'], 1, 'The senses create a vivid picture.'],
    ['Varying sentence length helps to', ['confuse the reader', 'control pace and tension', 'reduce marks', 'avoid paragraphs'], 1, 'Short sentences speed up, long ones slow down.']
  ]);

  N(ee('Poetry and Prose Texts'), [
    'Study the anthology poems and prose extracts for themes, ideas, context and the writer’s methods.',
    'Analyse language (imagery, word choice), structure (stanzas, shifts, endings) and form (sonnet, free verse, dramatic monologue).',
    'Consider the speaker or narrator and their attitude.',
    'Use short embedded quotations and explain their effect in detail.',
    'When comparing, discuss similarities and differences in both ideas and techniques.',
    'Avoid retelling the story; focus on how meaning is created.'
  ], [
    ['What is a dramatic monologue?', 'A poem spoken by a single character to a silent listener, revealing their personality.'],
    ['What is enjambment?', 'A sentence running over the end of a line without punctuation.'],
    ['What is a volta?', 'A turn or shift in thought, often in a sonnet.'],
    ['Why avoid retelling the plot?', 'Marks are for analysis of how meaning is created, not summary.']
  ], [
    ['A 14-line poem with a set rhyme scheme is a', ['haiku', 'sonnet', 'limerick', 'ballad'], 1, 'Sonnets have 14 lines.'],
    ['Repetition of vowel sounds is', ['assonance', 'sibilance', 'caesura', 'enjambment'], 0, 'Assonance repeats vowel sounds.'],
    ['A pause in the middle of a line is', ['enjambment', 'caesura', 'stanza', 'refrain'], 1, 'Caesura breaks the line.']
  ]);

  N(oe('Literary Non-Fiction and Composition'), [
    'Literary non-fiction includes autobiography, travel writing, diaries, letters and journalism that use literary techniques.',
    'Identify the writer’s viewpoint and how it is conveyed through language and structure.',
    'Analyse how the writer uses anecdote, description and reflection to engage readers.',
    'Use evidence and comment on the effect on the reader.',
    'In the composition task, plan your response and write with a clear purpose, structure and varied vocabulary.',
    'Proofread for accuracy in spelling, punctuation and grammar.'
  ], [
    ['Give three forms of literary non-fiction.', 'Autobiography, travel writing and diaries.'],
    ['What is a writer’s viewpoint?', 'Their attitude or opinion on the subject.'],
    ['What is an anecdote?', 'A short personal story used to illustrate a point.'],
    ['Why plan before writing?', 'To organise ideas and keep a clear structure.']
  ], [
    ['A travel memoir is an example of', ['fiction', 'literary non-fiction', 'poetry', 'drama'], 1, 'Real events told with literary style.'],
    ['Reflection in non-fiction means', ['describing the weather', 'the writer thinking about what an experience meant', 'listing facts', 'quoting experts'], 1, 'It shows the writer’s thoughts.'],
    ['Which shows a writer’s viewpoint?', ['Dates and times', 'Emotive word choice', 'Page numbers', 'Headings only'], 1, 'Word choice reveals attitude.']
  ]);

  N(oe('Spoken Language'), [
    'Spoken language tasks assess presenting ideas clearly, listening and responding to questions.',
    'Choose a topic you know well and plan a clear structure: introduction, main points, conclusion.',
    'Use standard English and adapt your register to the audience.',
    'Speak clearly, vary pace and tone, make eye contact and use notes rather than a full script.',
    'Listen carefully to questions and answer them directly with examples.',
    'Use rhetorical devices sparingly: questions, repetition, anecdotes.'
  ], [
    ['What is standard English?', 'The widely accepted, grammatically correct form of English used in formal settings.'],
    ['Why use notes rather than a script?', 'It lets you speak naturally and keep eye contact.'],
    ['What should a good presentation structure include?', 'An introduction, main points and a conclusion.'],
    ['How should you respond to audience questions?', 'Listen carefully, then answer directly with examples.']
  ], [
    ['Which helps engage listeners?', ['Reading every word quietly', 'Eye contact and varied tone', 'Speaking very fast', 'Avoiding questions'], 1, 'Delivery matters as much as content.'],
    ['A formal presentation should use', ['slang', 'standard English', 'text speak', 'only jargon'], 1, 'Register matches the setting.'],
    ['Before presenting you should', ['improvise everything', 'plan and rehearse', 'memorise a full essay', 'skip the conclusion'], 1, 'Planning improves clarity.']
  ]);

  N(oe('Reading and Writing Coursework Option'), [
    'Coursework lets you produce extended pieces over time instead of a single exam paper.',
    'Plan, draft and redraft: use feedback to improve each piece within the rules on teacher support.',
    'Reading pieces analyse how writers use language and structure, supported by evidence.',
    'Writing pieces should show a range of forms and purposes with accurate spelling, punctuation and grammar.',
    'Manage your time with a schedule; keep drafts and your own work authentic.',
    'Check word counts and assessment criteria before submitting.'
  ], [
    ['Why redraft coursework?', 'To improve clarity, accuracy and depth based on feedback.'],
    ['What must coursework be?', 'Your own authentic work.'],
    ['What do reading pieces focus on?', 'How writers use language and structure, with evidence.'],
    ['How can you manage coursework deadlines?', 'Make a schedule with interim targets.']
  ], [
    ['Copying someone else’s essay is', ['allowed with credit', 'plagiarism', 'redrafting', 'research'], 1, 'It breaks authenticity rules.'],
    ['Which helps most when redrafting?', ['Ignoring feedback', 'Checking the mark scheme', 'Adding random quotes', 'Shortening to one paragraph'], 1, 'Criteria show what earns marks.'],
    ['Coursework writing should show', ['one form only', 'a range of forms and purposes', 'no planning', 'only dialogue'], 1, 'Range is assessed.']
  ]);

  /* ---------- Bangla (exam skills, explained in English) ---------- */

  N([cb('Reading Comprehension'), eb('Reading Comprehension and Inference')], [
    'Read the passage once for overall meaning, then again with the questions in mind.',
    'Locate answers in the passage but express them in your own Bangla words where asked.',
    'Inference questions need you to read between the lines: use clues in vocabulary and tone.',
    'Explain the meaning of words or phrases in context, not their dictionary meaning alone.',
    'Answer in complete sentences, matching the length to the marks available.',
    'Write in one consistent style (sadhu or cholito); do not mix them.'
  ], [
    ['What is an inference question?', 'A question whose answer is implied by clues rather than stated directly.'],
    ['Why answer in your own words?', 'It shows understanding rather than copying.'],
    ['How should word meanings be explained?', 'In the context of the passage.'],
    ['What is the risk of mixing sadhu and cholito styles?', 'It is a recognised error (guruchandali dosh) and loses marks.']
  ], [
    ['How many times should you read the passage?', ['Once', 'At least twice', 'Never fully', 'Only the questions'], 1, 'First for gist, then for detail.'],
    ['Mixing sadhu and cholito forms is called', ['sandhi', 'samas', 'guruchandali dosh', 'karak'], 2, 'It is treated as a stylistic error.'],
    ['A 4-mark answer usually needs', ['one word', 'several developed points', 'a full essay', 'a quotation only'], 1, 'Match length to marks.']
  ]);

  N(cb('Directed Writing'), [
    'Directed writing asks for a specific form: letter, report, speech, application or dialogue, based on given information.',
    'Identify form, audience and purpose before writing.',
    'Use the correct format: address, date and salutation for letters; title and headings for reports.',
    'Include all the points listed in the task and develop each one.',
    'Choose an appropriate register: formal for officials, friendly for relatives.',
    'Check spelling, punctuation and consistent verb forms.'
  ], [
    ['What three things should you identify first?', 'Form, audience and purpose.'],
    ['Why include all the bullet points in the task?', 'Each one carries content marks.'],
    ['How does register change for an official letter?', 'It becomes formal and polite.'],
    ['Name two forms in directed writing.', 'Letter and report (also speech, application).']
  ], [
    ['An application to a principal should be', ['casual', 'formal', 'poetic', 'in English'], 1, 'Official audience.'],
    ['Leaving out a required point will', ['gain marks', 'lose content marks', 'have no effect', 'shorten the paper'], 1, 'Each point is credited.'],
    ['A report usually has', ['a salutation', 'a title and clear sections', 'rhyme', 'dialogue only'], 1, 'Structure aids clarity.']
  ]);

  N([cb('Composition (Narrative, Descriptive, Argumentative)'), eb('Continuous Writing (Narrative, Descriptive, Argumentative and Discursive Essays)')], [
    'Choose the title you can develop with the richest ideas and vocabulary.',
    'Plan briefly: introduction, three or four developed paragraphs, conclusion.',
    'Narrative essays need a clear plot and engaging details; descriptive essays use sensory images.',
    'Argumentative essays take a side and support it; discursive essays weigh both sides before concluding.',
    'Use idioms (bagdhara), proverbs and varied vocabulary appropriately to show range.',
    'Keep to one style (sadhu or cholito) and proofread for spelling and agreement.'
  ], [
    ['Argumentative versus discursive essays?', 'Argumentative takes one side; discursive presents both sides and then concludes.'],
    ['How can you show vocabulary range?', 'Use suitable idioms, proverbs and precise words.'],
    ['What makes a strong descriptive essay?', 'Vivid sensory details that build a clear picture.'],
    ['Why plan before writing?', 'To organise paragraphs and avoid running out of ideas.']
  ], [
    ['A discursive essay should', ['present only one side', 'consider several viewpoints', 'tell a story', 'list facts without opinion'], 1, 'It is balanced.'],
    ['Which helps a narrative most?', ['A clear sequence of events', 'Statistics', 'Headings', 'Bullet points'], 0, 'Narratives tell a story.'],
    ['Overusing idioms can', ['always add marks', 'make writing sound forced', 'replace paragraphs', 'fix spelling'], 1, 'Use them where they fit naturally.']
  ]);

  N(cb('Summary Writing'), [
    'Identify the main ideas of the passage and ignore examples and repetition.',
    'Write the summary in your own Bangla words in continuous prose.',
    'Keep to the word limit and do not add opinions.',
    'Use linking words to join points smoothly.',
    'A summary is usually about one third of the original or as specified.'
  ], [
    ['What should a summary leave out?', 'Examples, repetition and personal opinions.'],
    ['Should a summary copy sentences from the passage?', 'No, it should use your own words.'],
    ['How long is a typical summary?', 'About one third of the original, or as the question states.'],
    ['Why use linking words?', 'To join points smoothly and show their relationship.']
  ], [
    ['Adding your own opinion to a summary is', ['required', 'an error', 'optional for marks', 'a key feature'], 1, 'Summaries report the writer’s ideas only.'],
    ['Which belongs in a summary?', ['A main idea', 'A minor example', 'A repeated sentence', 'A personal story'], 0, 'Main ideas only.'],
    ['Exceeding the limit usually', ['earns credit', 'loses marks', 'is ignored', 'is expected'], 1, 'Concision is assessed.']
  ]);

  N([cb('Translation (English to Bangla and Bangla to English)'), eb('Translation (English to Bangla and Bangla to English)')], [
    'Translate meaning, not word for word: the result must read naturally in the target language.',
    'Read the whole passage first to understand context and tone.',
    'Keep tense, number and register consistent with the original.',
    'Idioms need equivalent expressions, not literal translations (e.g. “break the ice” means start a conversation).',
    'Proper nouns usually stay the same; check spelling of borrowed words.',
    'Reread your translation to check it is complete and nothing is omitted.'
  ], [
    ['Why avoid word-for-word translation?', 'Grammar and idioms differ, so literal translations sound unnatural or wrong.'],
    ['How should idioms be translated?', 'With an equivalent idiom or plain meaning in the target language.'],
    ['What must stay consistent?', 'Tense, number and register.'],
    ['What should you do before translating?', 'Read the whole passage to understand context.']
  ], [
    ['“It’s raining cats and dogs” should be translated as', ['animals falling', 'it is raining very heavily', 'pets outside', 'a weather report'], 1, 'Translate the meaning of the idiom.'],
    ['Leaving out a sentence will', ['save time with no penalty', 'lose marks for completeness', 'improve style', 'be ignored'], 1, 'Every part must be translated.'],
    ['A formal English passage should be translated', ['into slang', 'in a formal register', 'as a poem', 'in note form'], 1, 'Match register.']
  ]);

  N([cb('Grammar and Vocabulary Usage'), eb('Grammar and Vocabulary Accuracy')], [
    'Know the parts of speech (pod): noun, pronoun, adjective, verb and indeclinable words.',
    'Sandhi joins sounds where words meet; types include vowel (sworo), consonant (byanjon) and visarga (bisorgo) sandhi.',
    'Samas forms compound words; main types include dvandva, karmadharay, tatpurush, bahubrihi, dvigu and abyayibhav.',
    'Karak shows the relationship of nouns to the verb; there are six karaks, with inflections (bibhakti) marking them.',
    'Vocabulary tasks: synonyms, antonyms, one-word substitution (ek kothay prokash) and idioms (bagdhara).',
    'Correct common errors in spelling, agreement and mixed styles.'
  ], [
    ['What is sandhi?', 'The joining of sounds where two words or parts of words meet.'],
    ['What is samas?', 'Combining words to form a compound word.'],
    ['How many karaks are traditionally recognised?', 'Six.'],
    ['What is ek kothay prokash?', 'Expressing a phrase with a single word (one-word substitution).']
  ], [
    ['Which forms compound words?', ['Sandhi', 'Samas', 'Karak', 'Bibhakti'], 1, 'Samas combines words.'],
    ['Inflections that mark karak are called', ['bibhakti', 'upasarga', 'protyoy', 'bagdhara'], 0, 'Bibhakti attaches to nouns.'],
    ['Idioms in Bangla grammar are called', ['bagdhara', 'sandhi', 'samas', 'pod'], 0, 'Bagdhara are idiomatic expressions.']
  ]);
})(window.StudyApp.notes.N);
