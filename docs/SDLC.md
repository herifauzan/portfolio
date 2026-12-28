# Full AI SDLC di GitHub (`herifauzan/portfolio`)

Panduan operasional siklus hidup pengembangan perangkat lunak (**AI SDLC**) untuk repository ini agar setiap perubahan berjalan terukur, aman, dan terdokumentasi.

## Arsitektur 7 Fase SDLC

| Fase | Mekanisme di Repository | Otomasi AI / GitHub |
| --- | --- | --- |
| **1. Plan** | GitHub Issue Forms (`.github/ISSUE_TEMPLATE/*.yml`) | `ai-issue-triage.yml` (auto-label, saran branch, opsional Gemini breakdown) |
| **2. Design** | RFC Issue Form & ADR (`docs/adr/`) | `.github/copilot-instructions.md` & `AGENTS.md` |
| **3. Develop** | Feature branch + Conventional Commits + `npm run verify` | Kontrak agent AI (`AGENTS.md` + Copilot instructions) |
| **4. Build & Test** | `scripts/sdlc-guard.mjs` + `tests/portfolio-data.test.ts` + `vite build` | `ci.yml` (`lint`, `test`, `sdlc:check`, `build`, `npm audit`, PR title check) |
| **5. Review** | `.github/pull_request_template.md` + `CODEOWNERS` | `ai-pr-review.yml` (Gemini 2.5 Flash review atau static SDLC review) |
| **6. Release & Deploy** | `release-please-config.json` + Vercel Git Integration | `release.yml` (Release PR, SemVer tag, `CHANGELOG.md`) + auto-deploy Vercel |
| **7. Operate & Maintain** | `SECURITY.md` + health check mingguan | `dependabot.yml` + `ops-health-check.yml` (alert Issue otomatis jika down) |

## Status Konfigurasi GitHub
- **Visibilitas Repo:** `PUBLIC`
- **Secret `GEMINI_API_KEY`:** Terpasang di GitHub Actions Secrets (`ai-pr-review.yml` dan `ai-issue-triage.yml` aktif menggunakan **Gemini 2.5 Flash**).
  - *Catatan keamanan:* PR dari Dependabot tidak menerima Actions Secrets dari GitHub, sehingga otomatis memakai fallback *Deterministic Static Review*.
- **Branch Protection (`main`):** **Aktif**
  - Pull Request wajib sebelum merge (`dismiss_stale_reviews: true`, `required_approving_review_count: 0` untuk solo maintainer — ubah ke `1` jika tim bertambah)
  - Required status checks (ketat / `strict: true`, wajib up-to-date dengan `main`):
    - `Typecheck, Test, SDLC Guard & Build` (GitHub Actions)
    - `Conventional PR Title Check` (GitHub Actions)
  - `required_conversation_resolution: true`
  - `allow_force_pushes: false`
  - `allow_deletions: false`
- **Merge Hygiene:** `allow_auto_merge: true` dan `delete_branch_on_merge: true`.

## Memperbarui Secret `GEMINI_API_KEY`
Jika suatu saat Anda melakukan rotasi API key Gemini:
```bash
gh secret set GEMINI_API_KEY --repo herifauzan/portfolio
```
atau melalui GitHub repo → **Settings** → **Secrets and variables** → **Actions**.

## Perintah Harian
```bash
npm run dev         # Menjalankan server lokal (Express + Vite + API)
npm run verify      # Menjalankan seluruh gate SDLC (lint, test, sdlc:check, build)
npm run test        # Pengujian integritas data portofolio & kredensial
npm run sdlc:check  # Pemindaian secret, kredensial, dan kualitas UI/animasi
```
