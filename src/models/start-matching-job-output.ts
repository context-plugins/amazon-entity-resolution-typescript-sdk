import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMatchingJobOutput = {
  /** The ID of the job. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMatchingJobOutputSchema: Schema<StartMatchingJobOutput> = s.object<StartMatchingJobOutput>(
  {
    jobId: s.string(),
  },
  { additionalProperties: s.json() },
);
