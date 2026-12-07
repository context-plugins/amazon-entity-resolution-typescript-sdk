import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderIntermediateDataAccessConfiguration = {
  /**
   * The Amazon Web Services account that provider can use to read or write data into the customer's
   * intermediate S3 bucket.
   */
  awsAccountIds?: string[];
  /** The S3 bucket actions that the provider requires permission for. */
  requiredBucketActions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerIntermediateDataAccessConfigurationSchema: Schema<ProviderIntermediateDataAccessConfiguration> =
  s.object<ProviderIntermediateDataAccessConfiguration>(
    {
      awsAccountIds: s.optional(s.array(s.string())),
      requiredBucketActions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
