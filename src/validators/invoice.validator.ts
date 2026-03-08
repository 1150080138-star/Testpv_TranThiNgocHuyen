import { z } from 'zod';

export const invoiceSchema = z
  .object({
    courseType: z.enum(['MONTHLY', 'FULL_COURSE'] as const, {
      error: 'courseType must be "MONTHLY" or "FULL_COURSE"',
    }),

    basePrice: z
      .number({ error: 'basePrice must be a number' })
      .min(0, 'must be >= 0'),

    months: z
      .number({ error: 'months must be a number' })
      .int('must be an integer')
      .min(1, 'must be between 1 and 3')
      .max(3, 'must be between 1 and 3')
      .optional(),

    promoCode: z
      .enum(['SAVE10', 'FLAT50K'] as const, {
        error: 'promoCode must be "SAVE10", "FLAT50K", or null',
      })
      .nullable()
      .default(null),

    canceledClasses: z
      .number({ error: 'canceledClasses must be a number' })
      .int('must be an integer')
      .min(0, 'must be >= 0'),

    refundPerClass: z
      .number({ error: 'refundPerClass must be a number' })
      .min(0, 'must be >= 0'),
  })
  .superRefine((data, ctx) => {
    if (data.courseType === 'MONTHLY' && data.months === undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['months'],
        message: 'required for MONTHLY course type',
      } as Parameters<typeof ctx.addIssue>[0]);
    }
  });

export type InvoiceBody = z.infer<typeof invoiceSchema>;
