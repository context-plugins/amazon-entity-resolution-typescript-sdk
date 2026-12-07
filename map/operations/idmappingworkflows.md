<!-- Generated file — do not edit; regenerated with the SDK. -->

# Idmappingworkflows — operations

Accessor: `client.idmappingworkflows` · Source: `src/resources/idmappingworkflows.ts` · 5 operations · Request and error types: namespace `Idmappingworkflows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIdMappingWorkflow

- **Signature**: `createIdMappingWorkflow(request?: Idmappingworkflows.CreateIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise<CreateIdMappingWorkflowOutput, Idmappingworkflows.CreateIdMappingWorkflowError>`
- **Wire**: `POST /idmappingworkflows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIdMappingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idmappingworkflows.CreateIdMappingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingworkflows.CreateIdMappingWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdmappingworkflowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdmappingworkflowsRequest` | `idmappingworkflowsRequestSchema` | `src/models/idmappingworkflows-request.ts` |
| `CreateIdMappingWorkflowOutput` | `createIdMappingWorkflowOutputSchema` | `src/models/create-id-mapping-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExceedsLimitException` | `exceedsLimitExceptionSchema` | `src/models/exceeds-limit-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteIdMappingWorkflow

- **Signature**: `deleteIdMappingWorkflow(request: Idmappingworkflows.DeleteIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise<DeleteIdMappingWorkflowOutput, Idmappingworkflows.DeleteIdMappingWorkflowError>`
- **Wire**: `DELETE /idmappingworkflows/{workflowName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteIdMappingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idmappingworkflows.DeleteIdMappingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingworkflows.DeleteIdMappingWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteIdMappingWorkflowOutput` | `deleteIdMappingWorkflowOutputSchema` | `src/models/delete-id-mapping-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getIdMappingWorkflow

- **Signature**: `getIdMappingWorkflow(request: Idmappingworkflows.GetIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise<GetIdMappingWorkflowOutput, Idmappingworkflows.GetIdMappingWorkflowError>`
- **Wire**: `GET /idmappingworkflows/{workflowName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdMappingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idmappingworkflows.GetIdMappingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingworkflows.GetIdMappingWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdMappingWorkflowOutput` | `getIdMappingWorkflowOutputSchema` | `src/models/get-id-mapping-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIdMappingWorkflows

- **Signature**: `listIdMappingWorkflows(request?: Idmappingworkflows.ListIdMappingWorkflowsRequest, options?: RequestOptions): ApiPromise<ListIdMappingWorkflowsOutput, Idmappingworkflows.ListIdMappingWorkflowsError>`
- **Wire**: `GET /idmappingworkflows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdMappingWorkflowsOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idmappingworkflows.ListIdMappingWorkflowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingworkflows.ListIdMappingWorkflowsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdMappingWorkflowsOutput` | `listIdMappingWorkflowsOutputSchema` | `src/models/list-id-mapping-workflows-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIdMappingWorkflow

- **Signature**: `updateIdMappingWorkflow(request: Idmappingworkflows.UpdateIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise<UpdateIdMappingWorkflowOutput, Idmappingworkflows.UpdateIdMappingWorkflowError>`
- **Wire**: `PUT /idmappingworkflows/{workflowName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIdMappingWorkflowOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idmappingworkflows.UpdateIdMappingWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingworkflows.UpdateIdMappingWorkflowRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `body` | `body` | `IdmappingworkflowsRequestUpdateIdMappingWorkflow` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdmappingworkflowsRequestUpdateIdMappingWorkflow` | `idmappingworkflowsRequestUpdateIdMappingWorkflowSchema` | `src/models/idmappingworkflows-request-update-id-mapping-workflow.ts` |
| `UpdateIdMappingWorkflowOutput` | `updateIdMappingWorkflowOutputSchema` | `src/models/update-id-mapping-workflow-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

