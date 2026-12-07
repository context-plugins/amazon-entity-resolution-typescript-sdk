import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsEntityResolutionOperationsApiSchema,
  type TypeAwsEntityResolutionOperationsApi,
} from "./type-aws-entity-resolution-operations-api.js";

export type ProviderSchemaAttribute = {
  /** The field name. */
  fieldName: string;
  /**
   * The type of the provider schema attribute. LiveRamp supports: NAME | NAME_FIRST | NAME_MIDDLE |
   * NAME_LAST | ADDRESS | ADDRESS_STREET1 | ADDRESS_STREET2 | ADDRESS_STREET3 | ADDRESS_CITY |
   * ADDRESS_STATE | ADDRESS_COUNTRY | ADDRESS_POSTALCODE | PHONE | PHONE_NUMBER | EMAIL_ADDRESS |
   * UNIQUE_ID | PROVIDER_ID TransUnion supports: NAME | NAME_FIRST | NAME_LAST | ADDRESS |
   * ADDRESS_CITY | ADDRESS_STATE | ADDRESS_COUNTRY | ADDRESS_POSTALCODE | PHONE_NUMBER |
   * EMAIL_ADDRESS | UNIQUE_ID | DATE | IPV4 | IPV6 | MAID Unified ID 2.0 supports: PHONE_NUMBER |
   * EMAIL_ADDRESS | UNIQUE_ID
   */
  type: TypeAwsEntityResolutionOperationsApi;
  /** The sub type of the provider schema attribute. */
  subType?: string;
  /** The hashing attribute of the provider schema. */
  hashing?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerSchemaAttributeSchema: Schema<ProviderSchemaAttribute> =
  s.object<ProviderSchemaAttribute>(
    {
      fieldName: s.string(),
      type: typeAwsEntityResolutionOperationsApiSchema,
      subType: s.optional(s.string()),
      hashing: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
