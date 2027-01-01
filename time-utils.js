(function (root, factory) {
  const api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }

  root.RamadanTime = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function parseTime(value) {
    const raw = String(value == null ? "" : value).trim().split(/\s+/)[0];
    const match = /^(\d{1,2}):(\d{2})$/.exec(raw);

    if (!match) return null;

    const hour = Number(match[1]);
    const minute = Number(match[2]);

    if (!Number.isInteger(hour) || !Number.isInteger(minute)) return null;
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;

    return { hour, minute };
  }

  function formatPrayerTime(value, language) {
    const parsed = parseTime(value);
    if (!parsed) {
      return String(value == null ? "—" : value).trim().split(/\s+/)[0] || "—";
    }

    const hour12 = parsed.hour % 12 || 12;
    const minuteBn = new Intl.NumberFormat("bn-BD", {
      minimumIntegerDigits: 2,
      useGrouping: false
    }).format(parsed.minute);

    if (language === "bn") {
      const period = parsed.hour < 4
        ? "রাত"
        : parsed.hour < 6
          ? "ভোর"
          : parsed.hour < 12
            ? "সকাল"
            : parsed.hour < 15
              ? "দুপুর"
              : parsed.hour < 18
                ? "বিকেল"
                : parsed.hour < 20
                  ? "সন্ধ্যা"
                  : "রাত";

      const hourBn = new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(hour12);
      return period + " " + hourBn + ":" + minuteBn;
    }

    const minute = String(parsed.minute).padStart(2, "0");
    return hour12 + ":" + minute + " " + (parsed.hour < 12 ? "AM" : "PM");
  }

  function dhakaTimestamp(dateISO, value) {
    const date = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateISO));
    const parsed = parseTime(value);

    if (!date || !parsed) return NaN;

    const year = Number(date[1]);
    const month = Number(date[2]);
    const day = Number(date[3]);
    const check = new Date(Date.UTC(year, month - 1, day));

    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
      return NaN;
    }

    return Date.UTC(year, month - 1, day, parsed.hour - 6, parsed.minute, 0);
  }

  return Object.freeze({ parseTime, formatPrayerTime, dhakaTimestamp });
});
