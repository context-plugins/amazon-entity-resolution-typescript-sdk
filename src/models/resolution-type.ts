import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of matching workflow to create. Specify one of the following types: RULE_MATCHING: Match
 * records using configurable rule-based criteria ML_MATCHING: Match records using machine learning
 * models PROVIDER: Match records using a third-party matching provider
 */
export const ResolutionType = {
  RuleMatching: "RULE_MATCHING",
  MlMatching: "ML_MATCHING",
  Provider: "PROVIDER",
} as const;
export type ResolutionType = (typeof ResolutionType)[keyof typeof ResolutionType] | (string & {});

export const resolutionTypeSchema: EnumSchema<ResolutionType> = s.enumOf<ResolutionType>(ResolutionType);
