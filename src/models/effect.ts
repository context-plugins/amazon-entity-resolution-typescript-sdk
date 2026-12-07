import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether the permissions specified in the policy are to be allowed (Allow) or denied
 * (Deny). If you set the value of the effect parameter to Deny for the AddPolicyStatement
 * operation, you must also set the value of the effect parameter in the policy to Deny for the
 * PutPolicy operation.
 */
export const Effect = {
  Allow: "Allow",
  Deny: "Deny",
} as const;
export type Effect = (typeof Effect)[keyof typeof Effect] | (string & {});

export const effectSchema: EnumSchema<Effect> = s.enumOf<Effect>(Effect);
