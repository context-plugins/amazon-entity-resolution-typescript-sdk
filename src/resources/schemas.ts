import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createSchemaMappingOutputSchema,
  type CreateSchemaMappingOutput,
} from "../models/create-schema-mapping-output.js";
import {
  deleteSchemaMappingOutputSchema,
  type DeleteSchemaMappingOutput,
} from "../models/delete-schema-mapping-output.js";
import {
  exceedsLimitExceptionSchema,
  type ExceedsLimitException,
} from "../models/exceeds-limit-exception.js";
import {
  getSchemaMappingOutputSchema,
  type GetSchemaMappingOutput,
} from "../models/get-schema-mapping-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listSchemaMappingsOutputSchema,
  type ListSchemaMappingsOutput,
} from "../models/list-schema-mappings-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  schemasRequestUpdateSchemaMappingSchema,
  type SchemasRequestUpdateSchemaMapping,
} from "../models/schemas-request-update-schema-mapping.js";
import { schemasRequestSchema, type SchemasRequest } from "../models/schemas-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateSchemaMappingOutputSchema,
  type UpdateSchemaMappingOutput,
} from "../models/update-schema-mapping-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Schemas {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Schema Mapping
   *
   * @remarks
   * Creates a schema mapping, which defines the schema of the input customer records table. The
   * SchemaMapping also provides Entity Resolution with some metadata about the table, such as the
   * attribute types of the columns and which columns to match on.
   *
   * @returns Success
   *
   * @throws {@link Schemas.CreateSchemaMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSchemaMapping(
    request: Schemas.CreateSchemaMappingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSchemaMappingOutput, Schemas.CreateSchemaMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/schemas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => schemasRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createSchemaMappingOutputSchema },
        errorFactory: Schemas.CreateSchemaMappingError,
      },
      options,
    );
  }

  /**
   * Delete Schema Mapping
   *
   * @remarks
   * Deletes the SchemaMapping with a given name. This operation returns a ResourceNotFoundException
   * if a schema with the given name does not exist. This operation will fail if there is a
   * MatchingWorkflow object that references the SchemaMapping in the workflow's InputSourceConfig.
   *
   * @returns Success
   *
   * @throws {@link Schemas.DeleteSchemaMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSchemaMapping(
    request: Schemas.DeleteSchemaMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSchemaMappingOutput, Schemas.DeleteSchemaMappingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/schemas/{schemaName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "schemaName", value: request.schemaName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSchemaMappingOutputSchema },
        errorFactory: Schemas.DeleteSchemaMappingError,
      },
      options,
    );
  }

  /**
   * Get Schema Mapping
   *
   * @remarks
   * Returns the SchemaMapping of a given name.
   *
   * @returns Success
   *
   * @throws {@link Schemas.GetSchemaMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSchemaMapping(
    request: Schemas.GetSchemaMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSchemaMappingOutput, Schemas.GetSchemaMappingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schemas/{schemaName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "schemaName", value: request.schemaName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSchemaMappingOutputSchema },
        errorFactory: Schemas.GetSchemaMappingError,
      },
      options,
    );
  }

  /**
   * List Schema Mappings
   *
   * @remarks
   * Returns a list of all the SchemaMappings that have been created for an Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link Schemas.ListSchemaMappingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSchemaMappings(
    request: Schemas.ListSchemaMappingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSchemaMappingsOutput, Schemas.ListSchemaMappingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schemas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSchemaMappingsOutputSchema },
        errorFactory: Schemas.ListSchemaMappingsError,
      },
      options,
    );
  }

  /**
   * Update Schema Mapping
   *
   * @remarks
   * Updates a schema mapping. A schema is immutable if it is being used by a workflow. Therefore,
   * you can't update a schema mapping if it's associated with a workflow.
   *
   * @returns Success
   *
   * @throws {@link Schemas.UpdateSchemaMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSchemaMapping(
    request: Schemas.UpdateSchemaMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSchemaMappingOutput, Schemas.UpdateSchemaMappingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/schemas/{schemaName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "schemaName", value: request.schemaName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => schemasRequestUpdateSchemaMappingSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSchemaMappingOutputSchema },
        errorFactory: Schemas.UpdateSchemaMappingError,
      },
      options,
    );
  }
}

export namespace Schemas {
  export type CreateSchemaMappingRequest = {
    body?: SchemasRequest;
  };

  export class CreateSchemaMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSchemaMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "exceedsLimitException",
        decode: { kind: "json", schema: exceedsLimitExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteSchemaMappingRequest = {
    /** The name of the schema to delete. */
    schemaName: string;
  };

  export class DeleteSchemaMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSchemaMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetSchemaMappingRequest = {
    /** The name of the schema to be retrieved. */
    schemaName: string;
  };

  export class GetSchemaMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSchemaMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSchemaMappingsRequest = {
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListSchemaMappingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSchemaMappingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateSchemaMappingRequest = {
    /** The name of the schema. There can't be multiple SchemaMappings with the same name. */
    schemaName: string;
    body?: SchemasRequestUpdateSchemaMapping;
  };

  export class UpdateSchemaMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSchemaMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
