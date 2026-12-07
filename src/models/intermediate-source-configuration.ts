import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntermediateSourceConfiguration = {
  /**
   * The Amazon S3 location (bucket and prefix). For example:
   * s3://provider_bucket/DOC-EXAMPLE-BUCKET
   */
  intermediateS3Path: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateSourceConfigurationSchema: Schema<IntermediateSourceConfiguration> =
  s.object<IntermediateSourceConfiguration>(
    {
      intermediateS3Path: s.string(),
    },
    { additionalProperties: s.json() },
  );
