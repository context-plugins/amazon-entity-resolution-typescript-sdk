import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaInputAttributeSchema, type SchemaInputAttribute } from "./schema-input-attribute.js";

export type UpdateSchemaMappingOutput = {
  /** The name of the schema. */
  schemaName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the SchemaMapping. */
  schemaArn: string;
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

export const updateSchemaMappingOutputSchema: Schema<UpdateSchemaMappingOutput> =
  s.object<UpdateSchemaMappingOutput>(
    {
      schemaName: s.string(),
      schemaArn: s.string(),
      description: s.optional(s.string()),
      mappedInputFields: s.array(s.lazy(() => schemaInputAttributeSchema)),
    },
    { additionalProperties: s.json() },
  );
