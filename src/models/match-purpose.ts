import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indicator of whether to generate IDs and index the data or not. If you choose
 * IDENTIFIER_GENERATION, the process generates IDs and indexes the data. If you choose INDEXING,
 * the process indexes the data without generating IDs.
 */
export const MatchPurpose = {
  IdentifierGeneration: "IDENTIFIER_GENERATION",
  Indexing: "INDEXING",
} as const;
export type MatchPurpose = (typeof MatchPurpose)[keyof typeof MatchPurpose] | (string & {});

export const matchPurposeSchema: EnumSchema<MatchPurpose> = s.enumOf<MatchPurpose>(MatchPurpose);
