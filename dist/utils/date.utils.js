"use strict";
/**
 * Date utilities
 * Timezone: Asia/Ho_Chi_Minh (UTC+7)
 * All dates are represented as YYYY-MM-DD strings and processed as UTC-based
 * calendar dates (no DST concerns). Using Date.UTC ensures consistency.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATE_REGEX = void 0;
exports.parseDate = parseDate;
exports.formatDate = formatDate;
exports.addDays = addDays;
exports.getWeekday = getWeekday;
exports.isHoliday = isHoliday;
exports.isInHolidayRange = isInHolidayRange;
exports.isValidDateStr = isValidDateStr;
exports.DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
/**
 * Validate and parse a YYYY-MM-DD string to a UTC Date (midnight UTC).
 * Throws if format is invalid.
 */
function parseDate(dateStr) {
    if (!exports.DATE_REGEX.test(dateStr)) {
        throw new Error(`Invalid date format: "${dateStr}". Expected YYYY-MM-DD.`);
    }
    const [year, month, day] = dateStr.split('-').map(Number);
    const d = new Date(Date.UTC(year, month - 1, day));
    // Re-format to catch invalid calendar dates like "2026-02-30"
    if (formatDate(d) !== dateStr) {
        throw new Error(`Invalid date: "${dateStr}"`);
    }
    return d;
}
/**
 * Format a UTC Date to "YYYY-MM-DD".
 */
function formatDate(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}
/**
 * Add N days to a date (returns a new Date).
 */
function addDays(date, days) {
    return new Date(date.getTime() + days * 86400000);
}
/**
 * Get weekday index using the convention: 0=Mon, 1=Tue, …, 6=Sun.
 */
function getWeekday(date) {
    // JS: getUTCDay() → 0=Sun, 1=Mon, …, 6=Sat
    // Convert:  (jsDay + 6) % 7  →  0=Mon, …, 6=Sun
    return (date.getUTCDay() + 6) % 7;
}
/**
 * Check if a date string is in a list of holiday date strings.
 */
function isHoliday(dateStr, holidays) {
    return holidays.includes(dateStr);
}
/**
 * Check if a date falls inside any holiday range [start, end] (inclusive).
 */
function isInHolidayRange(date, holidayRanges) {
    const ms = date.getTime();
    for (const [start, end] of holidayRanges) {
        if (ms >= parseDate(start).getTime() && ms <= parseDate(end).getTime()) {
            return true;
        }
    }
    return false;
}
/**
 * Return true if the string is a syntactically and semantically valid
 * YYYY-MM-DD date.
 */
function isValidDateStr(s) {
    if (!exports.DATE_REGEX.test(s))
        return false;
    try {
        parseDate(s);
        return true;
    }
    catch {
        return false;
    }
}
