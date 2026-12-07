import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type JobSummary = {
  /** The ID of the job. */
  jobId: string;
  /** The current status of the job. */
  status: Status;
  /** The time at which the job was started. */
  startTime: string;
  /** The time at which the job has finished. */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSummarySchema: Schema<JobSummary> = s.object<JobSummary>(
  {
    jobId: s.string(),
    status: statusSchema,
    startTime: s.string(),
    endTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
