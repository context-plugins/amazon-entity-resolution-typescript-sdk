import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The incremental run type for an ID mapping workflow. It takes only one value: ON_DEMAND. This
 * setting runs the ID mapping workflow when it's manually triggered through the StartIdMappingJob
 * API.
 */
export const IncrementalRunType = {
  OnDemand: "ON_DEMAND",
} as const;
export type IncrementalRunType = (typeof IncrementalRunType)[keyof typeof IncrementalRunType] | (string & {});

export const incrementalRunTypeSchema: EnumSchema<IncrementalRunType> =
  s.enumOf<IncrementalRunType>(IncrementalRunType);
