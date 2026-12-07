import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idNamespaceSummarySchema, type IdNamespaceSummary } from "./id-namespace-summary.js";

export type ListIdNamespacesOutput = {
  /** A list of IdNamespaceSummaries objects. */
  idNamespaceSummaries?: IdNamespaceSummary[];
  /** The pagination token from the previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdNamespacesOutputSchema: Schema<ListIdNamespacesOutput> = s.object<ListIdNamespacesOutput>(
  {
    idNamespaceSummaries: s.optional(s.array(s.lazy(() => idNamespaceSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
