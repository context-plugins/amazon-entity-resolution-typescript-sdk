import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdMappingWorkflowSummary = {
  /** The name of the workflow. */
  workflowName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the IdMappingWorkflow. */
  workflowArn: string;
  /** The timestamp of when the workflow was created. */
  createdAt: string;
  /** The timestamp of when the workflow was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingWorkflowSummarySchema: Schema<IdMappingWorkflowSummary> =
  s.object<IdMappingWorkflowSummary>(
    {
      workflowName: s.string(),
      workflowArn: s.string(),
      createdAt: s.string(),
      updatedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
