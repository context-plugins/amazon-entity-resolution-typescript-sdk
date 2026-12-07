import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the batch delete unique ID operation. */
export const StatusAwsEntityResolutionOperationsApi = {
  Completed: "COMPLETED",
  Accepted: "ACCEPTED",
} as const;
export type StatusAwsEntityResolutionOperationsApi =
  | (typeof StatusAwsEntityResolutionOperationsApi)[keyof typeof StatusAwsEntityResolutionOperationsApi]
  | (string & {});

export const statusAwsEntityResolutionOperationsApiSchema: EnumSchema<StatusAwsEntityResolutionOperationsApi> =
  s.enumOf<StatusAwsEntityResolutionOperationsApi>(StatusAwsEntityResolutionOperationsApi);
