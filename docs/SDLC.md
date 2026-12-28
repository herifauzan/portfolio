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

## Cara Mengaktifkan Review AI Penuh (Gemini 2.5 Flash)
Workflow `ai-pr-review.yml` dan `ai-issue-triage.yml` sudah berjalan aman tanpa secret (mode *static review*). Untuk mengaktifkan analisis AI mendalam:

1. Buka GitHub repo → **Settings** → **Secrets and variables** → **Actions**.
2. Klik **New repository secret**.
3. Isi Name: `GEMINI_API_KEY` dan Value: API key Gemini Anda.

> Atau jalankan secara lokal lewat CLI:
> ```bash
> gh secret set GEMINI_API_KEY --repo herifauzan/portfolio
> ```

## Mengaktifkan Branch Protection di `main`
Saat ini repository berstatus **Private** pada paket **GitHub Free**, sehingga API Branch Protection dikunci oleh GitHub (`HTTP 403: Upgrade to GitHub Pro or make this repository public`).

Jika suatu saat Anda upgrade ke GitHub Pro atau mengubah repo menjadi Public, aktifkan aturan berikut di **Settings → Branches → Add branch protection rule** untuk `main`:
- Require a pull request before merging (1 approval)
- Require status checks to pass before merging:
  - `Typecheck, Test, SDLC Guard & Build`
  - `Conventional PR Title Check`
- Require conversation resolution before merging
- Do not allow bypassing the above settings

## Perintah Harian
```bash
npm run dev         # Menjalankan server lokal (Express + Vite + API)
npm run verify      # Menjalankan seluruh gate SDLC (lint, test, sdlc:check, build)
npm run test        # Pengujian integritas data portofolio & kredensial
npm run sdlc:check  # Pemindaian secret, kredensial, dan kualitas UI/animasi
```
