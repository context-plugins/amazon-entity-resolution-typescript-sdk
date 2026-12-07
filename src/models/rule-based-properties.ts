import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeMatchingModelAwsEntityResolutionMatchingworkflowsApiSchema,
  type AttributeMatchingModelAwsEntityResolutionMatchingworkflowsApi,
} from "./attribute-matching-model-aws-entity-resolution-matchingworkflows-api.js";
import { matchPurposeSchema, type MatchPurpose } from "./match-purpose.js";
import { ruleSchema, type Rule } from "./rule.js";

export type RuleBasedProperties = {
  /** A list of Rule objects, each of which have fields RuleName and MatchingKeys. */
  rules: Rule[];
  /**
   * The comparison type. You can choose ONE_TO_ONE or MANY_TO_MANY as the attributeMatchingModel.
   * If you choose ONE_TO_ONE, the system can only match attributes if the sub-types are an exact
   * match. For example, for the Email attribute type, the system will only consider it a match if
   * the value of the Email field of Profile A matches the value of the Email field of Profile B. If
   * you choose MANY_TO_MANY, the system can match attributes across the sub-types of an attribute
   * type. For example, if the value of the Email field of Profile A and the value of BusinessEmail
   * field of Profile B matches, the tw
   */
  attributeMatchingModel: AttributeMatchingModelAwsEntityResolutionMatchingworkflowsApi;
  /**
   * An indicator of whether to generate IDs and index the data or not. If you choose
   * IDENTIFIER_GENERATION, the process generates IDs and indexes the data. If you choose INDEXING,
   * the process indexes the data without generating IDs.
   */
  matchPurpose?: MatchPurpose;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleBasedPropertiesSchema: Schema<RuleBasedProperties> = s.object<RuleBasedProperties>(
  {
    rules: s.array(s.lazy(() => ruleSchema)),
    attributeMatchingModel: attributeMatchingModelAwsEntityResolutionMatchingworkflowsApiSchema,
    matchPurpose: s.optional(s.lazy(() => matchPurposeSchema)),
  },
  { additionalProperties: s.json() },
);
