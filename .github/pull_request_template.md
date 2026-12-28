## Ringkasan Perubahan
<!-- Jelaskan apa yang diubah dan alasannya. -->

Closes #

## Fase / Jenis Perubahan
- [ ] `feat` — Fitur baru
- [ ] `fix` — Perbaikan bug / koreksi data
- [ ] `refactor` — Refactor tanpa perubahan perilaku
- [ ] `style` — Perbaikan UI/UX, responsivitas, atau animasi
- [ ] `docs` — Dokumentasi / ADR
- [ ] `ci` / `chore` — Workflow, tooling, atau dependensi

## Checklist SDLC Quality Gate
- [ ] `npm run verify` lolos di lokal (`lint`, `test`, `sdlc:check`, `build`)
- [ ] Tidak ada API key, `.env`, atau data sensitif yang ter-commit
- [ ] Kepatuhan NDA terjaga (nama klien tetap disamarkan)
- [ ] Akurasi kredensial terjaga (ITB S.T., Univ. Bakrie M.M., 13 sertifikasi tanpa TOGAF)
- [ ] Jika menyentuh fakta profil/sertifikasi, `portfolioData.ts`, `api/chat.ts`, `server.ts`, dan UI sudah sinkron
- [ ] Jika menyentuh UI: bebas AI slop, aman di dark & light mode, responsif mobile (375px) & desktop (1440px)
- [ ] Jika menambah/mengubah animasi: tidak memakai `transition-all`, GPU-composited (`transform`/`opacity`), dan menghormati `prefers-reduced-motion`

## Bukti Verifikasi / Catatan Reviewer
<!-- Tempel output `npm run verify` atau screenshot mobile/desktop jika relevan. -->
