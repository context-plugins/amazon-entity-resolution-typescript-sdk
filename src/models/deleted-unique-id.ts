import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletedUniqueId = {
  /** The unique ID of the deleted item. */
  uniqueId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletedUniqueIdSchema: Schema<DeletedUniqueId> = s.object<DeletedUniqueId>(
  {
    uniqueId: s.string(),
  },
  { additionalProperties: s.json() },
);
