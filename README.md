# Semester Quest

A browser-first, multilingual learning demo for university IT students. It works without a build step and saves demo progress in `localStorage`.

## Run

Open `index.html` in a browser. For API-backed imports and AI, serve the folder from a local web server and set `window.SEMESTER_QUEST_CONFIG.apiBaseUrl` in `index.html` to your backend URL. Keep provider credentials on the server; never put an AI key in browser code.

## Main Files

- `index.html`: App entry point and API base URL configuration.
- `script.js`: Six-language UI, semester parser, tasks, XP, levels, quiz, goals, progress, and local persistence.
- `styles.css`: Responsive app design and interaction states.
- `knowledge-tree.html`: Standalone Canvas 2D tree and reusable embedded tree view. The app passes the derived semester stage using `?embed=1&stage=0..6`; the standalone page keeps its seven stage test buttons.

## Local Features

The demo includes the Dillola sample account, editable profile name, manual subject and assignment entry, pasted/TXT/CSV syllabus parsing, task completion, XP and level progression, a pausable 25-minute focus timer, quiz tracking, a local goal plan, progress charts, rewards, and a semester-driven tree. Changes are stored locally in the current browser profile, not shared between devices or users.

The local syllabus parser is heuristic. PDF/DOCX extraction and model-generated tutor, goal-plan, quiz, and semester analysis require a backend. If the API URL is unset or unavailable, tutor and quiz interactions fall back to the bundled localized demo behavior.

## Existing features connected to generated course data

When a backend is connected and a document course exists, the four pre-existing dashboard features read their data from the API instead of hardcoded demo values. Without a backend they keep the original demo behavior unchanged.

- **Knowledge Tree** (`My Knowledge Tree` card): the tree still grows by overall semester stage, and below it a **topic branch list** shows one branch per topic of the active course. Each branch shows its state — `🔒` locked, `🌱` available, `❀` bloomed — and the topic title. Completing a topic's mission blooms that branch.
- **My Semester** (`My Semester` page + dashboard `My Semester` card): the overall % and per-course bars come from completed missions ÷ total missions of the uploaded courses, replacing the static demo subjects. With no courses the original subject grid is shown.
- **AI-generated test card** (`Today's Tasks`): the question is pulled from the generated 5-question quiz of the selected topic (or the next unlocked topic of the active course by default). A topic selector lists every course topic; code-output question types are preserved for programming courses. Submitting compares the answer to the stored correct index.
- **Focus Mode** (`Today's Tasks`): the *current mission* label is the next unlocked mission from the active course. Finishing a 25-minute session awards XP through the server (authoritative, daily-capped) via `POST /api/focus/sessions` and refreshes the gamification profile; with no backend it falls back to the original local +25 XP.

The *Today's Mission* card on the dashboard also shows the next unlocked mission with its per-topic XP reward and opens the real mission page when a course is present.

## Optional Backend Contract

The browser sends requests to these same-origin routes under `apiBaseUrl`:

- `POST /api/semester/analyze` with JSON `{ "text": "...", "language": "kk" }`; return `{ "subjects": [{ "name": "...", "topics": [] }], "assignments": [] }`.
- `POST /api/semester/analyze-file` with multipart fields `file` and `language`; return the same subject/assignment shape.
- `POST /api/ai/tutor` with `{ "query": "...", "messages": [], "subjects": [], "quizStats": {}, "language": "...", "level": 8 }`; return `{ "reply": "..." }`.
- `POST /api/ai/goal-plan` with the goal and learning context; return `{ "steps": ["..."] }`.
- `POST /api/ai/quiz` with the weakest subject/topic and source outline; return `{ "question": { "type": "...", "text": "...", "options": [], "answer": "..." } }`.

The connected-course endpoints used by the dashboard are all same-origin under `apiBaseUrl` and are covered by the Document → Gamified Course service below, including `POST /api/focus/sessions` with `{ "minutes": 25 }` → `{ "awardedXp": 10, "capped": false, "totalXp": n, "level": n }`.

The existing sample profile and non-document activities remain a local browser demo. The document-course service uses an anonymous, signed browser cookie and SQLite; it does not provide production account authentication or cross-device identity.

## Document → Gamified Course

The optional Node.js backend supports private document uploads, course generation, mission quizzes, server-authoritative XP, streaks, achievements, and spaced review. It accepts PDF, DOCX, PPTX, and TXT files up to 10 MB. The uploaded file and extracted text are stored in SQLite. PDF files without selectable text (for example, scanned PDFs) are rejected with a readable error.

### Configure and run

1. Use Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Set `LLM_API_KEY` to a key for an OpenAI-compatible chat-completions API, choose `LLM_MODEL`, and set a long random `SESSION_SECRET`. Keep `.env` private; AI credentials are read only by the server.
4. In PowerShell, run `npm.cmd install` and then `npm.cmd start`.
5. Open `http://localhost:3000`. The server hosts the existing app and its `/api` endpoints on the same origin.

### Environment variables

- `PORT`: HTTP port (default `3000`).
- `SESSION_SECRET`: signs the HTTP-only anonymous-user cookie. Required in production; development has a local-only fallback.
- `DB_PATH`: SQLite file path (default `server/data/semester-quest.sqlite3`).
- `LLM_API_KEY`: server-side API key; required to generate course missions.
- `LLM_BASE_URL`: API base URL (default `https://api.openai.com/v1`).
- `LLM_MODEL`: model name (default `gpt-4o-mini`).
- `LLM_CONCURRENCY`: concurrent topic generations, from 1 to 5 (default `2`).
- `XP_PER_LEVEL`: total XP threshold multiplier for levels (default `500`).
- `DAILY_MISSION_XP_CAP`: maximum XP from one mission in one UTC day (default `150`).
- Focus Mode: each completed 25-minute focus session awards `10` XP (constant `FOCUS_XP_PER_SESSION`) up to `8` sessions per UTC day (constant `FOCUS_SESSIONS_PER_DAY`).

The service validates generated mission JSON with Zod and retries once if the response is invalid. The prompt constrains generation to the uploaded text. Upload status is polled through `/api/documents/:documentId`; the browser never receives provider credentials or quiz answer keys. Mission completion accepts answers only, then calculates and stores XP on the server. Quiz bonuses are capped per mission per day; mission base XP is awarded once.

Run `npm.cmd test` for the gamification, mission-schema, course-progress, and topic-splitting tests. The anonymous cookie is intended for this local demo; add real authentication and production hardening before deploying to multiple users.
