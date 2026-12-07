import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIdNamespaceOutput = {
  /** A successful operation message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIdNamespaceOutputSchema: Schema<DeleteIdNamespaceOutput> =
  s.object<DeleteIdNamespaceOutput>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
