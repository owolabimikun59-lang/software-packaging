# Software Packaging: Node.js

A small Express app used to demonstrate packaging: dependency management, semantic versioning, environment-specific configuration, a distributable build, and a dependency security audit.

- Node.js 20.20.2, npm 10.8.2
- Ecosystem covered: Node.js (npm)

## Project layout

- `node-app/` : source, `package.json`, `package-lock.json`, `build.js`
- `node-app/config/` : `.env.development` and `.env.staging`, kept outside the app code and outside `dist/`
- `node-app/dist/` : the generated build artifact (code and lock file only)
- `evidence/logs/` : saved terminal output for every task
- `evidence/screenshots/` : screenshots of the app running in each environment

## Packaging commands used

All commands run from `node-app/` unless noted.

- Install dependencies: `npm install`
- Run in development: `npm run start:dev` (port 3000)
- Run in staging: `npm run start:staging` (port 4000)
- Build the artifact: `npm run build`
- Install production dependencies for the packaged build: `cd dist && npm install --omit=dev`
- Run the packaged build with external config: `cd dist && CONFIG_DIR=../config NODE_ENV=staging node src/server.js`
- Health check: `curl localhost:3000/health` (dev) or `curl localhost:4000/health` (staging)
- Audit: `npm audit`
- Update check: `npm outdated`
- Dependency list: `npm ls --depth=0`

## Versioning strategy

The project follows semantic versioning (MAJOR.MINOR.PATCH), starting at `1.0.0` in `package.json`.

- MAJOR: breaking changes to the app's behavior or API
- MINOR: new backward-compatible features
- PATCH: backward-compatible bug fixes

Dependencies use caret ranges (`^16.4.5`, `^4.21.2`), which accept minor and patch updates but never a new major version. `package-lock.json` pins the exact installed versions (dotenv 16.6.1, express 4.22.3) so every environment installs identical packages. Releases are tagged in git (`v1.0.0`). The running app reports its version through the `/health` endpoint.

## Environment separation

Configuration is not part of the packaged code. Each environment has its own file in `node-app/config/`:

- `.env.development` : name "Packaging Demo (DEV)", port 3000, log level `debug`
- `.env.staging` : name "Packaging Demo (STAGING)", port 4000, log level `info`

The app picks the file from `NODE_ENV` and the folder from `CONFIG_DIR` (default: `../config`). The build copies only `src/`, `package.json` and `package-lock.json` into `dist/`, so the same artifact can be deployed anywhere with different config.

## Task checklist and evidence

1. Dependencies defined: `node-app/package.json`, `node-app/package-lock.json`
2. Install and update process: `evidence/logs/npm-dependencies.txt`, `evidence/logs/npm-outdated.txt`
3. Metadata and semantic versioning: `package.json` (version `1.0.0`), git tag `v1.0.0`
4. Environment configs separated: `node-app/config/`
5. Distributable artifact: `node-app/dist/`, `evidence/logs/build.txt`
6. Verified in dev and staging: `evidence/logs/dev-health.txt`, `evidence/logs/staging-health.txt`, `evidence/logs/packaged-staging-health.txt`, `evidence/logs/dist-install.txt`, plus screenshots in `evidence/screenshots/`
7. Security audit: `evidence/logs/npm-audit.txt`
8. Artifact repository (optional): not attempted

## Dependency audit summary

- `npm install` added 69 packages (70 audited) with no errors.
- `npm audit` reported **0 vulnerabilities**.
- `npm outdated` shows newer major versions exist: dotenv 18.0.10 (current 16.6.1) and express 5.3.0 (current 4.22.3). Both are intentionally held back by the caret ranges. Moving to a new major version is a deliberate change that would bump this project's own version and needs testing first.
- Security practices: commit the lock file, run `npm audit` before each release, keep `node_modules/` out of git, keep secrets and environment config out of the packaged artifact.

## Testing and integrity verification (v1.1.0)

- `npm test` runs the automated tests (`node --test test/`). `npm run build` runs the tests first and stops if any fail, so a broken build cannot be packaged.
- The build creates `node-app/artifacts/packaging-demo-app-<version>.tgz` from `dist/`, and writes its SHA-256 checksum to `node-app/artifacts/SHA256SUMS.txt`.
- Verify an artifact with `npm run verify`, or independently with `cd node-app/artifacts && shasum -a 256 -c SHA256SUMS.txt`. A modified artifact reports `FAILED`.
- Evidence: `evidence/logs/test-run.txt`, `evidence/logs/build-v1.1.0.txt`, `evidence/logs/verify.txt`, `evidence/logs/shasum-check.txt`
- Release history is in `CHANGELOG.md`; releases are tagged `v1.0.0` and `v1.1.0`.
