import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdMappingJobOutputSource = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Entity Resolution assumes this role to access
   * Amazon Web Services resources on your behalf as part of workflow execution.
   */
  roleArn: string;
  /** The S3 path to which Entity Resolution will write the output table. */
  outputS3Path: string;
  /**
   * Customer KMS ARN for encryption at rest. If not provided, system will use an Entity Resolution
   * managed KMS key.
   */
  kmsArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingJobOutputSourceSchema: Schema<IdMappingJobOutputSource> =
  s.object<IdMappingJobOutputSource>(
    {
      roleArn: s.string(),
      outputS3Path: s.string(),
      kmsArn: s.optional(s.string()),
      _keysMap: {
        kmsArn: "KMSArn",
      },
    },
    { additionalProperties: s.json() },
  );
