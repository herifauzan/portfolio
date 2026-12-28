import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];
const warnings = [];

const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.html', '.css', '.json']);
const IGNORE_DIRS = new Set(['node_modules', 'dist', '.git', 'build', 'coverage']);

function walkFiles(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) walkFiles(fullPath, result);
      continue;
    }
    const ext = path.extname(entry.name);
    if (SOURCE_EXTENSIONS.has(ext)) result.push(fullPath);
  }
  return result;
}

function rel(filePath) {
  return path.relative(ROOT, filePath).replaceAll('\\', '/');
}

function checkFileLines(filePath, checks) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const rPath = rel(filePath);

  for (const check of checks) {
    lines.forEach((line, idx) => {
      if (check.regex.test(line)) {
        const entry = `${rPath}:${idx + 1} [${check.id}] ${check.message}`;
        if (check.severity === 'error') {
          errors.push(entry);
        } else {
          warnings.push(entry);
        }
      }
      check.regex.lastIndex = 0;
    });
  }
}

// 1. Secret / credential leak scan across source & config files
const allCodeFiles = [
  ...walkFiles(path.join(ROOT, 'src')),
  ...walkFiles(path.join(ROOT, 'api')),
  ...['server.ts', 'index.html', 'vite.config.ts', 'vercel.json'].map((f) => path.join(ROOT, f)).filter((f) => fs.existsSync(f))
];

const secretChecks = [
  { id: 'SEC-01', severity: 'error', regex: /AIza[0-9A-Za-z_-]{35}/, message: 'Possible Google API key detected.' },
  { id: 'SEC-02', severity: 'error', regex: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/, message: 'Possible GitHub token detected.' },
  { id: 'SEC-03', severity: 'error', regex: /\bsk-[A-Za-z0-9]{20,}\b/, message: 'Possible API secret key detected.' },
  { id: 'SEC-04', severity: 'error', regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, message: 'Private key material detected.' },
  { id: 'SEC-05', severity: 'error', regex: /GEMINI_API_KEY\s*=\s*["'](?!MY_GEMINI_API_KEY|your_)[^"']{16,}["']/, message: 'Hardcoded GEMINI_API_KEY assignment detected.' }
];

for (const file of allCodeFiles) {
  checkFileLines(file, secretChecks);
}

// 2. Credential accuracy & stale data guard
const credentialChecks = [
  { id: 'CRED-01', severity: 'error', regex: /\bTOGAF\b/i, message: 'Unverified TOGAF reference detected.' },
  { id: 'CRED-02', severity: 'error', regex: /\b(Binus|Bina Nusantara)\b/i, message: 'Stale Binus reference detected (expected Universitas Bakrie).' }
];

for (const file of allCodeFiles) {
  checkFileLines(file, credentialChecks);
}

// 3. UI Quality (Unslop) & Animation Performance Guard
const uiFiles = [
  ...walkFiles(path.join(ROOT, 'src', 'components')),
  path.join(ROOT, 'src', 'App.tsx')
].filter((f) => fs.existsSync(f) && (f.endsWith('.tsx') || f.endsWith('.ts')));

const uiChecks = [
  { id: 'UI-01', severity: 'error', regex: /\btransition-all\b/, message: 'Avoid transition-all; animate explicit properties (transform, opacity, colors).' },
  { id: 'UI-02', severity: 'error', regex: /\b(font-extrabold|font-black)\b/, message: 'Avoid font-extrabold/font-black; use font-semibold or font-medium.' },
  { id: 'UI-03', severity: 'error', regex: /\b(animate-ping|animate-bounce)\b/, message: 'Avoid decorative animate-ping/animate-bounce.' },
  { id: 'UI-04', severity: 'warning', regex: /\bbg-clip-text\b/, message: 'Avoid gradient text (bg-clip-text).' },
  { id: 'UI-05', severity: 'warning', regex: /\bSparkles\b/, message: 'Avoid decorative Sparkles icon.' }
];

for (const file of uiFiles) {
  checkFileLines(file, uiChecks);
}

// 4. Verify .env is ignored by git (never accidentally tracked)
if (fs.existsSync(path.join(ROOT, '.gitignore'))) {
  const gitignore = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8');
  if (!/^\.env\*/m.test(gitignore) && !/^\.env$/m.test(gitignore)) {
    errors.push('.gitignore [SEC-06] Missing .env ignore rule.');
  }
}

// Output report
const summaryLines = [
  '## SDLC Guard Report',
  `- Files scanned (Security & Credentials): **${allCodeFiles.length}**`,
  `- Files scanned (UI & Animation Quality): **${uiFiles.length}**`,
  `- Errors: **${errors.length}**`,
  `- Warnings: **${warnings.length}**`
];

if (errors.length > 0) {
  summaryLines.push('', '### Blocking Errors');
  for (const err of errors) summaryLines.push(`- ${err}`);
}
if (warnings.length > 0) {
  summaryLines.push('', '### Warnings');
  for (const warn of warnings) summaryLines.push(`- ${warn}`);
}

const reportText = summaryLines.join('\n');
console.log(reportText);

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${reportText}\n\n`);
}

if (errors.length > 0) {
  process.exit(1);
}
