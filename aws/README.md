# AWS reference files (teaching only)

> **These files are for teaching. They are NOT wired up and NOT executed by this repo.**
> The real pipeline here is GitHub Actions + GitHub Pages (`.github/workflows/`).
> The files below show what the same pipeline looks like with AWS services.

| This repo (GitHub)                            | AWS equivalent                         | File in `aws/`           |
|-----------------------------------------------|----------------------------------------|--------------------------|
| `ci.yml` (test + build + upload artifact)     | CodeBuild                              | `buildspec.yml`          |
| `cd.yml` (run CD after CI succeeds)           | CodePipeline (Source -> Build -> Deploy) | (set up in AWS console) |
| Deploy `dist/` to GitHub Pages                | CodeDeploy to an EC2 web server        | `appspec.yml`, `scripts/`|
| Rollback: `workflow_dispatch` with old `ref`  | CodeDeploy rollback / redeploy old revision | (CodeDeploy setting) |

## How the pieces fit in AWS

1. **CodePipeline** watches the repo (Source stage).
2. **CodeBuild** runs `buildspec.yml`: `npm test`, `npm run build`, and outputs `dist/`.
3. **CodeDeploy** takes that output and follows `appspec.yml`:
   `BeforeInstall` -> copy files -> `AfterInstall` -> `ValidateService`.
4. If `ValidateService` fails, CodeDeploy can **roll back automatically** to the last good version.
   You can also redeploy an older revision by hand.

Note: for CodeDeploy, `appspec.yml` must be at the root of the deployment bundle,
so the CodeBuild `artifacts` step would need to include it (and `scripts/`) next to `dist/`.
This is simplified here on purpose to keep the demo readable.
