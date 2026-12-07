import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleCondition = {
  /** A name for the matching rule. For example: Rule1 */
  ruleName: string;
  /**
   * A statement that specifies the conditions for a matching rule. If your data is accurate, use an
   * Exact matching function: Exact or ExactManyToMany. If your data has variations in spelling or
   * pronunciation, use a Fuzzy matching function: Cosine, Levenshtein, or Soundex. Use operators if
   * you want to combine (AND), separate (OR), or group matching functions (...). For example:
   * (Cosine(a, 10) AND Exact(b, true)) OR ExactManyToMany(c, d)
   */
  condition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleConditionSchema: Schema<RuleCondition> = s.object<RuleCondition>(
  {
    ruleName: s.string(),
    condition: s.string(),
  },
  { additionalProperties: s.json() },
);
