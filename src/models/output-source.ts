import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerProfilesIntegrationConfigSchema,
  type CustomerProfilesIntegrationConfig,
} from "./customer-profiles-integration-config.js";
import { outputAttributeSchema, type OutputAttribute } from "./output-attribute.js";

export type OutputSource = {
  /**
   * Customer KMS ARN for encryption at rest. If not provided, system will use an Entity Resolution
   * managed KMS key.
   */
  kmsArn?: string;
  /** The S3 path to which Entity Resolution will write the output table. */
  outputS3Path?: string;
  /**
   * A list of OutputAttribute objects, each of which have the fields Name and Hashed. Each of these
   * objects selects a column to be included in the output table, and whether the values of the
   * column should be hashed.
   */
  output: OutputAttribute[];
  /**
   * Normalizes the attributes defined in the schema in the input data. For example, if an attribute
   * has an AttributeType of PHONE_NUMBER, and the data in the input table is in a format of
   * 1234567890, Entity Resolution will normalize this field in the output to (123)-456-7890.
   */
  applyNormalization?: boolean;
  customerProfilesIntegrationConfig?: CustomerProfilesIntegrationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSourceSchema: Schema<OutputSource> = s.object<OutputSource>(
  {
    kmsArn: s.optional(s.string()),
    outputS3Path: s.optional(s.string()),
    output: s.array(s.lazy(() => outputAttributeSchema)),
    applyNormalization: s.optional(s.boolean()),
    customerProfilesIntegrationConfig: s.optional(s.lazy(() => customerProfilesIntegrationConfigSchema)),
    _keysMap: {
      kmsArn: "KMSArn",
    },
  },
  { additionalProperties: s.json() },
);
