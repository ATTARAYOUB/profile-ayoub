# Ayoub Attar — Portfolio

Premium personal portfolio for **Ayoub Attar** (Eagle1st), built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.
Live site: **https://profile-ayoub.pages.dev/**

## Highlights

- Distinctive dark editorial design (not a template)
- Real content sourced from Ayoub's existing portfolio and public GitHub projects
- Responsive, accessible, and performance-conscious
- Animated UI with `prefers-reduced-motion` support
- Project showcase with filters and detail modal
- Contact form with validation, honeypot, and configurable endpoint
- Grounded portfolio chatbot with optional server-side OpenAI Responses API
- SEO-ready (meta tags, Open Graph, Twitter card, sitemap, robots)

## Tech stack

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** icons

## Getting started

### Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

### Type check

```bash
npm run typecheck
```

### Lint

```bash
npm run lint
```

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project structure

```text
src/
  components/
    chatbot/       # ChatWidget, ChatWindow, ChatMessage, suggestions, typing
    layout/        # Nav, Footer
    ui/            # Reusable UI (Reveal, headings)
  sections/        # Page sections (Hero, About, Skills, Projects, etc.)
  data/            # Centralized typed content (profile, projects, experience...)
  lib/             # Local chatbot retrieval and knowledge indexing
  services/        # Chat request client with offline fallback
  App.tsx
  main.tsx
  index.css
functions/
  api/chat.ts      # Cloudflare Pages Function (OpenAI + rate limiting)
public/
  assets/          # Project illustrations and legacy images
  images/          # Authentic profile photo
  favicon.svg
  og-image.svg
  robots.txt
  sitemap.xml
scripts/
  sync-github.mjs  # Refreshes src/data/github-repos.json
```

## Updating content

Most personal content lives in `src/data/`:

- `src/data/profile.ts` — name, bio, contact, links, languages
- `src/data/stats.ts` — centralized, derived profile statistics
- `src/data/skills.ts` — skill groups
- `src/data/projects.ts` — project case studies
- `src/data/experience.ts` — work history
- `src/data/education.ts` — education
- `src/data/certifications.ts` — certifications, language credentials, and training
- `src/data/github-repos.json` — verified public GitHub repository snapshot
- `src/data/chatbotKnowledge.ts` — verified chatbot knowledge, section links, and suggested questions

Update these files to change the site without touching component logic.

## Profile statistics

`src/data/stats.ts` is the single source for the four About-section statistics. It derives each value instead of hardcoding it:

- **Years in healthcare technology** — full years since the earliest verified healthcare role (Medical Expert Sarl, Jun 2022), calculated at runtime.
- **Public repositories** — original (non-fork, non-archived) repositories from a GitHub API snapshot.
- **Certifications** — only items marked `kind: "certification"`; training courses are excluded.
- **Languages spoken** — the length of `profile.languages`.

Refresh the GitHub snapshot after adding or removing repositories:

```bash
npm run stats:github
```

Set `GITHUB_TOKEN` to avoid anonymous API rate limits.


## Contact form configuration

The contact form works in two modes:

1. **Direct endpoint mode (recommended for production):** set `VITE_CONTACT_ENDPOINT` to a form endpoint (for example Formspree, Getform, or your own API). The form will POST JSON.
2. **Email draft fallback (default):** if no endpoint is set, submitting validates the form and offers a prefilled email draft to `attar.ayoub@outlouk.com` instead of claiming the message was sent.

Create a local env file from the example:

```bash
cp .env.example .env
```

Then set:

```env
VITE_CONTACT_ENDPOINT=https://your-form-endpoint.example.com
```

> Never commit secrets. `.env` files are ignored by git.

## Portfolio assistant (chatbot)

The floating assistant is global, keyboard accessible, reduced-motion aware, and grounded in the same verified data as the site.

- `src/data/chatbotKnowledge.ts` — central verified knowledge base with source links.
- `src/lib/chatbotRetrieval.ts` — local keyword/synonym retrieval for English, French, and Moroccan Darija, plus the honest missing-information fallback.
- `src/services/chatbotService.ts` — calls `/api/chat`, enforces a client timeout, and falls back to local retrieval if the API is unavailable.
- `functions/api/chat.ts` — Cloudflare Pages Function. Validates input, rate-limits per IP, calls the OpenAI Responses API with `store: false`, and never exposes the API key.

### Configuration

The chatbot has two modes:

1. **AI mode (optional):** set a server-side `OPENAI_API_KEY`. The Pages Function calls the OpenAI Responses API and answers only from the retrieved portfolio context.
2. **Local fallback (default):** with no key, answers still come from the verified local knowledge base. The UI clearly labels this mode.

Environment variables (see `.env.example`):

```env
OPENAI_API_KEY=            # server-side secret, never VITE_
OPENAI_MODEL=gpt-4o-mini   # optional
CHAT_RATE_LIMIT_PER_MINUTE=10
VITE_CHAT_ENDPOINT=        # optional override, defaults to /api/chat
```

Set `OPENAI_API_KEY` in the Cloudflare Pages dashboard (**Settings → Environment variables**, encrypted) or with:

```bash
npx wrangler pages secret put OPENAI_API_KEY
```

Never prefix the key with `VITE_`; Vite exposes `VITE_*` values to the browser. `.env.example` contains placeholders only.

### Safety and privacy

- Messages are validated (role, count, length) and capped at 10 turns / 1,000 characters each.
- The function refuses unrelated questions and uses the exact fallback: “I don't have verified information about that yet. You can contact Ayoub directly for details.”
- Rate limiting is an in-isolate sliding window (default 10 requests per IP per minute). For strict global limits across isolates, move the counter to Cloudflare KV or a Durable Object.
- Conversations are not stored by the app, and OpenAI requests use `store: false`. Do not send confidential information through the chat.

### Profile photo

The authentic portrait is stored at `public/images/ayoub-attar-profile.jpg` and reused in the Hero, About, and assistant header with the alt text **“Ayoub Attar — professional profile photo”**. Replace that file only with Ayoub's real portrait; do not substitute stock or generated images.

## Deploy to Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare Pages, create a new project from the `ATTAR-AYOUB/ATTAR-AYOUB` repository.
3. Use these build settings:

   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 20 (recommended)

4. (Optional) Add environment variable `VITE_CONTACT_ENDPOINT` in Cloudflare Pages settings.
5. (Optional) Add the encrypted `OPENAI_API_KEY` secret (and optional `OPENAI_MODEL` / `CHAT_RATE_LIMIT_PER_MINUTE`) so the chatbot can use the AI backend.
6. Deploy. The site is configured for `https://profile-ayoub.pages.dev/`.

## Notes on content accuracy

- Personal details, experience, education, and contact info are based on the existing public portfolio and Ayoub's public LinkedIn profile.
- The MHS — Morocco Healthcare Supplier role and the TCF TP B1 certification were added from Ayoub's public LinkedIn profile and user-provided information.
- Projects are based on real public GitHub repositories from [@ATTARAYOUB](https://github.com/ATTARAYOUB).
- Project visuals are custom illustrative covers (not fake product screenshots). Replace with real screenshots in `public/assets/projects/` when available.

## License

Personal portfolio project. All personal content © Ayoub Attar.
