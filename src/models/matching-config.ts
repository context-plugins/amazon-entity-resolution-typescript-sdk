import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchingConfig = {
  /**
   * Enables transitive matching for the rule-based matching workflow. When enabled, records that
   * match through different rules are grouped together into the same match group.
   */
  enableTransitiveMatching?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingConfigSchema: Schema<MatchingConfig> = s.object<MatchingConfig>(
  {
    enableTransitiveMatching: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
