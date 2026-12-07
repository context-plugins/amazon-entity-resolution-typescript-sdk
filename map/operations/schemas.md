<!-- Generated file — do not edit; regenerated with the SDK. -->

# Schemas — operations

Accessor: `client.schemas` · Source: `src/resources/schemas.ts` · 5 operations · Request and error types: namespace `Schemas`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-entity-resolution`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSchemaMapping

- **Signature**: `createSchemaMapping(request?: Schemas.CreateSchemaMappingRequest, options?: RequestOptions): ApiPromise<CreateSchemaMappingOutput, Schemas.CreateSchemaMappingError>`
- **Wire**: `POST /schemas`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSchemaMappingOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Schemas.CreateSchemaMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"exceedsLimitException"` [402] `ExceedsLimitException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schemas.CreateSchemaMappingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SchemasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchemasRequest` | `schemasRequestSchema` | `src/models/schemas-request.ts` |
| `CreateSchemaMappingOutput` | `createSchemaMappingOutputSchema` | `src/models/create-schema-mapping-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExceedsLimitException` | `exceedsLimitExceptionSchema` | `src/models/exceeds-limit-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteSchemaMapping

- **Signature**: `deleteSchemaMapping(request: Schemas.DeleteSchemaMappingRequest, options?: RequestOptions): ApiPromise<DeleteSchemaMappingOutput, Schemas.DeleteSchemaMappingError>`
- **Wire**: `DELETE /schemas/{schemaName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSchemaMappingOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Schemas.DeleteSchemaMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schemas.DeleteSchemaMappingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSchemaMappingOutput` | `deleteSchemaMappingOutputSchema` | `src/models/delete-schema-mapping-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSchemaMapping

- **Signature**: `getSchemaMapping(request: Schemas.GetSchemaMappingRequest, options?: RequestOptions): ApiPromise<GetSchemaMappingOutput, Schemas.GetSchemaMappingError>`
- **Wire**: `GET /schemas/{schemaName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSchemaMappingOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Schemas.GetSchemaMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schemas.GetSchemaMappingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSchemaMappingOutput` | `getSchemaMappingOutputSchema` | `src/models/get-schema-mapping-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSchemaMappings

- **Signature**: `listSchemaMappings(request?: Schemas.ListSchemaMappingsRequest, options?: RequestOptions): ApiPromise<ListSchemaMappingsOutput, Schemas.ListSchemaMappingsError>`
- **Wire**: `GET /schemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSchemaMappingsOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Schemas.ListSchemaMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schemas.ListSchemaMappingsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSchemaMappingsOutput` | `listSchemaMappingsOutputSchema` | `src/models/list-schema-mappings-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSchemaMapping

- **Signature**: `updateSchemaMapping(request: Schemas.UpdateSchemaMappingRequest, options?: RequestOptions): ApiPromise<UpdateSchemaMappingOutput, Schemas.UpdateSchemaMappingError>`
- **Wire**: `PUT /schemas/{schemaName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSchemaMappingOutput`
- **Error**: `AmazonEntityResolutionError` with `kind: "api"`, an instance of `Schemas.UpdateSchemaMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schemas.UpdateSchemaMappingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaName` | `path` | `string` | yes |
| `body` | `body` | `SchemasRequestUpdateSchemaMapping` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchemasRequestUpdateSchemaMapping` | `schemasRequestUpdateSchemaMappingSchema` | `src/models/schemas-request-update-schema-mapping.ts` |
| `UpdateSchemaMappingOutput` | `updateSchemaMappingOutputSchema` | `src/models/update-schema-mapping-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

