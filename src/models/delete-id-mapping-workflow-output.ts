import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIdMappingWorkflowOutput = {
  /** A successful operation message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIdMappingWorkflowOutputSchema: Schema<DeleteIdMappingWorkflowOutput> =
  s.object<DeleteIdMappingWorkflowOutput>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
