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
  createIdNamespaceOutputSchema,
  type CreateIdNamespaceOutput,
} from "../models/create-id-namespace-output.js";
import {
  deleteIdNamespaceOutputSchema,
  type DeleteIdNamespaceOutput,
} from "../models/delete-id-namespace-output.js";
import {
  exceedsLimitExceptionSchema,
  type ExceedsLimitException,
} from "../models/exceeds-limit-exception.js";
import { getIdNamespaceOutputSchema, type GetIdNamespaceOutput } from "../models/get-id-namespace-output.js";
import {
  idnamespacesRequestUpdateIdNamespaceSchema,
  type IdnamespacesRequestUpdateIdNamespace,
} from "../models/idnamespaces-request-update-id-namespace.js";
import { idnamespacesRequestSchema, type IdnamespacesRequest } from "../models/idnamespaces-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listIdNamespacesOutputSchema,
  type ListIdNamespacesOutput,
} from "../models/list-id-namespaces-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateIdNamespaceOutputSchema,
  type UpdateIdNamespaceOutput,
} from "../models/update-id-namespace-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Idnamespaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Id Namespace
   *
   * @remarks
   * Creates an ID namespace object which will help customers provide metadata explaining their
   * dataset and how to use it. Each ID namespace must have a unique name. To modify an existing ID
   * namespace, use the UpdateIdNamespace API.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaces.CreateIdNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIdNamespace(
    request: Idnamespaces.CreateIdNamespaceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateIdNamespaceOutput, Idnamespaces.CreateIdNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/idnamespaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => idnamespacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIdNamespaceOutputSchema },
        errorFactory: Idnamespaces.CreateIdNamespaceError,
      },
      options,
    );
  }

  /**
   * Delete Id Namespace
   *
   * @remarks
   * Deletes the IdNamespace with a given name. This operation returns a ResourceNotFoundException
   * if an ID namespace with the given name does not exist.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaces.DeleteIdNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIdNamespace(
    request: Idnamespaces.DeleteIdNamespaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteIdNamespaceOutput, Idnamespaces.DeleteIdNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/idnamespaces/{idNamespaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "idNamespaceName", value: request.idNamespaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteIdNamespaceOutputSchema },
        errorFactory: Idnamespaces.DeleteIdNamespaceError,
      },
      options,
    );
  }

  /**
   * Get Id Namespace
   *
   * @remarks
   * Returns the IdNamespace with a given name, if it exists.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaces.GetIdNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIdNamespace(
    request: Idnamespaces.GetIdNamespaceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdNamespaceOutput, Idnamespaces.GetIdNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/idnamespaces/{idNamespaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "idNamespaceName", value: request.idNamespaceName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdNamespaceOutputSchema },
        errorFactory: Idnamespaces.GetIdNamespaceError,
      },
      options,
    );
  }

  /**
   * List Id Namespaces
   *
   * @remarks
   * Returns a list of all ID namespaces.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaces.ListIdNamespacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdNamespaces(
    request: Idnamespaces.ListIdNamespacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIdNamespacesOutput, Idnamespaces.ListIdNamespacesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/idnamespaces"),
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
        success: { kind: "json", schema: listIdNamespacesOutputSchema },
        errorFactory: Idnamespaces.ListIdNamespacesError,
      },
      options,
    );
  }

  /**
   * Update Id Namespace
   *
   * @remarks
   * Updates an existing ID namespace.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaces.UpdateIdNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIdNamespace(
    request: Idnamespaces.UpdateIdNamespaceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateIdNamespaceOutput, Idnamespaces.UpdateIdNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/idnamespaces/{idNamespaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "idNamespaceName", value: request.idNamespaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => idnamespacesRequestUpdateIdNamespaceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIdNamespaceOutputSchema },
        errorFactory: Idnamespaces.UpdateIdNamespaceError,
      },
      options,
    );
  }
}

export namespace Idnamespaces {
  export type CreateIdNamespaceRequest = {
    body?: IdnamespacesRequest;
  };

  export class CreateIdNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdNamespaceError> = [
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

  export type DeleteIdNamespaceRequest = {
    /** The name of the ID namespace. */
    idNamespaceName: string;
  };

  export class DeleteIdNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdNamespaceError> = [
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

  export type GetIdNamespaceRequest = {
    /** The name of the ID namespace. */
    idNamespaceName: string;
  };

  export class GetIdNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdNamespaceError> = [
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

  export type ListIdNamespacesRequest = {
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of IdNamespace objects returned per page. */
    maxResults?: number;
  };

  export class ListIdNamespacesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdNamespacesError> = [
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

  export type UpdateIdNamespaceRequest = {
    /** The name of the ID namespace. */
    idNamespaceName: string;
    body?: IdnamespacesRequestUpdateIdNamespace;
  };

  export class UpdateIdNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdNamespaceError> = [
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
}
