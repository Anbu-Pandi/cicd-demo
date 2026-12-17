// build.js - the "build" step: copy src/ to dist/ and stamp version info.
// Plain Node, no dependencies. Run with: npm run build
import { cpSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');

// 1. Start clean, then copy the website files.
rmSync(dist, { recursive: true, force: true });
cpSync(src, dist, { recursive: true });

// 2. Write dist/version.json so the page can show WHICH build is live.
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const version = {
  version: pkg.version,
  // COMMIT_SHA (optional override, used by cd.yml) > GITHUB_SHA (set by GitHub Actions) > 'local'
  commit: process.env.COMMIT_SHA || process.env.GITHUB_SHA || 'local',
  builtAt: new Date().toISOString(),
};
writeFileSync(path.join(dist, 'version.json'), JSON.stringify(version, null, 2) + '\n');

console.log('Build complete:', version);
