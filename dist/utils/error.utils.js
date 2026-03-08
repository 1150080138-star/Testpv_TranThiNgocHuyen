"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatZodErrors = formatZodErrors;
/**
 * Flatten a ZodError into a simple [{field, reason}] array.
 * Works with Zod v4 (issues array still present).
 */
function formatZodErrors(error) {
    return error.issues.map((issue) => ({
        field: issue.path.join('.') || '_root',
        reason: issue.message,
    }));
}
