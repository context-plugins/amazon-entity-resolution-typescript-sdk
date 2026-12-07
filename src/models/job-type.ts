import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job type of the ID mapping job. A value of INCREMENTAL indicates that only new or changed
 * data was processed since the last job run. This is the default job type if the workflow was
 * created with an incrementalRunConfig. A value of BATCH indicates that all data was processed from
 * the input source, regardless of previous job runs. This is the default job type if the workflow
 * wasn't created with an incrementalRunConfig. A value of DELETE_ONLY indicates that only deletion
 * requests from BatchDeleteUniqueIds were processed.
 */
export const JobType = {
  Batch: "BATCH",
  Incremental: "INCREMENTAL",
  DeleteOnly: "DELETE_ONLY",
} as const;
export type JobType = (typeof JobType)[keyof typeof JobType] | (string & {});

export const jobTypeSchema: EnumSchema<JobType> = s.enumOf<JobType>(JobType);
