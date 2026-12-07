import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteUniqueIdErrorSchema, type DeleteUniqueIdError } from "./delete-unique-id-error.js";
import { deletedUniqueIdSchema, type DeletedUniqueId } from "./deleted-unique-id.js";
import {
  statusAwsEntityResolutionOperationsApiSchema,
  type StatusAwsEntityResolutionOperationsApi,
} from "./status-aws-entity-resolution-operations-api.js";

export type BatchDeleteUniqueIdOutput = {
  /** The status of the batch delete unique ID operation. */
  status: StatusAwsEntityResolutionOperationsApi;
  /** The errors from deleting multiple unique IDs. */
  errors: DeleteUniqueIdError[];
  /** The unique IDs that were deleted. */
  deleted: DeletedUniqueId[];
  /** The unique IDs that were disconnected. */
  disconnectedUniqueIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteUniqueIdOutputSchema: Schema<BatchDeleteUniqueIdOutput> =
  s.object<BatchDeleteUniqueIdOutput>(
    {
      status: statusAwsEntityResolutionOperationsApiSchema,
      errors: s.array(s.lazy(() => deleteUniqueIdErrorSchema)),
      deleted: s.array(s.lazy(() => deletedUniqueIdSchema)),
      disconnectedUniqueIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
