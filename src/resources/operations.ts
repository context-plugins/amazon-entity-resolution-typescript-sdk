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
import {
  batchDeleteUniqueIdOutputSchema,
  type BatchDeleteUniqueIdOutput,
} from "../models/batch-delete-unique-id-output.js";
import {
  generateMatchIdOutputSchema,
  type GenerateMatchIdOutput,
} from "../models/generate-match-id-output.js";
import {
  getProviderServiceOutputSchema,
  type GetProviderServiceOutput,
} from "../models/get-provider-service-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProviderServicesOutputSchema,
  type ListProviderServicesOutput,
} from "../models/list-provider-services-output.js";
import {
  matchingworkflowsGenerateMatchesRequestSchema,
  type MatchingworkflowsGenerateMatchesRequest,
} from "../models/matchingworkflows-generate-matches-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Unique Id
   *
   * @remarks
   * Deletes multiple unique IDs in a matching workflow.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDeleteUniqueIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteUniqueId(
    request: Operations.BatchDeleteUniqueIdRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteUniqueIdOutput, Operations.BatchDeleteUniqueIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}/uniqueids"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [
          { name: "uniqueIds", value: request.uniqueIds, schema: s.array(s.string()) },
          { name: "inputSource", value: request.inputSource, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchDeleteUniqueIdOutputSchema },
        errorFactory: Operations.BatchDeleteUniqueIdError,
      },
      options,
    );
  }

  /**
   * Generate Match Id
   *
   * @remarks
   * Generates or retrieves Match IDs for records using a rule-based matching workflow. When you
   * call this operation, it processes your records against the workflow's matching rules to
   * identify potential matches. For existing records, it retrieves their Match IDs and associated
   * rules. For records without matches, it generates new Match IDs. The operation saves results to
   * Amazon S3. The processing type (processingType) you choose affects both the accuracy and
   * response time of the operation. Additional charges apply for each API call, whether made
   * through the Entity Resolution console or directly via the API. The rule-based matching workflow
   * must exist and be active before calling this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateMatchIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  generateMatchId(
    request: Operations.GenerateMatchIdRequest,
    options?: RequestOptions,
  ): ApiPromise<GenerateMatchIdOutput, Operations.GenerateMatchIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}/generateMatches"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => matchingworkflowsGenerateMatchesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: generateMatchIdOutputSchema },
        errorFactory: Operations.GenerateMatchIdError,
      },
      options,
    );
  }

  /**
   * Get Provider Service
   *
   * @remarks
   * Returns the ProviderService of a given name.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetProviderServiceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProviderService(
    request: Operations.GetProviderServiceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProviderServiceOutput, Operations.GetProviderServiceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/providerservices/{providerName}/{providerServiceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "providerName", value: request.providerName, schema: s.string() },
          { name: "providerServiceName", value: request.providerServiceName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProviderServiceOutputSchema },
        errorFactory: Operations.GetProviderServiceError,
      },
      options,
    );
  }

  /**
   * List Provider Services
   *
   * @remarks
   * Returns a list of all the ProviderServices that are available in this Amazon Web Services
   * Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListProviderServicesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProviderServices(
    request: Operations.ListProviderServicesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProviderServicesOutput, Operations.ListProviderServicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/providerservices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "providerName", value: request.providerName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProviderServicesOutputSchema },
        errorFactory: Operations.ListProviderServicesError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type BatchDeleteUniqueIdRequest = {
    /** The name of the workflow. */
    workflowName: string;
    /** The unique IDs to delete. */
    uniqueIds: string[];
    /** The input source for the batch delete unique ID operation. */
    inputSource?: string;
  };

  export class BatchDeleteUniqueIdError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteUniqueIdError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GenerateMatchIdRequest = {
    /** The name of the rule-based matching workflow. */
    workflowName: string;
    body?: MatchingworkflowsGenerateMatchesRequest;
  };

  export class GenerateMatchIdError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateMatchIdError> = [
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

  export type GetProviderServiceRequest = {
    /** The name of the provider. This name is typically the company name. */
    providerName: string;
    /** The ARN (Amazon Resource Name) of the product that the provider service provides. */
    providerServiceName: string;
  };

  export class GetProviderServiceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProviderServiceError> = [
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

  export type ListProviderServicesRequest = {
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
    /** The name of the provider. This name is typically the company name. */
    providerName?: string;
  };

  export class ListProviderServicesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProviderServicesError> = [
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
}
