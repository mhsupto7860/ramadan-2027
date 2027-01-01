# Changelog

Notable project changes are documented here. This project follows a simple Keep a Changelog structure.

## [Unreleased]

No changes recorded yet.

## [1.0.0] - 2027-01-01

### Added
- Automated repository validation for the Bangladesh 8-division / 64-district index.
- Node.js tests for 12-hour time formatting and Asia/Dhaka timestamp conversion.
- Offline caching for the Quran Surah index, enabling navigation to previously saved Surahs without a network connection.
- Repository contribution, security, licensing and development guidance.

### Changed
- Standardized English division and district labels, including Chattogram, Barishal, Cumilla and Cox's Bazar.
- Kept prayer-time calculations on raw 24-hour API values while presenting 12-hour user-facing times.
- Improved the README, accessibility metadata and keyboard interaction guidance.

### Fixed
- Reminder calculations no longer parse user-facing AM/PM or Bangla-period labels as raw API times.
- Out-of-order Quran requests no longer replace the most recently selected Surah.
- Invalid local worship-tracker JSON no longer breaks the tracker screen.
