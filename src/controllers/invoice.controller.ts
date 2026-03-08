import { Request, Response, NextFunction } from 'express';
import { invoiceSchema } from '../validators/invoice.validator';
import { calcInvoice } from '../services/invoice.service';
import { formatZodErrors } from '../utils/error.utils';

export async function calcInvoiceController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = invoiceSchema.safeParse(req.body);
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

    const output = calcInvoice(parsed.data);
    res.status(200).json(output);
  } catch (err) {
    next(err);
  }
}
