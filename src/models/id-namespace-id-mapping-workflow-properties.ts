import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingTypeSchema, type IdMappingType } from "./id-mapping-type.js";
import {
  namespaceProviderPropertiesSchema,
  type NamespaceProviderProperties,
} from "./namespace-provider-properties.js";
import {
  namespaceRuleBasedPropertiesSchema,
  type NamespaceRuleBasedProperties,
} from "./namespace-rule-based-properties.js";

export type IdNamespaceIdMappingWorkflowProperties = {
  /** The type of ID mapping. */
  idMappingType: IdMappingType;
  ruleBasedProperties?: NamespaceRuleBasedProperties;
  providerProperties?: NamespaceProviderProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceIdMappingWorkflowPropertiesSchema: Schema<IdNamespaceIdMappingWorkflowProperties> =
  s.object<IdNamespaceIdMappingWorkflowProperties>(
    {
      idMappingType: idMappingTypeSchema,
      ruleBasedProperties: s.optional(s.lazy(() => namespaceRuleBasedPropertiesSchema)),
      providerProperties: s.optional(s.lazy(() => namespaceProviderPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
