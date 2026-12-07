import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMatchIdOutput = {
  /** The unique identifiers for this group of match records. */
  matchId?: string;
  /** The rule the record matched on. */
  matchRule?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMatchIdOutputSchema: Schema<GetMatchIdOutput> = s.object<GetMatchIdOutput>(
  {
    matchId: s.optional(s.string()),
    matchRule: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
