"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoiceSchema = void 0;
const zod_1 = require("zod");
exports.invoiceSchema = zod_1.z
    .object({
    courseType: zod_1.z.enum(['MONTHLY', 'FULL_COURSE'], {
        error: 'courseType must be "MONTHLY" or "FULL_COURSE"',
    }),
    basePrice: zod_1.z
        .number({ error: 'basePrice must be a number' })
        .min(0, 'must be >= 0'),
    months: zod_1.z
        .number({ error: 'months must be a number' })
        .int('must be an integer')
        .min(1, 'must be between 1 and 3')
        .max(3, 'must be between 1 and 3')
        .optional(),
    promoCode: zod_1.z
        .enum(['SAVE10', 'FLAT50K'], {
        error: 'promoCode must be "SAVE10", "FLAT50K", or null',
    })
        .nullable()
        .default(null),
    canceledClasses: zod_1.z
        .number({ error: 'canceledClasses must be a number' })
        .int('must be an integer')
        .min(0, 'must be >= 0'),
    refundPerClass: zod_1.z
        .number({ error: 'refundPerClass must be a number' })
        .min(0, 'must be >= 0'),
})
    .superRefine((data, ctx) => {
    if (data.courseType === 'MONTHLY' && data.months === undefined) {
        ctx.addIssue({
            code: 'custom',
            path: ['months'],
            message: 'required for MONTHLY course type',
        });
    }
});
