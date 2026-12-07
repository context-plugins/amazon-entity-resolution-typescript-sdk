import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of provider service. */
export const ProviderServiceType = {
  Assignment: "ASSIGNMENT",
  IdMapping: "ID_MAPPING",
} as const;
export type ProviderServiceType =
  | (typeof ProviderServiceType)[keyof typeof ProviderServiceType]
  | (string & {});

export const providerServiceTypeSchema: EnumSchema<ProviderServiceType> =
  s.enumOf<ProviderServiceType>(ProviderServiceType);
