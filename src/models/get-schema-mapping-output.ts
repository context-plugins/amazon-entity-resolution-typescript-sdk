import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaInputAttributeSchema, type SchemaInputAttribute } from "./schema-input-attribute.js";

export type GetSchemaMappingOutput = {
  /** The name of the schema. */
  schemaName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the SchemaMapping. */
  schemaArn: string;
  /** A description of the schema. */
  description?: string;
  /**
   * A list of MappedInputFields. Each MappedInputField corresponds to a column the source data
   * table, and contains column name plus additional information Entity Resolution uses for
   * matching.
   */
  mappedInputFields: SchemaInputAttribute[];
  /** The timestamp of when the SchemaMapping was created. */
  createdAt: string;
  /** The timestamp of when the SchemaMapping was last updated. */
  updatedAt: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Specifies whether the schema mapping has been applied to a workflow. */
  hasWorkflows: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSchemaMappingOutputSchema: Schema<GetSchemaMappingOutput> = s.object<GetSchemaMappingOutput>(
  {
    schemaName: s.string(),
    schemaArn: s.string(),
    description: s.optional(s.string()),
    mappedInputFields: s.array(s.lazy(() => schemaInputAttributeSchema)),
    createdAt: s.string(),
    updatedAt: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    hasWorkflows: s.boolean(),
  },
  { additionalProperties: s.json() },
);
