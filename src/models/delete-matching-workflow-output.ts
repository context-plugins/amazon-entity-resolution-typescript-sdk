import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMatchingWorkflowOutput = {
  /** A successful operation message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMatchingWorkflowOutputSchema: Schema<DeleteMatchingWorkflowOutput> =
  s.object<DeleteMatchingWorkflowOutput>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
