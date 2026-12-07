import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incrementalRunConfigSchema, type IncrementalRunConfig } from "./incremental-run-config.js";
import { inputSourceSchema, type InputSource } from "./input-source.js";
import { outputSourceSchema, type OutputSource } from "./output-source.js";
import { resolutionTechniquesSchema, type ResolutionTechniques } from "./resolution-techniques.js";

export type CreateMatchingWorkflowOutput = {
  /** The name of the workflow. */
  workflowName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the MatchingWorkflow. */
  workflowArn: string;
  /** A description of the workflow. */
  description?: string;
  /** A list of InputSource objects, which have the fields InputSourceARN and SchemaName. */
  inputSourceConfig: InputSource[];
  /**
   * A list of OutputSource objects, each of which contains fields outputS3Path, applyNormalization,
   * KMSArn, and output.
   */
  outputSourceConfig: OutputSource[];
  resolutionTechniques: ResolutionTechniques;
  incrementalRunConfig?: IncrementalRunConfig;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to create
   * resources on your behalf as part of workflow execution.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMatchingWorkflowOutputSchema: Schema<CreateMatchingWorkflowOutput> =
  s.object<CreateMatchingWorkflowOutput>(
    {
      workflowName: s.string(),
      workflowArn: s.string(),
      description: s.optional(s.string()),
      inputSourceConfig: s.array(s.lazy(() => inputSourceSchema)),
      outputSourceConfig: s.array(s.lazy(() => outputSourceSchema)),
      resolutionTechniques: resolutionTechniquesSchema,
      incrementalRunConfig: s.optional(s.lazy(() => incrementalRunConfigSchema)),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
