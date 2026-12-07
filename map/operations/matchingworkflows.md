<!-- Generated file — do not edit; regenerated with the SDK. -->

# Matchingworkflows — operations

Accessor: `client.matchingworkflows` · Source: `src/resources/matchingworkflows.ts` · 9 operations · Request and error types: namespace `Matchingworkflows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMatchingWorkflow

- **Signature**: `createMatchingWorkflow(request?: Matchingworkflows.CreateMatchingWorkflowRequest, options?: RequestOptions): ApiPromise<CreateMatchingWorkflowOutput, Matchingworkflows.CreateMatchingWorkflowError>`
- **Wire**: `POST /matchingworkflows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMatchingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.CreateMatchingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.CreateMatchingWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MatchingworkflowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchingworkflowsRequest` | `matchingworkflowsRequestSchema` | `src/models/matchingworkflows-request.ts` |
| `CreateMatchingWorkflowOutput` | `createMatchingWorkflowOutputSchema` | `src/models/create-matching-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExceedsLimitException` | `exceedsLimitExceptionSchema` | `src/models/exceeds-limit-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteMatchingWorkflow

- **Signature**: `deleteMatchingWorkflow(request: Matchingworkflows.DeleteMatchingWorkflowRequest, options?: RequestOptions): ApiPromise<DeleteMatchingWorkflowOutput, Matchingworkflows.DeleteMatchingWorkflowError>`
- **Wire**: `DELETE /matchingworkflows/{workflowName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMatchingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.DeleteMatchingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.DeleteMatchingWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteMatchingWorkflowOutput` | `deleteMatchingWorkflowOutputSchema` | `src/models/delete-matching-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getMatchId

- **Signature**: `getMatchId(request: Matchingworkflows.GetMatchIdRequest, options?: RequestOptions): ApiPromise<GetMatchIdOutput, Matchingworkflows.GetMatchIdError>`
- **Wire**: `POST /matchingworkflows/{workflowName}/matches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMatchIdOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.GetMatchIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.GetMatchIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `body` | `body` | `MatchingworkflowsMatchesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchingworkflowsMatchesRequest` | `matchingworkflowsMatchesRequestSchema` | `src/models/matchingworkflows-matches-request.ts` |
| `GetMatchIdOutput` | `getMatchIdOutputSchema` | `src/models/get-match-id-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMatchingJob2

- **Signature**: `getMatchingJob2(request: Matchingworkflows.GetMatchingJob2Request, options?: RequestOptions): ApiPromise<GetMatchingJobOutput, Matchingworkflows.GetMatchingJob2Error>`
- **Wire**: `GET /matchingworkflows/{workflowName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMatchingJobOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.GetMatchingJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.GetMatchingJob2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMatchingJobOutput` | `getMatchingJobOutputSchema` | `src/models/get-matching-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMatchingWorkflow

- **Signature**: `getMatchingWorkflow(request: Matchingworkflows.GetMatchingWorkflowRequest, options?: RequestOptions): ApiPromise<GetMatchingWorkflowOutput, Matchingworkflows.GetMatchingWorkflowError>`
- **Wire**: `GET /matchingworkflows/{workflowName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMatchingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.GetMatchingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.GetMatchingWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMatchingWorkflowOutput` | `getMatchingWorkflowOutputSchema` | `src/models/get-matching-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMatchingJobs2

- **Signature**: `listMatchingJobs2(request: Matchingworkflows.ListMatchingJobs2Request, options?: RequestOptions): ApiPromise<ListMatchingJobsOutput, Matchingworkflows.ListMatchingJobs2Error>`
- **Wire**: `GET /matchingworkflows/{workflowName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMatchingJobsOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.ListMatchingJobs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.ListMatchingJobs2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMatchingJobsOutput` | `listMatchingJobsOutputSchema` | `src/models/list-matching-jobs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMatchingWorkflows

- **Signature**: `listMatchingWorkflows(request?: Matchingworkflows.ListMatchingWorkflowsRequest, options?: RequestOptions): ApiPromise<ListMatchingWorkflowsOutput, Matchingworkflows.ListMatchingWorkflowsError>`
- **Wire**: `GET /matchingworkflows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMatchingWorkflowsOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.ListMatchingWorkflowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.ListMatchingWorkflowsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMatchingWorkflowsOutput` | `listMatchingWorkflowsOutputSchema` | `src/models/list-matching-workflows-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startMatchingJob2

- **Signature**: `startMatchingJob2(request: Matchingworkflows.StartMatchingJob2Request, options?: RequestOptions): ApiPromise<StartMatchingJobOutput, Matchingworkflows.StartMatchingJob2Error>`
- **Wire**: `POST /matchingworkflows/{workflowName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMatchingJobOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.StartMatchingJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.StartMatchingJob2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartMatchingJobOutput` | `startMatchingJobOutputSchema` | `src/models/start-matching-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExceedsLimitException` | `exceedsLimitExceptionSchema` | `src/models/exceeds-limit-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateMatchingWorkflow

- **Signature**: `updateMatchingWorkflow(request: Matchingworkflows.UpdateMatchingWorkflowRequest, options?: RequestOptions): ApiPromise<UpdateMatchingWorkflowOutput, Matchingworkflows.UpdateMatchingWorkflowError>`
- **Wire**: `PUT /matchingworkflows/{workflowName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMatchingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Matchingworkflows.UpdateMatchingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Matchingworkflows.UpdateMatchingWorkflowRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `body` | `body` | `MatchingworkflowsRequestUpdateMatchingWorkflow` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchingworkflowsRequestUpdateMatchingWorkflow` | `matchingworkflowsRequestUpdateMatchingWorkflowSchema` | `src/models/matchingworkflows-request-update-matching-workflow.ts` |
| `UpdateMatchingWorkflowOutput` | `updateMatchingWorkflowOutputSchema` | `src/models/update-matching-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

