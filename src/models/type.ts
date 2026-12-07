import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of ID namespace. There are two types: SOURCE and TARGET. The SOURCE contains
 * configurations for sourceId data that will be processed in an ID mapping workflow. The TARGET
 * contains a configuration of targetId which all sourceIds will resolve to.
 */
export const Type = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
