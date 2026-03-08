import {
  parseDate,
  formatDate,
  addDays,
  getWeekday,
  isHoliday,
  isInHolidayRange,
  isValidDateStr,
} from '../utils/date.utils';

export interface ScheduleInput {
  startDate: string;
  totalClasses: number;
  classWeekdays: number[];
  holidays: string[];
  holidayRanges: Array<[string, string]>;
}

export interface ScheduleOutput {
  endDate: string;
  fullSchedule: string[];
}

export function generateSchedule(input: ScheduleInput): ScheduleOutput {
  const { startDate, totalClasses, holidays, holidayRanges } = input;

  // ── Validate ────────────────────────────────────────────────────────────────
  if (!isValidDateStr(startDate)) {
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
  let current = parseDate(startDate);
  const schedule: string[] = [];

  while (schedule.length < totalClasses) {
    const weekday = getWeekday(current);
    const dateStr = formatDate(current);

    if (
      classWeekdays.includes(weekday) &&
      !isHoliday(dateStr, holidays) &&
      !isInHolidayRange(current, holidayRanges)
    ) {
      schedule.push(dateStr);
    }

    current = addDays(current, 1);
  }

  return {
    endDate: schedule[schedule.length - 1],
    fullSchedule: schedule,
  };
}
