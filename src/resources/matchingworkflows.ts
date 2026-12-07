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
  createMatchingWorkflowOutputSchema,
  type CreateMatchingWorkflowOutput,
} from "../models/create-matching-workflow-output.js";
import {
  deleteMatchingWorkflowOutputSchema,
  type DeleteMatchingWorkflowOutput,
} from "../models/delete-matching-workflow-output.js";
import {
  exceedsLimitExceptionSchema,
  type ExceedsLimitException,
} from "../models/exceeds-limit-exception.js";
import { getMatchIdOutputSchema, type GetMatchIdOutput } from "../models/get-match-id-output.js";
import { getMatchingJobOutputSchema, type GetMatchingJobOutput } from "../models/get-matching-job-output.js";
import {
  getMatchingWorkflowOutputSchema,
  type GetMatchingWorkflowOutput,
} from "../models/get-matching-workflow-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listMatchingJobsOutputSchema,
  type ListMatchingJobsOutput,
} from "../models/list-matching-jobs-output.js";
import {
  listMatchingWorkflowsOutputSchema,
  type ListMatchingWorkflowsOutput,
} from "../models/list-matching-workflows-output.js";
import {
  matchingworkflowsMatchesRequestSchema,
  type MatchingworkflowsMatchesRequest,
} from "../models/matchingworkflows-matches-request.js";
import {
  matchingworkflowsRequestUpdateMatchingWorkflowSchema,
  type MatchingworkflowsRequestUpdateMatchingWorkflow,
} from "../models/matchingworkflows-request-update-matching-workflow.js";
import {
  matchingworkflowsRequestSchema,
  type MatchingworkflowsRequest,
} from "../models/matchingworkflows-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startMatchingJobOutputSchema,
  type StartMatchingJobOutput,
} from "../models/start-matching-job-output.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateMatchingWorkflowOutputSchema,
  type UpdateMatchingWorkflowOutput,
} from "../models/update-matching-workflow-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Matchingworkflows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Matching Workflow
   *
   * @remarks
   * Creates a matching workflow that defines the configuration for a data processing job. The
   * workflow name must be unique. To modify an existing workflow, use UpdateMatchingWorkflow. For
   * workflows where resolutionType is PROVIDER, incremental processing is not supported.
   *
   * @returns Success
   *
   * @throws {@link Matchingworkflows.CreateMatchingWorkflowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMatchingWorkflow(
    request: Matchingworkflows.CreateMatchingWorkflowRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMatchingWorkflowOutput, Matchingworkflows.CreateMatchingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/matchingworkflows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => matchingworkflowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMatchingWorkflowOutputSchema },
        errorFactory: Matchingworkflows.CreateMatchingWorkflowError,
      },
      options,
    );
  }

  /**
   * Delete Matching Workflow
   *
   * @remarks
   * Deletes the MatchingWorkflow with a given name. This operation returns a
   * ResourceNotFoundException if a workflow with the given name does not exist.
   *
   * @returns Success
   *
   * @throws {@link Matchingworkflows.DeleteMatchingWorkflowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMatchingWorkflow(
    request: Matchingworkflows.DeleteMatchingWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteMatchingWorkflowOutput, Matchingworkflows.DeleteMatchingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteMatchingWorkflowOutputSchema },
        errorFactory: Matchingworkflows.DeleteMatchingWorkflowError,
      },
      options,
    );
  }

  /**
   * Get Match Id
   *
   * @remarks
   * Returns the corresponding Match ID of a customer record if the record has been processed in a
   * rule-based matching workflow. You can call this API as a dry run of an incremental load on the
   * rule-based matching workflow.
   *
   * @returns Success
   *
   * @throws {@link Matchingworkflows.GetMatchIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMatchId(
    request: Matchingworkflows.GetMatchIdRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMatchIdOutput, Matchingworkflows.GetMatchIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}/matches"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => matchingworkflowsMatchesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMatchIdOutputSchema },
        errorFactory: Matchingworkflows.GetMatchIdError,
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
   * @throws {@link Matchingworkflows.GetMatchingJob2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMatchingJob2(
    request: Matchingworkflows.GetMatchingJob2Request,
    options?: RequestOptions,
  ): ApiPromise<GetMatchingJobOutput, Matchingworkflows.GetMatchingJob2Error> {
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
        errorFactory: Matchingworkflows.GetMatchingJob2Error,
      },
      options,
    );
  }

  /**
   * Get Matching Workflow
   *
   * @remarks
   * Returns the MatchingWorkflow with a given name, if it exists.
   *
   * @returns Success
   *
   * @throws {@link Matchingworkflows.GetMatchingWorkflowError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMatchingWorkflow(
    request: Matchingworkflows.GetMatchingWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMatchingWorkflowOutput, Matchingworkflows.GetMatchingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMatchingWorkflowOutputSchema },
        errorFactory: Matchingworkflows.GetMatchingWorkflowError,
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
   * @throws {@link Matchingworkflows.ListMatchingJobs2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMatchingJobs2(
    request: Matchingworkflows.ListMatchingJobs2Request,
    options?: RequestOptions,
  ): ApiPromise<ListMatchingJobsOutput, Matchingworkflows.ListMatchingJobs2Error> {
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
        errorFactory: Matchingworkflows.ListMatchingJobs2Error,
      },
      options,
    );
  }

  /**
   * List Matching Workflows
   *
   * @remarks
   * Returns a list of all the MatchingWorkflows that have been created for an Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link Matchingworkflows.ListMatchingWorkflowsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMatchingWorkflows(
    request: Matchingworkflows.ListMatchingWorkflowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMatchingWorkflowsOutput, Matchingworkflows.ListMatchingWorkflowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/matchingworkflows"),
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
        success: { kind: "json", schema: listMatchingWorkflowsOutputSchema },
        errorFactory: Matchingworkflows.ListMatchingWorkflowsError,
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
   * @throws {@link Matchingworkflows.StartMatchingJob2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMatchingJob2(
    request: Matchingworkflows.StartMatchingJob2Request,
    options?: RequestOptions,
  ): ApiPromise<StartMatchingJobOutput, Matchingworkflows.StartMatchingJob2Error> {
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
        errorFactory: Matchingworkflows.StartMatchingJob2Error,
      },
      options,
    );
  }

  /**
   * Update Matching Workflow
   *
   * @remarks
   * Updates an existing matching workflow. The workflow must already exist for this operation to
   * succeed. For workflows where resolutionType is PROVIDER, incremental processing is not
   * supported.
   *
   * @returns Success
   *
   * @throws {@link Matchingworkflows.UpdateMatchingWorkflowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMatchingWorkflow(
    request: Matchingworkflows.UpdateMatchingWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMatchingWorkflowOutput, Matchingworkflows.UpdateMatchingWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/matchingworkflows/{workflowName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowName", value: request.workflowName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => matchingworkflowsRequestUpdateMatchingWorkflowSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMatchingWorkflowOutputSchema },
        errorFactory: Matchingworkflows.UpdateMatchingWorkflowError,
      },
      options,
    );
  }
}

export namespace Matchingworkflows {
  export type CreateMatchingWorkflowRequest = {
    body?: MatchingworkflowsRequest;
  };

  export class CreateMatchingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMatchingWorkflowError> = [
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

  export type DeleteMatchingWorkflowRequest = {
    /** The name of the workflow to be retrieved. */
    workflowName: string;
  };

  export class DeleteMatchingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMatchingWorkflowError> = [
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

  export type GetMatchIdRequest = {
    /** The name of the workflow. */
    workflowName: string;
    body?: MatchingworkflowsMatchesRequest;
  };

  export class GetMatchIdError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMatchIdError> = [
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

  export type GetMatchingJob2Request = {
    /** The name of the workflow. */
    workflowName: string;
    /** The ID of the job. */
    jobId: string;
  };

  export class GetMatchingJob2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMatchingJob2Error> = [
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

  export type GetMatchingWorkflowRequest = {
    /** The name of the workflow. */
    workflowName: string;
  };

  export class GetMatchingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMatchingWorkflowError> = [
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

  export type ListMatchingJobs2Request = {
    /** The name of the workflow to be retrieved. */
    workflowName: string;
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListMatchingJobs2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMatchingJobs2Error> = [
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

  export type ListMatchingWorkflowsRequest = {
    /** The pagination token from the previous API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListMatchingWorkflowsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMatchingWorkflowsError> = [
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

  export type StartMatchingJob2Request = {
    /** The name of the matching job to be retrieved. */
    workflowName: string;
  };

  export class StartMatchingJob2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"exceedsLimitException", ExceedsLimitException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMatchingJob2Error> = [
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

  export type UpdateMatchingWorkflowRequest = {
    /** The name of the workflow to be retrieved. */
    workflowName: string;
    body?: MatchingworkflowsRequestUpdateMatchingWorkflow;
  };

  export class UpdateMatchingWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMatchingWorkflowError> = [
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
