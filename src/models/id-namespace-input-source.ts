import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdNamespaceInputSource = {
  /**
   * An Glue table Amazon Resource Name (ARN) or a matching workflow ARN for the input source table.
   */
  inputSourceArn: string;
  /** The name of the schema. */
  schemaName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceInputSourceSchema: Schema<IdNamespaceInputSource> = s.object<IdNamespaceInputSource>(
  {
    inputSourceArn: s.string(),
    schemaName: s.optional(s.string()),
    _keysMap: {
      inputSourceArn: "inputSourceARN",
    },
  },
  { additionalProperties: s.json() },
);
