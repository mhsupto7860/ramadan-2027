# Ramadan 2027 — Your Ramadan Companion

A bilingual (Bangla / English), mobile-first Ramadan companion built as a static Progressive Web App (PWA).

## Features

- Ramadan countdown with an editable provisional start date
- Daily prayer times for the selected Bangladesh city
- 30-day Ramadan calendar with calculated Fajr and Maghrib times
- Quran reader with Arabic text and Bangla / English translations
- Selected duas with Arabic, transliteration and meaning
- Digital Tasbih counter
- Zakat estimator (user enters their own nisab threshold)
- Daily worship tracker stored on the device
- Qibla direction lookup
- Light / dark themes, installable PWA and app-shell offline caching
- Optional browser notifications while the app is open

## Live deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml`.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source (if not already selected).
3. Push to the `main` branch, or run **Actions → Deploy Ramadan 2027 to GitHub Pages**.
4. After the workflow succeeds, the site will be available at:
   `https://mhsupto7860.github.io/ramadan-2027/`

## Data and accuracy notes

- The default Bangladesh start date is **9 February 2027**, an expected date reported with the provisional Islamic Foundation timetable. Ramadan's start and end remain subject to the official moon-sighting announcement. Change the date in **Settings** when the official announcement is made.
- Prayer times and Qibla direction are retrieved from the public [AlAdhan API](https://aladhan.com/prayer-times-api). Calculated prayer times can differ from the official district-wise Islamic Foundation timetable and local mosque schedules. Use the official local timetable for fasting and prayer.
- Quran text and translations are retrieved from [AlQuran Cloud](https://alquran.cloud/api). An internet connection is required whenever loading a surah; Quran content is not yet cached for offline reading.
- Personal tracker values, app settings and Tasbih count are stored locally in the browser. They are not synced between devices.
- Notification reminders are best-effort browser notifications and only run while the app is open. Browser support and permissions vary.

## Local preview

Open `index.html` in a modern browser or use a simple static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## License

MIT
