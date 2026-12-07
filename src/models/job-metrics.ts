import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobMetrics = {
  /** The total number of input records. */
  inputRecords?: number;
  /** The total number of records processed. */
  totalRecordsProcessed?: number;
  /** The total number of records that did not get processed. */
  recordsNotProcessed?: number;
  /**
   * The number of records processed that were marked for deletion (DELETE = True) in the input
   * file. This metric tracks records flagged for removal during the job execution.
   */
  deleteRecordsProcessed?: number;
  /** The total number of matchIDs generated. */
  matchIDs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobMetricsSchema: Schema<JobMetrics> = s.object<JobMetrics>(
  {
    inputRecords: s.optional(s.int()),
    totalRecordsProcessed: s.optional(s.int()),
    recordsNotProcessed: s.optional(s.int()),
    deleteRecordsProcessed: s.optional(s.int()),
    matchIDs: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
