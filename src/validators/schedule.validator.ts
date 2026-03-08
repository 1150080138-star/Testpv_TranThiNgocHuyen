import { z } from 'zod';
import { isValidDateStr } from '../utils/date.utils';

const validDate = z
  .string()
  .refine(isValidDateStr, { message: 'must be a valid date in YYYY-MM-DD format' });

export const scheduleSchema = z.object({
  startDate: validDate,

  totalClasses: z
    .number({ error: 'totalClasses must be a number' })
    .int('must be an integer')
    .min(1, 'must be >= 1'),

  classWeekdays: z
    .array(
      z
        .number({ error: 'each weekday must be a number' })
        .int()
        .min(0, 'each weekday must be 0 (Mon) – 6 (Sun)')
        .max(6, 'each weekday must be 0 (Mon) – 6 (Sun)'),
    )
    .min(1, 'must contain at least one weekday'),

  holidays: z.array(validDate).default([]),

  holidayRanges: z
    .array(
      z.tuple([validDate, validDate]).refine(([start, end]) => start <= end, {
        message: 'range start must be <= range end',
      }),
    )
    .default([]),
});

export type ScheduleBody = z.infer<typeof scheduleSchema>;
