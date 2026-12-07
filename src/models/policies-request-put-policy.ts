import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PoliciesRequestPutPolicy = {
  /** A unique identifier for the current revision of the policy. */
  token?: string;
  /**
   * The resource-based policy. If you set the value of the effect parameter in the policy to Deny
   * for the PutPolicy operation, you must also set the value of the effect parameter to Deny for
   * the AddPolicyStatement operation.
   */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policiesRequestPutPolicySchema: Schema<PoliciesRequestPutPolicy> =
  s.object<PoliciesRequestPutPolicy>(
    {
      token: s.optional(s.string()),
      policy: s.string(),
    },
    { additionalProperties: s.json() },
  );
