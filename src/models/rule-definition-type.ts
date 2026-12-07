import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The set of rules you can use in an ID mapping workflow. The limitations specified for the source
 * or target to define the match rules must be compatible.
 */
export const RuleDefinitionType = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type RuleDefinitionType = (typeof RuleDefinitionType)[keyof typeof RuleDefinitionType] | (string & {});

export const ruleDefinitionTypeSchema: EnumSchema<RuleDefinitionType> =
  s.enumOf<RuleDefinitionType>(RuleDefinitionType);
