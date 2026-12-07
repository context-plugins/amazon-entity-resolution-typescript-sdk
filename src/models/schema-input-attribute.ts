import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsEntityResolutionSchemasApiSchema,
  type TypeAwsEntityResolutionSchemasApi,
} from "./type-aws-entity-resolution-schemas-api.js";

export type SchemaInputAttribute = {
  /** A string containing the field name. */
  fieldName: string;
  /**
   * The type of the attribute, selected from a list of values. LiveRamp supports: NAME | NAME_FIRST
   * | NAME_MIDDLE | NAME_LAST | ADDRESS | ADDRESS_STREET1 | ADDRESS_STREET2 | ADDRESS_STREET3 |
   * ADDRESS_CITY | ADDRESS_STATE | ADDRESS_COUNTRY | ADDRESS_POSTALCODE | PHONE | PHONE_NUMBER |
   * EMAIL_ADDRESS | UNIQUE_ID | PROVIDER_ID TransUnion supports: NAME | NAME_FIRST | NAME_LAST |
   * ADDRESS | ADDRESS_CITY | ADDRESS_STATE | ADDRESS_COUNTRY | ADDRESS_POSTALCODE | PHONE_NUMBER |
   * EMAIL_ADDRESS | UNIQUE_ID | IPV4 | IPV6 | MAID Unified ID 2.0 supports: PHONE_NUMBER |
   * EMAIL_ADDRESS | UNIQUE_ID Normalization is o
   */
  type: TypeAwsEntityResolutionSchemasApi;
  /**
   * A string that instructs Entity Resolution to combine several columns into a unified column with
   * the identical attribute type. For example, when working with columns such as NAME_FIRST,
   * NAME_MIDDLE, and NAME_LAST, assigning them a common groupName will prompt Entity Resolution to
   * concatenate them into a single value.
   */
  groupName?: string;
  /**
   * A key that allows grouping of multiple input attributes into a unified matching group. For
   * example, consider a scenario where the source table contains various addresses, such as
   * business_address and shipping_address. By assigning a matchKey called address to both
   * attributes, Entity Resolution will match records across these fields to create a consolidated
   * matching group. If no matchKey is specified for a column, it won't be utilized for matching
   * purposes but will still be included in the output table.
   */
  matchKey?: string;
  /** The subtype of the attribute, selected from a list of values. */
  subType?: string;
  /**
   * Indicates if the column values are hashed in the schema input. If the value is set to TRUE, the
   * column values are hashed. If the value is set to FALSE, the column values are cleartext.
   */
  hashed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaInputAttributeSchema: Schema<SchemaInputAttribute> = s.object<SchemaInputAttribute>(
  {
    fieldName: s.string(),
    type: typeAwsEntityResolutionSchemasApiSchema,
    groupName: s.optional(s.string()),
    matchKey: s.optional(s.string()),
    subType: s.optional(s.string()),
    hashed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
