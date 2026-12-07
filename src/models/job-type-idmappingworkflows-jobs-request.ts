import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job type for the ID mapping job. If the jobType value is set to INCREMENTAL, only new or
 * changed data is processed since the last job run. This is the default value if the
 * CreateIdMappingWorkflow API is configured with an incrementalRunConfig. If the jobType value is
 * set to BATCH, all data is processed from the input source, regardless of previous job runs. This
 * is the default value if the CreateIdMappingWorkflow API isn't configured with an
 * incrementalRunConfig. If the jobType value is set to DELETE_ONLY, only deletion requests from
 * BatchDeleteUniqueIds are processed.
 */
export const JobTypeIdmappingworkflowsJobsRequest = {
  Batch: "BATCH",
  Incremental: "INCREMENTAL",
  DeleteOnly: "DELETE_ONLY",
} as const;
export type JobTypeIdmappingworkflowsJobsRequest =
  | (typeof JobTypeIdmappingworkflowsJobsRequest)[keyof typeof JobTypeIdmappingworkflowsJobsRequest]
  | (string & {});

export const jobTypeIdmappingworkflowsJobsRequestSchema: EnumSchema<JobTypeIdmappingworkflowsJobsRequest> =
  s.enumOf<JobTypeIdmappingworkflowsJobsRequest>(JobTypeIdmappingworkflowsJobsRequest);
