# Deckademy: build your study deck

Accounts, exam board, level and subject setup; My Learning with notes, flashcards and a quiz for every syllabus topic;
and the study tracker from AS Progress: Focus Mode (with pause and a big screen), My Calendar, and My Progress
(hours, tests and grades with their papers, and a notebook).
**Deckademy shares its accounts and data with AS Progress**, through the same Supabase database.

## How to run

Open `index.html` in Chrome, Edge or Firefox. Nothing to install.
Logging in and making an account need the internet. After that the app keeps a copy on the device, so it opens and
works offline; changes made offline are sent to AS Progress when the connection comes back.

## Google Calendar (optional)

Hidden until a Google Client ID is pasted into `js/config.js`. Then Settings has a Google Calendar section:

- **Connect** asks Google once (a small Google window). Deckademy makes a calendar of its own called Deckademy in the
  student's Google account and copies every event and task that is on a day into it. Changes follow a few seconds
  later. Tasks show as `Task: ...`, then `Done: ...`. Items with no day are left out.
- **One way.** Deckademy is the master copy: a change made inside Google to one of Deckademy's events is put back at the
  next sync. Events the student adds to that calendar by hand in Google are left alone.
- **Add finished study sessions** (switch): sessions finished from then on go in as `Studied <subject> (time)`.
- **Show my Google events** (switch): the student's own events from their main Google calendar show in My Calendar as
  grey diamonds, to look at only. Google asks once more for this.
- **Sign in to Google by itself** (switch, this device only): when Deckademy opens it signs in to Google again with no
  screen to answer. Browsers usually block a Google window that opens without a click, so then it tries on the first
  click anywhere in Deckademy: a Google window flashes open and shuts. If Google needs an answer (not signed in to Google
  in this browser, or the 7 days of a Testing app are up) it gives up quietly and Sync now works as usual.
- Every sign-in names the student's Google account, so Google skips its list of accounts. The address is read from the
  Deckademy calendar's owner, kept on this device only (never in Supabase) and forgotten on Disconnect.
- My Calendar shows a strip with the last sync and **Sync now**.
- **Disconnect** stops syncing and has Google take back Deckademy's access (on every device; if the hour is up it signs in quietly first). If Google cannot confirm it, Settings says to remove Deckademy at myaccount.google.com/connections. The Deckademy calendar stays in Google.

Permissions, narrowest first: `calendar.app.created` (make the Deckademy calendar and manage only its events) and, only
for the second switch, `calendar.events.readonly`. The Google sign-in lives in the page's memory only: never saved on
the device or in Supabase, and dropped on logout. It lasts about an hour; after that the strip says **Sign in and
sync**, one click, no consent screen, or the switch above does it. No client secret is used anywhere. Google only accepts sign-ins from the web
addresses listed on the OAuth client, so this needs Deckademy opened from a web address (for example
`python -m http.server 8080` in this folder, then `http://localhost:8080`), not from the file.

Setting it up in Google Cloud:
1. console.cloud.google.com: make a project.
2. APIs and Services, Library: enable **Google Calendar API**.
3. Google Auth Platform: fill in Branding (app name Deckademy, support email), Audience **External**, then add each
   tester's Gmail under Test users. Data Access: add the two scopes above.
4. Google Auth Platform, Clients, Create client: **Web application**. Authorized JavaScript origins:
   `http://localhost:8080` and the site's own `https://` address. No redirect URI.
5. Copy the Client ID into `js/config.js`.

While the app is in Testing, only listed test users can connect, Google shows an "unverified app" screen, and the
permission runs out after 7 days (connect again).

## Shared with AS Progress

- **Accounts:** log in with an AS Progress username and password. A new account made in Deckademy also appears in
  AS Progress and waits, as it does there, until the AS Progress admin admits it. Shut out there means shut out here,
  and the admin's switches for logging sessions and recording tests apply here too.
- **The same records:** sessions and the running timer are stored exactly as AS Progress stores them
  (row `u:<username>` in the `app_storage` table), so both apps always show the same things. A timer started in one
  runs in the other, and so does a pause. Tests and their papers are shared too: a paper attached or swapped in one app
  shows in the other.
- **The board:** everyone admitted with the board switch on, as in AS Progress, never the admin.
- **Subjects:** sessions use the account's AS Progress subjects. Saving a deck adds any missing ones
  (A Level maths becomes Pure Math 1 and Statistics 1). Nothing is ever removed.
