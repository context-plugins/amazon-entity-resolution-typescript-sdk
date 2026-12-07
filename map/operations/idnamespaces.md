<!-- Generated file — do not edit; regenerated with the SDK. -->

# Idnamespaces — operations

Accessor: `client.idnamespaces` · Source: `src/resources/idnamespaces.ts` · 5 operations · Request and error types: namespace `Idnamespaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIdNamespace

- **Signature**: `createIdNamespace(request?: Idnamespaces.CreateIdNamespaceRequest, options?: RequestOptions): ApiPromise<CreateIdNamespaceOutput, Idnamespaces.CreateIdNamespaceError>`
- **Wire**: `POST /idnamespaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIdNamespaceOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idnamespaces.CreateIdNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaces.CreateIdNamespaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdnamespacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdnamespacesRequest` | `idnamespacesRequestSchema` | `src/models/idnamespaces-request.ts` |
| `CreateIdNamespaceOutput` | `createIdNamespaceOutputSchema` | `src/models/create-id-namespace-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExceedsLimitException` | `exceedsLimitExceptionSchema` | `src/models/exceeds-limit-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteIdNamespace

- **Signature**: `deleteIdNamespace(request: Idnamespaces.DeleteIdNamespaceRequest, options?: RequestOptions): ApiPromise<DeleteIdNamespaceOutput, Idnamespaces.DeleteIdNamespaceError>`
- **Wire**: `DELETE /idnamespaces/{idNamespaceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteIdNamespaceOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idnamespaces.DeleteIdNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaces.DeleteIdNamespaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idNamespaceName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteIdNamespaceOutput` | `deleteIdNamespaceOutputSchema` | `src/models/delete-id-namespace-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIdNamespace

- **Signature**: `getIdNamespace(request: Idnamespaces.GetIdNamespaceRequest, options?: RequestOptions): ApiPromise<GetIdNamespaceOutput, Idnamespaces.GetIdNamespaceError>`
- **Wire**: `GET /idnamespaces/{idNamespaceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdNamespaceOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idnamespaces.GetIdNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaces.GetIdNamespaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idNamespaceName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdNamespaceOutput` | `getIdNamespaceOutputSchema` | `src/models/get-id-namespace-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIdNamespaces

- **Signature**: `listIdNamespaces(request?: Idnamespaces.ListIdNamespacesRequest, options?: RequestOptions): ApiPromise<ListIdNamespacesOutput, Idnamespaces.ListIdNamespacesError>`
- **Wire**: `GET /idnamespaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdNamespacesOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idnamespaces.ListIdNamespacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaces.ListIdNamespacesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdNamespacesOutput` | `listIdNamespacesOutputSchema` | `src/models/list-id-namespaces-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIdNamespace

- **Signature**: `updateIdNamespace(request: Idnamespaces.UpdateIdNamespaceRequest, options?: RequestOptions): ApiPromise<UpdateIdNamespaceOutput, Idnamespaces.UpdateIdNamespaceError>`
- **Wire**: `PUT /idnamespaces/{idNamespaceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIdNamespaceOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Idnamespaces.UpdateIdNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaces.UpdateIdNamespaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idNamespaceName` | `path` | `string` | yes |
| `body` | `body` | `IdnamespacesRequestUpdateIdNamespace` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdnamespacesRequestUpdateIdNamespace` | `idnamespacesRequestUpdateIdNamespaceSchema` | `src/models/idnamespaces-request-update-id-namespace.ts` |
| `UpdateIdNamespaceOutput` | `updateIdNamespaceOutputSchema` | `src/models/update-id-namespace-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

