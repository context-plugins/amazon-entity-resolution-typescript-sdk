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

export type UpdateIdMappingWorkflowOutput = {
  /** The name of the workflow. */
  workflowName: string;
  /**
   * The Amazon Resource Name (ARN) of the workflow role. Entity Resolution assumes this role to
   * access Amazon Web Services resources on your behalf.
   */
  workflowArn: string;
  /** A description of the workflow. */
  description?: string;
  /** A list of InputSource objects, which have the fields InputSourceARN and SchemaName. */
  inputSourceConfig: IdMappingWorkflowInputSource[];
  /** A list of OutputSource objects, each of which contains fields outputS3Path and KMSArn. */
  outputSourceConfig?: IdMappingWorkflowOutputSource[];
  idMappingTechniques: IdMappingTechniques;
  incrementalRunConfig?: IdMappingIncrementalRunConfig;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to access
   * Amazon Web Services resources on your behalf.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIdMappingWorkflowOutputSchema: Schema<UpdateIdMappingWorkflowOutput> =
  s.object<UpdateIdMappingWorkflowOutput>(
    {
      workflowName: s.string(),
      workflowArn: s.string(),
      description: s.optional(s.string()),
      inputSourceConfig: s.array(s.lazy(() => idMappingWorkflowInputSourceSchema)),
      outputSourceConfig: s.optional(s.array(s.lazy(() => idMappingWorkflowOutputSourceSchema))),
      idMappingTechniques: idMappingTechniquesSchema,
      incrementalRunConfig: s.optional(s.lazy(() => idMappingIncrementalRunConfigSchema)),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
