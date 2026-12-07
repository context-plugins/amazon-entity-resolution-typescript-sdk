import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateSourceConfigurationSchema,
  type IntermediateSourceConfiguration,
} from "./intermediate-source-configuration.js";

export type ProviderProperties = {
  /** The ARN of the provider service. */
  providerServiceArn: string;
  /** The required configuration fields to use with the provider service. */
  providerConfiguration?: Record<string, unknown>;
  intermediateSourceConfiguration?: IntermediateSourceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerPropertiesSchema: Schema<ProviderProperties> = s.object<ProviderProperties>(
  {
    providerServiceArn: s.string(),
    providerConfiguration: s.optional(s.record(s.string(), s.unknown())),
    intermediateSourceConfiguration: s.optional(s.lazy(() => intermediateSourceConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
