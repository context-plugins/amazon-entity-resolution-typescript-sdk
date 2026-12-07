import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The error type for the delete unique ID operation. The SERVICE_ERROR value indicates that an
 * internal service-side problem occurred during the deletion operation. The VALIDATION_ERROR value
 * indicates that the deletion operation couldn't complete because of invalid input parameters or
 * data.
 */
export const ErrorType = {
  ServiceError: "SERVICE_ERROR",
  ValidationError: "VALIDATION_ERROR",
} as const;
export type ErrorType = (typeof ErrorType)[keyof typeof ErrorType] | (string & {});

export const errorTypeSchema: EnumSchema<ErrorType> = s.enumOf<ErrorType>(ErrorType);
