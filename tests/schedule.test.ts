import { describe, it, expect } from 'vitest';
import { generateSchedule } from '../src/services/schedule.service';

describe('generateSchedule', () => {
  it('generates a basic 4-session schedule (Mon + Wed) with no holidays', () => {
    const result = generateSchedule({
      startDate: '2026-01-05',
      totalClasses: 4,
      classWeekdays: [0, 2],
      holidays: [],
      holidayRanges: [],
    });

    expect(result.fullSchedule).toEqual([
      '2026-01-05',
      '2026-01-07',
      '2026-01-12',
      '2026-01-14',
    ]);
    expect(result.endDate).toBe('2026-01-14');
  });

  it('skips discrete holidays and takes next valid session', () => {
    const result = generateSchedule({
      startDate: '2026-01-05',
      totalClasses: 4,
      classWeekdays: [0, 2],
      holidays: ['2026-01-07'],
      holidayRanges: [],
    });

    expect(result.fullSchedule).toEqual([
      '2026-01-05',
      '2026-01-12',
      '2026-01-14',
      '2026-01-19',
    ]);
    expect(result.endDate).toBe('2026-01-19');
  });

  it('skips all dates inside a holiday range (inclusive)', () => {
    const result = generateSchedule({
      startDate: '2026-01-05',
      totalClasses: 2,
      classWeekdays: [0],
      holidays: [],
      holidayRanges: [['2026-01-05', '2026-01-11']],
    });

    expect(result.fullSchedule).toEqual(['2026-01-12', '2026-01-19']);
    expect(result.endDate).toBe('2026-01-19');
  });

  it('handles unsorted and duplicate classWeekdays (normalises to unique+sorted)', () => {
    const result = generateSchedule({
      startDate: '2026-01-05',
      totalClasses: 2,
      classWeekdays: [2, 0, 0],
      holidays: [],
      holidayRanges: [],
    });

    expect(result.fullSchedule).toEqual(['2026-01-05', '2026-01-07']);
  });

  it('returns a single session when totalClasses = 1', () => {
    const result = generateSchedule({
      startDate: '2026-01-01',
      totalClasses: 1,
      classWeekdays: [3],
      holidays: [],
      holidayRanges: [],
    });

    expect(result.fullSchedule).toHaveLength(1);
    expect(result.fullSchedule[0]).toBe('2026-01-01');
    expect(result.endDate).toBe('2026-01-01');
  });

  it('skips a date that appears in both holidays and holidayRanges', () => {
    const result = generateSchedule({
      startDate: '2026-01-07',
      totalClasses: 2,
      classWeekdays: [2],
      holidays: ['2026-01-07'],
      holidayRanges: [['2026-01-07', '2026-01-07']],
    });

    expect(result.fullSchedule).toEqual(['2026-01-14', '2026-01-21']);
  });

  it('produces correct schedule for the full example in the spec', () => {
    const result = generateSchedule({
      startDate: '2026-01-01',
      totalClasses: 16,
      classWeekdays: [1, 3],
      holidays: ['2026-04-30', '2026-05-01'],
      holidayRanges: [['2026-01-26', '2026-02-05']],
    });

    expect(result.fullSchedule).toHaveLength(16);
    expect(result.fullSchedule[0]).toBe('2026-01-01');
    expect(result.fullSchedule[7]).toBe('2026-02-10');
    expect(result.endDate).toBe('2026-03-10');
  });

  it("holiday on a non-class weekday doesn't affect the schedule", () => {
    const result = generateSchedule({
      startDate: '2026-01-05',
      totalClasses: 2,
      classWeekdays: [0],
      holidays: ['2026-01-06'],
      holidayRanges: [],
    });

    expect(result.fullSchedule).toEqual(['2026-01-05', '2026-01-12']);
  });

  it('throws for an invalid startDate format', () => {
    expect(() =>
      generateSchedule({
        startDate: '01-01-2026',
        totalClasses: 4,
        classWeekdays: [0],
        holidays: [],
        holidayRanges: [],
      }),
    ).toThrow();
  });

  it('throws when totalClasses is 0', () => {
    expect(() =>
      generateSchedule({
        startDate: '2026-01-01',
        totalClasses: 0,
        classWeekdays: [0],
        holidays: [],
        holidayRanges: [],
      }),
    ).toThrow();
  });
});
