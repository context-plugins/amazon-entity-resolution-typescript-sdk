import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordModel = {
  /** The input source ARN of the record. */
  inputSourceArn: string;
  /** The unique ID of the record. */
  uniqueId: string;
  /** The record's attribute map. */
  recordAttributeMap: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    inputSourceArn: s.string(),
    uniqueId: s.string(),
    recordAttributeMap: s.record(s.string(), s.string()),
    _keysMap: {
      inputSourceArn: "inputSourceARN",
    },
  },
  { additionalProperties: s.json() },
);
