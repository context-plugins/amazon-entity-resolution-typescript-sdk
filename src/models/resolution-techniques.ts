import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerPropertiesSchema, type ProviderProperties } from "./provider-properties.js";
import { resolutionTypeSchema, type ResolutionType } from "./resolution-type.js";
import { ruleBasedPropertiesSchema, type RuleBasedProperties } from "./rule-based-properties.js";
import { ruleConditionPropertiesSchema, type RuleConditionProperties } from "./rule-condition-properties.js";

export type ResolutionTechniques = {
  /**
   * The type of matching workflow to create. Specify one of the following types: RULE_MATCHING:
   * Match records using configurable rule-based criteria ML_MATCHING: Match records using machine
   * learning models PROVIDER: Match records using a third-party matching provider
   */
  resolutionType: ResolutionType;
  ruleBasedProperties?: RuleBasedProperties;
  ruleConditionProperties?: RuleConditionProperties;
  /**
   * Specifies whether real-time matching is enabled for the rule-based matching workflow. When you
   * enable real-time matching, you can use the GenerateMatchId operation with the workflow.
   */
  enableRealTimeMatching?: boolean;
  providerProperties?: ProviderProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolutionTechniquesSchema: Schema<ResolutionTechniques> = s.object<ResolutionTechniques>(
  {
    resolutionType: resolutionTypeSchema,
    ruleBasedProperties: s.optional(s.lazy(() => ruleBasedPropertiesSchema)),
    ruleConditionProperties: s.optional(s.lazy(() => ruleConditionPropertiesSchema)),
    enableRealTimeMatching: s.optional(s.boolean()),
    providerProperties: s.optional(s.lazy(() => providerPropertiesSchema)),
  },
  { additionalProperties: s.json() },
);
