import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";

export type ListIdMappingJobsOutput = {
  /** A list of JobSummary objects. */
  jobs?: JobSummary[];
  /** The pagination token from the previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdMappingJobsOutputSchema: Schema<ListIdMappingJobsOutput> =
  s.object<ListIdMappingJobsOutput>(
    {
      jobs: s.optional(s.array(s.lazy(() => jobSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
