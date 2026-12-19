# Changelog

All notable changes follow semantic versioning (MAJOR.MINOR.PATCH).

## [1.1.0] - 2026-12-19
### Added
- Automated tests (Node built-in test runner) that run as part of `npm run build`
- SHA-256 checksum generation for the release tarball (`artifacts/SHA256SUMS.txt`)
- `npm run verify` integrity check, plus an independent check with `shasum -a 256 -c`
- This changelog

### Changed
- Split the app (`src/app.js`) from server startup (`src/server.js`) so it can be tested

## [1.0.0] - 2026-12-19
### Added
- Express app with `/` and `/health` routes
- Separate development and staging configuration in `config/`
- Build script producing `dist/`
- Dependency audit (0 vulnerabilities) and README documentation
