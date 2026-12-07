import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processingTypeSchema, type ProcessingType } from "./processing-type.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type MatchingworkflowsGenerateMatchesRequest = {
  /** The records to match. */
  records: RecordModel[];
  /**
   * The processing mode that determines how Match IDs are generated and results are saved. Each
   * mode provides different levels of accuracy, response time, and completeness of results. If not
   * specified, defaults to CONSISTENT. CONSISTENT: Performs immediate lookup and matching against
   * all existing records, with results saved synchronously. Provides highest accuracy but slower
   * response time. EVENTUAL (shown as Background in the console): Performs initial match ID lookup
   * or generation immediately, with record updates processed asynchronously in the background.
   * Offers faster initial response time, wit
   */
  processingType?: ProcessingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingworkflowsGenerateMatchesRequestSchema: Schema<MatchingworkflowsGenerateMatchesRequest> =
  s.object<MatchingworkflowsGenerateMatchesRequest>(
    {
      records: s.array(s.lazy(() => recordModelSchema)),
      processingType: s.optional(s.lazy(() => processingTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
