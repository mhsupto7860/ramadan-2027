# Ramadan 2027 — Your Ramadan Companion

A mobile-first, bilingual (বাংলা / English) Ramadan companion for Bangladesh. The application is a static Progressive Web App (PWA), published on GitHub Pages.

**Live app:** https://mhsupto7860.github.io/ramadan-2027/

[![Continuous Integration](https://github.com/mhsupto7860/ramadan-2027/actions/workflows/ci.yml/badge.svg)](https://github.com/mhsupto7860/ramadan-2027/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Highlights

- **Bangladesh coverage:** division-first selection for all 8 divisions and 64 districts.
- **Prayer and fasting:** daily prayer times, a 30-day Ramadan calendar, Ramadan countdown, and live Fajr / Maghrib countdown.
- **Prayer calculation preferences:** choose an AlAdhan calculation method and Shafi or Hanafi Asr convention; the previous Karachi / Hanafi defaults are preserved.
- **Localized time display:** Bangla day periods and English AM/PM, with calculations kept on validated 24-hour API values.
- **Quran:** Arabic text with Bangla or English translation, plus local caching of the Surah index and chapters previously opened online.
- **Daily worship:** selected duas, digital Tasbih, a Zakat estimator, worship tracker, and Qibla direction.
- **Personalization:** Bangla / English interface, light / dark themes, selected district, and an editable Ramadan start date.
- **Progressive Web App:** installable app experience, app-shell caching, and best-effort browser reminders while the app is open.

## Quick start

### Requirements

- Node.js 20 or later for the development server, validation, and tests.
- A modern browser with JavaScript enabled.

### Run locally

```bash
git clone https://github.com/mhsupto7860/ramadan-2027.git
cd ramadan-2027
npm run dev
```

Open <http://127.0.0.1:3000>. The local server uses only Node.js built-in modules; no `npm install` step is required.

You can also use any static HTTP server, for example:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly through a `file://` URL is not supported because JSON loading and service workers require an HTTP(S) origin.

## Android APK

The app can also be packaged as an installable Android application using Capacitor 9. The Android app bundles the web app locally (so the interface and app shell do not depend on GitHub Pages) and uses a custom emerald-and-gold Ramadan launcher icon from `assets/ramadan-2027-icon.webp`.

A debug APK is built automatically when relevant app files are pushed to `main`, or on demand from **Actions → Build Android APK → Run workflow**. Download the `ramadan-2027-apk` artifact from the completed run. The artifact is an installable debug build for Android 8.0 (API 26) and later; it is not a Play Store-signed release.

To build locally with Node.js 24, Java 21, and Android SDK 37:

```bash
npm install --no-save --package-lock=false @capacitor/cli@^9 @capacitor/core@^9 @capacitor/android@^9 sharp@latest
node scripts/stage-android-web.mjs
npx cap add android
node scripts/generate-android-icons.mjs
cd android && ./gradlew assembleDebug
```

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Prayer-time calculation preferences

Open Settings to choose an AlAdhan calculation method and the Asr convention (Shafi or Hanafi). The existing defaults remain University of Islamic Sciences, Karachi (method 1) and Hanafi (school 1), preserving the previous app behavior until a user changes them.

The selected method and school are sent with daily and monthly AlAdhan requests and are included in browser cache keys. Changing either setting therefore never reuses times calculated using a different convention.

These settings change calculated estimates only. They do not make AlAdhan output an official local timetable. Follow the published Islamic Foundation schedule and local mosque announcement when they differ. See the [AlAdhan API parameter reference](https://aladhan.com/prayer-times-api) for method and school definitions.

## Location and time behavior

Choose a division in the first selector in the header. The district selector beside it is filtered to that division. The selected district determines the coordinates used for prayer-time and Qibla requests.

The app uses Bangladesh Standard Time (`Asia/Dhaka`, UTC+06:00) for date boundaries and countdown calculations. Prayer times are displayed in 12-hour format; the underlying API values remain in 24-hour format for reliable calculations.

## Data sources and accuracy

- **District names and coordinates:** `districts.json` is adapted from [iqbalhasandev/bangladesh-geo-json](https://github.com/iqbalhasandev/bangladesh-geo-json), distributed under the MIT License. English administrative names are normalized to commonly used current spellings, including Chattogram, Barishal, Cumilla, and Cox's Bazar. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- **Administrative references:** the app validates the 8-division / 64-district structure. Public references include the [Bangladesh Bureau of Statistics](https://bbs.gov.bd/) and the [Bangladesh Bank December 2026 report](https://www.bb.org.bd/pub/special/sp_special_dec2026_tpo4o9.pdf).
- **Prayer times and Qibla:** fetched from the [AlAdhan Prayer Times API](https://aladhan.com/prayer-times-api), using district coordinates. These are coordinate-calculated estimates, not a replacement for the Islamic Foundation's official timetable or local mosque announcements. Follow the timetable for your district when times differ.
- **Ramadan start date:** 9 February 2027 is an editable provisional default in the app. The actual start depends on the official moon-sighting announcement; update the date in Settings when confirmed.
- **Quran content:** fetched from [AlQuran Cloud](https://alquran.cloud/api). A Surah and the Surah index are saved locally after they have been opened online.

Prayer-time calculations can differ from official district-specific Sehri and Iftar schedules. A third-party [2027 timetable directory](https://www.kivabe.com/ramadan/islamic-foundation/all.php) is linked in the app; it is a mirror, not an official government host. Verify timings against the official publication and your local mosque.

## Offline support and reminders

The service worker caches the application shell, district index, and app icons. The Quran reader caches the Surah index and Surahs that have been opened while online. Prayer times are cached for the current browser tab session; an internet connection is needed for a new session or a different district. Qibla requests and first-time Quran downloads require an internet connection.

Browser notifications are best-effort reminders while the app is open and permission is granted. The app does not use a server-side push-notification service. Background notifications are not guaranteed after the browser or app has been closed.

## Privacy

- App preferences, selected district, Tasbih count, and worship-tracker entries are stored in the browser on the current device.
- There is no account system or application backend.
- Prayer-time and Qibla requests send the selected district's coordinates to AlAdhan. Quran requests go to AlQuran Cloud. Web fonts are requested from Google Fonts; system font fallbacks are used if they are unavailable.
- The app does not include an analytics SDK or advertising tracker.

Clearing site data in the browser will remove locally stored preferences and tracking data.

## Development and quality checks

The hosted app is static and does not need an npm package installation. The optional local server, validators, and test suite use Node.js built-ins only.

```bash
npm run dev          # start the local preview server
npm run check        # JavaScript syntax checks
npm run validate     # repository and PWA consistency checks
npm test             # unit and HTTP server tests
npm run test:browser # Chromium browser smoke tests
npm run ci           # static checks and unit tests

# One-time setup for local browser tests:
npm install --no-save --package-lock=false playwright@1.66.1
npx playwright install chromium
```

The automated checks cover:

- JavaScript syntax and the Node.js development server.
- District count, uniqueness, division membership, and coordinate bounds.
- Prayer-time parsing, localized 12-hour formatting, and Bangladesh UTC+06:00 conversion.
- Method-aware daily and monthly requests and cache isolation.
- Install prompt accessibility, PWA manifest icons, service-worker cache entries, and asset-version consistency.
- Local-server HTTP methods, response types, cache headers, health check, and path allowlisting.
- Chromium browser coverage for settings persistence, method-aware prayer/calendar requests, district selection, language/theme, Tasbih, Qibla, install-dialog keyboard focus, mobile navigation, and online/offline status.

GitHub Actions runs the quality suite on pushes and pull requests. GitHub Pages publishes the site from the repository's `main` branch; the GitHub-managed Pages build and deployment runs automatically when that branch changes.

## Repository layout

| Path | Purpose |
| --- | --- |
| `index.html` | App document, metadata, and accessible page shell |
| `app.js` | Interface, navigation, API requests, and app behavior |
| `time-utils.js` | Validated prayer-time parsing and timezone conversion |
| `districts.json` | Bangladesh district names, division membership, and coordinates |
| `service-worker.js` | App-shell and previously opened content caching |
| `manifest.json` | Installable PWA metadata, icons, and shortcuts |
| `server.js` | Dependency-free local preview server |
| `scripts/validate.mjs` | Repository and PWA consistency checks |
| `tests/` | Time utility and HTTP server tests |
| `.github/workflows/ci.yml` | Automated CI checks |

## Contributing

Bug reports, corrections to district metadata, and accessibility improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Do not include private information in public issues.

## Security

Please review [SECURITY.md](SECURITY.md) for responsible vulnerability reporting guidance.

## License

The application is licensed under the MIT License. Third-party data and notices are documented separately in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
