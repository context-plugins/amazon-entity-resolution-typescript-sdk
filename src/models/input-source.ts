import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputSource = {
  /** An Glue table Amazon Resource Name (ARN) for the input source table. */
  inputSourceArn: string;
  /** The name of the schema to be retrieved. */
  schemaName: string;
  /**
   * Normalizes the attributes defined in the schema in the input data. For example, if an attribute
   * has an AttributeType of PHONE_NUMBER, and the data in the input table is in a format of
   * 1234567890, Entity Resolution will normalize this field in the output to (123)-456-7890.
   */
  applyNormalization?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSourceSchema: Schema<InputSource> = s.object<InputSource>(
  {
    inputSourceArn: s.string(),
    schemaName: s.string(),
    applyNormalization: s.optional(s.boolean()),
    _keysMap: {
      inputSourceArn: "inputSourceARN",
    },
  },
  { additionalProperties: s.json() },
);
