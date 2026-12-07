import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeMatchingModelAwsEntityResolutionIdnamespacesApiSchema,
  type AttributeMatchingModelAwsEntityResolutionIdnamespacesApi,
} from "./attribute-matching-model-aws-entity-resolution-idnamespaces-api.js";
import {
  recordMatchingModelAwsEntityResolutionIdnamespacesApiSchema,
  type RecordMatchingModelAwsEntityResolutionIdnamespacesApi,
} from "./record-matching-model-aws-entity-resolution-idnamespaces-api.js";
import {
  ruleDefinitionTypeAwsEntityResolutionIdnamespacesApiSchema,
  type RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi,
} from "./rule-definition-type-aws-entity-resolution-idnamespaces-api.js";
import { ruleSchema, type Rule } from "./rule.js";

export type NamespaceRuleBasedProperties = {
  /** The rules for the ID namespace. */
  rules?: Rule[];
  /**
   * The sets of rules you can use in an ID mapping workflow. The limitations specified for the
   * source and target must be compatible.
   */
  ruleDefinitionTypes?: RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi[];
  /**
   * The comparison type. You can either choose ONE_TO_ONE or MANY_TO_MANY as the
   * attributeMatchingModel. If you choose ONE_TO_ONE, the system can only match attributes if the
   * sub-types are an exact match. For example, for the Email attribute type, the system will only
   * consider it a match if the value of the Email field of Profile A matches the value of the Email
   * field of Profile B. If you choose MANY_TO_MANY, the system can match attributes across the
   * sub-types of an attribute type. For example, if the value of the Email field of Profile A
   * matches the value of BusinessEmail field of Profile B, the
   */
  attributeMatchingModel?: AttributeMatchingModelAwsEntityResolutionIdnamespacesApi;
  /**
   * The type of matching record that is allowed to be used in an ID mapping workflow. If the value
   * is set to ONE_SOURCE_TO_ONE_TARGET, only one record in the source is matched to one record in
   * the target. If the value is set to MANY_SOURCE_TO_ONE_TARGET, all matching records in the
   * source are matched to one record in the target.
   */
  recordMatchingModels?: RecordMatchingModelAwsEntityResolutionIdnamespacesApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceRuleBasedPropertiesSchema: Schema<NamespaceRuleBasedProperties> =
  s.object<NamespaceRuleBasedProperties>(
    {
      rules: s.optional(s.array(s.lazy(() => ruleSchema))),
      ruleDefinitionTypes: s.optional(
        s.array(s.lazy(() => ruleDefinitionTypeAwsEntityResolutionIdnamespacesApiSchema)),
      ),
      attributeMatchingModel: s.optional(
        s.lazy(() => attributeMatchingModelAwsEntityResolutionIdnamespacesApiSchema),
      ),
      recordMatchingModels: s.optional(
        s.array(s.lazy(() => recordMatchingModelAwsEntityResolutionIdnamespacesApiSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
