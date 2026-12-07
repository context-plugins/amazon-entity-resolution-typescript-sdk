import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchedRecord = {
  /** The input source ARN of the matched record. */
  inputSourceArn: string;
  /** The record ID of the matched record. */
  recordId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchedRecordSchema: Schema<MatchedRecord> = s.object<MatchedRecord>(
  {
    inputSourceArn: s.string(),
    recordId: s.string(),
    _keysMap: {
      inputSourceArn: "inputSourceARN",
    },
  },
  { additionalProperties: s.json() },
);
