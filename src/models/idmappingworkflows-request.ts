import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingIncrementalRunConfigSchema,
  type IdMappingIncrementalRunConfig,
} from "./id-mapping-incremental-run-config.js";
import { idMappingTechniquesSchema, type IdMappingTechniques } from "./id-mapping-techniques.js";
import {
  idMappingWorkflowInputSourceSchema,
  type IdMappingWorkflowInputSource,
} from "./id-mapping-workflow-input-source.js";
import {
  idMappingWorkflowOutputSourceSchema,
  type IdMappingWorkflowOutputSource,
} from "./id-mapping-workflow-output-source.js";

export type IdmappingworkflowsRequest = {
  /** The name of the workflow. There can't be multiple IdMappingWorkflows with the same name. */
  workflowName: string;
  /** A description of the workflow. */
  description?: string;
  /** A list of InputSource objects, which have the fields InputSourceARN and SchemaName. */
  inputSourceConfig: IdMappingWorkflowInputSource[];
  /**
   * A list of IdMappingWorkflowOutputSource objects, each of which contains fields outputS3Path and
   * KMSArn.
   */
  outputSourceConfig?: IdMappingWorkflowOutputSource[];
  idMappingTechniques: IdMappingTechniques;
  incrementalRunConfig?: IdMappingIncrementalRunConfig;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to create
   * resources on your behalf as part of workflow execution.
   */
  roleArn?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idmappingworkflowsRequestSchema: Schema<IdmappingworkflowsRequest> =
  s.object<IdmappingworkflowsRequest>(
    {
      workflowName: s.string(),
      description: s.optional(s.string()),
      inputSourceConfig: s.array(s.lazy(() => idMappingWorkflowInputSourceSchema)),
      outputSourceConfig: s.optional(s.array(s.lazy(() => idMappingWorkflowOutputSourceSchema))),
      idMappingTechniques: idMappingTechniquesSchema,
      incrementalRunConfig: s.optional(s.lazy(() => idMappingIncrementalRunConfigSchema)),
      roleArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
