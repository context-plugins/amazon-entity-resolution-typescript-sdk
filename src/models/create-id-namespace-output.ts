import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idNamespaceIdMappingWorkflowPropertiesSchema,
  type IdNamespaceIdMappingWorkflowProperties,
} from "./id-namespace-id-mapping-workflow-properties.js";
import { idNamespaceInputSourceSchema, type IdNamespaceInputSource } from "./id-namespace-input-source.js";
import {
  typeAwsEntityResolutionIdnamespacesApiSchema,
  type TypeAwsEntityResolutionIdnamespacesApi,
} from "./type-aws-entity-resolution-idnamespaces-api.js";

export type CreateIdNamespaceOutput = {
  /** The name of the ID namespace. */
  idNamespaceName: string;
  /** The Amazon Resource Name (ARN) of the ID namespace. */
  idNamespaceArn: string;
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
   * The type of ID namespace. There are two types: SOURCE and TARGET. The SOURCE contains
   * configurations for sourceId data that will be processed in an ID mapping workflow. The TARGET
   * contains a configuration of targetId to which all sourceIds will resolve to.
   */
  type: TypeAwsEntityResolutionIdnamespacesApi;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to access
   * the resources defined in inputSourceConfig on your behalf as part of the workflow run.
   */
  roleArn?: string;
  /** The timestamp of when the ID namespace was created. */
  createdAt: string;
  /** The timestamp of when the ID namespace was last updated. */
  updatedAt: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIdNamespaceOutputSchema: Schema<CreateIdNamespaceOutput> =
  s.object<CreateIdNamespaceOutput>(
    {
      idNamespaceName: s.string(),
      idNamespaceArn: s.string(),
      description: s.optional(s.string()),
      inputSourceConfig: s.optional(s.array(s.lazy(() => idNamespaceInputSourceSchema))),
      idMappingWorkflowProperties: s.optional(
        s.array(s.lazy(() => idNamespaceIdMappingWorkflowPropertiesSchema)),
      ),
      type: typeAwsEntityResolutionIdnamespacesApiSchema,
      roleArn: s.optional(s.string()),
      createdAt: s.string(),
      updatedAt: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
