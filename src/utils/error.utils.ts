import type { ZodError } from 'zod';

export interface ValidationDetail {
  field: string;
  reason: string;
}

/**
 * Flatten a ZodError into a simple [{field, reason}] array.
 * Works with Zod v4 (issues array still present).
 */
export function formatZodErrors(error: ZodError): ValidationDetail[] {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || '_root',
    reason: issue.message,
  }));
}