- **Deckademy's own parts** (the deck, quiz scores, ticked topics, notebook, calendar tasks, your own notes and
  flashcards, and settings) are saved in the same record under `deck`. AS Progress keeps fields it does not use, so
  they are safe there. Two devices of the same student can change them at once: tasks, pages and notes from both are kept.
- **Live and safe to use side by side:** changes from AS Progress or another device arrive within a second over
  Supabase Realtime. Before saving, Deckademy reads the record again and applies only what it changed, so a
  session logged in AS Progress a moment earlier is never overwritten.
- **Sync state** shows in the account menu and in Settings (synced, saving, or offline with changes waiting).
- **Subjects are filed the way AS Progress files them:** old maths entries count as Statistics 1, every subject has
  an id, and two subjects of the same name are one, with their sessions together.
- **Smooth updates:** a change only redraws what really changed (Postgres returns records with their fields in a
  different order, which used to look like a change). The top bar is drawn once and kept. Focus Mode, My Calendar and
  My Progress update only the part that changed: starting, pausing or stopping the timer never redraws the page or
  rebuilds the glass pod, and another student's timer only moves the board. The screen is never redrawn while you type,
  click or drag, and the deck you are picking stays on the device until you save it.

## What it does

1. **Create account / Log in** with an AS Progress username and password. A strength meter rates a new password as you type.
2. **Board:** Cambridge International (CIE), Oxford AQA or Pearson Edexcel.
3. **Level:** O Level, AS Level or A2 Level.
4. **Build your deck:** every subject is a collectible card showing its syllabus code, papers and topic count.
   Tap a card to add it, flip it to read the syllabus topics. Added cards fly into the deck tray.
