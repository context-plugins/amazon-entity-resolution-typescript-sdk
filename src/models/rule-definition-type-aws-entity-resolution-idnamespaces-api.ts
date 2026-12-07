import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi =
  | (typeof RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi)[keyof typeof RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi]
  | (string & {});

export const ruleDefinitionTypeAwsEntityResolutionIdnamespacesApiSchema: EnumSchema<RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi> =
  s.enumOf<RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi>(
    RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi,
  );
