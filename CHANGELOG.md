# Changelog

Notable project changes are documented here. This project follows a simple Keep a Changelog structure.

## [Unreleased]

No changes recorded yet.

## [1.1.0] - 2027-01-03

### Added
- User-selectable AlAdhan calculation methods and Shafi / Hanafi Asr convention, retaining the previous Karachi / Hanafi defaults.
- Chromium browser smoke tests covering primary navigation, settings, prayer requests, offline status, Qibla, Tasbih, and install-dialog keyboard behavior.

### Changed
- Daily and monthly prayer caches now include calculation settings so estimates from different methods are never mixed.
- Prayer-time responses are validated before display or caching; malformed saved entries are discarded and fetched again.
- Network requests now have a timeout, and the service worker returns a clear 503 for uncached offline assets instead of serving app HTML for JSON or script requests.
- CI now runs pinned Playwright browser checks in addition to unit and server tests.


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