5. **Home:** a greeting with the date and the deck, and **Start a sitting** (or the running clock, which opens Focus Mode).
   The six features as glass cards in a 3 by 2 grid, beside three panels: **Today** (today's events and tasks from
   My Calendar, and how many wait in Pending), **This week** (study time per day, Monday to Sunday, against the daily
   goal, with the week's total, the streak and today against the goal) and **Pick up where you left off** (each
   subject's topics done, with **Study next** opening the next topic). The panels update in place.
   **My Subjects** shows the deck, with confetti the first time it is saved.
6. **My Learning:** every topic in the deck, grouped by subject, with a search box. Each topic opens a study screen with three modes:
   - **Notes:** the key points for the topic.
   - **Flashcards:** tap or press Space to flip; arrows or the buttons move through the set; Shuffle mixes them.
   - **Quiz:** multiple choice, one question at a time. You see the right answer and why after each one, then a score.
     The best score is saved and shown next to the topic. Answer options are shuffled every attempt.
   Topics on the back of any subject card open the same study screen.
   Each topic also has a **tick** to mark it done (the topic checklist).
   **Edit notes** and **Edit flashcards** take out built-in notes or cards you do not want (one at a time or all at
   once, and they can be brought back) and add your own: typed in, or uploaded. Notes upload from a `.txt` or `.md`
   file, one note per line. Flashcards upload from a `.csv` or `.txt` file, one card per line: the question, a comma,
   then the answer (a tab, ` | ` or ` - ` works too; quotes are fine for answers with commas). Yours are marked "Yours".
   The quiz progress bar is in the subject's colour.
7. **Top bar:** liquid glass, on every screen. The app name, the **day streak** (opens My Progress) and the
   **account menu**: Settings, Change board or subjects, Log out.
8. **Focus Mode:** a timer for one sitting on one subject. Flip between **Deep focus** and **At the desk** while it runs,
   and **Pause** and **Resume** it (the clock stands still in AS Progress too); stopping saves each mode as its own
   session (under a minute is not saved). **Big screen** fills the screen with the clock and today's tasks from
   My Calendar on near black, full screen where the browser allows; pause, switch mode, stop or tick tasks from there,
   and Esc leaves it. Sessions done away from the app can be
   logged by hand (quick lengths 30m to 3h, or hours and minutes, any day up to today). Recent sessions can be deleted.
   While a sitting runs, a small **timer dock** shows on every other screen: drag it anywhere (the spot is remembered),
   shrink it, pause it, flip the mode, open the big screen, stop and save, or **pop it out** into its own window
   (Picture-in-Picture in Chrome and Edge, a small window elsewhere). The tab title shows the clock, or "Paused".
   The clock keeps counting through a refresh.
9. **My Calendar** (it replaced My Work). Two kinds of thing go on it:
   - **Event:** happens at a time, like a class or a mock exam. Once its stop time passes it moves to **Finished** by itself.
   - **Task:** something to get done. Once its stop time passes, Deckademy asks **"Did you finish it?"** on whatever
     screen is open (bottom left): **Done** moves it to Finished; **Not done** takes it off its day and puts it in
     **Pending**, to be dragged onto a new day (where it is asked about again); **Ask me later** waits an hour.
   The month is on top. Each day shows its events and tasks as **dots** in the subject's colour: a circle for an
   event, a rounded square for a task, faded when finished, hollow when the app is waiting for an answer. Point at a
   dot (or tap it) for a card with the name, times, length, day and what can be done: Done or Not done, Mark done,
   Edit, Take off this day, Delete. A click pins the card; Esc closes it.
   Underneath: the form (Task or Event, name, optional subject, start and stop with hour, minutes and AM or PM), then
   **Pending**, **To place** (new ones without a day) and **Finished** (with Undo for tasks). Drag a card or a dot onto
   a day, to another day, or back to To place. With a finger, drag a card by its handle (so the page still scrolls)
   or a dot directly. Holding near the top or bottom of the window scrolls; holding over Previous or Next turns the
   month. Without dragging: the date box on each waiting card, or the date in the edit form.
   Times are Dhaka time, like every day in the app. The big screen lists today's events and tasks.
10. **My Progress**, in three tabs:
    - **Overview:** today against the daily goal, streak, hours this month, topics done, quizzes taken and the test
      average; the **AS Progress board chart** for Today, Hours this month and Subject by subject (one highlighter bar
      per person on the board, pale for desk time with a solid core for deep focus, growing live while a timer runs);
      a month calendar shaded by study time against the goal (with a table view); a grades chart; topics per subject.
    - **Tests and grades:** class tests, coaching tests and past papers (topical or yearly), laid out like AS Progress.
      Record the marks, the date, points for improvement and the paper (a PDF or a photo, up to 15 MB). **View paper**
      opens it inside the app: in the browser's own PDF viewer, or drawn page by page with pdf.js where the browser
      has none (phones). **Swap file** puts a different PDF or photo on the test; **Attach a paper** adds one to a test
      without. An A* (90% or more) shows a message, once across both apps.
    - **Notebook:** pages with a title, optional subject and notes, saved as you type.
    Focus Mode shows the Today board too.
11. **Streak and awards:** a day counts when you save a session, finish a quiz or tick a topic. Today still counts
    until midnight. A message (with confetti) appears for every 10 day streak.
12. **Settings:** sync state and Sync now, change password (the AS Progress password too), change deck, daily study goal,
    wallpaper video on or off, glass motion on or off, award messages on or off, clear Deckademy records.
    Accounts are deleted by the AS Progress admin, not here.
13. **Admin:** the same admin account as AS Progress, recognised by a SHA-256 code so no file names it
    (`ADMIN_HASH` in `js/store.js`). The admin picks no board, level or subjects and goes straight to the Admin
    screen: admit or refuse new accounts, shut accounts out or let them back in, switch what each may do, and watch
    the Today board and this month's hours. The admin is never gated, never on any board or list, and its record is
    never changed from the admin screen. Registering the admin username (if the account does not exist yet) makes
    the admin, already admitted.

Not brought over from AS Progress: levels and EXP (left out for now), the feed and nudges, and deleting or renaming
accounts from the admin screen.

## Notes coverage

All 605 topics across the three boards and three levels have notes, at least 3 flashcards and a 3 question quiz
(366 note sets in total; a set is shared only where boards teach the same content, such as O Level Waves).

The notes live in `js/notes/`, one file per subject family. Each entry is keyed by board, level, subject, paper group and
the exact topic name from `js/curriculum.js`:

```js
N(['cie/o/physics/-/Waves', 'edexcel/o/physics/-/Waves'],
  ['Key point one', 'Key point two', ...],                  // notes (4 or more)
  [['Question', 'Answer'], ...],                            // flashcards (3 or more)
  [['Question', ['A', 'B', 'C', 'D'], 1, 'Why B is right'], ...]);   // quiz: correct option index 0 to 3
```

To check nothing is missing or broken, run `node tests/check-notes.js .` from the project folder (Node.js needed).
It fails if any topic has no notes, a quiz question has repeated options or no explanation, or a key has a typo.

## Music (no setup)

Focus Mode has a Music card. Paste a YouTube playlist or video link, or a Spotify playlist, album or song link, and press Play. The player sits in the bottom left corner and keeps playing while you change screens. YouTube pauses when the timer is paused or stopped and carries on when it runs again (switch "Music follows the timer" off to stop that). Spotify does not follow the timer.

* No keys or accounts are needed.
* YouTube only plays when Deckademy is opened from a web address (localhost or Render), not from the file.
* Playlists must be public (or unlisted on YouTube). Watch Later and Liked videos cannot play.
* Spotify plays whole songs only when you are signed in to Spotify in that browser on a computer; otherwise 30 second previews.

## AI Helper (Gemini)

Three parts, on the AI Helper screen (#ai) and in the "Ask AI" drawer on every screen:

* **Assistant (Gemini).** Does anything the app does: add, move, finish or delete calendar items, start, pause or stop the timer, log study time, tick topics, open notes and quizzes, save tests and attach papers, read papers, settings, music. Every change shows a line with Undo. Deleting always shows a card first and only the Delete button deletes. Files (PDF or photo) can be attached in the chat.
* **Weakness Spotter.** Reads a test's paper question by question and names the topic, the subtopic and the exact kind of question ("Range of a composite function fg(x)", not "Functions"). Gemini reads it in one of three ways: a marked script (it reads the ticks and marks, handwriting included), your unmarked answers with the mark scheme as a second file (it marks them against the scheme), or the question paper only (you type the marks you lost on each question). Labels already used are sent with each read, so the same kind of question keeps the same name. The weak spots list is plain arithmetic (js/weakness.js, comment at the top): marks lost over marks available, recent papers weighted more.
* **Predicted grades.** A formula, not AI (js/predict.js, comment at the top), shown with its working on the screen.

Every live AI answer shows "AI can make mistakes" (hackathon rule).

### Setting it up (once, by the owner)

No AI key ever goes in the browser. A small Supabase server function holds the key.

1. **Gemini key (free).** Go to aistudio.google.com, sign in, press "Get API key", create a key and copy it.
2. **Create the function.** Supabase dashboard (the AS Progress project) > Edge Functions > Deploy a new function > Via editor. Name it exactly `ai`. Paste the whole of `supabase/functions/ai/index.ts` and press Deploy.
3. **Turn off JWT checking for it.** Open the `ai` function > Details, switch off "Enforce JWT verification" (or "Verify JWT"), save. The function checks the Deckademy account itself.
4. **Add the key.** Edge Functions > Secrets: add `GEMINI_API_KEY` with the key from step 1.
5. Reload Deckademy and open AI Helper. It should say "Gemini connected".

Optional secrets: `GEMINI_MODEL` (default gemini-3.8-flash), `DAILY_GEMINI` (chat requests per person per day, default 200), `DAILY_READS` (paper reads per person per day, default 20). Usage counts are kept in the app_storage row `ai:usage`.

Who can use it: only a signed-in Deckademy account. Each request carries the account id and its password code, and the function checks them against the record. Only files in the project's pdfs bucket can be read. The password codes sit in a table the browser can read, so this check stops casual misuse, not a determined person. On Gemini's free tier the worst case is someone using up your free requests for the day; it cannot cost money unless you add billing to the Google project.

The AI works from localhost, from Render and from the file. It needs the internet. Gemini's free tier allows only a few requests a minute; if it says the limit is used up, wait a minute.

## AI content and checking (hackathon rule)

The notes, flashcards and quiz questions were written with AI help, in original wording (not copied from ZNotes,
Save My Exams or any revision site). The rules say the team must check AI study content before users see it,
so a teacher or strong student should review each subject before the demo. The app tells students this on
My Learning and on every study screen: "Written with AI help. AI can make mistakes, so check anything important
against your textbook or teacher."

## Look and effects

- **Calm palette:** slate and charcoal surfaces, muted steel blue accents and cool off-white text. No neon and no
  glows. The colours are the tokens at the top of `css/styles.css`; spacing steps are `--sp-1` to `--sp-7`.
- **Subject colours** are eight calm tones (blue, clay, teal, sand, rose, sage, violet, olive) in `js/app.js`
  (`SUBJECT_LOOK`). They were checked as a set on the panel colour: each clears 3:1 contrast, and subjects that sit
  side by side in a usual deck can be told apart, colour blindness included. Each always comes with its name.
- **Wallpaper:** the Spaceman live wallpaper, kept quiet: grey, lower contrast and darker (the `filter` on `.wallpaper`),
  tinted slate blue (`.wallpaper-tint`) and dimmed behind the screens (`.wallpaper-dim`). It loops for 29 seconds at
  60 fps (`media/wallpaper.mp4`, with `media/wallpaper.webm` as a fallback and `media/wallpaper.jpg` while it loads).
  The artwork belongs to its creator; it is included for private use only.
- **Glass:** the top bar, the home cards and the timer pod are liquid glass (almost clear, frosting on hover; in Chrome
  and Edge the rim bends the wallpaper like a thick lens; edges stretch towards the pointer, a droplet follows it and a
  press sends a ripple). Nothing moves while the pointer is away.
- **Buttons:** white for the main action, dark blue for the rest, outlined for quieter ones.
- **Timer pod:** title and subject, the clock, the mode, then the sitting's buttons (Pause, Stop and save), the other
  views (Big screen, Pop out timer), and Discard on its own under a line, so it is hard to press by mistake.
- **Charts:** one blue for bars and a single blue ramp for the month calendar (steps checked for even lightness and
  contrast); each person's AS Progress colour is shown toned down on the boards.
- **Study screen:** a panel over a blurred page in the subject's colour. Flashcards flip in 3D; wrong answers shake;
  the score fills a ring. On phones it slides up from the bottom.
- With reduced motion turned on, the wallpaper stays still and other animation stops.

## Files

| File | What it does |
|---|---|
| `index.html` | The single page and the wallpaper video. Loads the CSS and the scripts. |
| `media/` | The wallpaper loop (WebM and MP4) and its still picture. |
| `css/styles.css` | All styling and animations. Colours and fonts are at the top. |
| `js/curriculum.js` | All boards, levels, subjects, papers and topics. Edit this file to fix syllabus data. |
| `js/vendor/supabase.js` | The Supabase client library (v2), saved here so the app opens offline. MIT licence in `supabase-LICENSE.txt`. |
| `js/cloud.js` | The link to the AS Progress database: copy on the device, careful merging before each save, retries, live changes. The project address and key are at the top. |
| `js/store.js` | Accounts (AS Progress logins, the admin's approval), the deck, quiz scores and password checks. |
| `js/notes/_core.js` | The notes library and the key format. |
| `js/notes/*.js` | Notes, flashcards and quizzes, one file per subject family (o-physics, al-chem-organic and so on). |
| `js/study.js` | The study screen: notes, flashcards and quiz. |
| `js/liquid-glass.js` | The liquid glass on the top bar, the home buttons and the timer pod: stretching edges, droplet, ripples and rim refraction. |
| `js/track.js` | Study records in the AS Progress format: timer (with pause), sessions, tests, grades and papers, awards; plus streak, calendar tasks, your own notes and flashcards, notebook, topic ticks and settings. |
| `js/timer.js` | The running timer on every screen: the dock, the pop-out window and the clock in the tab title. |
| `js/bigscreen.js` | The big screen: the clock and today's tasks, full screen on near black. |
| `js/paper.js` | The paper viewer: a test's PDF or photo inside the app, and Swap file. |
| `js/vendor/pdfjs/` | pdf.js 3.11 (Mozilla, Apache 2.0 licence in `LICENSE.txt`), loaded only where a browser cannot show PDFs itself. |
| `js/pages/kit.js` | Small parts shared by the pages below (page heading, pill buttons, switches, delete-twice buttons). |
| `js/pages/focus.js` | Focus Mode. |
| `js/pages/board.js` | The AS Progress board chart (Today, Hours this month, Subject by subject) and who is on the board. |
| `js/pages/admin.js` | The Admin screen. |
| `js/pages/calendar.js` | My Calendar: the month with its dots and detail cards, the form, Pending, To place, Finished, and drag and drop. |
| `js/config.js` | Site settings: the Google Client ID for Google Calendar (empty hides it). |
| `js/gcal.js` | Google Calendar: sign in with Google (token in memory only), the Deckademy calendar, one way sync, the student's own Google events for My Calendar. |
| `js/music.js` | Music: saved YouTube and Spotify links, the corner player, following the timer. |
| `js/ai.js` | Talks to the AI server function (supabase/functions/ai). Holds no key. |
| `js/ai-tools.js` | What the assistant can do: one tool per app action, with Undo by comparing the record before and after. |
| `js/ai-chat.js` | The Ask AI drawer: the conversation with Gemini, tools, Undo, delete cards, attachments. |
| `js/weakness.js` | Weakness Spotter: reading papers (Gemini) and the weak spots arithmetic. |
| `js/predict.js` | Predicted grades: the formula. |
| `js/pages/ai.js` | The AI Helper screen (#ai). |
| `supabase/functions/ai/index.ts` | The server function: account check, daily limits, the Gemini key. Paste into Supabase. |
| `js/checkin.js` | "Did you finish it?" when a task's time is up, on any screen; keeps the calendar in step as time passes. |
| `js/pages/progress.js` | My Progress: the Overview tab (readouts, board charts, month calendar, grades, topics) and its tabs. |
| `js/pages/tests.js` | The Tests and grades tab. |
| `js/pages/notebook.js` | The Notebook tab. |
| `js/pages/settings.js` | Settings. |
| `js/app.js` | The screens, the top bar, moving between them, awards and the effects. The app name is set at the top. |
| `js/arc-gallery.js` | TEST: WebGL carousel that bends as it moves (plain JS port of the React ArcGallery component). |
| `js/gallery-test.js` | TEST: draws a picture for each subject and shows the carousel at the bottom of the page. |
| `tests/check-notes.js` | Checks every topic has complete notes. |
| `fonts/` | Font files, so the app works offline. |

## Bangla Medium (SSC and HSC)

Hidden for now. The data is still in `js/curriculum.js`; set `hidden: false` on the `nctb` board to bring it back.
It has no notes yet, so the checker would then report those topics as missing.

## Test: subject gallery at the bottom of the page

A WebGL strip of Cambridge AS subjects. Scrolling the page moves it, dragging throws it, and the faster
it moves the more it bends. To remove it, delete the `arc-test` section and the two gallery script tags in
`index.html`, the two gallery files in `js/`, and the "Arc gallery test" block at the end of `css/styles.css`.

## Privacy and safety (hackathon rule: sample data only, no real names or passwords)

- Students use a **username**, not their real name. The form says so.
- Passwords are **never saved as typed**. As in AS Progress, the record holds the SHA-256 code of
  `asprogress:<username>:<password>` (no random salt, so AS Progress logins keep working).
- Data is **online**, in the AS Progress Supabase database, with a copy in the browser.
- The Supabase key in `js/cloud.js` is the same publishable key AS Progress ships. Anyone with the app's files can use it
  to read or change the `app_storage` table unless row level security is set up in Supabase. For the hackathon demo,
  use sample accounts, or point `js/cloud.js` at a separate Supabase project.
- **Google Calendar** is off unless a Client ID is set in `js/config.js`. Its sign-in token is never stored; see
  *Google Calendar* above. For the hackathon demo, connect a test Google account, not a personal one.

## Credits

- Supabase client: supabase-js v2 (Supabase, MIT licence).
- PDF drawing: pdf.js 3.11 (Mozilla, Apache 2.0 licence).
- Fonts: Unbounded (The Unbounded Project Authors) and Figtree (Erik Kennedy), both under the SIL Open Font License, via Fontsource.
- Syllabus topics: team syllabus compendium, cross-checked with CIE, Oxford AQA and Pearson Edexcel websites.
- Notes, flashcards and quizzes: written with help from Claude (Anthropic); to be reviewed by the team.
- Focus Mode, tests and grades, My Progress, streak and awards: ported from the team's AS Progress tracker (React and Supabase) to plain JS, offline.
- Liquid glass buttons: design adapted from the "Liquid Glass Wordmark Footer" component by Troy Lorents (Automate Flows), ported from React to plain JS.
- Built with help from Claude (Anthropic) for code and design.
