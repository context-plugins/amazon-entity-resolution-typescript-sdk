import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idNamespaceIdMappingWorkflowMetadataSchema,
  type IdNamespaceIdMappingWorkflowMetadata,
} from "./id-namespace-id-mapping-workflow-metadata.js";
import { typeIdNamespaceSummarySchema, type TypeIdNamespaceSummary } from "./type-id-namespace-summary.js";

export type IdNamespaceSummary = {
  /** The name of the ID namespace. */
  idNamespaceName: string;
  /** The Amazon Resource Name (ARN) of the ID namespace. */
  idNamespaceArn: string;
  /** The description of the ID namespace. */
  description?: string;
  /** An object which defines any additional configurations required by the ID mapping workflow. */
  idMappingWorkflowProperties?: IdNamespaceIdMappingWorkflowMetadata[];
  /**
   * The type of ID namespace. There are two types: SOURCE and TARGET. The SOURCE contains
   * configurations for sourceId data that will be processed in an ID mapping workflow. The TARGET
   * contains a configuration of targetId which all sourceIds will resolve to.
   */
  type: TypeIdNamespaceSummary;
  /** The timestamp of when the ID namespace was created. */
  createdAt: string;
  /** The timestamp of when the ID namespace was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceSummarySchema: Schema<IdNamespaceSummary> = s.object<IdNamespaceSummary>(
  {
    idNamespaceName: s.string(),
    idNamespaceArn: s.string(),
    description: s.optional(s.string()),
    idMappingWorkflowProperties: s.optional(
      s.array(s.lazy(() => idNamespaceIdMappingWorkflowMetadataSchema)),
    ),
    type: typeIdNamespaceSummarySchema,
    createdAt: s.string(),
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
