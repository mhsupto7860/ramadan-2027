# Ramadan 2027 — Your Ramadan Companion

A bilingual (Bangla / English), mobile-first Ramadan companion built as a static Progressive Web App (PWA).

## Features

- Ramadan countdown with an editable provisional start date
- Daily prayer times for all 64 Bangladesh districts (coordinate-based calculations)
- 30-day Ramadan calendar with calculated Fajr and Maghrib times
- Quran reader with Arabic text and Bangla / English translations
- Selected duas with Arabic, transliteration and meaning
- Digital Tasbih counter
- Zakat estimator (user enters their own nisab threshold)
- Daily worship tracker stored on the device
- Qibla direction lookup
- Light / dark themes, installable PWA and app-shell offline caching
- Live Fajr / Maghrib countdown using Bangladesh time (UTC+6)\n- All 64 Bangladesh districts in a bilingual selector\n- Links to the 2027 district PDF timetable directory\n- Configurable reminder lead time\n- Previously opened Quran surahs cached for offline reading\n- Optional browser notifications while the app is open

## Live deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml`.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source (if not already selected).
3. Push to the `main` branch, or run **Actions → Deploy Ramadan 2027 to GitHub Pages**.
4. After the workflow succeeds, the site will be available at:
   `https://mhsupto7860.github.io/ramadan-2027/`

## Version 2 data sources and accuracy notes\n\n- The 64-district bilingual coordinate index is adapted from [iqbalhasandev/bangladesh-geo-json](https://github.com/iqbalhasandev/bangladesh-geo-json), licensed under MIT. Attribution and license information are included in `districts.json`.\n- The [2027 Islamic Foundation timetable directory](https://www.kivabe.com/ramadan/islamic-foundation/all.php) links to district PDF schedules. This directory is a third-party mirror; confirm timings in your district PDF and with your local mosque. News reports confirm that the Islamic Foundation published separate Sehri and Iftar schedules for all 64 districts ([Prothom Alo](https://en.prothomalo.com/bangladesh/134qyzz16q), [Dhaka Tribune](https://www.dhakatribune.com/bangladesh/427792/islamic-foundation-publishes-sehri-iftar-timings)).

- The default Bangladesh start date is **9 February 2027**, an expected date reported with the provisional Islamic Foundation timetable. Ramadan's start and end remain subject to the official moon-sighting announcement. Change the date in **Settings** when the official announcement is made.
- Prayer times and Qibla direction are retrieved from the public [AlAdhan API](https://aladhan.com/prayer-times-api). Coordinate-calculated daily prayer times can differ from the official district-wise Islamic Foundation Ramadan timetable and local mosque schedules. The app links to the district PDF directory; use your district's published timetable for Sehri and Iftar.
- Quran text and translations are retrieved from [AlQuran Cloud](https://alquran.cloud/api). An internet connection is required whenever loading a surah; Quran content is not yet cached for offline reading.
- Personal tracker values, app settings and Tasbih count are stored locally in the browser. They are not synced between devices.
- Notification reminders are best-effort browser notifications and only run while the app is open. Browser support and permissions vary.

## Version 2 updates\n\n- Bangladesh location selection now uses a two-step division → district picker in both the header and Settings.\n\n- The Home dashboard includes a live countdown to the next Fajr or Maghrib event, computed against Asia/Dhaka (UTC+6).\n- District selection covers all 64 districts. Daily salah timings remain coordinate-based estimates.\n- Previously opened Quran surahs are cached in browser Cache Storage and can be read offline later.\n- Reminder lead-time can be selected in Settings; browser notifications only run while the app is open.\n\n## Local preview

Open `index.html` in a modern browser or use a simple static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## License

MIT
