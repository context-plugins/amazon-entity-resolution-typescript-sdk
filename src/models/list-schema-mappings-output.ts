import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaMappingSummarySchema, type SchemaMappingSummary } from "./schema-mapping-summary.js";

export type ListSchemaMappingsOutput = {
  /**
   * A list of SchemaMappingSummary objects, each of which contain the fields SchemaName, SchemaArn,
   * CreatedAt, UpdatedAt.
   */
  schemaList?: SchemaMappingSummary[];
  /** The pagination token from the previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchemaMappingsOutputSchema: Schema<ListSchemaMappingsOutput> =
  s.object<ListSchemaMappingsOutput>(
    {
      schemaList: s.optional(s.array(s.lazy(() => schemaMappingSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
