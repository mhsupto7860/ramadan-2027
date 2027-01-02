# Changelog

Notable project changes are documented here. This project follows a simple Keep a Changelog structure.

## [Unreleased]

No changes recorded yet.

## [1.0.1] - 2027-01-02

### Added
- HTTP server smoke tests covering the home page, app assets, query navigation, health endpoint, HTTP methods, and path allowlisting.
- Automated validation for PWA icon files, install-dialog keyboard accessibility, local server behavior, and CI configuration.

### Changed
- Replaced the optional Express preview server with a small Node.js built-in HTTP server, removing all npm runtime dependencies.
- Improved install guidance for iPhone, iPad, Android, and other mobile browsers, including focus restoration and keyboard focus containment in the install dialog.
- Simplified the publishing workflow to use the repository's existing GitHub Pages branch deployment, avoiding a duplicate deployment job.
- Updated project setup, contribution, privacy, offline behavior, and repository documentation.
- Updated the CI checkout action to the current major release.

### Fixed
- Corrected the mismatch between the documented dependency-free setup and the Express-based local server.
- Removed the stale Bun lockfile after eliminating package dependencies.
- Prevented the install banner from describing the app as Android-only.
