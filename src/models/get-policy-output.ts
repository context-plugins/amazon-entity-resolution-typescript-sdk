import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPolicyOutput = {
  /** The Entity Resolution resource ARN. */
  arn: string;
  /** A unique identifier for the current revision of the policy. */
  token: string;
  /** The resource-based policy. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyOutputSchema: Schema<GetPolicyOutput> = s.object<GetPolicyOutput>(
  {
    arn: s.string(),
    token: s.string(),
    policy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
