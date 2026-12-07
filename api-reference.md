# Reference

> Source: [AmazonEntityResolutionClient](src/client.ts)

## Idmappingworkflows

> Source: [Idmappingworkflows](src/resources/idmappingworkflows.ts)

<details>
<summary><code>createIdMappingWorkflow(request?: Idmappingworkflows.CreateIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;CreateIdMappingWorkflowOutput, Idmappingworkflows.CreateIdMappingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IdMappingWorkflow object which stores the configuration of the data processing job to be run. Each IdMappingWorkflow must have a unique workflow name. To modify an existing workflow, use the UpdateIdMappingWorkflow API. Incremental processing is not supported for ID mapping workflows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingworkflows.createIdMappingWorkflow();
  // TODO: Handle 'response' of type CreateIdMappingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingworkflows.CreateIdMappingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingworkflows.createIdMappingWorkflow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIdMappingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[IdmappingworkflowsRequest](src/models/idmappingworkflows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingworkflows.createIdMappingWorkflow(request)`

- **OnSuccess**: <code>[CreateIdMappingWorkflowOutput](src/models/create-id-mapping-workflow-output.ts)</code>
- **OnError**: throws <code>[Idmappingworkflows.CreateIdMappingWorkflowError](src/resources/idmappingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingworkflows.createIdMappingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIdMappingWorkflowOutput, Idmappingworkflows.CreateIdMappingWorkflowError&gt;</code>, with `result.value` of type <code>[CreateIdMappingWorkflowOutput](src/models/create-id-mapping-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdMappingWorkflow(request: Idmappingworkflows.DeleteIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;DeleteIdMappingWorkflowOutput, Idmappingworkflows.DeleteIdMappingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the IdMappingWorkflow with a given name. This operation returns a ResourceNotFoundException if a workflow with the given name does not exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingworkflows.deleteIdMappingWorkflow({
    workflowName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteIdMappingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingworkflows.DeleteIdMappingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingworkflows
  .deleteIdMappingWorkflow({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteIdMappingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingworkflows.deleteIdMappingWorkflow(request)`

- **OnSuccess**: <code>[DeleteIdMappingWorkflowOutput](src/models/delete-id-mapping-workflow-output.ts)</code>
- **OnError**: throws <code>[Idmappingworkflows.DeleteIdMappingWorkflowError](src/resources/idmappingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingworkflows.deleteIdMappingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteIdMappingWorkflowOutput, Idmappingworkflows.DeleteIdMappingWorkflowError&gt;</code>, with `result.value` of type <code>[DeleteIdMappingWorkflowOutput](src/models/delete-id-mapping-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdMappingWorkflow(request: Idmappingworkflows.GetIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;GetIdMappingWorkflowOutput, Idmappingworkflows.GetIdMappingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the IdMappingWorkflow with a given name, if it exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingworkflows.getIdMappingWorkflow({
    workflowName: "some example string",
  });
  // TODO: Handle 'response' of type GetIdMappingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingworkflows.GetIdMappingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingworkflows
  .getIdMappingWorkflow({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIdMappingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingworkflows.getIdMappingWorkflow(request)`

- **OnSuccess**: <code>[GetIdMappingWorkflowOutput](src/models/get-id-mapping-workflow-output.ts)</code>
- **OnError**: throws <code>[Idmappingworkflows.GetIdMappingWorkflowError](src/resources/idmappingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingworkflows.getIdMappingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIdMappingWorkflowOutput, Idmappingworkflows.GetIdMappingWorkflowError&gt;</code>, with `result.value` of type <code>[GetIdMappingWorkflowOutput](src/models/get-id-mapping-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdMappingWorkflows(request?: Idmappingworkflows.ListIdMappingWorkflowsRequest, options?: RequestOptions): ApiPromise&lt;ListIdMappingWorkflowsOutput, Idmappingworkflows.ListIdMappingWorkflowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all the IdMappingWorkflows that have been created for an Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingworkflows.listIdMappingWorkflows();
  // TODO: Handle 'response' of type ListIdMappingWorkflowsOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingworkflows.ListIdMappingWorkflowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingworkflows.listIdMappingWorkflows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdMappingWorkflowsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingworkflows.listIdMappingWorkflows(request)`

- **OnSuccess**: <code>[ListIdMappingWorkflowsOutput](src/models/list-id-mapping-workflows-output.ts)</code>
- **OnError**: throws <code>[Idmappingworkflows.ListIdMappingWorkflowsError](src/resources/idmappingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingworkflows.listIdMappingWorkflows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdMappingWorkflowsOutput, Idmappingworkflows.ListIdMappingWorkflowsError&gt;</code>, with `result.value` of type <code>[ListIdMappingWorkflowsOutput](src/models/list-id-mapping-workflows-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdMappingWorkflow(request: Idmappingworkflows.UpdateIdMappingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;UpdateIdMappingWorkflowOutput, Idmappingworkflows.UpdateIdMappingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing IdMappingWorkflow. This method is identical to CreateIdMappingWorkflow, except it uses an HTTP PUT request instead of a POST request, and the IdMappingWorkflow must already exist for the method to succeed. Incremental processing is not supported for ID mapping workflows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingworkflows.updateIdMappingWorkflow({
    workflowName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIdMappingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingworkflows.UpdateIdMappingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingworkflows
  .updateIdMappingWorkflow({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIdMappingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |
| <code>body?</code> | <code>[IdmappingworkflowsRequestUpdateIdMappingWorkflow](src/models/idmappingworkflows-request-update-id-mapping-workflow.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingworkflows.updateIdMappingWorkflow(request)`

- **OnSuccess**: <code>[UpdateIdMappingWorkflowOutput](src/models/update-id-mapping-workflow-output.ts)</code>
- **OnError**: throws <code>[Idmappingworkflows.UpdateIdMappingWorkflowError](src/resources/idmappingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingworkflows.updateIdMappingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIdMappingWorkflowOutput, Idmappingworkflows.UpdateIdMappingWorkflowError&gt;</code>, with `result.value` of type <code>[UpdateIdMappingWorkflowOutput](src/models/update-id-mapping-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Idnamespaces

> Source: [Idnamespaces](src/resources/idnamespaces.ts)

<details>
<summary><code>createIdNamespace(request?: Idnamespaces.CreateIdNamespaceRequest, options?: RequestOptions): ApiPromise&lt;CreateIdNamespaceOutput, Idnamespaces.CreateIdNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an ID namespace object which will help customers provide metadata explaining their dataset and how to use it. Each ID namespace must have a unique name. To modify an existing ID namespace, use the UpdateIdNamespace API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaces.createIdNamespace();
  // TODO: Handle 'response' of type CreateIdNamespaceOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaces.CreateIdNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaces.createIdNamespace().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIdNamespaceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[IdnamespacesRequest](src/models/idnamespaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaces.createIdNamespace(request)`

- **OnSuccess**: <code>[CreateIdNamespaceOutput](src/models/create-id-namespace-output.ts)</code>
- **OnError**: throws <code>[Idnamespaces.CreateIdNamespaceError](src/resources/idnamespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaces.createIdNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIdNamespaceOutput, Idnamespaces.CreateIdNamespaceError&gt;</code>, with `result.value` of type <code>[CreateIdNamespaceOutput](src/models/create-id-namespace-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdNamespace(request: Idnamespaces.DeleteIdNamespaceRequest, options?: RequestOptions): ApiPromise&lt;DeleteIdNamespaceOutput, Idnamespaces.DeleteIdNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the IdNamespace with a given name. This operation returns a ResourceNotFoundException if an ID namespace with the given name does not exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaces.deleteIdNamespace({ idNamespaceName: "some example string" });
  // TODO: Handle 'response' of type DeleteIdNamespaceOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaces.DeleteIdNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaces
  .deleteIdNamespace({ idNamespaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteIdNamespaceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idNamespaceName</code> | <code>string</code> | The name of the ID namespace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaces.deleteIdNamespace(request)`

- **OnSuccess**: <code>[DeleteIdNamespaceOutput](src/models/delete-id-namespace-output.ts)</code>
- **OnError**: throws <code>[Idnamespaces.DeleteIdNamespaceError](src/resources/idnamespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaces.deleteIdNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteIdNamespaceOutput, Idnamespaces.DeleteIdNamespaceError&gt;</code>, with `result.value` of type <code>[DeleteIdNamespaceOutput](src/models/delete-id-namespace-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdNamespace(request: Idnamespaces.GetIdNamespaceRequest, options?: RequestOptions): ApiPromise&lt;GetIdNamespaceOutput, Idnamespaces.GetIdNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the IdNamespace with a given name, if it exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaces.getIdNamespace({ idNamespaceName: "some example string" });
  // TODO: Handle 'response' of type GetIdNamespaceOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaces.GetIdNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaces
  .getIdNamespace({ idNamespaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIdNamespaceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idNamespaceName</code> | <code>string</code> | The name of the ID namespace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaces.getIdNamespace(request)`

- **OnSuccess**: <code>[GetIdNamespaceOutput](src/models/get-id-namespace-output.ts)</code>
- **OnError**: throws <code>[Idnamespaces.GetIdNamespaceError](src/resources/idnamespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaces.getIdNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIdNamespaceOutput, Idnamespaces.GetIdNamespaceError&gt;</code>, with `result.value` of type <code>[GetIdNamespaceOutput](src/models/get-id-namespace-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdNamespaces(request?: Idnamespaces.ListIdNamespacesRequest, options?: RequestOptions): ApiPromise&lt;ListIdNamespacesOutput, Idnamespaces.ListIdNamespacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all ID namespaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaces.listIdNamespaces();
  // TODO: Handle 'response' of type ListIdNamespacesOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaces.ListIdNamespacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaces.listIdNamespaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdNamespacesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of IdNamespace objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaces.listIdNamespaces(request)`

- **OnSuccess**: <code>[ListIdNamespacesOutput](src/models/list-id-namespaces-output.ts)</code>
- **OnError**: throws <code>[Idnamespaces.ListIdNamespacesError](src/resources/idnamespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaces.listIdNamespaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdNamespacesOutput, Idnamespaces.ListIdNamespacesError&gt;</code>, with `result.value` of type <code>[ListIdNamespacesOutput](src/models/list-id-namespaces-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdNamespace(request: Idnamespaces.UpdateIdNamespaceRequest, options?: RequestOptions): ApiPromise&lt;UpdateIdNamespaceOutput, Idnamespaces.UpdateIdNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing ID namespace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaces.updateIdNamespace({ idNamespaceName: "some example string" });
  // TODO: Handle 'response' of type UpdateIdNamespaceOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaces.UpdateIdNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaces
  .updateIdNamespace({ idNamespaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIdNamespaceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idNamespaceName</code> | <code>string</code> | The name of the ID namespace. |
| <code>body?</code> | <code>[IdnamespacesRequestUpdateIdNamespace](src/models/idnamespaces-request-update-id-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaces.updateIdNamespace(request)`

- **OnSuccess**: <code>[UpdateIdNamespaceOutput](src/models/update-id-namespace-output.ts)</code>
- **OnError**: throws <code>[Idnamespaces.UpdateIdNamespaceError](src/resources/idnamespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaces.updateIdNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIdNamespaceOutput, Idnamespaces.UpdateIdNamespaceError&gt;</code>, with `result.value` of type <code>[UpdateIdNamespaceOutput](src/models/update-id-namespace-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>getIdMappingJob(request: Jobs.GetIdMappingJobRequest, options?: RequestOptions): ApiPromise&lt;GetIdMappingJobOutput, Jobs.GetIdMappingJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status, metrics, and errors (if there are any) that are associated with a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getIdMappingJob({
    workflowName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type GetIdMappingJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetIdMappingJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .getIdMappingJob({ workflowName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIdMappingJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |
| <code>jobId</code> | <code>string</code> | The ID of the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getIdMappingJob(request)`

- **OnSuccess**: <code>[GetIdMappingJobOutput](src/models/get-id-mapping-job-output.ts)</code>
- **OnError**: throws <code>[Jobs.GetIdMappingJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getIdMappingJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIdMappingJobOutput, Jobs.GetIdMappingJobError&gt;</code>, with `result.value` of type <code>[GetIdMappingJobOutput](src/models/get-id-mapping-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMatchingJob(request: Jobs.GetMatchingJobRequest, options?: RequestOptions): ApiPromise&lt;GetMatchingJobOutput, Jobs.GetMatchingJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status, metrics, and errors (if there are any) that are associated with a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getMatchingJob({
    workflowName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type GetMatchingJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetMatchingJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .getMatchingJob({ workflowName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMatchingJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |
| <code>jobId</code> | <code>string</code> | The ID of the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getMatchingJob(request)`

- **OnSuccess**: <code>[GetMatchingJobOutput](src/models/get-matching-job-output.ts)</code>
- **OnError**: throws <code>[Jobs.GetMatchingJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getMatchingJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMatchingJobOutput, Jobs.GetMatchingJobError&gt;</code>, with `result.value` of type <code>[GetMatchingJobOutput](src/models/get-matching-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdMappingJobs(request: Jobs.ListIdMappingJobsRequest, options?: RequestOptions): ApiPromise&lt;ListIdMappingJobsOutput, Jobs.ListIdMappingJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all ID mapping jobs for a given workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listIdMappingJobs({ workflowName: "some example string" });
  // TODO: Handle 'response' of type ListIdMappingJobsOutput
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListIdMappingJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listIdMappingJobs({ workflowName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdMappingJobsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow to be retrieved. |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listIdMappingJobs(request)`

- **OnSuccess**: <code>[ListIdMappingJobsOutput](src/models/list-id-mapping-jobs-output.ts)</code>
- **OnError**: throws <code>[Jobs.ListIdMappingJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listIdMappingJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdMappingJobsOutput, Jobs.ListIdMappingJobsError&gt;</code>, with `result.value` of type <code>[ListIdMappingJobsOutput](src/models/list-id-mapping-jobs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMatchingJobs(request: Jobs.ListMatchingJobsRequest, options?: RequestOptions): ApiPromise&lt;ListMatchingJobsOutput, Jobs.ListMatchingJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all jobs for a given workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listMatchingJobs({ workflowName: "some example string" });
  // TODO: Handle 'response' of type ListMatchingJobsOutput
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListMatchingJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listMatchingJobs({ workflowName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMatchingJobsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow to be retrieved. |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listMatchingJobs(request)`

- **OnSuccess**: <code>[ListMatchingJobsOutput](src/models/list-matching-jobs-output.ts)</code>
- **OnError**: throws <code>[Jobs.ListMatchingJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listMatchingJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMatchingJobsOutput, Jobs.ListMatchingJobsError&gt;</code>, with `result.value` of type <code>[ListMatchingJobsOutput](src/models/list-matching-jobs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startIdMappingJob(request: Jobs.StartIdMappingJobRequest, options?: RequestOptions): ApiPromise&lt;StartIdMappingJobOutput, Jobs.StartIdMappingJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the IdMappingJob of a workflow. The workflow must have previously been created using the CreateIdMappingWorkflow endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startIdMappingJob({ workflowName: "some example string" });
  // TODO: Handle 'response' of type StartIdMappingJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartIdMappingJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.startIdMappingJob({ workflowName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartIdMappingJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the ID mapping job to be retrieved. |
| <code>body?</code> | <code>[IdmappingworkflowsJobsRequest](src/models/idmappingworkflows-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startIdMappingJob(request)`

- **OnSuccess**: <code>[StartIdMappingJobOutput](src/models/start-id-mapping-job-output.ts)</code>
- **OnError**: throws <code>[Jobs.StartIdMappingJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startIdMappingJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartIdMappingJobOutput, Jobs.StartIdMappingJobError&gt;</code>, with `result.value` of type <code>[StartIdMappingJobOutput](src/models/start-id-mapping-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMatchingJob(request: Jobs.StartMatchingJobRequest, options?: RequestOptions): ApiPromise&lt;StartMatchingJobOutput, Jobs.StartMatchingJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the MatchingJob of a workflow. The workflow must have previously been created using the CreateMatchingWorkflow endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startMatchingJob({ workflowName: "some example string" });
  // TODO: Handle 'response' of type StartMatchingJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartMatchingJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.startMatchingJob({ workflowName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMatchingJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the matching job to be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startMatchingJob(request)`

- **OnSuccess**: <code>[StartMatchingJobOutput](src/models/start-matching-job-output.ts)</code>
- **OnError**: throws <code>[Jobs.StartMatchingJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startMatchingJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMatchingJobOutput, Jobs.StartMatchingJobError&gt;</code>, with `result.value` of type <code>[StartMatchingJobOutput](src/models/start-matching-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Matchingworkflows

> Source: [Matchingworkflows](src/resources/matchingworkflows.ts)

<details>
<summary><code>createMatchingWorkflow(request?: Matchingworkflows.CreateMatchingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;CreateMatchingWorkflowOutput, Matchingworkflows.CreateMatchingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a matching workflow that defines the configuration for a data processing job. The workflow name must be unique. To modify an existing workflow, use UpdateMatchingWorkflow. For workflows where resolutionType is PROVIDER, incremental processing is not supported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.createMatchingWorkflow();
  // TODO: Handle 'response' of type CreateMatchingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.CreateMatchingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows.createMatchingWorkflow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMatchingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MatchingworkflowsRequest](src/models/matchingworkflows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.createMatchingWorkflow(request)`

- **OnSuccess**: <code>[CreateMatchingWorkflowOutput](src/models/create-matching-workflow-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.CreateMatchingWorkflowError](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.createMatchingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMatchingWorkflowOutput, Matchingworkflows.CreateMatchingWorkflowError&gt;</code>, with `result.value` of type <code>[CreateMatchingWorkflowOutput](src/models/create-matching-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMatchingWorkflow(request: Matchingworkflows.DeleteMatchingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;DeleteMatchingWorkflowOutput, Matchingworkflows.DeleteMatchingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the MatchingWorkflow with a given name. This operation returns a ResourceNotFoundException if a workflow with the given name does not exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.deleteMatchingWorkflow({
    workflowName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteMatchingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.DeleteMatchingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .deleteMatchingWorkflow({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMatchingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow to be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.deleteMatchingWorkflow(request)`

- **OnSuccess**: <code>[DeleteMatchingWorkflowOutput](src/models/delete-matching-workflow-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.DeleteMatchingWorkflowError](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.deleteMatchingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMatchingWorkflowOutput, Matchingworkflows.DeleteMatchingWorkflowError&gt;</code>, with `result.value` of type <code>[DeleteMatchingWorkflowOutput](src/models/delete-matching-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMatchId(request: Matchingworkflows.GetMatchIdRequest, options?: RequestOptions): ApiPromise&lt;GetMatchIdOutput, Matchingworkflows.GetMatchIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the corresponding Match ID of a customer record if the record has been processed in a rule-based matching workflow. You can call this API as a dry run of an incremental load on the rule-based matching workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.getMatchId({ workflowName: "some example string" });
  // TODO: Handle 'response' of type GetMatchIdOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.GetMatchIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .getMatchId({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMatchIdOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |
| <code>body?</code> | <code>[MatchingworkflowsMatchesRequest](src/models/matchingworkflows-matches-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.getMatchId(request)`

- **OnSuccess**: <code>[GetMatchIdOutput](src/models/get-match-id-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.GetMatchIdError](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.getMatchId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMatchIdOutput, Matchingworkflows.GetMatchIdError&gt;</code>, with `result.value` of type <code>[GetMatchIdOutput](src/models/get-match-id-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMatchingJob2(request: Matchingworkflows.GetMatchingJob2Request, options?: RequestOptions): ApiPromise&lt;GetMatchingJobOutput, Matchingworkflows.GetMatchingJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status, metrics, and errors (if there are any) that are associated with a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.getMatchingJob2({
    workflowName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type GetMatchingJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.GetMatchingJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .getMatchingJob2({ workflowName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMatchingJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |
| <code>jobId</code> | <code>string</code> | The ID of the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.getMatchingJob2(request)`

- **OnSuccess**: <code>[GetMatchingJobOutput](src/models/get-matching-job-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.GetMatchingJob2Error](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.getMatchingJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMatchingJobOutput, Matchingworkflows.GetMatchingJob2Error&gt;</code>, with `result.value` of type <code>[GetMatchingJobOutput](src/models/get-matching-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMatchingWorkflow(request: Matchingworkflows.GetMatchingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;GetMatchingWorkflowOutput, Matchingworkflows.GetMatchingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the MatchingWorkflow with a given name, if it exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.getMatchingWorkflow({
    workflowName: "some example string",
  });
  // TODO: Handle 'response' of type GetMatchingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.GetMatchingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .getMatchingWorkflow({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMatchingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.getMatchingWorkflow(request)`

- **OnSuccess**: <code>[GetMatchingWorkflowOutput](src/models/get-matching-workflow-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.GetMatchingWorkflowError](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.getMatchingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMatchingWorkflowOutput, Matchingworkflows.GetMatchingWorkflowError&gt;</code>, with `result.value` of type <code>[GetMatchingWorkflowOutput](src/models/get-matching-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMatchingJobs2(request: Matchingworkflows.ListMatchingJobs2Request, options?: RequestOptions): ApiPromise&lt;ListMatchingJobsOutput, Matchingworkflows.ListMatchingJobs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all jobs for a given workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.listMatchingJobs2({ workflowName: "some example string" });
  // TODO: Handle 'response' of type ListMatchingJobsOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.ListMatchingJobs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .listMatchingJobs2({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMatchingJobsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow to be retrieved. |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.listMatchingJobs2(request)`

- **OnSuccess**: <code>[ListMatchingJobsOutput](src/models/list-matching-jobs-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.ListMatchingJobs2Error](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.listMatchingJobs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMatchingJobsOutput, Matchingworkflows.ListMatchingJobs2Error&gt;</code>, with `result.value` of type <code>[ListMatchingJobsOutput](src/models/list-matching-jobs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMatchingWorkflows(request?: Matchingworkflows.ListMatchingWorkflowsRequest, options?: RequestOptions): ApiPromise&lt;ListMatchingWorkflowsOutput, Matchingworkflows.ListMatchingWorkflowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all the MatchingWorkflows that have been created for an Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.listMatchingWorkflows();
  // TODO: Handle 'response' of type ListMatchingWorkflowsOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.ListMatchingWorkflowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows.listMatchingWorkflows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMatchingWorkflowsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.listMatchingWorkflows(request)`

- **OnSuccess**: <code>[ListMatchingWorkflowsOutput](src/models/list-matching-workflows-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.ListMatchingWorkflowsError](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.listMatchingWorkflows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMatchingWorkflowsOutput, Matchingworkflows.ListMatchingWorkflowsError&gt;</code>, with `result.value` of type <code>[ListMatchingWorkflowsOutput](src/models/list-matching-workflows-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMatchingJob2(request: Matchingworkflows.StartMatchingJob2Request, options?: RequestOptions): ApiPromise&lt;StartMatchingJobOutput, Matchingworkflows.StartMatchingJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the MatchingJob of a workflow. The workflow must have previously been created using the CreateMatchingWorkflow endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.startMatchingJob2({ workflowName: "some example string" });
  // TODO: Handle 'response' of type StartMatchingJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.StartMatchingJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .startMatchingJob2({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMatchingJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the matching job to be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.startMatchingJob2(request)`

- **OnSuccess**: <code>[StartMatchingJobOutput](src/models/start-matching-job-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.StartMatchingJob2Error](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.startMatchingJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMatchingJobOutput, Matchingworkflows.StartMatchingJob2Error&gt;</code>, with `result.value` of type <code>[StartMatchingJobOutput](src/models/start-matching-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMatchingWorkflow(request: Matchingworkflows.UpdateMatchingWorkflowRequest, options?: RequestOptions): ApiPromise&lt;UpdateMatchingWorkflowOutput, Matchingworkflows.UpdateMatchingWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing matching workflow. The workflow must already exist for this operation to succeed. For workflows where resolutionType is PROVIDER, incremental processing is not supported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchingworkflows.updateMatchingWorkflow({
    workflowName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateMatchingWorkflowOutput
} catch (err) {
  // TODO: Handle 'err' of type Matchingworkflows.UpdateMatchingWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchingworkflows
  .updateMatchingWorkflow({ workflowName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMatchingWorkflowOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow to be retrieved. |
| <code>body?</code> | <code>[MatchingworkflowsRequestUpdateMatchingWorkflow](src/models/matchingworkflows-request-update-matching-workflow.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchingworkflows.updateMatchingWorkflow(request)`

- **OnSuccess**: <code>[UpdateMatchingWorkflowOutput](src/models/update-matching-workflow-output.ts)</code>
- **OnError**: throws <code>[Matchingworkflows.UpdateMatchingWorkflowError](src/resources/matchingworkflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchingworkflows.updateMatchingWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMatchingWorkflowOutput, Matchingworkflows.UpdateMatchingWorkflowError&gt;</code>, with `result.value` of type <code>[UpdateMatchingWorkflowOutput](src/models/update-matching-workflow-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>batchDeleteUniqueId(request: Operations.BatchDeleteUniqueIdRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteUniqueIdOutput, Operations.BatchDeleteUniqueIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes multiple unique IDs in a matching workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchDeleteUniqueId({
    workflowName: "some example string",
    uniqueIds: ["some example string"],
  });
  // TODO: Handle 'response' of type BatchDeleteUniqueIdOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDeleteUniqueIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchDeleteUniqueId({ workflowName: "some example string", uniqueIds: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteUniqueIdOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the workflow. |
| <code>uniqueIds</code> | <code>string[]</code> | The unique IDs to delete. |
| <code>inputSource?</code> | <code>string</code> | The input source for the batch delete unique ID operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDeleteUniqueId(request)`

- **OnSuccess**: <code>[BatchDeleteUniqueIdOutput](src/models/batch-delete-unique-id-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchDeleteUniqueIdError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDeleteUniqueId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteUniqueIdOutput, Operations.BatchDeleteUniqueIdError&gt;</code>, with `result.value` of type <code>[BatchDeleteUniqueIdOutput](src/models/batch-delete-unique-id-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateMatchId(request: Operations.GenerateMatchIdRequest, options?: RequestOptions): ApiPromise&lt;GenerateMatchIdOutput, Operations.GenerateMatchIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates or retrieves Match IDs for records using a rule-based matching workflow. When you call this operation, it processes your records against the workflow's matching rules to identify potential matches. For existing records, it retrieves their Match IDs and associated rules. For records without matches, it generates new Match IDs. The operation saves results to Amazon S3. The processing type (processingType) you choose affects both the accuracy and response time of the operation. Additional charges apply for each API call, whether made through the Entity Resolution console or directly via the API. The rule-based matching workflow must exist and be active before calling this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.generateMatchId({ workflowName: "some example string" });
  // TODO: Handle 'response' of type GenerateMatchIdOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateMatchIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.generateMatchId({ workflowName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerateMatchIdOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowName</code> | <code>string</code> | The name of the rule-based matching workflow. |
| <code>body?</code> | <code>[MatchingworkflowsGenerateMatchesRequest](src/models/matchingworkflows-generate-matches-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateMatchId(request)`

- **OnSuccess**: <code>[GenerateMatchIdOutput](src/models/generate-match-id-output.ts)</code>
- **OnError**: throws <code>[Operations.GenerateMatchIdError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateMatchId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerateMatchIdOutput, Operations.GenerateMatchIdError&gt;</code>, with `result.value` of type <code>[GenerateMatchIdOutput](src/models/generate-match-id-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProviderService(request: Operations.GetProviderServiceRequest, options?: RequestOptions): ApiPromise&lt;GetProviderServiceOutput, Operations.GetProviderServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the ProviderService of a given name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getProviderService({
    providerName: "some example string",
    providerServiceName: "some example string",
  });
  // TODO: Handle 'response' of type GetProviderServiceOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetProviderServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getProviderService({ providerName: "some example string", providerServiceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProviderServiceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>providerName</code> | <code>string</code> | The name of the provider. This name is typically the company name. |
| <code>providerServiceName</code> | <code>string</code> | The ARN (Amazon Resource Name) of the product that the provider service provides. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getProviderService(request)`

- **OnSuccess**: <code>[GetProviderServiceOutput](src/models/get-provider-service-output.ts)</code>
- **OnError**: throws <code>[Operations.GetProviderServiceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getProviderService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProviderServiceOutput, Operations.GetProviderServiceError&gt;</code>, with `result.value` of type <code>[GetProviderServiceOutput](src/models/get-provider-service-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProviderServices(request?: Operations.ListProviderServicesRequest, options?: RequestOptions): ApiPromise&lt;ListProviderServicesOutput, Operations.ListProviderServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all the ProviderServices that are available in this Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listProviderServices();
  // TODO: Handle 'response' of type ListProviderServicesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListProviderServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listProviderServices().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProviderServicesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |
| <code>providerName?</code> | <code>string</code> | The name of the provider. This name is typically the company name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listProviderServices(request)`

- **OnSuccess**: <code>[ListProviderServicesOutput](src/models/list-provider-services-output.ts)</code>
- **OnError**: throws <code>[Operations.ListProviderServicesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listProviderServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProviderServicesOutput, Operations.ListProviderServicesError&gt;</code>, with `result.value` of type <code>[ListProviderServicesOutput](src/models/list-provider-services-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policies

> Source: [Policies](src/resources/policies.ts)

<details>
<summary><code>addPolicyStatement(request: Policies.AddPolicyStatementRequest, options?: RequestOptions): ApiPromise&lt;AddPolicyStatementOutput, Policies.AddPolicyStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a policy statement object. To retrieve a list of existing policy statements, use the GetPolicy API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.addPolicyStatement({
    arn: "some example string",
    statementId: "some example string",
  });
  // TODO: Handle 'response' of type AddPolicyStatementOutput
} catch (err) {
  // TODO: Handle 'err' of type Policies.AddPolicyStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .addPolicyStatement({ arn: "some example string", statementId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddPolicyStatementOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that will be accessed by the principal. |
| <code>statementId</code> | <code>string</code> | A statement identifier that differentiates the statement from others in the same policy. |
| <code>body?</code> | <code>[PoliciesRequest](src/models/policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.addPolicyStatement(request)`

- **OnSuccess**: <code>[AddPolicyStatementOutput](src/models/add-policy-statement-output.ts)</code>
- **OnError**: throws <code>[Policies.AddPolicyStatementError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.addPolicyStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddPolicyStatementOutput, Policies.AddPolicyStatementError&gt;</code>, with `result.value` of type <code>[AddPolicyStatementOutput](src/models/add-policy-statement-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePolicyStatement(request: Policies.DeletePolicyStatementRequest, options?: RequestOptions): ApiPromise&lt;DeletePolicyStatementOutput, Policies.DeletePolicyStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the policy statement.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.deletePolicyStatement({
    arn: "some example string",
    statementId: "some example string",
  });
  // TODO: Handle 'response' of type DeletePolicyStatementOutput
} catch (err) {
  // TODO: Handle 'err' of type Policies.DeletePolicyStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .deletePolicyStatement({ arn: "some example string", statementId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePolicyStatementOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the resource for which the policy need to be deleted. |
| <code>statementId</code> | <code>string</code> | A statement identifier that differentiates the statement from others in the same policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.deletePolicyStatement(request)`

- **OnSuccess**: <code>[DeletePolicyStatementOutput](src/models/delete-policy-statement-output.ts)</code>
- **OnError**: throws <code>[Policies.DeletePolicyStatementError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.deletePolicyStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePolicyStatementOutput, Policies.DeletePolicyStatementError&gt;</code>, with `result.value` of type <code>[DeletePolicyStatementOutput](src/models/delete-policy-statement-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicy(request: Policies.GetPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetPolicyOutput, Policies.GetPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the resource-based policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.getPolicy({ arn: "some example string" });
  // TODO: Handle 'response' of type GetPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Policies.GetPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.getPolicy({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource for which the policy need to be returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.getPolicy(request)`

- **OnSuccess**: <code>[GetPolicyOutput](src/models/get-policy-output.ts)</code>
- **OnError**: throws <code>[Policies.GetPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.getPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyOutput, Policies.GetPolicyError&gt;</code>, with `result.value` of type <code>[GetPolicyOutput](src/models/get-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPolicy(request: Policies.PutPolicyRequest, options?: RequestOptions): ApiPromise&lt;PutPolicyOutput, Policies.PutPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the resource-based policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.putPolicy({ arn: "some example string" });
  // TODO: Handle 'response' of type PutPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Policies.PutPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.putPolicy({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource for which the policy needs to be updated. |
| <code>body?</code> | <code>[PoliciesRequestPutPolicy](src/models/policies-request-put-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.putPolicy(request)`

- **OnSuccess**: <code>[PutPolicyOutput](src/models/put-policy-output.ts)</code>
- **OnError**: throws <code>[Policies.PutPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.putPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutPolicyOutput, Policies.PutPolicyError&gt;</code>, with `result.value` of type <code>[PutPolicyOutput](src/models/put-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Schemas

> Source: [Schemas](src/resources/schemas.ts)

<details>
<summary><code>createSchemaMapping(request?: Schemas.CreateSchemaMappingRequest, options?: RequestOptions): ApiPromise&lt;CreateSchemaMappingOutput, Schemas.CreateSchemaMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a schema mapping, which defines the schema of the input customer records table. The SchemaMapping also provides Entity Resolution with some metadata about the table, such as the attribute types of the columns and which columns to match on.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schemas.createSchemaMapping();
  // TODO: Handle 'response' of type CreateSchemaMappingOutput
} catch (err) {
  // TODO: Handle 'err' of type Schemas.CreateSchemaMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schemas.createSchemaMapping().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSchemaMappingOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SchemasRequest](src/models/schemas-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schemas.createSchemaMapping(request)`

- **OnSuccess**: <code>[CreateSchemaMappingOutput](src/models/create-schema-mapping-output.ts)</code>
- **OnError**: throws <code>[Schemas.CreateSchemaMappingError](src/resources/schemas.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schemas.createSchemaMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSchemaMappingOutput, Schemas.CreateSchemaMappingError&gt;</code>, with `result.value` of type <code>[CreateSchemaMappingOutput](src/models/create-schema-mapping-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSchemaMapping(request: Schemas.DeleteSchemaMappingRequest, options?: RequestOptions): ApiPromise&lt;DeleteSchemaMappingOutput, Schemas.DeleteSchemaMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the SchemaMapping with a given name. This operation returns a ResourceNotFoundException if a schema with the given name does not exist. This operation will fail if there is a MatchingWorkflow object that references the SchemaMapping in the workflow's InputSourceConfig.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schemas.deleteSchemaMapping({ schemaName: "some example string" });
  // TODO: Handle 'response' of type DeleteSchemaMappingOutput
} catch (err) {
  // TODO: Handle 'err' of type Schemas.DeleteSchemaMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schemas.deleteSchemaMapping({ schemaName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSchemaMappingOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaName</code> | <code>string</code> | The name of the schema to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schemas.deleteSchemaMapping(request)`

- **OnSuccess**: <code>[DeleteSchemaMappingOutput](src/models/delete-schema-mapping-output.ts)</code>
- **OnError**: throws <code>[Schemas.DeleteSchemaMappingError](src/resources/schemas.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schemas.deleteSchemaMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSchemaMappingOutput, Schemas.DeleteSchemaMappingError&gt;</code>, with `result.value` of type <code>[DeleteSchemaMappingOutput](src/models/delete-schema-mapping-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSchemaMapping(request: Schemas.GetSchemaMappingRequest, options?: RequestOptions): ApiPromise&lt;GetSchemaMappingOutput, Schemas.GetSchemaMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the SchemaMapping of a given name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schemas.getSchemaMapping({ schemaName: "some example string" });
  // TODO: Handle 'response' of type GetSchemaMappingOutput
} catch (err) {
  // TODO: Handle 'err' of type Schemas.GetSchemaMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schemas.getSchemaMapping({ schemaName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSchemaMappingOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaName</code> | <code>string</code> | The name of the schema to be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schemas.getSchemaMapping(request)`

- **OnSuccess**: <code>[GetSchemaMappingOutput](src/models/get-schema-mapping-output.ts)</code>
- **OnError**: throws <code>[Schemas.GetSchemaMappingError](src/resources/schemas.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schemas.getSchemaMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSchemaMappingOutput, Schemas.GetSchemaMappingError&gt;</code>, with `result.value` of type <code>[GetSchemaMappingOutput](src/models/get-schema-mapping-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSchemaMappings(request?: Schemas.ListSchemaMappingsRequest, options?: RequestOptions): ApiPromise&lt;ListSchemaMappingsOutput, Schemas.ListSchemaMappingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all the SchemaMappings that have been created for an Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schemas.listSchemaMappings();
  // TODO: Handle 'response' of type ListSchemaMappingsOutput
} catch (err) {
  // TODO: Handle 'err' of type Schemas.ListSchemaMappingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schemas.listSchemaMappings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSchemaMappingsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token from the previous API call. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects returned per page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schemas.listSchemaMappings(request)`

- **OnSuccess**: <code>[ListSchemaMappingsOutput](src/models/list-schema-mappings-output.ts)</code>
- **OnError**: throws <code>[Schemas.ListSchemaMappingsError](src/resources/schemas.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schemas.listSchemaMappings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSchemaMappingsOutput, Schemas.ListSchemaMappingsError&gt;</code>, with `result.value` of type <code>[ListSchemaMappingsOutput](src/models/list-schema-mappings-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSchemaMapping(request: Schemas.UpdateSchemaMappingRequest, options?: RequestOptions): ApiPromise&lt;UpdateSchemaMappingOutput, Schemas.UpdateSchemaMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a schema mapping. A schema is immutable if it is being used by a workflow. Therefore, you can't update a schema mapping if it's associated with a workflow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schemas.updateSchemaMapping({ schemaName: "some example string" });
  // TODO: Handle 'response' of type UpdateSchemaMappingOutput
} catch (err) {
  // TODO: Handle 'err' of type Schemas.UpdateSchemaMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schemas.updateSchemaMapping({ schemaName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSchemaMappingOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaName</code> | <code>string</code> | The name of the schema. There can't be multiple SchemaMappings with the same name. |
| <code>body?</code> | <code>[SchemasRequestUpdateSchemaMapping](src/models/schemas-request-update-schema-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schemas.updateSchemaMapping(request)`

- **OnSuccess**: <code>[UpdateSchemaMappingOutput](src/models/update-schema-mapping-output.ts)</code>
- **OnError**: throws <code>[Schemas.UpdateSchemaMappingError](src/resources/schemas.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schemas.updateSchemaMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSchemaMappingOutput, Schemas.UpdateSchemaMappingError&gt;</code>, with `result.value` of type <code>[UpdateSchemaMappingOutput](src/models/update-schema-mapping-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the tags associated with an Entity Resolution resource. In Entity Resolution, SchemaMapping, and MatchingWorkflow can be tagged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceOutput
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource for which you want to view tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified Entity Resolution resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Entity Resolution, SchemaMapping and MatchingWorkflow can be tagged. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a resource that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource for which you want to view tags. |
| <code>body?</code> | <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified Entity Resolution resource. In Entity Resolution, SchemaMapping, and MatchingWorkflow can be tagged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource for which you want to untag. |
| <code>tagKeys</code> | <code>string[]</code> | The list of tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEntityResolutionError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

