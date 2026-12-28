# Contributing Guide (AI SDLC)

Terima kasih telah berkontribusi pada `herifauzan/portfolio`. Setiap perubahan kode, konten, maupun konfigurasi mengikuti alur **AI SDLC**.

## 1. Alur Branching
Jangan langsung bekerja di `main` untuk perubahan besar. Gunakan penamaan branch berikut:
- `feat/<nama-fitur>` — fitur baru
- `fix/<nama-bug>` — perbaikan bug atau koreksi data
- `docs/<topik>` — dokumentasi atau ADR
- `refactor/<area>` — refactor kode tanpa mengubah perilaku
- `style/<area>` — penyesuaian UI/UX & responsivitas
- `ci/<topik>` — workflow GitHub Actions
- `chore/<topik>` — maintenance dependensi/tooling

## 2. Conventional Commits
Gunakan format judul commit & PR berikut:
```text
<type>(<scope>): <ringkasan singkat imperatif>
```
Contoh:
- `feat(finops): add CSV summary export`
- `fix(data): remove outdated certification entry`
- `ci(sdlc): add automated Gemini PR review workflow`

Tipe yang diizinkan: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

## 3. Verifikasi Lokal (Wajib Sebelum PR)
```bash
npm run verify
```
Perintah ini menjalankan:
- `npm run lint` — pemeriksaan tipe TypeScript (`tsc --noEmit`)
- `npm run test` — pengujian integritas data portofolio, pendidikan, dan kredensial
- `npm run sdlc:check` — pemindaian rahasia/API key, pencegahan regresi UI slop, dan guard kredensial
- `npm run build` — build produksi Vite dan bundle `dist/server.cjs`

## 4. Kepatuhan NDA & Akurasi Data
- Pastikan nama klien **disamarkan sesuai NDA** (gunakan deskripsi sektor/industri).
- Pastikan data pendidikan (**ITB S.T.** & **Universitas Bakrie M.M.**) dan **13 sertifikasi resmi** (tanpa TOGAF) selalu konsisten antara `src/data/portfolioData.ts`, `api/chat.ts`, `server.ts`, dan komponen UI.

## 5. Checklist Pull Request
- Tautkan Issue terkait (`Closes #<nomor>`)
- Pastikan semua job GitHub Actions hijau
- Tinjau komentar dari **AI SDLC Review** sebelum merge
