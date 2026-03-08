"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateScheduleController = generateScheduleController;
const schedule_validator_1 = require("../validators/schedule.validator");
const schedule_service_1 = require("../services/schedule.service");
const error_utils_1 = require("../utils/error.utils");
async function generateScheduleController(req, res, next) {
    try {
        const parsed = schedule_validator_1.scheduleSchema.safeParse(req.body);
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
        const output = (0, schedule_service_1.generateSchedule)(parsed.data);
        res.status(200).json(output);
    }
    catch (err) {
        next(err);
    }
}
