const test = require("node:test");
const assert = require("node:assert/strict");
const RamadanTime = require("../time-utils.js");

test("parses valid 24-hour API times and optional suffixes", () => {
  assert.deepEqual(RamadanTime.parseTime("05:30"), { hour: 5, minute: 30 });
  assert.deepEqual(RamadanTime.parseTime("17:45 (BST)"), { hour: 17, minute: 45 });
  assert.deepEqual(RamadanTime.parseTime("00:00"), { hour: 0, minute: 0 });
});

test("rejects malformed or out-of-range times", () => {
  for (const value of ["", "abc", "24:00", "12:60", "-1:20", "7:2"]) {
    assert.equal(RamadanTime.parseTime(value), null, "Expected " + value + " to be rejected.");
  }
});

test("formats English times in 12-hour notation", () => {
  assert.equal(RamadanTime.formatPrayerTime("00:05", "en"), "12:05 AM");
  assert.equal(RamadanTime.formatPrayerTime("05:30", "en"), "5:30 AM");
  assert.equal(RamadanTime.formatPrayerTime("12:00", "en"), "12:00 PM");
  assert.equal(RamadanTime.formatPrayerTime("17:45", "en"), "5:45 PM");
  assert.equal(RamadanTime.formatPrayerTime("23:59", "en"), "11:59 PM");
});

test("formats Bangla times with appropriate day periods", () => {
  assert.equal(RamadanTime.formatPrayerTime("00:05", "bn"), "রাত ১২:০৫");
  assert.equal(RamadanTime.formatPrayerTime("04:45", "bn"), "ভোর ৪:৪৫");
  assert.equal(RamadanTime.formatPrayerTime("05:30", "bn"), "ভোর ৫:৩০");
  assert.equal(RamadanTime.formatPrayerTime("06:00", "bn"), "সকাল ৬:০০");
  assert.equal(RamadanTime.formatPrayerTime("12:00", "bn"), "দুপুর ১২:০০");
  assert.equal(RamadanTime.formatPrayerTime("16:07", "bn"), "বিকেল ৪:০৭");
  assert.equal(RamadanTime.formatPrayerTime("19:15", "bn"), "সন্ধ্যা ৭:১৫");
  assert.equal(RamadanTime.formatPrayerTime("21:45", "bn"), "রাত ৯:৪৫");
});

test("converts raw Bangladesh local prayer times to UTC timestamps", () => {
  const evening = RamadanTime.dhakaTimestamp("2027-02-09", "17:45");
  const beforeDawn = RamadanTime.dhakaTimestamp("2027-02-09", "03:30");

  assert.equal(new Date(evening).toISOString(), "2027-02-09T11:45:00.000Z");
  assert.equal(new Date(beforeDawn).toISOString(), "2027-02-08T21:30:00.000Z");
});

test("rejects invalid calendar dates for timestamp conversion", () => {
  assert.ok(Number.isNaN(RamadanTime.dhakaTimestamp("2027-02-31", "17:45")));
  assert.ok(Number.isNaN(RamadanTime.dhakaTimestamp("not-a-date", "17:45")));
});
