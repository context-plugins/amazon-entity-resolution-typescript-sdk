import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingJobOutputSourceSchema,
  type IdMappingJobOutputSource,
} from "./id-mapping-job-output-source.js";
import {
  jobTypeStartIdMappingJobOutputSchema,
  type JobTypeStartIdMappingJobOutput,
} from "./job-type-start-id-mapping-job-output.js";

export type StartIdMappingJobOutput = {
  /** The ID of the job. */
  jobId: string;
  /** A list of OutputSource objects. */
  outputSourceConfig?: IdMappingJobOutputSource[];
  /**
   * The job type for the started ID mapping job. A value of INCREMENTAL indicates that only new or
   * changed data was processed since the last job run. This is the default job type if the workflow
   * was created with an incrementalRunConfig. A value of BATCH indicates that all data was
   * processed from the input source, regardless of previous job runs. This is the default job type
   * if the workflow wasn't created with an incrementalRunConfig. A value of DELETE_ONLY indicates
   * that only deletion requests from BatchDeleteUniqueIds were processed.
   */
  jobType?: JobTypeStartIdMappingJobOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startIdMappingJobOutputSchema: Schema<StartIdMappingJobOutput> =
  s.object<StartIdMappingJobOutput>(
    {
      jobId: s.string(),
      outputSourceConfig: s.optional(s.array(s.lazy(() => idMappingJobOutputSourceSchema))),
      jobType: s.optional(s.lazy(() => jobTypeStartIdMappingJobOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
