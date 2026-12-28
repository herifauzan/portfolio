# Security Policy

## Reporting a Vulnerability
Jika Anda menemukan celah keamanan, kebocoran kredensial, atau informasi sensitif (termasuk potensi kebocoran data klien/NDA):

1. **Jangan** membuka GitHub Issue publik yang memuat detail eksploit atau data rahasia.
2. Kirim laporan langsung melalui email ke **heri_fauzan@outlook.com** dengan subjek `[SECURITY] herifauzan/portfolio - <ringkasan>`.
3. Sertakan langkah reproduksi minimal dan dampak yang diperkirakan.

## Security Practices Enforced in CI/SDLC
- **Zero Secrets in Repo:** Seluruh API key (seperti `GEMINI_API_KEY`) disimpan di environment variables Vercel / GitHub Actions Secrets, bukan di kode sumber. `.env*` dikecualikan di `.gitignore`.
- **Automated Secret & NDA Guard:** `scripts/sdlc-guard.mjs` berjalan otomatis pada setiap PR dan push untuk mendeteksi pola secret key dan regresi data sensitif/kredensial.
- **Dependency Hygiene:** Dependabot mengecek pembaruan paket `npm` dan `github-actions` setiap minggu, disertai audit `npm audit` di pipeline CI.
- **Server-Side AI Calls:** Komunikasi dengan Gemini API hanya terjadi di backend (`api/chat.ts` dan `server.ts`), tidak pernah diekspos di bundle browser.
