# Ramadan 2027 — Your Ramadan Companion

A mobile-first, bilingual (বাংলা / English) Ramadan companion for Bangladesh. The app is a static Progressive Web App (PWA) hosted on GitHub Pages.

**Live app:** https://mhsupto7860.github.io/ramadan-2027/

[![CI](https://github.com/mhsupto7860/ramadan-2027/actions/workflows/ci.yml/badge.svg)](https://github.com/mhsupto7860/ramadan-2027/actions/workflows/ci.yml)
[![Deploy](https://github.com/mhsupto7860/ramadan-2027/actions/workflows/deploy.yml/badge.svg)](https://github.com/mhsupto7860/ramadan-2027/actions/workflows/deploy.yml)

## Features

- Division → district selection for all 8 divisions and 64 districts of Bangladesh.
- Daily prayer times and a 30-day Ramadan calendar.
- 12-hour time display: Bangla day periods in বাংলা and AM/PM in English.
- Ramadan countdown and a live Fajr / Maghrib countdown.
- Quran reader with Arabic text and Bangla or English translation.
- Previously opened Surahs and the Surah index cached for offline reading.
- Selected duas with Arabic text, transliteration and meaning.
- Digital Tasbih counter, Zakat estimator, worship tracker and Qibla direction.
- Light and dark themes, installable PWA and offline app shell.
- Optional browser notifications while the app remains open.

## Getting started

No build step or third-party JavaScript dependencies are required.

1. Clone the repository.
2. Serve the repository root with any static HTTP server. For example:

       python -m http.server 8000

3. Open http://localhost:8000.

Opening index.html directly with a file:// URL is not supported because the app loads JSON data and service workers require an HTTP(S) origin.

## Location and time settings

Choose a division in the first selector in the header. The district selector beside it is filtered to that division. The selected district determines the coordinates used for prayer-time and Qibla requests.

The app uses Bangladesh Standard Time (Asia/Dhaka, UTC+06:00) for date boundaries and countdown calculations. Prayer times are displayed in 12-hour format; the underlying API values remain in 24-hour format for reliable calculations.

## Data sources and accuracy

- **District names and coordinates:** districts.json is adapted from [iqbalhasandev/bangladesh-geo-json](https://github.com/iqbalhasandev/bangladesh-geo-json), distributed under the MIT License. English administrative names are normalized to current commonly used spellings, including Chattogram, Barishal, Cumilla and Cox's Bazar. See THIRD_PARTY_NOTICES.md.
- **Administrative structure:** the app validates the 8-division / 64-district structure. See the [Bangladesh Bureau of Statistics](https://bbs.gov.bd/) and the [Bangladesh Bank December 2026 report](https://www.bb.org.bd/pub/special/sp_special_dec2026_tpo4o9.pdf) for public reference material.
- **Prayer times and Qibla:** fetched from the [AlAdhan Prayer Times API](https://aladhan.com/prayer-times-api), using district coordinates. These are calculated estimates, not a replacement for the Islamic Foundation's official timetable or local mosque announcements. Follow the timetable for your district when times differ.
- **Ramadan start date:** 9 February 2027 is an editable provisional default in the app. The actual start depends on the official moon-sighting announcement; update the date in Settings when confirmed.
- **Quran content:** fetched from [AlQuran Cloud](https://alquran.cloud/api). A Surah and the Surah index are saved locally after they have been opened online.

Prayer-time calculations can differ from official district-specific Sehri and Iftar schedules. A third-party [2027 timetable directory](https://www.kivabe.com/ramadan/islamic-foundation/all.php) is linked in the calendar; it is a mirror, not an official government host. Verify timings against the official publication and your local mosque.

## Offline behavior and notifications

The service worker caches the application shell and district index. The Quran reader caches the Surah index and Surahs that have been opened while online. Prayer times are fetched from AlAdhan and cached for the current browser tab session; an internet connection is needed for a new session or a different district. Qibla requests and first-time Quran downloads require an internet connection.

Browser notifications are best-effort reminders while the app is open and permission is granted. The app does not use a server-side push-notification service.

## Privacy

- App preferences, the selected district, Tasbih count and worship-tracker entries are stored in the browser on the current device.
- There is no account system or application backend.
- Prayer-time and Qibla requests send the selected district's coordinates to AlAdhan. Quran requests go to AlQuran Cloud. Web fonts are requested from Google Fonts; system font fallbacks are used if they are unavailable.
- The app does not include an analytics SDK or advertising tracker.

Clearing site data in the browser will remove locally stored preferences and tracking data.

## Development and quality checks

The project has no runtime npm dependencies. Node.js 20 or later is used for repository validation and tests.

    npm run ci

The checks cover:

- JavaScript syntax.
- District count, uniqueness, division membership and coordinate bounds.
- Header selector wiring, service-worker assets and accessibility hooks.
- 12-hour formatting, invalid-time handling and Bangladesh UTC+06:00 conversion.

GitHub Actions runs the same checks on pushes and pull requests. The deployment workflow publishes the static site to GitHub Pages from main.

## Contributing

Bug reports, corrections to district metadata and accessibility improvements are welcome. Please read CONTRIBUTING.md before opening a pull request. Do not include private information in issues.

## License

The application is licensed under the MIT License. Third-party data and notices are documented separately in LICENSE and THIRD_PARTY_NOTICES.md.
