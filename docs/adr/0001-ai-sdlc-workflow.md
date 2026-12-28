# ADR-0001: Implementasi Full AI SDLC di GitHub

- **Status:** Accepted
- **Tanggal:** 2026-12-28
- **Pengusul:** @herifauzan

## Konteks
Repository `herifauzan/portfolio` berkembang cepat dengan bantuan AI coding agent dan terhubung langsung ke produksi Vercel. Sebelumnya belum ada Issue Form, PR template, automated test, secret/credential guard, CI quality gate, AI PR review, release automation, maupun monitoring kesehatan produksi.

## Opsi yang Dipertimbangkan
1. **Hanya mengandalkan push langsung ke `main` & Vercel build.**
   - Kelebihan: Sederhana, tanpa konfigurasi.
   - Kekurangan: Berisiko meloloskan error tipe, regresi data (seperti fakta kredensial atau NDA), kebocoran secret, dan regresi UI/animasi.
2. **Full AI SDLC berbasis GitHub Actions + native Node tooling.**
   - Kelebihan: Zero dependency tambahan untuk test/guard, dual-mode AI review (jalan meski secret `GEMINI_API_KEY` belum diisi), Release Please standar industri, dan hemat biaya (berjalan di GitHub Free Actions).
   - Kekurangan: Branch Protection API terkunci pada repo Private paket GitHub Free, sehingga disiplin PR tetap mengandalkan konvensi hingga upgrade ke Pro atau repo menjadi Public.

## Keputusan
Mengadopsi **Opsi 2**:
- Kontrak AI: `.github/copilot-instructions.md` dan `AGENTS.md`.
- Plan & Design: Issue Forms, RFC template, ADR (`docs/adr/`), dan `pull_request_template.md`.
- Automated Guard & Test: `scripts/sdlc-guard.mjs` dan `tests/portfolio-data.test.ts` (Node built-in test runner melalui `tsx`).
- CI/CD Workflows: `ci.yml`, `ai-pr-review.yml`, `ai-issue-triage.yml`, `release.yml`, dan `ops-health-check.yml`.
- Maintenance: `dependabot.yml` mingguan terkelompok.

## Konsekuensi
- Setiap perubahan pada PR maupun push terverifikasi otomatis terhadap tipe TypeScript, integritas data, kepatuhan NDA/kredensial, secret scan, kualitas UI/animasi, dan build produksi.
- **Update (2026-12-28):** Repository telah berstatus **Public**, secret `GEMINI_API_KEY` telah terpasang untuk review dan triage berbasis **Gemini 2.5 Flash**, serta **Branch Protection** pada `main` (required PR, required status checks, conversation resolution, no force push/deletion), `allow_auto_merge`, dan `delete_branch_on_merge` telah aktif.
- Untuk solo maintainer, `required_approving_review_count` disetel `0` agar tidak mengunci merge sendiri (dapat dinaikkan ke `1` ketika berkolaborasi dengan tim).
