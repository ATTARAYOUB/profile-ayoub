# Pre-Deployment Audit — profile-ayoub

**Repository:** https://github.com/ATTARAYOUB/profile-ayoub  
**Branch:** `deploy/current-portfolio` (up to date with `origin/deploy/current-portfolio`)  
**Owner:** Ayoub Attar — Full-Stack Developer | Healthcare IT & Medical Technology  
**Audit Date:** 12/7/2026  

## 1. Current Architecture

- **Framework:** React 18.3.1 + TypeScript 5.6.3 (strict mode)
- **Build tool:** Vite 6.0.3
- **Styling:** Tailwind CSS 3.4.16 (PostCSS + Autoprefixer), custom CSS in `src/index.css`
- **Animations:** Framer Motion 11.15.0
- **Icons:** Lucide React 0.468.0
- **Routing:** None — single-page application (SPA) using anchor-based section navigation
- **State management:** Local React state only
- **Data layer:** Centralized typed content in `src/data/`
- **Backend features:** Cloudflare Pages Function (`functions/api/chat.ts`) for optional AI chatbot; local fallback when no API key is configured
- **Scripts:** `scripts/sync-github.mjs` refreshes `src/data/github-repos.json` from the GitHub REST API

## 2. Existing Features

- Single-page portfolio with 8 scroll sections (Home/Hero, About, Skills, Projects, Experience, Missions, Education, Contact)
- Hero section with animated avatar card, typing role effect, availability badge, location, primary/secondary CTAs, and social links
- About section with profile bio, stats cards, contact details, languages
- Skills section organized into 6 category cards with hover states and an "Always learning" card
- Projects section with category filters (All/Web/Desktop/Full-Stack), project cards, detail modal, and "See more on GitHub" link
- Experience section with a vertical timeline, tenure label, and role highlights

## 3. Design Weaknesses

1. **Color palette is functional but not premium.** The palette uses `#080B12` (base), `#3B82F6` (accent blue), `#22D3EE` (accent2 cyan). Per the brief, the target identity is deep navy, black, white, electric blue, and subtle purple accents. Purple is present in Tailwind config but not strongly integrated into the hero or project cards.
2. **Typography hierarchy relies heavily on Inter and Space Grotesk.** It is readable but lacks the premium editorial contrast called for in the brief (elegant display type, controlled tracking, text-balance).
3. **Hero section:** The avatar treatment is decent, but the first screen could communicate "who I am and what I do" more immediately with a stronger headline and clearer positioning (Full-Stack Developer | Healthcare IT & Medical Technology).
4. **Project cards use SVG illustrations** (`public/assets/projects/*.svg`) labeled "Illustration." Per the brief, these should be professional project visuals (real screenshots where available) without claiming unfinished work is production-ready.
5. **No clear HL7 Inspector emphasis.** The brief asks to highlight HL7 Inspector where appropriate; it does not currently appear as a featured project in `src/data/projects.ts`.

## 4. Technical Issues

1. **Canonical / Open Graph domain is unverified.** Points to `https://profile-ayoub.pages.dev/` (Cloudflare Pages). Target is Vercel deployment; canonical URL should use a verified production domain.
2. **Email in JSON-LD uses `mailto:` scheme** (`"email": "mailto:attar.ayoub@outlouk.com"`). Schema.org `email` should be a plain email string, not a `mailto:` URL.
3. **`og-image.png` referenced in meta tags** exists in `public/`, but `og-image.svg` also exists unused.
4. **Favicon:** `public/favicon.svg` referenced. SVG favicons are widely supported but a `.ico` or multiple sizes may be more robust.
5. **`src/vite-env.d.ts` only declares `VITE_CONTACT_ENDPOINT`**, but code also reads `VITE_CHAT_ENDPOINT`.
6. **Hard-coded scroll offsets:** `scroll-margin-top: 5.5rem` assumes a fixed header height; if Nav height changes, anchor links may land slightly off.

## 5. Performance Issues

1. **Hero avatar image is `loading="eager"` with `fetchPriority="high"`** — appropriate for LCP, but file size of `public/images/ayoub-attar-profile.jpg` should be verified.
2. **All project images are SVGs** — lightweight, but illustrative rather than real screenshots.
3. **No code splitting / lazy loading** — single JS chunk (389 kB, ~119 kB gzipped). Acceptable for a portfolio.
4. **Canvas particle effect (`HeroFx`)** runs only when in view and pauses on `prefers-reduced-motion` — well implemented.
5. **No `sourcemap` in production build** — good for production.

## 6. SEO Issues

1. **Canonical URL** points to Cloudflare Pages domain (`profile-ayoub.pages.dev`), not the target Vercel domain. Update only after Vercel domain verified.
2. **Open Graph image** references the unverified Cloudflare Pages domain.
3. **JSON-LD `email` uses `mailto:` scheme** — invalid for Schema.org; should be a plain email string.
4. **`sitemap.xml`** is static with a hardcoded `lastmod` of `2026-12-05`; update if the domain changes.
5. **`robots.txt`** references the Cloudflare Pages sitemap — needs domain update after Vercel deployment.

## 7. Deployment Readiness

| Item | Status | Notes |
|------|--------|-------|
| Build command | ✅ | `npm run build` works |
| Output directory | ✅ | `dist/` |
| Framework preset | ✅ | Vite auto-detected |
| Node version | ✅ | `engines.node >= 20` |
| SPA routing | ⚠️ | No `vercel.json`; explicit config recommended |

## 8. Recommended Improvements

### Phase 1 — Immediate Fixes (this task)
- Create `docs/pre-deployment-audit.md` (this document)
- Create README backup before editing
- Fix JSON-LD email `mailto:` scheme
- Add `vercel.json` for SPA routing and build config
- Clean up untracked `functions-build-*` directories from git


