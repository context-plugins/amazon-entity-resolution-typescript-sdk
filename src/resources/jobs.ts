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
  exceedsLimitExceptionSchema,
  type ExceedsLimitException,
} from "../models/exceeds-limit-exception.js";
import {
  getIdMappingJobOutputSchema,
  type GetIdMappingJobOutput,
} from "../models/get-id-mapping-job-output.js";
import { getMatchingJobOutputSchema, type GetMatchingJobOutput } from "../models/get-matching-job-output.js";
import {
  idmappingworkflowsJobsRequestSchema,
  type IdmappingworkflowsJobsRequest,
} from "../models/idmappingworkflows-jobs-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listIdMappingJobsOutputSchema,
  type ListIdMappingJobsOutput,
} from "../models/list-id-mapping-jobs-output.js";
import {
  listMatchingJobsOutputSchema,
  type ListMatchingJobsOutput,
} from "../models/list-matching-jobs-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startIdMappingJobOutputSchema,
  type StartIdMappingJobOutput,
} from "../models/start-id-mapping-job-output.js";
import {
  startMatchingJobOutputSchema,
  type StartMatchingJobOutput,
} from "../models/start-matching-job-output.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Id Mapping Job
   *
   * @remarks
   * Returns the status, metrics, and errors (if there are any) that are associated with a job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.GetIdMappingJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIdMappingJob(
    request: Jobs.GetIdMappingJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdMappingJobOutput, Jobs.GetIdMappingJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/idmappingworkflows/{workflowName}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workflowName", value: request.workflowName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdMappingJobOutputSchema },
        errorFactory: Jobs.GetIdMappingJobError,
      },
      options,
    );
  }

  /**
   * Get Matching Job
   *
   * @remarks
   * Returns the status, metrics, and errors (if there are any) that are associated with a job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.GetMatchingJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMatchingJob(
    request: Jobs.GetMatchingJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMatchingJobOutput, Jobs.GetMatchingJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workflowName", value: request.workflowName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMatchingJobOutputSchema },
        errorFactory: Jobs.GetMatchingJobError,
      },
      options,
    );
  }

  /**
   * List Id Mapping Jobs
   *
   * @remarks
   * Lists all ID mapping jobs for a given workflow.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListIdMappingJobsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdMappingJobs(
    request: Jobs.ListIdMappingJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIdMappingJobsOutput, Jobs.ListIdMappingJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/idmappingworkflows/{workflowName}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIdMappingJobsOutputSchema },
        errorFactory: Jobs.ListIdMappingJobsError,
      },
      options,
    );
  }

  /**
   * List Matching Jobs
   *
   * @remarks
   * Lists all jobs for a given workflow.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListMatchingJobsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMatchingJobs(
    request: Jobs.ListMatchingJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMatchingJobsOutput, Jobs.ListMatchingJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMatchingJobsOutputSchema },
        errorFactory: Jobs.ListMatchingJobsError,
      },
      options,
    );
  }

  /**
   * Start Id Mapping Job
   *
   * @remarks
   * Starts the IdMappingJob of a workflow. The workflow must have previously been created using the
   * CreateIdMappingWorkflow endpoint.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartIdMappingJobError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startIdMappingJob(
    request: Jobs.StartIdMappingJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartIdMappingJobOutput, Jobs.StartIdMappingJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/idmappingworkflows/{workflowName}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => idmappingworkflowsJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startIdMappingJobOutputSchema },
        errorFactory: Jobs.StartIdMappingJobError,
      },
      options,
    );
  }

  /**
   * Start Matching Job
   *
   * @remarks
   * Starts the MatchingJob of a workflow. The workflow must have previously been created using the
   * CreateMatchingWorkflow endpoint.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartMatchingJobError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMatchingJob(
    request: Jobs.StartMatchingJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartMatchingJobOutput, Jobs.StartMatchingJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startMatchingJobOutputSchema },
        errorFactory: Jobs.StartMatchingJobError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type GetIdMappingJobRequest = {
    /** The name of the workflow. */
    workflowName: string;
    /** The ID of the job. */
    jobId: string;
  };

  export class GetIdMappingJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdMappingJobError> = [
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

  export type GetMatchingJobRequest = {
    /** The name of the workflow. */
    workflowName: string;
    /** The ID of the job. */
    jobId: string;
  };

  export class GetMatchingJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMatchingJobError> = [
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

  export type ListIdMappingJobsRequest = {
    /** The name of the workflow to be retrieved. */
    workflowName: string;
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListIdMappingJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdMappingJobsError> = [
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

  export type ListMatchingJobsRequest = {
    /** The name of the workflow to be retrieved. */
    workflowName: string;
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListMatchingJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMatchingJobsError> = [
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

  export type StartIdMappingJobRequest = {
    /** The name of the ID mapping job to be retrieved. */
    workflowName: string;
    body?: IdmappingworkflowsJobsRequest;
  };

  export class StartIdMappingJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartIdMappingJobError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartMatchingJobRequest = {
    /** The name of the matching job to be retrieved. */
    workflowName: string;
  };

  export class StartMatchingJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMatchingJobError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
