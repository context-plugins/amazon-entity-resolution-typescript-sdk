import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idNamespaceIdMappingWorkflowPropertiesSchema,
  type IdNamespaceIdMappingWorkflowProperties,
} from "./id-namespace-id-mapping-workflow-properties.js";
import { idNamespaceInputSourceSchema, type IdNamespaceInputSource } from "./id-namespace-input-source.js";

export type IdnamespacesRequestUpdateIdNamespace = {
  /** The description of the ID namespace. */
  description?: string;
  /** A list of InputSource objects, which have the fields InputSourceARN and SchemaName. */
  inputSourceConfig?: IdNamespaceInputSource[];
  /**
   * Determines the properties of IdMappingWorkflow where this IdNamespace can be used as a Source
   * or a Target.
   */
  idMappingWorkflowProperties?: IdNamespaceIdMappingWorkflowProperties[];
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to access
   * the resources defined in this IdNamespace on your behalf as part of a workflow run.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idnamespacesRequestUpdateIdNamespaceSchema: Schema<IdnamespacesRequestUpdateIdNamespace> =
  s.object<IdnamespacesRequestUpdateIdNamespace>(
    {
      description: s.optional(s.string()),
      inputSourceConfig: s.optional(s.array(s.lazy(() => idNamespaceInputSourceSchema))),
      idMappingWorkflowProperties: s.optional(
        s.array(s.lazy(() => idNamespaceIdMappingWorkflowPropertiesSchema)),
      ),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
