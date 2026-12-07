import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerServiceTypeSchema, type ProviderServiceType } from "./provider-service-type.js";

export type ProviderServiceSummary = {
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the providerService. */
  providerServiceArn: string;
  /** The name of the provider. This name is typically the company name. */
  providerName: string;
  /** The display name of the provider service. */
  providerServiceDisplayName: string;
  /** The name of the product that the provider service provides. */
  providerServiceName: string;
  /** The type of provider service. */
  providerServiceType: ProviderServiceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerServiceSummarySchema: Schema<ProviderServiceSummary> = s.object<ProviderServiceSummary>(
  {
    providerServiceArn: s.string(),
    providerName: s.string(),
    providerServiceDisplayName: s.string(),
    providerServiceName: s.string(),
    providerServiceType: providerServiceTypeSchema,
  },
  { additionalProperties: s.json() },
);
