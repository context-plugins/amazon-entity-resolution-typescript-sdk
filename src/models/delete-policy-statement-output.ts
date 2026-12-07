import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePolicyStatementOutput = {
  /** The ARN of the resource for which the policy need to be deleted. */
  arn: string;
  /** A unique identifier for the deleted policy. */
  token: string;
  /** The resource-based policy. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyStatementOutputSchema: Schema<DeletePolicyStatementOutput> =
  s.object<DeletePolicyStatementOutput>(
    {
      arn: s.string(),
      token: s.string(),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
