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

export type GetIdMappingWorkflowOutput = {
  /** The name of the workflow. */
  workflowName: string;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the IdMappingWorkflow . */
  workflowArn: string;
  /** A description of the workflow. */
  description?: string;
  /** A list of InputSource objects, which have the fields InputSourceARN and SchemaName. */
  inputSourceConfig: IdMappingWorkflowInputSource[];
  /** A list of OutputSource objects, each of which contains fields outputS3Path and KMSArn. */
  outputSourceConfig?: IdMappingWorkflowOutputSource[];
  idMappingTechniques: IdMappingTechniques;
  /** The timestamp of when the workflow was created. */
  createdAt: string;
  /** The timestamp of when the workflow was last updated. */
  updatedAt: string;
  incrementalRunConfig?: IdMappingIncrementalRunConfig;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to access
   * Amazon Web Services resources on your behalf.
   */
  roleArn?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdMappingWorkflowOutputSchema: Schema<GetIdMappingWorkflowOutput> =
  s.object<GetIdMappingWorkflowOutput>(
    {
      workflowName: s.string(),
      workflowArn: s.string(),
      description: s.optional(s.string()),
      inputSourceConfig: s.array(s.lazy(() => idMappingWorkflowInputSourceSchema)),
      outputSourceConfig: s.optional(s.array(s.lazy(() => idMappingWorkflowOutputSourceSchema))),
      idMappingTechniques: idMappingTechniquesSchema,
      createdAt: s.string(),
      updatedAt: s.string(),
      incrementalRunConfig: s.optional(s.lazy(() => idMappingIncrementalRunConfigSchema)),
      roleArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
