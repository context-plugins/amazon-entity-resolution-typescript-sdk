import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingTypeSchema, type IdMappingType } from "./id-mapping-type.js";

export type IdNamespaceIdMappingWorkflowMetadata = {
  /** The type of ID mapping. */
  idMappingType: IdMappingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceIdMappingWorkflowMetadataSchema: Schema<IdNamespaceIdMappingWorkflowMetadata> =
  s.object<IdNamespaceIdMappingWorkflowMetadata>(
    {
      idMappingType: idMappingTypeSchema,
    },
    { additionalProperties: s.json() },
  );
