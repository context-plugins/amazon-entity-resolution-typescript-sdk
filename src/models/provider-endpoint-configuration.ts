import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  providerMarketplaceConfigurationSchema,
  type ProviderMarketplaceConfiguration,
} from "./provider-marketplace-configuration.js";

/** Exactly one member is set. */
export type ProviderEndpointConfiguration = {
  marketplaceConfiguration?: ProviderMarketplaceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerEndpointConfigurationSchema: Schema<ProviderEndpointConfiguration> =
  s.object<ProviderEndpointConfiguration>(
    {
      marketplaceConfiguration: s.optional(s.lazy(() => providerMarketplaceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
