import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchedRecordSchema, type MatchedRecord } from "./matched-record.js";

export type MatchGroup = {
  /** The matched records. */
  records: MatchedRecord[];
  /** The match ID. */
  matchId: string;
  /** The match rule of the match group. */
  matchRule: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchGroupSchema: Schema<MatchGroup> = s.object<MatchGroup>(
  {
    records: s.array(s.lazy(() => matchedRecordSchema)),
    matchId: s.string(),
    matchRule: s.string(),
  },
  { additionalProperties: s.json() },
);
