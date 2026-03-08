"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSchedule = generateSchedule;
const date_utils_1 = require("../utils/date.utils");
function generateSchedule(input) {
    const { startDate, totalClasses, holidays, holidayRanges } = input;
    // ── Validate ────────────────────────────────────────────────────────────────
    if (!(0, date_utils_1.isValidDateStr)(startDate)) {
        throw new Error(`Invalid startDate format: "${startDate}". Expected YYYY-MM-DD.`);
    }
    if (!Number.isInteger(totalClasses) || totalClasses < 1) {
        throw new Error('totalClasses must be an integer >= 1.');
    }
    if (!Array.isArray(input.classWeekdays) || input.classWeekdays.length === 0) {
        throw new Error('classWeekdays must be a non-empty array.');
    }
    for (const d of input.classWeekdays) {
        if (!Number.isInteger(d) || d < 0 || d > 6) {
            throw new Error(`Invalid weekday value ${d}. Must be 0 (Mon) – 6 (Sun).`);
        }
    }
    // ── Normalize: unique + sort ─────────────────────────────────────────────────
    const classWeekdays = [...new Set(input.classWeekdays)].sort((a, b) => a - b);
    // ── Generate ────────────────────────────────────────────────────────────────
    let current = (0, date_utils_1.parseDate)(startDate);
    const schedule = [];
    while (schedule.length < totalClasses) {
        const weekday = (0, date_utils_1.getWeekday)(current);
        const dateStr = (0, date_utils_1.formatDate)(current);
        if (classWeekdays.includes(weekday) &&
            !(0, date_utils_1.isHoliday)(dateStr, holidays) &&
            !(0, date_utils_1.isInHolidayRange)(current, holidayRanges)) {
            schedule.push(dateStr);
        }
        current = (0, date_utils_1.addDays)(current, 1);
    }
    return {
        endDate: schedule[schedule.length - 1],
        fullSchedule: schedule,
    };
}
