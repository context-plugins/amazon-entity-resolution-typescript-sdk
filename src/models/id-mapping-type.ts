import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of ID mapping. */
export const IdMappingType = {
  Provider: "PROVIDER",
  RuleBased: "RULE_BASED",
} as const;
export type IdMappingType = (typeof IdMappingType)[keyof typeof IdMappingType] | (string & {});

export const idMappingTypeSchema: EnumSchema<IdMappingType> = s.enumOf<IdMappingType>(IdMappingType);
