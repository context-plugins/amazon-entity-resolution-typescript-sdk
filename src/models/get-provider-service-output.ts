import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerComponentSchemaSchema, type ProviderComponentSchema } from "./provider-component-schema.js";
import {
  providerEndpointConfigurationSchema,
  type ProviderEndpointConfiguration,
} from "./provider-endpoint-configuration.js";
import {
  providerIdNameSpaceConfigurationSchema,
  type ProviderIdNameSpaceConfiguration,
} from "./provider-id-name-space-configuration.js";
import {
  providerIntermediateDataAccessConfigurationSchema,
  type ProviderIntermediateDataAccessConfiguration,
} from "./provider-intermediate-data-access-configuration.js";
import { providerServiceTypeSchema, type ProviderServiceType } from "./provider-service-type.js";

export type GetProviderServiceOutput = {
  /** The name of the provider. This name is typically the company name. */
  providerName: string;
  /** The name of the product that the provider service provides. */
  providerServiceName: string;
  /** The display name of the provider service. */
  providerServiceDisplayName: string;
  /** The type of provider service. */
  providerServiceType: ProviderServiceType;
  /** The ARN (Amazon Resource Name) that Entity Resolution generated for the provider service. */
  providerServiceArn: string;
  /** The definition of the provider configuration. */
  providerConfigurationDefinition?: Record<string, unknown>;
  providerIdNameSpaceConfiguration?: ProviderIdNameSpaceConfiguration;
  /** Provider service job configurations. */
  providerJobConfiguration?: Record<string, unknown>;
  /** Exactly one member is set. */
  providerEndpointConfiguration: ProviderEndpointConfiguration;
  /**
   * Specifies whether output data from the provider is anonymized. A value of TRUE means the output
   * will be anonymized and you can't relate the data that comes back from the provider to the
   * identifying input. A value of FALSE means the output won't be anonymized and you can relate the
   * data that comes back from the provider to your source data.
   */
  anonymizedOutput: boolean;
  /** The definition of the provider entity output. */
  providerEntityOutputDefinition: Record<string, unknown>;
  providerIntermediateDataAccessConfiguration?: ProviderIntermediateDataAccessConfiguration;
  providerComponentSchema?: ProviderComponentSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProviderServiceOutputSchema: Schema<GetProviderServiceOutput> =
  s.object<GetProviderServiceOutput>(
    {
      providerName: s.string(),
      providerServiceName: s.string(),
      providerServiceDisplayName: s.string(),
      providerServiceType: providerServiceTypeSchema,
      providerServiceArn: s.string(),
      providerConfigurationDefinition: s.optional(s.record(s.string(), s.unknown())),
      providerIdNameSpaceConfiguration: s.optional(s.lazy(() => providerIdNameSpaceConfigurationSchema)),
      providerJobConfiguration: s.optional(s.record(s.string(), s.unknown())),
      providerEndpointConfiguration: providerEndpointConfigurationSchema,
      anonymizedOutput: s.boolean(),
      providerEntityOutputDefinition: s.record(s.string(), s.unknown()),
      providerIntermediateDataAccessConfiguration: s.optional(
        s.lazy(() => providerIntermediateDataAccessConfigurationSchema),
      ),
      providerComponentSchema: s.optional(s.lazy(() => providerComponentSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
