import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdMappingWorkflowOutputSource = {
  /**
   * Customer KMS ARN for encryption at rest. If not provided, system will use an Entity Resolution
   * managed KMS key.
   */
  kmsArn?: string;
  /** The S3 path to which Entity Resolution will write the output table. */
  outputS3Path: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingWorkflowOutputSourceSchema: Schema<IdMappingWorkflowOutputSource> =
  s.object<IdMappingWorkflowOutputSource>(
    {
      kmsArn: s.optional(s.string()),
      outputS3Path: s.string(),
      _keysMap: {
        kmsArn: "KMSArn",
      },
    },
    { additionalProperties: s.json() },
  );