## 9. Files NOT to Modify (preserve existing work)

All existing data files preserve verified personal information and must not be fabricated or exaggerated:
- `src/data/profile.ts`
- `src/data/experience.ts`

## 10. Audit Conclusion

The repository is **technically sound** (build, typecheck, and lint all pass) and uses a modern, appropriate stack (React + TypeScript + Vite + Tailwind CSS + Framer Motion). Content is verified and not exaggerated. The main gaps are:

1. **No `vercel.json`** for explicit Vercel/SPA configuration.
2. **Design needs refinement** to match the premium brief (navy/black/white/electric blue/purple, stronger hero, HL7 Inspector highlight, professional project visuals).
3. **SEO domain references** point to an unverified Cloudflare Pages domain.
4. **GitHub README** needs the premium redesign described in Phase 5.
5. **No CV file** present in `public/` — CV download button should be omitted per the rule.

No changes have been made during this audit. The next step is Phase 1 immediate fixes and Phase 5 README redesign.

- `src/data/education.ts`
- `src/data/certifications.ts`
- `src/data/skills.ts`
- `src/data/projects.ts`
- `src/data/missions.ts`
- `src/data/chatbotKnowledge.ts`
- `src/data/stats.ts`
- `public/images/ayoub-attar-profile.jpg` (authentic portrait — do not replace with stock/generated)

### Phase 2 — Design Refinement
- Refine color identity: deep navy (`#080B12` base is close), black, white, electric blue (`#3B82F6`), add subtle purple accents (`#8B5CF6` / `#C084FC`), premium gradients
- Strengthen Hero: clearer headline ("Full-Stack Developer | Healthcare IT & Medical Technology"), professional summary, primary CTA "View Projects", secondary "Contact Me"
- Highlight HL7 Inspector as a featured project if verified
- Replace illustrative SVG project visuals with professional visuals/real screenshots where available

### Phase 3 — Responsive
- Verify 375px, 390px, 768px, 1024px, 1440px viewports
- Fix mobile nav max-height clipping; ensure no horizontal overflow (`overflow-x: hidden` already set on body)
- Touch-friendly controls, readable typography, correct image scaling

### Phase 4 — Animations
- Hero entrance, scroll reveal (`Reveal` already exists), project card interactions, nav transitions
- Respect `prefers-reduced-motion` (already supported)
- Avoid excessive movement

### Phase 5 — GitHub README
- Backup original README, then redesign as premium GitHub profile presentation with header, intro, tech expertise, featured projects (highlight HL7 Inspector), experience, education, contact, footer
- Clean markdown, limited emojis, professional badges, no broken images, light/dark theme compatible

### Phase 6 — SEO
- Update title, description, OG/Twitter cards, canonical URL (only after Vercel domain verified), favicon, `robots.txt`, `sitemap.xml`, semantic HTML, alt attributes
- Fix JSON-LD `email` (remove `mailto:` scheme)

### Phase 7 — Technical Quality
- Add `vercel.json` for SPA routing and build config
- Declare `VITE_CHAT_ENDPOINT` in `vite-env.d.ts`
- Review accessibility, unused code, dependency health

### Phase 8 — Vercel Preparation
- Verify Vite production build (done — passes)
- Add `vercel.json` with SPA routing fallback
- Prepare deployment instructions; update README deployment section
- Do not deploy or push without explicit approval

### Phase 9 — Testing
- Re-run build, typecheck, lint after changes
- Verify responsive and accessibility
- Create `docs/pre-deployment-report.md`

| `vercel.json` | ❌ | Missing |
| Environment variables | ⚠️ | `VITE_CONTACT_ENDPOINT` optional; no secrets committed |
| `.gitignore` | ✅ | Ignores `node_modules`, `dist`, `.env`, `*.log`, `.DS_Store`, `.vite`, `*.tsbuildinfo` |
| Secrets committed | ✅ | None found |
| Git status | ⚠️ | Untracked `functions-build-*` directories present |
| Branch | `deploy/current-portfolio` | Up to date with origin |


6. **Build output sizes are healthy:** HTML 4.42 kB, CSS 40.52 kB, JS 389 kB (119 kB gzipped).

7. **Hero CTA scroll** uses `document.getElementById(...).scrollIntoView` rather than native anchor behavior; duplicates the Nav's `go()` helper.
8. **TerminalConsole** uses a module-level `let lineId = 0` counter that does not reset between StrictMode remounts in development (cosmetic only).
9. **No `vercel.json`** exists. Vercel will auto-detect Vite, but explicit configuration is recommended for SPA routing (history fallback) and build/output settings.

6. **Mobile nav** uses `max-h-96` which may clip on smaller viewports when many links are present.
7. **Contact section:** No CV download button (brief requires it only if a real CV file exists — none was found in `public/`).

- Missions section with verified/partially-verified field intervention cards and an interactive terminal console
- Education section combining education, certifications (verified vs. training), and languages
- Contact section with a validated contact form (honeypot, email draft fallback), contact chips, and social links
- Footer with name/brand, social links, back-to-top, dynamic copyright year
- Skip-to-content link, focus-visible styling, `prefers-reduced-motion` support
- SEO: HTML title, meta description, Open Graph, Twitter card, canonical URL, `application/ld+json` Person schema, `theme-color`, `robots.txt`, `sitemap.xml`
- Accessibility: ARIA labels, `aria-modal`, `aria-live`, keyboard trap management in the project modal, `tabIndex` handling in mobile nav
- Chatbot widget: floating assistant, local knowledge-base retrieval, AI mode via Cloudflare Function (optional), rate limiting, out-of-scope fallback

