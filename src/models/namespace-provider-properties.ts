import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NamespaceProviderProperties = {
  /** The Amazon Resource Name (ARN) of the provider service. */
  providerServiceArn: string;
  /** An object which defines any additional configurations required by the provider service. */
  providerConfiguration?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceProviderPropertiesSchema: Schema<NamespaceProviderProperties> =
  s.object<NamespaceProviderProperties>(
    {
      providerServiceArn: s.string(),
      providerConfiguration: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
