import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerServiceSummarySchema, type ProviderServiceSummary } from "./provider-service-summary.js";

export type ListProviderServicesOutput = {
  /** A list of ProviderServices objects. */
  providerServiceSummaries?: ProviderServiceSummary[];
  /** The pagination token from the previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProviderServicesOutputSchema: Schema<ListProviderServicesOutput> =
  s.object<ListProviderServicesOutput>(
    {
      providerServiceSummaries: s.optional(s.array(s.lazy(() => providerServiceSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
