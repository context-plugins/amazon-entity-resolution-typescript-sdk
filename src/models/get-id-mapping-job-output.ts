import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { idMappingJobMetricsSchema, type IdMappingJobMetrics } from "./id-mapping-job-metrics.js";
import {
  idMappingJobOutputSourceSchema,
  type IdMappingJobOutputSource,
} from "./id-mapping-job-output-source.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import { statusSchema, type Status } from "./status.js";

export type GetIdMappingJobOutput = {
  /** The ID of the job. */
  jobId: string;
  /** The current status of the job. */
  status: Status;
  /** The time at which the job was started. */
  startTime: string;
  /** The time at which the job has finished. */
  endTime?: string;
  metrics?: IdMappingJobMetrics;
  errorDetails?: ErrorDetails;
  /** A list of OutputSource objects. */
  outputSourceConfig?: IdMappingJobOutputSource[];
  /**
   * The job type of the ID mapping job. A value of INCREMENTAL indicates that only new or changed
   * data was processed since the last job run. This is the default job type if the workflow was
   * created with an incrementalRunConfig. A value of BATCH indicates that all data was processed
   * from the input source, regardless of previous job runs. This is the default job type if the
   * workflow wasn't created with an incrementalRunConfig. A value of DELETE_ONLY indicates that
   * only deletion requests from BatchDeleteUniqueIds were processed.
   */
  jobType?: JobType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdMappingJobOutputSchema: Schema<GetIdMappingJobOutput> = s.object<GetIdMappingJobOutput>(
  {
    jobId: s.string(),
    status: statusSchema,
    startTime: s.string(),
    endTime: s.optional(s.string()),
    metrics: s.optional(s.lazy(() => idMappingJobMetricsSchema)),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
    outputSourceConfig: s.optional(s.array(s.lazy(() => idMappingJobOutputSourceSchema))),
    jobType: s.optional(s.lazy(() => jobTypeSchema)),
  },
  { additionalProperties: s.json() },
);
