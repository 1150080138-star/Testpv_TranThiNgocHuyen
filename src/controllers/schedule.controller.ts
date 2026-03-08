import { Request, Response, NextFunction } from 'express';
import { scheduleSchema } from '../validators/schedule.validator';
import { generateSchedule } from '../services/schedule.service';
import { formatZodErrors } from '../utils/error.utils';

export async function generateScheduleController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = scheduleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid input',
          details: formatZodErrors(parsed.error),
        },
      });
      return;
    }

    const output = generateSchedule(parsed.data);
    res.status(200).json(output);
  } catch (err) {
    next(err);
  }
}
