# GitHub Copilot & AI Assistant Instructions

Repository: `herifauzan/portfolio` — Portfolio website and interactive AI assistant for **Ir. Heri Fauzan, S.T., M.M.** (Trainer, IT Consultant, Multi-Cloud Solutions Architect, DevOps & FinOps Specialist).

## Tech Stack
- **Frontend:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Motion 12 (`motion/react`), Lucide React.
- **Backend:** Express (`server.ts`) for local development; Vercel Serverless Function (`api/chat.ts`) for production.
- **AI Engine:** `@google/genai` (`gemini-2.5-flash`) with local fallback knowledge engine.
- **Deployment:** Vercel (auto-deploys on push to `main`).

## Non-Negotiable Content & NDA Rules
1. **Strict NDA Anonymization:** Never introduce real client company names in projects, case studies, trust bar, or AI prompts. Always use formal sector descriptors (e.g., `Bank BUMN Tier-1 Terbesar`, `Bank Syariah Terbesar Indonesia`, `BUMN Energi & Bahan Bakar Nasional`, `Operator Telekomunikasi Tier-1`, `Kementerian Pemerintah Singapura`).
2. **Accurate Credentials Only:**
   - Master's degree: **Universitas Bakrie** (Magister Manajemen, M.M.) — never reference Binus / Bina Nusantara.
   - Bachelor's degree: **Institut Teknologi Bandung (ITB)** (S.T.).
   - Certifications: **Exact 13 credentials** defined in `src/data/portfolioData.ts` (`certificationsData`). Never add **TOGAF** or any unverified certification.
   - Whenever `src/data/portfolioData.ts` changes profile, education, or certification facts, keep `api/chat.ts`, `server.ts`, `src/components/ArchitectureTerminalPreview.tsx`, and `src/components/PortfolioAIChatbot.tsx` synchronized.
3. **No Secrets:** Never hardcode API keys, tokens, or `.env` values. Use `process.env.GEMINI_API_KEY` only on the server side (`api/chat.ts`, `server.ts`).

## UI, Responsive & Animation Standards
- **No AI Slop:** No hue-to-hue gradient blobs, neon glows, decorative `animate-ping`/`animate-pulse`/`animate-bounce`, eyebrow pill clutter, `font-extrabold`/`font-black`, or decorative emojis in UI chrome.
- **Tailwind v4 Dark Mode:** Class-based dark mode is configured via `@custom-variant dark (&:where(.dark, .dark *));` in `src/index.css`. Always ensure readability in both light and dark modes.
- **Mobile-First Responsive:** Test layout mental model at `375px` mobile and `1440px` desktop. Use `dvh` instead of `vh` for mobile dialogs/sheets, `min-h-[40px]`–`44px` touch targets, and avoid horizontal overflow.
- **Performance-Safe Motion:** Wrap with MotionConfig (`reducedMotion="user"`). Never use `transition-all`. Animate GPU-composited properties (`transform`, `opacity`, `scaleX`) with `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`. Keyboard-triggered overlays (`CommandPalette`) must open and close instantaneously with zero animation.

## Mandatory SDLC Checks Before Opening a PR
Run:
```bash
npm run verify
```
This executes:
1. `npm run lint` (`tsc --noEmit`)
2. `npm run test` (data integrity, NDA, and credential tests)
3. `npm run sdlc:check` (secret scan, stale credential guard, UI slop guard)
4. `npm run build` (Vite production bundle + `dist/server.cjs`)

## Git & Commit Conventions
- Branch naming: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `refactor/<slug>`, `chore/<slug>`, `ci/<slug>`, `test/<slug>`.
- Conventional Commits required for all commits and PR titles (e.g., `feat(finops): add export to CSV`).
- Never push broken builds directly to `main`.
