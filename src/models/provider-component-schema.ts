import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerSchemaAttributeSchema, type ProviderSchemaAttribute } from "./provider-schema-attribute.js";

export type ProviderComponentSchema = {
  /** Input schema for the provider service. */
  schemas?: string[][];
  /** The provider schema attributes. */
  providerSchemaAttributes?: ProviderSchemaAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerComponentSchemaSchema: Schema<ProviderComponentSchema> =
  s.object<ProviderComponentSchema>(
    {
      schemas: s.optional(s.array(s.array(s.string()))),
      providerSchemaAttributes: s.optional(s.array(s.lazy(() => providerSchemaAttributeSchema))),
    },
    { additionalProperties: s.json() },
  );
