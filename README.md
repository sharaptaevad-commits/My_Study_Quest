# MyStudyQuest

## AI тапсырма және тест генераторы

Мұғалімдер topic негізінде тест және практикалық тапсырма жасай алады. Барлық генерация серверде іске асады; `LLM_API_KEY` тек `.env` ішінде сақталуы керек.

Негізгі endpoint-тер:

- `POST /api/generate/test`
- `POST /api/generate/task`
- `POST /api/generate/personal`
- `GET /api/drafts/:id`
- `PATCH /api/drafts/:draftId/questions/:questionId`
- `DELETE /api/drafts/:draftId/questions/:questionId`
- `POST /api/drafts/:draftId/questions/:questionId/regenerate`
- `POST /api/drafts/:id/publish`
- `GET /api/tests`
- `GET /api/tests/:testId`
- `POST /api/tests/:testId/submit`
- `POST /api/practical/:attemptId/review`

A browser-first, multilingual learning demo for university IT students. It works without a build step and saves demo progress in `localStorage`.

## Run

Open `index.html` in a browser. For API-backed imports and AI, serve the folder from a local web server and set `window.MYSTUDYQUEST_CONFIG.apiBaseUrl` in `index.html` to your backend URL. Keep provider credentials on the server; never put an AI key in browser code.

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
- `DB_PATH`: SQLite file path (default `server/data/mystudyquest.sqlite3`).
- `LLM_API_KEY`: server-side API key; required to generate course missions.
- `LLM_BASE_URL`: API base URL (default `https://api.openai.com/v1`).
- `LLM_MODEL`: model name (default `gpt-4o-mini`).
- `LLM_CONCURRENCY`: concurrent topic generations, from 1 to 5 (default `2`).
- `LLM_CHUNK_CHARS`: per-chunk character budget for the Stage-1 outline analysis of long documents (default `9000`).
- `XP_PER_LEVEL`: total XP threshold multiplier for levels (default `500`).
- `DAILY_MISSION_XP_CAP`: maximum XP from one mission in one UTC day (default `150`).
- Focus Mode: each completed 25-minute focus session awards `10` XP (constant `FOCUS_XP_PER_SESSION`) up to `8` sessions per UTC day (constant `FOCUS_SESSIONS_PER_DAY`).

The service validates generated mission JSON with Zod and retries once if the response is invalid. The prompt constrains generation to the uploaded text. Upload status is polled through `/api/documents/:documentId`; the browser never receives provider credentials or quiz answer keys. Mission completion accepts answers only, then calculates and stores XP on the server. Quiz bonuses are capped per mission per day; mission base XP is awarded once.

Run `npm.cmd test` for the gamification, mission-schema, course-progress, and topic-splitting tests. The anonymous cookie is intended for this local demo; add real authentication and production hardening before deploying to multiple users.

## Teacher two-stage document pipeline

Teachers upload course material and build a publishable course in two explicit stages. The document is **read and understood first**, then content is generated only from it. The teacher confirms the outline before any mission content is generated, and can edit, verify, and publish.

### Stage 1 — Analyze

1. The teacher uploads a PDF/DOCX/PPTX/TXT (max 10 MB) on the **Upload Material** page. Text is extracted per page/slide and page numbers are kept. Scanned PDFs with no selectable text are rejected with a clear error (`PDF_NO_TEXT`).
2. The document is sent to the LLM (server-side only) to produce a structured **outline** in strict JSON: `title`, `language`, and `topics[{id, title, summary, keyConcepts[], definitions[], difficulty, sourcePages[]}]`. For long documents the pages are summarized chunk by chunk (map) and then merged into a single outline (reduce).
3. The document stops in a **waiting-for-confirmation** state (`progress_step = awaiting_confirmation`) and the outline is shown to the teacher as an **editable draft**: rename, delete, merge, split, reorder, and change difficulty. The teacher presses **Confirm outline**.

### Stage 2 — Generate

Only after confirmation, a mission is generated **per topic** (in parallel, capped by `LLM_CONCURRENCY`): a summary, flashcards, a 5-question quiz, and 2–3 practical tasks, using **only the document content**. Every quiz question and flashcard carries a `sourcePage` and a short `sourceQuote` (under 20 words) copied from the document.

- All LLM output is validated with Zod and retried once on invalid output (`INVALID_LLM_OUTPUT`).
- A **verification pass** (a second LLM call) checks each question and flashcard against its source quote and the topic text; items whose answer is not supported by the document are dropped and the topic is flagged.
- The result is saved as a **draft** course. The teacher can edit text, change the correct answer, delete or regenerate any item, and see the source quote next to each question.
- The teacher then chooses a **group** and an optional **deadline** and **Publish**s. Only published courses are visible to students.

