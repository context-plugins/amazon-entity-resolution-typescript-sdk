import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type IdMappingWorkflowInputSource = {
  /**
   * An Glue table Amazon Resource Name (ARN) or a matching workflow ARN for the input source table.
   */
  inputSourceArn: string;
  /** The name of the schema to be retrieved. */
  schemaName?: string;
  /**
   * The type of ID namespace. There are two types: SOURCE and TARGET. The SOURCE contains
   * configurations for sourceId data that will be processed in an ID mapping workflow. The TARGET
   * contains a configuration of targetId which all sourceIds will resolve to.
   */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingWorkflowInputSourceSchema: Schema<IdMappingWorkflowInputSource> =
  s.object<IdMappingWorkflowInputSource>(
    {
      inputSourceArn: s.string(),
      schemaName: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeSchema)),
      _keysMap: {
        inputSourceArn: "inputSourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
