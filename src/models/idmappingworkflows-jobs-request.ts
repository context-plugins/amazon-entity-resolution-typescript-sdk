import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingJobOutputSourceSchema,
  type IdMappingJobOutputSource,
} from "./id-mapping-job-output-source.js";
import {
  jobTypeIdmappingworkflowsJobsRequestSchema,
  type JobTypeIdmappingworkflowsJobsRequest,
} from "./job-type-idmappingworkflows-jobs-request.js";

export type IdmappingworkflowsJobsRequest = {
  /** A list of OutputSource objects. */
  outputSourceConfig?: IdMappingJobOutputSource[];
  /**
   * The job type for the ID mapping job. If the jobType value is set to INCREMENTAL, only new or
   * changed data is processed since the last job run. This is the default value if the
   * CreateIdMappingWorkflow API is configured with an incrementalRunConfig. If the jobType value is
   * set to BATCH, all data is processed from the input source, regardless of previous job runs.
   * This is the default value if the CreateIdMappingWorkflow API isn't configured with an
   * incrementalRunConfig. If the jobType value is set to DELETE_ONLY, only deletion requests from
   * BatchDeleteUniqueIds are processed.
   */
  jobType?: JobTypeIdmappingworkflowsJobsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idmappingworkflowsJobsRequestSchema: Schema<IdmappingworkflowsJobsRequest> =
  s.object<IdmappingworkflowsJobsRequest>(
    {
      outputSourceConfig: s.optional(s.array(s.lazy(() => idMappingJobOutputSourceSchema))),
      jobType: s.optional(s.lazy(() => jobTypeIdmappingworkflowsJobsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
