<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 6 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getIdMappingJob

- **Signature**: `getIdMappingJob(request: Jobs.GetIdMappingJobRequest, options?: RequestOptions): ApiPromise<GetIdMappingJobOutput, Jobs.GetIdMappingJobError>`
- **Wire**: `GET /idmappingworkflows/{workflowName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdMappingJobOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Jobs.GetIdMappingJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.GetIdMappingJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdMappingJobOutput` | `getIdMappingJobOutputSchema` | `src/models/get-id-mapping-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMatchingJob

- **Signature**: `getMatchingJob(request: Jobs.GetMatchingJobRequest, options?: RequestOptions): ApiPromise<GetMatchingJobOutput, Jobs.GetMatchingJobError>`
- **Wire**: `GET /matchingworkflows/{workflowName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMatchingJobOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Jobs.GetMatchingJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.GetMatchingJobRequest` (2):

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

### listIdMappingJobs

- **Signature**: `listIdMappingJobs(request: Jobs.ListIdMappingJobsRequest, options?: RequestOptions): ApiPromise<ListIdMappingJobsOutput, Jobs.ListIdMappingJobsError>`
- **Wire**: `GET /idmappingworkflows/{workflowName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdMappingJobsOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Jobs.ListIdMappingJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListIdMappingJobsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdMappingJobsOutput` | `listIdMappingJobsOutputSchema` | `src/models/list-id-mapping-jobs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMatchingJobs

- **Signature**: `listMatchingJobs(request: Jobs.ListMatchingJobsRequest, options?: RequestOptions): ApiPromise<ListMatchingJobsOutput, Jobs.ListMatchingJobsError>`
- **Wire**: `GET /matchingworkflows/{workflowName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMatchingJobsOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Jobs.ListMatchingJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListMatchingJobsRequest` (3):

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

### startIdMappingJob

- **Signature**: `startIdMappingJob(request: Jobs.StartIdMappingJobRequest, options?: RequestOptions): ApiPromise<StartIdMappingJobOutput, Jobs.StartIdMappingJobError>`
- **Wire**: `POST /idmappingworkflows/{workflowName}/jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartIdMappingJobOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Jobs.StartIdMappingJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartIdMappingJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `body` | `body` | `IdmappingworkflowsJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdmappingworkflowsJobsRequest` | `idmappingworkflowsJobsRequestSchema` | `src/models/idmappingworkflows-jobs-request.ts` |
| `StartIdMappingJobOutput` | `startIdMappingJobOutputSchema` | `src/models/start-id-mapping-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExceedsLimitException` | `exceedsLimitExceptionSchema` | `src/models/exceeds-limit-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startMatchingJob

- **Signature**: `startMatchingJob(request: Jobs.StartMatchingJobRequest, options?: RequestOptions): ApiPromise<StartMatchingJobOutput, Jobs.StartMatchingJobError>`
- **Wire**: `POST /matchingworkflows/{workflowName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMatchingJobOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Jobs.StartMatchingJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartMatchingJobRequest` (1):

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

