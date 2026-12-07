import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderIdNameSpaceConfiguration = {
  /** The description of the ID namespace. */
  description?: string;
  /** Configurations required for the target ID namespace. */
  providerTargetConfigurationDefinition?: Record<string, unknown>;
  /** Configurations required for the source ID namespace. */
  providerSourceConfigurationDefinition?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerIdNameSpaceConfigurationSchema: Schema<ProviderIdNameSpaceConfiguration> =
  s.object<ProviderIdNameSpaceConfiguration>(
    {
      description: s.optional(s.string()),
      providerTargetConfigurationDefinition: s.optional(s.record(s.string(), s.unknown())),
      providerSourceConfigurationDefinition: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
