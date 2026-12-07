import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resolutionTypeMatchingWorkflowSummarySchema,
  type ResolutionTypeMatchingWorkflowSummary,
} from "./resolution-type-matching-workflow-summary.js";

export type MatchingWorkflowSummary = {
  /** The name of the workflow. */
  workflowName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the MatchingWorkflow. */
  workflowArn: string;
  /** The timestamp of when the workflow was created. */
  createdAt: string;
  /** The timestamp of when the workflow was last updated. */
  updatedAt: string;
  /**
   * The method that has been specified for data matching, either using matching provided by Entity
   * Resolution or through a provider service.
   */
  resolutionType: ResolutionTypeMatchingWorkflowSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingWorkflowSummarySchema: Schema<MatchingWorkflowSummary> =
  s.object<MatchingWorkflowSummary>(
    {
      workflowName: s.string(),
      workflowArn: s.string(),
      createdAt: s.string(),
      updatedAt: s.string(),
      resolutionType: resolutionTypeMatchingWorkflowSummarySchema,
    },
    { additionalProperties: s.json() },
  );
