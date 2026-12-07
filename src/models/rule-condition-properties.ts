import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchingConfigSchema, type MatchingConfig } from "./matching-config.js";
import { ruleConditionSchema, type RuleCondition } from "./rule-condition.js";

export type RuleConditionProperties = {
  /** A list of rule objects, each of which have fields ruleName and condition. */
  rules: RuleCondition[];
  matchingConfig?: MatchingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleConditionPropertiesSchema: Schema<RuleConditionProperties> =
  s.object<RuleConditionProperties>(
    {
      rules: s.array(s.lazy(() => ruleConditionSchema)),
      matchingConfig: s.optional(s.lazy(() => matchingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
