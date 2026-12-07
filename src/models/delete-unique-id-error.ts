import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorTypeSchema, type ErrorType } from "./error-type.js";

export type DeleteUniqueIdError = {
  /** The unique ID that couldn't be deleted. */
  uniqueId: string;
  /**
   * The error type for the delete unique ID operation. The SERVICE_ERROR value indicates that an
   * internal service-side problem occurred during the deletion operation. The VALIDATION_ERROR
   * value indicates that the deletion operation couldn't complete because of invalid input
   * parameters or data.
   */
  errorType: ErrorType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUniqueIdErrorSchema: Schema<DeleteUniqueIdError> = s.object<DeleteUniqueIdError>(
  {
    uniqueId: s.string(),
    errorType: errorTypeSchema,
  },
  { additionalProperties: s.json() },
);
