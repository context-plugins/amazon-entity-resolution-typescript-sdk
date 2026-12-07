import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecordMatchingModelAwsEntityResolutionIdnamespacesApi = {
  OneSourceToOneTarget: "ONE_SOURCE_TO_ONE_TARGET",
  ManySourceToOneTarget: "MANY_SOURCE_TO_ONE_TARGET",
} as const;
export type RecordMatchingModelAwsEntityResolutionIdnamespacesApi =
  | (typeof RecordMatchingModelAwsEntityResolutionIdnamespacesApi)[keyof typeof RecordMatchingModelAwsEntityResolutionIdnamespacesApi]
  | (string & {});

export const recordMatchingModelAwsEntityResolutionIdnamespacesApiSchema: EnumSchema<RecordMatchingModelAwsEntityResolutionIdnamespacesApi> =
  s.enumOf<RecordMatchingModelAwsEntityResolutionIdnamespacesApi>(
    RecordMatchingModelAwsEntityResolutionIdnamespacesApi,
  );
