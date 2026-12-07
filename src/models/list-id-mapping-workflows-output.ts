import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingWorkflowSummarySchema,
  type IdMappingWorkflowSummary,
} from "./id-mapping-workflow-summary.js";

export type ListIdMappingWorkflowsOutput = {
  /** A list of IdMappingWorkflowSummary objects. */
  workflowSummaries?: IdMappingWorkflowSummary[];
  /** The pagination token from the previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdMappingWorkflowsOutputSchema: Schema<ListIdMappingWorkflowsOutput> =
  s.object<ListIdMappingWorkflowsOutput>(
    {
      workflowSummaries: s.optional(s.array(s.lazy(() => idMappingWorkflowSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
