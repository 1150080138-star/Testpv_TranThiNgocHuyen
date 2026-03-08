"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcInvoiceController = calcInvoiceController;
const invoice_validator_1 = require("../validators/invoice.validator");
const invoice_service_1 = require("../services/invoice.service");
const error_utils_1 = require("../utils/error.utils");
async function calcInvoiceController(req, res, next) {
    try {
        const parsed = invoice_validator_1.invoiceSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Invalid input',
                    details: (0, error_utils_1.formatZodErrors)(parsed.error),
                },
            });
            return;
        }
        const output = (0, invoice_service_1.calcInvoice)(parsed.data);
        res.status(200).json(output);
    }
    catch (err) {
        next(err);
    }
}
