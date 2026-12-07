import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  incrementalRunTypeAwsEntityResolutionMatchingworkflowsApiSchema,
  type IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi,
} from "./incremental-run-type-aws-entity-resolution-matchingworkflows-api.js";

export type IncrementalRunConfig = {
  /**
   * The type of incremental run. The only valid value is IMMEDIATE. This appears as "Automatic" in
   * the console. For workflows where resolutionType is PROVIDER, incremental processing is not
   * supported.
   */
  incrementalRunType?: IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incrementalRunConfigSchema: Schema<IncrementalRunConfig> = s.object<IncrementalRunConfig>(
  {
    incrementalRunType: s.optional(
      s.lazy(() => incrementalRunTypeAwsEntityResolutionMatchingworkflowsApiSchema),
    ),
  },
  { additionalProperties: s.json() },
);
