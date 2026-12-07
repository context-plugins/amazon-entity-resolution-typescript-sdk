import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExceedsLimitException = {
  message?: string;
  /** The name of the quota that has been breached. */
  quotaName?: string;
  /** The current quota value for the customers. */
  quotaValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exceedsLimitExceptionSchema: Schema<ExceedsLimitException> = s.object<ExceedsLimitException>(
  {
    message: s.optional(s.string()),
    quotaName: s.optional(s.string()),
    quotaValue: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
