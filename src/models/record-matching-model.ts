import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of matching record that is allowed to be used in an ID mapping workflow. If the value is
 * set to ONE_SOURCE_TO_ONE_TARGET, only one record in the source can be matched to the same record
 * in the target. If the value is set to MANY_SOURCE_TO_ONE_TARGET, multiple records in the source
 * can be matched to one record in the target.
 */
export const RecordMatchingModel = {
  OneSourceToOneTarget: "ONE_SOURCE_TO_ONE_TARGET",
  ManySourceToOneTarget: "MANY_SOURCE_TO_ONE_TARGET",
} as const;
export type RecordMatchingModel =
  | (typeof RecordMatchingModel)[keyof typeof RecordMatchingModel]
  | (string & {});

export const recordMatchingModelSchema: EnumSchema<RecordMatchingModel> =
  s.enumOf<RecordMatchingModel>(RecordMatchingModel);
