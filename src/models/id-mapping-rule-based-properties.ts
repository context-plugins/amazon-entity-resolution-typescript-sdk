import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeMatchingModelSchema, type AttributeMatchingModel } from "./attribute-matching-model.js";
import { recordMatchingModelSchema, type RecordMatchingModel } from "./record-matching-model.js";
import { ruleDefinitionTypeSchema, type RuleDefinitionType } from "./rule-definition-type.js";
import { ruleSchema, type Rule } from "./rule.js";

export type IdMappingRuleBasedProperties = {
  /** The rules that can be used for ID mapping. */
  rules?: Rule[];
  /**
   * The set of rules you can use in an ID mapping workflow. The limitations specified for the
   * source or target to define the match rules must be compatible.
   */
  ruleDefinitionType: RuleDefinitionType;
  /**
   * The comparison type. You can either choose ONE_TO_ONE or MANY_TO_MANY as the
   * attributeMatchingModel. If you choose ONE_TO_ONE, the system can only match attributes if the
   * sub-types are an exact match. For example, for the Email attribute type, the system will only
   * consider it a match if the value of the Email field of Profile A matches the value of the Email
   * field of Profile B. If you choose MANY_TO_MANY, the system can match attributes across the
   * sub-types of an attribute type. For example, if the value of the Email field of Profile A
   * matches the value of the BusinessEmail field of Profile B,
   */
  attributeMatchingModel: AttributeMatchingModel;
  /**
   * The type of matching record that is allowed to be used in an ID mapping workflow. If the value
   * is set to ONE_SOURCE_TO_ONE_TARGET, only one record in the source can be matched to the same
   * record in the target. If the value is set to MANY_SOURCE_TO_ONE_TARGET, multiple records in the
   * source can be matched to one record in the target.
   */
  recordMatchingModel: RecordMatchingModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingRuleBasedPropertiesSchema: Schema<IdMappingRuleBasedProperties> =
  s.object<IdMappingRuleBasedProperties>(
    {
      rules: s.optional(s.array(s.lazy(() => ruleSchema))),
      ruleDefinitionType: ruleDefinitionTypeSchema,
      attributeMatchingModel: attributeMatchingModelSchema,
      recordMatchingModel: recordMatchingModelSchema,
    },
    { additionalProperties: s.json() },
  );
