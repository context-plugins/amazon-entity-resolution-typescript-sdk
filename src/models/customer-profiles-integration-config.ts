import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerProfilesIntegrationConfig = {
  /**
   * The Amazon Resource Name (ARN) of the Customer Profiles domain where the matched output will be
   * sent.
   */
  domainArn: string;
  /**
   * The Amazon Resource Name (ARN) of the Customer Profiles object type that defines the structure
   * for the matched customer data.
   */
  objectTypeArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerProfilesIntegrationConfigSchema: Schema<CustomerProfilesIntegrationConfig> =
  s.object<CustomerProfilesIntegrationConfig>(
    {
      domainArn: s.string(),
      objectTypeArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
