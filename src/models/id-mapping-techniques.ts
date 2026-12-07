import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingRuleBasedPropertiesSchema,
  type IdMappingRuleBasedProperties,
} from "./id-mapping-rule-based-properties.js";
import { idMappingTypeSchema, type IdMappingType } from "./id-mapping-type.js";
import { providerPropertiesSchema, type ProviderProperties } from "./provider-properties.js";

export type IdMappingTechniques = {
  /** The type of ID mapping. */
  idMappingType: IdMappingType;
  ruleBasedProperties?: IdMappingRuleBasedProperties;
  providerProperties?: ProviderProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTechniquesSchema: Schema<IdMappingTechniques> = s.object<IdMappingTechniques>(
  {
    idMappingType: idMappingTypeSchema,
    ruleBasedProperties: s.optional(s.lazy(() => idMappingRuleBasedPropertiesSchema)),
    providerProperties: s.optional(s.lazy(() => providerPropertiesSchema)),
  },
  { additionalProperties: s.json() },
);
