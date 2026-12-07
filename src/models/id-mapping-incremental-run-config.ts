import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incrementalRunTypeSchema, type IncrementalRunType } from "./incremental-run-type.js";

export type IdMappingIncrementalRunConfig = {
  /**
   * The incremental run type for an ID mapping workflow. It takes only one value: ON_DEMAND. This
   * setting runs the ID mapping workflow when it's manually triggered through the StartIdMappingJob
   * API.
   */
  incrementalRunType?: IncrementalRunType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingIncrementalRunConfigSchema: Schema<IdMappingIncrementalRunConfig> =
  s.object<IdMappingIncrementalRunConfig>(
    {
      incrementalRunType: s.optional(s.lazy(() => incrementalRunTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
