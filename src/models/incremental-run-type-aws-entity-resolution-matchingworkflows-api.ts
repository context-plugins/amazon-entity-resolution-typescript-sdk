import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of incremental run. The only valid value is IMMEDIATE. This appears as "Automatic" in
 * the console. For workflows where resolutionType is PROVIDER, incremental processing is not
 * supported.
 */
export const IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi = {
  Immediate: "IMMEDIATE",
} as const;
export type IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi =
  | (typeof IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi)[keyof typeof IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi]
  | (string & {});

export const incrementalRunTypeAwsEntityResolutionMatchingworkflowsApiSchema: EnumSchema<IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi> =
  s.enumOf<IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi>(
    IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi,
  );
