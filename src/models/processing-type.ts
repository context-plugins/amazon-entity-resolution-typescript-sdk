import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The processing mode that determines how Match IDs are generated and results are saved. Each mode
 * provides different levels of accuracy, response time, and completeness of results. If not
 * specified, defaults to CONSISTENT. CONSISTENT: Performs immediate lookup and matching against all
 * existing records, with results saved synchronously. Provides highest accuracy but slower response
 * time. EVENTUAL (shown as Background in the console): Performs initial match ID lookup or
 * generation immediately, with record updates processed asynchronously in the background. Offers
 * faster initial response time, wit
 */
export const ProcessingType = {
  Consistent: "CONSISTENT",
  Eventual: "EVENTUAL",
  EventualNoLookup: "EVENTUAL_NO_LOOKUP",
} as const;
export type ProcessingType = (typeof ProcessingType)[keyof typeof ProcessingType] | (string & {});

export const processingTypeSchema: EnumSchema<ProcessingType> = s.enumOf<ProcessingType>(ProcessingType);
