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
  addPolicyStatementOutputSchema,
  type AddPolicyStatementOutput,
} from "../models/add-policy-statement-output.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deletePolicyStatementOutputSchema,
  type DeletePolicyStatementOutput,
} from "../models/delete-policy-statement-output.js";
import { getPolicyOutputSchema, type GetPolicyOutput } from "../models/get-policy-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  policiesRequestPutPolicySchema,
  type PoliciesRequestPutPolicy,
} from "../models/policies-request-put-policy.js";
import { policiesRequestSchema, type PoliciesRequest } from "../models/policies-request.js";
import { putPolicyOutputSchema, type PutPolicyOutput } from "../models/put-policy-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Policies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Policy Statement
   *
   * @remarks
   * Adds a policy statement object. To retrieve a list of existing policy statements, use the
   * GetPolicy API.
   *
   * @returns Success
   *
   * @throws {@link Policies.AddPolicyStatementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addPolicyStatement(
    request: Policies.AddPolicyStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<AddPolicyStatementOutput, Policies.AddPolicyStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies/{arn}/{statementId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "arn", value: request.arn, schema: s.string() },
          { name: "statementId", value: request.statementId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => policiesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: addPolicyStatementOutputSchema },
        errorFactory: Policies.AddPolicyStatementError,
      },
      options,
    );
  }

  /**
   * Delete Policy Statement
   *
   * @remarks
   * Deletes the policy statement.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyStatementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePolicyStatement(
    request: Policies.DeletePolicyStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePolicyStatementOutput, Policies.DeletePolicyStatementError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{arn}/{statementId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "arn", value: request.arn, schema: s.string() },
          { name: "statementId", value: request.statementId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePolicyStatementOutputSchema },
        errorFactory: Policies.DeletePolicyStatementError,
      },
      options,
    );
  }

  /**
   * Get Policy
   *
   * @remarks
   * Returns the resource-based policy.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPolicy(
    request: Policies.GetPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyOutput, Policies.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyOutputSchema },
        errorFactory: Policies.GetPolicyError,
      },
      options,
    );
  }

  /**
   * Put Policy
   *
   * @remarks
   * Updates the resource-based policy.
   *
   * @returns Success
   *
   * @throws {@link Policies.PutPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEntityResolutionError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPolicy(
    request: Policies.PutPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PutPolicyOutput, Policies.PutPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/policies/{arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policiesRequestPutPolicySchema)),
        },
      },
      {
        success: { kind: "json", schema: putPolicyOutputSchema },
        errorFactory: Policies.PutPolicyError,
      },
      options,
    );
  }
}

export namespace Policies {
  export type AddPolicyStatementRequest = {
    /** The Amazon Resource Name (ARN) of the resource that will be accessed by the principal. */
    arn: string;
    /** A statement identifier that differentiates the statement from others in the same policy. */
    statementId: string;
    body?: PoliciesRequest;
  };

  export class AddPolicyStatementError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddPolicyStatementError> = [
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

  export type DeletePolicyStatementRequest = {
    /** The ARN of the resource for which the policy need to be deleted. */
    arn: string;
    /** A statement identifier that differentiates the statement from others in the same policy. */
    statementId: string;
  };

  export class DeletePolicyStatementError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyStatementError> = [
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

  export type GetPolicyRequest = {
    /** The Amazon Resource Name (ARN) of the resource for which the policy need to be returned. */
    arn: string;
  };

  export class GetPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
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

  export type PutPolicyRequest = {
    /** The Amazon Resource Name (ARN) of the resource for which the policy needs to be updated. */
    arn: string;
    body?: PoliciesRequestPutPolicy;
  };

  export class PutPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutPolicyError> = [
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
