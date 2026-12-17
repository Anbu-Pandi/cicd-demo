# CI/CD Demo: Tip Calculator

A tiny static website (a Tip Calculator) used to teach CI/CD:

- **Module 4 (CI):** intro to CI, GitHub Actions, build automation, unit testing, AWS CodeBuild
- **Module 5 (CD):** intro to CD, CodePipeline, CodeDeploy, automated CI/CD, rollback

There are no npm dependencies. You only need Node.js 20 or newer.

## The flow

```
 git push
    |
    v
 CI workflow: npm test -> npm run build -> upload dist artifact
    |   (red = stop here, nothing is deployed)
    v
 CD workflow (runs only if CI succeeded on main): deploy dist/ to GitHub Pages
    |
    v
 Live site: https://<your-user>.github.io/<repo-name>/
```

## Project layout

```
src/            the website (index.html, app.js, calc.js)
test/           unit tests (node:test)
scripts/        build.js (src -> dist + version.json), serve.js (local preview)
.github/workflows/ci.yml   CI: test + build
.github/workflows/cd.yml   CD: deploy to GitHub Pages (and rollback)
aws/            AWS equivalents, for reading only (not wired up)
```

## Run locally

```bash
npm test          # run unit tests
npm run build     # creates dist/ and dist/version.json
npm start         # preview at http://localhost:8080
```

You can also open `dist/index.html` directly, but some browsers block the
`<script type="module">` on `file://` pages, so `npm start` is more reliable.

## One-time GitHub setup

1. Push this repo to GitHub (branch `main`).
2. Repo **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.

## Trigger a deploy

- **Automatic:** push (or merge) to `main`. CI runs; if it is green, CD deploys.
- **Manual:** Actions tab -> **CD** -> **Run workflow** (leave `ref` empty to deploy latest `main`).

## Rollback

Something is broken in production? Go back to a known-good version:

**Option A: re-deploy an old commit (fast, no new commit)**
1. Find the good commit SHA (Code tab -> Commits, or `git log --oneline`).
2. Actions tab -> **CD** -> **Run workflow**.
3. Keep branch `main`, enter the old commit SHA (or a tag) in the `ref` box, click **Run workflow**.
4. Reload the live site. The build info in the footer shows the old commit.

Note: the next push to `main` will deploy the newest code again.

**Option B: `git revert` (permanent fix, goes through CI + CD)**
```bash
git revert <bad-commit-sha>
git push origin main
```

## Demo script (about 10 minutes)

1. **Show CI going red.** Break a test, e.g. in `test/calc.test.js` change `15` to `16`
   in the first test. Commit and push to a branch or `main`. In the Actions tab, CI fails
   at "Run unit tests" and **CD does not run**.
2. **Fix it.** Undo the change, push. CI turns green; CD runs and deploys (if on `main`).
3. **Make a visible change.** In `src/index.html` change the banner `APP_VERSION v1` to `v2`.
   Push to `main`. Watch CI, then CD, then reload the live site and see `v2`.
4. **Roll back.** Actions -> CD -> Run workflow -> enter the SHA of the `v1` commit.
   Reload the site: the banner is `v1` again.

## AWS equivalents

See [`aws/README.md`](aws/README.md): CodeBuild (`buildspec.yml`), CodePipeline + CodeDeploy (`appspec.yml`).
These files are for teaching and are not used by the workflows.
