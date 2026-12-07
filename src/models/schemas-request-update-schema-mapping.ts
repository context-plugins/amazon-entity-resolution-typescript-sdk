import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaInputAttributeSchema, type SchemaInputAttribute } from "./schema-input-attribute.js";

export type SchemasRequestUpdateSchemaMapping = {
  /** A description of the schema. */
  description?: string;
  /**
   * A list of MappedInputFields. Each MappedInputField corresponds to a column the source data
   * table, and contains column name plus additional information that Entity Resolution uses for
   * matching.
   */
  mappedInputFields: SchemaInputAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemasRequestUpdateSchemaMappingSchema: Schema<SchemasRequestUpdateSchemaMapping> =
  s.object<SchemasRequestUpdateSchemaMapping>(
    {
      description: s.optional(s.string()),
      mappedInputFields: s.array(s.lazy(() => schemaInputAttributeSchema)),
    },
    { additionalProperties: s.json() },
  );
