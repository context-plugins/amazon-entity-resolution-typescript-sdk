import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method that has been specified for data matching, either using matching provided by Entity
 * Resolution or through a provider service.
 */
export const ResolutionTypeMatchingWorkflowSummary = {
  RuleMatching: "RULE_MATCHING",
  MlMatching: "ML_MATCHING",
  Provider: "PROVIDER",
} as const;
export type ResolutionTypeMatchingWorkflowSummary =
  | (typeof ResolutionTypeMatchingWorkflowSummary)[keyof typeof ResolutionTypeMatchingWorkflowSummary]
  | (string & {});

export const resolutionTypeMatchingWorkflowSummarySchema: EnumSchema<ResolutionTypeMatchingWorkflowSummary> =
  s.enumOf<ResolutionTypeMatchingWorkflowSummary>(ResolutionTypeMatchingWorkflowSummary);
