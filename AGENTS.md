# AGENTS.md — AI SDLC Contract

This file defines how any AI coding agent (Antigravity, GitHub Copilot, Codex, Claude Code, Cursor) must operate inside `herifauzan/portfolio`.

## SDLC Workflow
1. **Plan:** Start from a GitHub Issue or explicit user requirement. State scope and acceptance criteria before editing.
2. **Design:** For structural changes (new backend routes, schema changes, major UI redesigns), write or update an ADR in `docs/adr/`.
3. **Develop:** Work on a descriptive branch (`feat/...`, `fix/...`, `docs/...`, `refactor/...`, `ci/...`) when collaborating via PRs. Keep diffs minimal and scoped.
4. **Verify:** Always run `npm run verify` (`lint`, `test`, `sdlc:check`, `build`) before committing or opening a PR.
5. **Review:** Ensure PR passes all GitHub Actions checks (`CI Quality Gate`, `AI PR Review`, `Conventional PR Title`). Address review findings honestly.
6. **Release:** Merge to `main` using Conventional Commit titles so `release-please` maintains `CHANGELOG.md` and SemVer tags, while Vercel deploys production automatically.
7. **Operate:** Review weekly Dependabot PRs and production health check issues.

## Project Constraints
- Read `.github/copilot-instructions.md` for tech stack, NDA anonymization, credential accuracy, UI unslop, responsive design, and animation standards.
- Do not modify `.env` secrets or commit credentials.
- Respond in the user's language (Indonesian by default when prompted in Indonesian).
