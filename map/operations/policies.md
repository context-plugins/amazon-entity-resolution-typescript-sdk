<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policies — operations

Accessor: `client.policies` · Source: `src/resources/policies.ts` · 4 operations · Request and error types: namespace `Policies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addPolicyStatement

- **Signature**: `addPolicyStatement(request: Policies.AddPolicyStatementRequest, options?: RequestOptions): ApiPromise<AddPolicyStatementOutput, Policies.AddPolicyStatementError>`
- **Wire**: `POST /policies/{arn}/{statementId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddPolicyStatementOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Policies.AddPolicyStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.AddPolicyStatementRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |
| `statementId` | `path` | `string` | yes |
| `body` | `body` | `PoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesRequest` | `policiesRequestSchema` | `src/models/policies-request.ts` |
| `AddPolicyStatementOutput` | `addPolicyStatementOutputSchema` | `src/models/add-policy-statement-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePolicyStatement

- **Signature**: `deletePolicyStatement(request: Policies.DeletePolicyStatementRequest, options?: RequestOptions): ApiPromise<DeletePolicyStatementOutput, Policies.DeletePolicyStatementError>`
- **Wire**: `DELETE /policies/{arn}/{statementId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePolicyStatementOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Policies.DeletePolicyStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.DeletePolicyStatementRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |
| `statementId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePolicyStatementOutput` | `deletePolicyStatementOutputSchema` | `src/models/delete-policy-statement-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getPolicy

- **Signature**: `getPolicy(request: Policies.GetPolicyRequest, options?: RequestOptions): ApiPromise<GetPolicyOutput, Policies.GetPolicyError>`
- **Wire**: `GET /policies/{arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Policies.GetPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.GetPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyOutput` | `getPolicyOutputSchema` | `src/models/get-policy-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putPolicy

- **Signature**: `putPolicy(request: Policies.PutPolicyRequest, options?: RequestOptions): ApiPromise<PutPolicyOutput, Policies.PutPolicyError>`
- **Wire**: `PUT /policies/{arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutPolicyOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Policies.PutPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.PutPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `path` | `string` | yes |
| `body` | `body` | `PoliciesRequestPutPolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesRequestPutPolicy` | `policiesRequestPutPolicySchema` | `src/models/policies-request-put-policy.ts` |
| `PutPolicyOutput` | `putPolicyOutputSchema` | `src/models/put-policy-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

