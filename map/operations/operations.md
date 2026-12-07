<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 4 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteUniqueId

- **Signature**: `batchDeleteUniqueId(request: Operations.BatchDeleteUniqueIdRequest, options?: RequestOptions): ApiPromise<BatchDeleteUniqueIdOutput, Operations.BatchDeleteUniqueIdError>`
- **Wire**: `DELETE /matchingworkflows/{workflowName}/uniqueids`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteUniqueIdOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Operations.BatchDeleteUniqueIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDeleteUniqueIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `uniqueIds` | `header` | `string[]` | yes |
| `inputSource` | `header` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchDeleteUniqueIdOutput` | `batchDeleteUniqueIdOutputSchema` | `src/models/batch-delete-unique-id-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### generateMatchId

- **Signature**: `generateMatchId(request: Operations.GenerateMatchIdRequest, options?: RequestOptions): ApiPromise<GenerateMatchIdOutput, Operations.GenerateMatchIdError>`
- **Wire**: `POST /matchingworkflows/{workflowName}/generateMatches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateMatchIdOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Operations.GenerateMatchIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateMatchIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowName` | `path` | `string` | yes |
| `body` | `body` | `MatchingworkflowsGenerateMatchesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchingworkflowsGenerateMatchesRequest` | `matchingworkflowsGenerateMatchesRequestSchema` | `src/models/matchingworkflows-generate-matches-request.ts` |
| `GenerateMatchIdOutput` | `generateMatchIdOutputSchema` | `src/models/generate-match-id-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getProviderService

- **Signature**: `getProviderService(request: Operations.GetProviderServiceRequest, options?: RequestOptions): ApiPromise<GetProviderServiceOutput, Operations.GetProviderServiceError>`
- **Wire**: `GET /providerservices/{providerName}/{providerServiceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProviderServiceOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Operations.GetProviderServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetProviderServiceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `providerName` | `path` | `string` | yes |
| `providerServiceName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProviderServiceOutput` | `getProviderServiceOutputSchema` | `src/models/get-provider-service-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProviderServices

- **Signature**: `listProviderServices(request?: Operations.ListProviderServicesRequest, options?: RequestOptions): ApiPromise<ListProviderServicesOutput, Operations.ListProviderServicesError>`
- **Wire**: `GET /providerservices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProviderServicesOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Operations.ListProviderServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListProviderServicesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `providerName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProviderServicesOutput` | `listProviderServicesOutputSchema` | `src/models/list-provider-services-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

