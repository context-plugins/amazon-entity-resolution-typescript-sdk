import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdMappingJobMetrics = {
  /** The total number of records that were input for processing. */
  inputRecords?: number;
  /** The total number of records that were processed. */
  totalRecordsProcessed?: number;
  /** The total number of records that did not get processed. */
  recordsNotProcessed?: number;
  /**
   * The number of records processed that were marked for deletion in the input file using the
   * DELETE schema mapping field. These are the records to be removed from the ID mapping table.
   */
  deleteRecordsProcessed?: number;
  /** The total number of records that were mapped. */
  totalMappedRecords?: number;
  /** The total number of mapped source records. */
  totalMappedSourceRecords?: number;
  /** The total number of distinct mapped target records. */
  totalMappedTargetRecords?: number;
  /**
   * The number of de-duplicated processed records across all runs, excluding deletion-related
   * records. Duplicates are determined by the field marked as UNIQUE_ID in your schema mapping.
   * Records sharing the same value in this field are considered duplicates. For example, if you
   * specified "customer_id" as a UNIQUE_ID field and had three records with the same customer_id
   * value, they would count as one unique record in this metric.
   */
  uniqueRecordsLoaded?: number;
  /** The number of new mapped records. */
  newMappedRecords?: number;
  /** The number of new source records mapped. */
  newMappedSourceRecords?: number;
  /** The number of new mapped target records. */
  newMappedTargetRecords?: number;
  /**
   * The number of new unique records processed in the current job run, after removing duplicates.
   * This metric excludes deletion-related records. Duplicates are determined by the field marked as
   * UNIQUE_ID in your schema mapping. Records sharing the same value in this field are considered
   * duplicates. For example, if your current run processes five new records with the same UNIQUE_ID
   * value, they would count as one new unique record in this metric.
   */
  newUniqueRecordsLoaded?: number;
  /** The number of mapped records removed. */
  mappedRecordsRemoved?: number;
  /** The number of source records removed due to ID mapping. */
  mappedSourceRecordsRemoved?: number;
  /** The number of mapped target records removed. */
  mappedTargetRecordsRemoved?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingJobMetricsSchema: Schema<IdMappingJobMetrics> = s.object<IdMappingJobMetrics>(
  {
    inputRecords: s.optional(s.int()),
    totalRecordsProcessed: s.optional(s.int()),
    recordsNotProcessed: s.optional(s.int()),
    deleteRecordsProcessed: s.optional(s.int()),
    totalMappedRecords: s.optional(s.int()),
    totalMappedSourceRecords: s.optional(s.int()),
    totalMappedTargetRecords: s.optional(s.int()),
    uniqueRecordsLoaded: s.optional(s.int()),
    newMappedRecords: s.optional(s.int()),
    newMappedSourceRecords: s.optional(s.int()),
    newMappedTargetRecords: s.optional(s.int()),
    newUniqueRecordsLoaded: s.optional(s.int()),
    mappedRecordsRemoved: s.optional(s.int()),
    mappedSourceRecordsRemoved: s.optional(s.int()),
    mappedTargetRecordsRemoved: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
