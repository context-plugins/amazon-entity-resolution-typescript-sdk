import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchingWorkflowSummarySchema, type MatchingWorkflowSummary } from "./matching-workflow-summary.js";

export type ListMatchingWorkflowsOutput = {
  /**
   * A list of MatchingWorkflowSummary objects, each of which contain the fields workflowName,
   * workflowArn, resolutionType, createdAt, and updatedAt.
   */
  workflowSummaries?: MatchingWorkflowSummary[];
  /** The pagination token from the previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMatchingWorkflowsOutputSchema: Schema<ListMatchingWorkflowsOutput> =
  s.object<ListMatchingWorkflowsOutput>(
    {
      workflowSummaries: s.optional(s.array(s.lazy(() => matchingWorkflowSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
