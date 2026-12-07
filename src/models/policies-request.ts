import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { effectSchema, type Effect } from "./effect.js";

export type PoliciesRequest = {
  /**
   * Determines whether the permissions specified in the policy are to be allowed (Allow) or denied
   * (Deny). If you set the value of the effect parameter to Deny for the AddPolicyStatement
   * operation, you must also set the value of the effect parameter in the policy to Deny for the
   * PutPolicy operation.
   */
  effect: Effect;
  /**
   * The action that the principal can use on the resource. For example,
   * entityresolution:GetIdMappingJob, entityresolution:GetMatchingJob.
   */
  action: string[];
  /**
   * The Amazon Web Services service or Amazon Web Services account that can access the resource
   * defined as ARN.
   */
  principal: string[];
  /** A set of condition keys that you can use in key policies. */
  condition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policiesRequestSchema: Schema<PoliciesRequest> = s.object<PoliciesRequest>(
  {
    effect: effectSchema,
    action: s.array(s.string()),
    principal: s.array(s.string()),
    condition: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
