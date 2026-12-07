import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputAttribute = {
  /**
   * A name of a column to be written to the output. This must be an InputField name in the schema
   * mapping.
   */
  name: string;
  /** Enables the ability to hash the column values in the output. */
  hashed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputAttributeSchema: Schema<OutputAttribute> = s.object<OutputAttribute>(
  {
    name: s.string(),
    hashed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
