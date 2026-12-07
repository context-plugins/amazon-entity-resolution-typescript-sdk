import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchemaMappingSummary = {
  /** The name of the schema. */
  schemaName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the SchemaMapping. */
  schemaArn: string;
  /** The timestamp of when the SchemaMapping was created. */
  createdAt: string;
  /** The timestamp of when the SchemaMapping was last updated. */
  updatedAt: string;
  /** Specifies whether the schema mapping has been applied to a workflow. */
  hasWorkflows: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaMappingSummarySchema: Schema<SchemaMappingSummary> = s.object<SchemaMappingSummary>(
  {
    schemaName: s.string(),
    schemaArn: s.string(),
    createdAt: s.string(),
    updatedAt: s.string(),
    hasWorkflows: s.boolean(),
  },
  { additionalProperties: s.json() },
);
