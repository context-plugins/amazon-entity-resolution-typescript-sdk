import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedRecordSchema, type FailedRecord } from "./failed-record.js";
import { matchGroupSchema, type MatchGroup } from "./match-group.js";

export type GenerateMatchIdOutput = {
  /** The match groups from the generated match ID. */
  matchGroups: MatchGroup[];
  /** The records that didn't receive a generated Match ID. */
  failedRecords: FailedRecord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateMatchIdOutputSchema: Schema<GenerateMatchIdOutput> = s.object<GenerateMatchIdOutput>(
  {
    matchGroups: s.array(s.lazy(() => matchGroupSchema)),
    failedRecords: s.array(s.lazy(() => failedRecordSchema)),
  },
  { additionalProperties: s.json() },
);
