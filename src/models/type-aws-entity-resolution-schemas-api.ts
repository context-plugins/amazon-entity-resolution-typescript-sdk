import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the attribute, selected from a list of values. LiveRamp supports: NAME | NAME_FIRST |
 * NAME_MIDDLE | NAME_LAST | ADDRESS | ADDRESS_STREET1 | ADDRESS_STREET2 | ADDRESS_STREET3 |
 * ADDRESS_CITY | ADDRESS_STATE | ADDRESS_COUNTRY | ADDRESS_POSTALCODE | PHONE | PHONE_NUMBER |
 * EMAIL_ADDRESS | UNIQUE_ID | PROVIDER_ID TransUnion supports: NAME | NAME_FIRST | NAME_LAST |
 * ADDRESS | ADDRESS_CITY | ADDRESS_STATE | ADDRESS_COUNTRY | ADDRESS_POSTALCODE | PHONE_NUMBER |
 * EMAIL_ADDRESS | UNIQUE_ID | IPV4 | IPV6 | MAID Unified ID 2.0 supports: PHONE_NUMBER |
 * EMAIL_ADDRESS | UNIQUE_ID Normalization is o
 */
export const TypeAwsEntityResolutionSchemasApi = {
  Name: "NAME",
  NameFirst: "NAME_FIRST",
  NameMiddle: "NAME_MIDDLE",
  NameLast: "NAME_LAST",
  Address: "ADDRESS",
  AddressStreet1: "ADDRESS_STREET1",
  AddressStreet2: "ADDRESS_STREET2",
  AddressStreet3: "ADDRESS_STREET3",
  AddressCity: "ADDRESS_CITY",
  AddressState: "ADDRESS_STATE",
  AddressCountry: "ADDRESS_COUNTRY",
  AddressPostalcode: "ADDRESS_POSTALCODE",
  Phone: "PHONE",
  PhoneNumber: "PHONE_NUMBER",
  PhoneCountrycode: "PHONE_COUNTRYCODE",
  EmailAddress: "EMAIL_ADDRESS",
  UniqueId: "UNIQUE_ID",
  Date: "DATE",
  String: "STRING",
  ProviderId: "PROVIDER_ID",
  Ipv4: "IPV4",
  Ipv6: "IPV6",
  Maid: "MAID",
} as const;
export type TypeAwsEntityResolutionSchemasApi =
  | (typeof TypeAwsEntityResolutionSchemasApi)[keyof typeof TypeAwsEntityResolutionSchemasApi]
  | (string & {});

export const typeAwsEntityResolutionSchemasApiSchema: EnumSchema<TypeAwsEntityResolutionSchemasApi> =
  s.enumOf<TypeAwsEntityResolutionSchemasApi>(TypeAwsEntityResolutionSchemasApi);
