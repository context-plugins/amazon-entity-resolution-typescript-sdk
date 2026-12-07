import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedRecord = {
  /** The input source ARN of the record that didn't generate a Match ID. */
  inputSourceArn: string;
  /** The unique ID of the record that didn't generate a Match ID. */
  uniqueId: string;
  /** The error message for the record that didn't generate a Match ID. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedRecordSchema: Schema<FailedRecord> = s.object<FailedRecord>(
  {
    inputSourceArn: s.string(),
    uniqueId: s.string(),
    errorMessage: s.string(),
    _keysMap: {
      inputSourceArn: "inputSourceARN",
    },
  },
  { additionalProperties: s.json() },
);
