# The Book — Psychology & Statistics Study Studio

A zero-cost, token-efficient web app that turns your **NotebookLM** courses (plus Google Drive files and local PDFs/reading lists) into interactive university-level **Learning Books** powered by the free-tier **Gemini API**.

## Quick Start (Try Immediately — No Keys Required)

Double-click **`start.cmd`** (or run in a terminal):

```powershell
npm.cmd run dev
```

Then open **http://localhost:5173** in your browser. It opens with a complete, pre-built **Statistiek 2 — Psychologie** demo Learning Book including:
- Mandatory reading list checklist & progress tracking
- 6 interactive chapters with LaTeX formulas (KaTeX), intuition boxes, psychology examples, SPSS/APA tips & exam pitfalls
- **Interactive Statistics Labs**: Distribution & p-value plotter ($z$, $t$, $\chi^2$, $F$), Statistical Power visualizer, interactive OLS Regression scatter plot, One-Way ANOVA signal-to-noise lab, and Concept Map
- Worked exam-level drills with progressive hints + multiple-choice exam quiz
- SM-2 spaced-repetition flashcards & searchable glossary

---

## Connecting Your Own Courses (\$0 / Free Tiers)

Click **Setup** in the bottom-left corner of the app to configure both free integrations (stored locally in `.data/config.json`, or in `.env`):

### 1. Free Gemini API Key (Google AI Studio)
1. Visit [aistudio.google.com/apikey](https://aistudio.google.com/apikey) and click **Create API key**.
2. Paste it in **Setup → Gemini AI (Free Tier)** and click **Test & Load Models**.
3. Pick a recommended free **Flash** model and click **Save**.

*Note: On Google's free tier, prompts may be used by Google to improve models. Generated books are saved locally in `.data/books.json` so re-reading, flashcards, quizzes, and labs use zero extra API calls.*

### 2. Free NotebookLM + Google Drive Connection (Personal `@gmail.com`)
Google's official **Gemini Notebook API** (`notebook.googleapis.com`) is free in Public Preview for personal Google accounts (note: university Google Workspace accounts aren't supported on the free consumer preview endpoint).

1. Open [console.cloud.google.com](https://console.cloud.google.com/) and create a free project (no billing required).
2. Under **APIs & Services → Library**, enable **Gemini Notebook API** (`notebook.googleapis.com`) and **Google Drive API**.
3. Under **OAuth consent screen**, pick **External** and add your personal `@gmail.com` as a **Test user**.
4. Under **Credentials → Create Credentials → OAuth client ID → Web application**, add this Authorized redirect URI:
   ```
   http://localhost:3001/api/auth/callback
   ```
5. Paste the **Client ID**, **Client Secret**, and optional **Project ID** in **Setup → NotebookLM + Drive (OAuth)**, save, and click **Sign in with Google**.

> **Tip about PDFs inside NotebookLM:** The free Gemini Notebook API preview lists your notebooks, sources, and inline text sources, but does not expose raw bodies of uploaded PDFs. Attach the same PDF from **Google Drive** or drag-and-drop it directly into the course workspace for full chapter-by-chapter depth.

---

## Useful Commands

- `npm.cmd run dev` — starts backend (`:3001`) and frontend (`:5173`) together
- `npm.cmd run typecheck` — runs TypeScript type checking
- `npm.cmd run build` — builds production frontend into `dist/`
