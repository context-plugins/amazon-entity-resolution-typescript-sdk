import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaInputAttributeSchema, type SchemaInputAttribute } from "./schema-input-attribute.js";

export type SchemasRequest = {
  /** The name of the schema. There can't be multiple SchemaMappings with the same name. */
  schemaName: string;
  /** A description of the schema. */
  description?: string;
  /**
   * A list of MappedInputFields. Each MappedInputField corresponds to a column the source data
   * table, and contains column name plus additional information that Entity Resolution uses for
   * matching.
   */
  mappedInputFields: SchemaInputAttribute[];
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemasRequestSchema: Schema<SchemasRequest> = s.object<SchemasRequest>(
  {
    schemaName: s.string(),
    description: s.optional(s.string()),
    mappedInputFields: s.array(s.lazy(() => schemaInputAttributeSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
