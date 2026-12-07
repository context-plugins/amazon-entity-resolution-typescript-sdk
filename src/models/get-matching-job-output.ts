import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { jobMetricsSchema, type JobMetrics } from "./job-metrics.js";
import { jobOutputSourceSchema, type JobOutputSource } from "./job-output-source.js";
import { statusSchema, type Status } from "./status.js";

export type GetMatchingJobOutput = {
  /** The unique identifier of the matching job. */
  jobId: string;
  /** The current status of the job. */
  status: Status;
  /** The time at which the job was started. */
  startTime: string;
  /** The time at which the job has finished. */
  endTime?: string;
  metrics?: JobMetrics;
  errorDetails?: ErrorDetails;
  /** A list of OutputSource objects. */
  outputSourceConfig?: JobOutputSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMatchingJobOutputSchema: Schema<GetMatchingJobOutput> = s.object<GetMatchingJobOutput>(
  {
    jobId: s.string(),
    status: statusSchema,
    startTime: s.string(),
    endTime: s.optional(s.string()),
    metrics: s.optional(s.lazy(() => jobMetricsSchema)),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
    outputSourceConfig: s.optional(s.array(s.lazy(() => jobOutputSourceSchema))),
  },
  { additionalProperties: s.json() },
);
