import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rule = {
  /** A name for the matching rule. */
  ruleName: string;
  /**
   * A list of MatchingKeys. The MatchingKeys must have been defined in the SchemaMapping. Two
   * records are considered to match according to this rule if all of the MatchingKeys match.
   */
  matchingKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    ruleName: s.string(),
    matchingKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