Processing progress is surfaced to the browser by polling `GET /api/documents/:documentId`, which reports the current step: `reading → analyzing → awaiting_confirmation → generating → verifying → ready` (students see `reading → splitting → generating → ready`).

### Teacher pipeline endpoints

All under `apiBaseUrl`, teacher role required where noted:

- `POST /api/documents/upload` (multipart `file`, `mode=material`) → `202 {documentId, courseId}`; kicks off Stage 1.
- `GET /api/documents/:documentId` → status, `progress`, `progress_step`, and `outline` while awaiting confirmation.
- `PATCH /api/documents/:documentId/outline` (teacher) with `{operations:[…]}` where each operation is one of `rename`, `difficulty`, `delete`, `move`, `merge`, `split` → updated `outline`.
- `POST /api/courses/:courseId/confirm` (teacher) → `202`; runs Stage 2 (generate + verify) in the background.
- `GET /api/courses/:courseId/groups` (teacher) → the teacher's own groups for the publish step.
- `POST /api/courses/:courseId/publish` (teacher) with `{groupId, deadlineAt?}` → publishes to the group; only then is the course visible to group members.
- `PATCH /api/courses/:courseId/topics/:topicId/mission` (teacher) → edit a whole mission (including correct answers).
- `POST /api/courses/:courseId/topics/:topicId/regenerate-item` (teacher) with `{kind, index?}` → regenerate one item.

The verification and outline steps are unit-tested with a mocked LLM (`globalThis.fetch`) in `tests/outline-generator.test.js`, `tests/mission-verifier.test.js`, and `tests/course-generator.test.js`.

## Large personal materials

The **My Materials** and **Upload Syllabus** pages support multiple resumable tus uploads in 8 MiB chunks. File bytes stay on the server's private disk; only upload metadata is kept in browser storage. Each signed-in user can list and manage only their own files. Uploads are checked against both the filename extension and file signature, then queued for background extraction, chunking, and embedding. Status progresses through `uploading → uploaded → processing → ready` (or `error`).

Processing failures persist a safe diagnostic, error code, and processing stage. The server logs the failure with the API key redacted; the materials list shows a short Kazakh reason and offers **Қайта өңдеу**.

Supported formats: PDF, DOCX, PPTX, TXT, Markdown, EPUB, CSV, MP3, MP4, JPG/JPEG, and PNG. Scanned PDFs and images require Tesseract; PDF extraction also uses Poppler (`pdftotext`, `pdfinfo`, `pdftoppm`), audio/video requires FFmpeg, and transcription uses the configured Whisper-compatible API. Embedding requires `LLM_API_KEY` and an OpenAI-compatible `/embeddings` endpoint. Provider credentials remain server-side.

The tus upload endpoint is `POST /api/material-uploads` followed by tus `HEAD`/`PATCH` requests to the returned `Location`. Other authenticated endpoints are `GET /api/materials`, `DELETE /api/materials/:fileId`, `POST /api/materials/:fileId/reprocess`, `PATCH /api/materials/:fileId/assign` with `{ "topicId": "..." }` (or `null` to unassign), and `POST /api/analyze-syllabus` with `{ "fileId": "..." }`. Syllabus analysis accepts only a ready file explicitly marked as a syllabus. The analysis and generation pipeline retrieves relevant stored text chunks rather than sending whole library files to the model.

Configure `MAX_FILE_SIZE_GB` (default `5`), `USER_QUOTA_GB` (default `20`), `MATERIAL_STORAGE_DIR`, and `MATERIAL_UPLOAD_TIMEOUT_MS` in `.env`. Keep the private storage directory on a persistent volume with restrictive filesystem permissions and enough free space for active uploads and extracted text. The SQLite job queue resumes interrupted jobs when the server starts.

### Reverse proxy note

When using nginx or another reverse proxy, forward tus `POST`, `HEAD`, and `PATCH` requests without buffering the upload body, allow request bodies larger than the 8 MiB chunks, and set read/send timeouts to accommodate slow connections. For nginx, a location similar to this is a starting point (adjust the host, TLS, and timeout policy for your deployment):

```nginx
location /api/material-uploads {
    client_max_body_size 16m;
    proxy_request_buffering off;
    proxy_read_timeout 12h;
    proxy_send_timeout 12h;
    proxy_pass http://127.0.0.1:3000;
}
```

Proxy size or timeout defaults can reject an upload even when the application quota allows it; surface a clear retry/deployment message to users and operators when the reverse proxy is the limiting layer.
