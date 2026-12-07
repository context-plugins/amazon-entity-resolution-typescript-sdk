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
  createIdMappingWorkflowOutputSchema,
  type CreateIdMappingWorkflowOutput,
} from "../models/create-id-mapping-workflow-output.js";
import {
  deleteIdMappingWorkflowOutputSchema,
  type DeleteIdMappingWorkflowOutput,
} from "../models/delete-id-mapping-workflow-output.js";
import {
  exceedsLimitExceptionSchema,
  type ExceedsLimitException,
} from "../models/exceeds-limit-exception.js";
import {
  getIdMappingWorkflowOutputSchema,
  type GetIdMappingWorkflowOutput,
} from "../models/get-id-mapping-workflow-output.js";
import {
  idmappingworkflowsRequestUpdateIdMappingWorkflowSchema,
  type IdmappingworkflowsRequestUpdateIdMappingWorkflow,
} from "../models/idmappingworkflows-request-update-id-mapping-workflow.js";
import {
  idmappingworkflowsRequestSchema,
  type IdmappingworkflowsRequest,
} from "../models/idmappingworkflows-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listIdMappingWorkflowsOutputSchema,
  type ListIdMappingWorkflowsOutput,
} from "../models/list-id-mapping-workflows-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateIdMappingWorkflowOutputSchema,
  type UpdateIdMappingWorkflowOutput,
} from "../models/update-id-mapping-workflow-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Idmappingworkflows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Id Mapping Workflow
   *
   * @remarks
   * Creates an IdMappingWorkflow object which stores the configuration of the data processing job
   * to be run. Each IdMappingWorkflow must have a unique workflow name. To modify an existing
   * workflow, use the UpdateIdMappingWorkflow API. Incremental processing is not supported for ID
   * mapping workflows.
   *
   * @returns Success
   *
   * @throws {@link Idmappingworkflows.CreateIdMappingWorkflowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIdMappingWorkflow(
    request: Idmappingworkflows.CreateIdMappingWorkflowRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateIdMappingWorkflowOutput, Idmappingworkflows.CreateIdMappingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/idmappingworkflows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => idmappingworkflowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIdMappingWorkflowOutputSchema },
        errorFactory: Idmappingworkflows.CreateIdMappingWorkflowError,
      },
      options,
    );
  }

  /**
   * Delete Id Mapping Workflow
   *
   * @remarks
   * Deletes the IdMappingWorkflow with a given name. This operation returns a
   * ResourceNotFoundException if a workflow with the given name does not exist.
   *
   * @returns Success
   *
   * @throws {@link Idmappingworkflows.DeleteIdMappingWorkflowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIdMappingWorkflow(
    request: Idmappingworkflows.DeleteIdMappingWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteIdMappingWorkflowOutput, Idmappingworkflows.DeleteIdMappingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/idmappingworkflows/{workflowName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteIdMappingWorkflowOutputSchema },
        errorFactory: Idmappingworkflows.DeleteIdMappingWorkflowError,
      },
      options,
    );
  }

  /**
   * Get Id Mapping Workflow
   *
   * @remarks
   * Returns the IdMappingWorkflow with a given name, if it exists.
   *
   * @returns Success
   *
   * @throws {@link Idmappingworkflows.GetIdMappingWorkflowError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIdMappingWorkflow(
    request: Idmappingworkflows.GetIdMappingWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdMappingWorkflowOutput, Idmappingworkflows.GetIdMappingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/idmappingworkflows/{workflowName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdMappingWorkflowOutputSchema },
        errorFactory: Idmappingworkflows.GetIdMappingWorkflowError,
      },
      options,
    );
  }

  /**
   * List Id Mapping Workflows
   *
   * @remarks
   * Returns a list of all the IdMappingWorkflows that have been created for an Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link Idmappingworkflows.ListIdMappingWorkflowsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdMappingWorkflows(
    request: Idmappingworkflows.ListIdMappingWorkflowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIdMappingWorkflowsOutput, Idmappingworkflows.ListIdMappingWorkflowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/idmappingworkflows"),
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
        success: { kind: "json", schema: listIdMappingWorkflowsOutputSchema },
        errorFactory: Idmappingworkflows.ListIdMappingWorkflowsError,
      },
      options,
    );
  }

  /**
   * Update Id Mapping Workflow
   *
   * @remarks
   * Updates an existing IdMappingWorkflow. This method is identical to CreateIdMappingWorkflow,
   * except it uses an HTTP PUT request instead of a POST request, and the IdMappingWorkflow must
   * already exist for the method to succeed. Incremental processing is not supported for ID mapping
   * workflows.
   *
   * @returns Success
   *
   * @throws {@link Idmappingworkflows.UpdateIdMappingWorkflowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIdMappingWorkflow(
    request: Idmappingworkflows.UpdateIdMappingWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateIdMappingWorkflowOutput, Idmappingworkflows.UpdateIdMappingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/idmappingworkflows/{workflowName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => idmappingworkflowsRequestUpdateIdMappingWorkflowSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIdMappingWorkflowOutputSchema },
        errorFactory: Idmappingworkflows.UpdateIdMappingWorkflowError,
      },
      options,
    );
  }
}

export namespace Idmappingworkflows {
  export type CreateIdMappingWorkflowRequest = {
    body?: IdmappingworkflowsRequest;
  };

  export class CreateIdMappingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdMappingWorkflowError> = [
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

  export type DeleteIdMappingWorkflowRequest = {
    /** The name of the workflow to be deleted. */
    workflowName: string;
  };

  export class DeleteIdMappingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdMappingWorkflowError> = [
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

  export type GetIdMappingWorkflowRequest = {
    /** The name of the workflow. */
    workflowName: string;
  };

  export class GetIdMappingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdMappingWorkflowError> = [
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

  export type ListIdMappingWorkflowsRequest = {
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListIdMappingWorkflowsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdMappingWorkflowsError> = [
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

  export type UpdateIdMappingWorkflowRequest = {
    /** The name of the workflow. */
    workflowName: string;
    body?: IdmappingworkflowsRequestUpdateIdMappingWorkflow;
  };

  export class UpdateIdMappingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdMappingWorkflowError> = [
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
