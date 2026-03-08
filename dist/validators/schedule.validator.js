"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleSchema = void 0;
const zod_1 = require("zod");
const date_utils_1 = require("../utils/date.utils");
const validDate = zod_1.z
    .string()
    .refine(date_utils_1.isValidDateStr, { message: 'must be a valid date in YYYY-MM-DD format' });
exports.scheduleSchema = zod_1.z.object({
    startDate: validDate,
    totalClasses: zod_1.z
        .number({ error: 'totalClasses must be a number' })
        .int('must be an integer')
        .min(1, 'must be >= 1'),
    classWeekdays: zod_1.z
        .array(zod_1.z
        .number({ error: 'each weekday must be a number' })
        .int()
        .min(0, 'each weekday must be 0 (Mon) – 6 (Sun)')
        .max(6, 'each weekday must be 0 (Mon) – 6 (Sun)'))
        .min(1, 'must contain at least one weekday'),
    holidays: zod_1.z.array(validDate).default([]),
    holidayRanges: zod_1.z
        .array(zod_1.z.tuple([validDate, validDate]).refine(([start, end]) => start <= end, {
        message: 'range start must be <= range end',
    }))
        .default([]),
});
