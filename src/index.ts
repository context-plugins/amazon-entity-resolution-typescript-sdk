export { AmazonEntityResolutionClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Idmappingworkflows } from "./resources/idmappingworkflows.js";
export { Idnamespaces } from "./resources/idnamespaces.js";
export { Jobs } from "./resources/jobs.js";
export { Matchingworkflows } from "./resources/matchingworkflows.js";
export { Operations } from "./resources/operations.js";
export { Policies } from "./resources/policies.js";
export { Schemas } from "./resources/schemas.js";
export { Tags } from "./resources/tags.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export {
  addPolicyStatementOutputSchema,
  type AddPolicyStatementOutput,
} from "./models/add-policy-statement-output.js";
export { AttributeMatchingModel, attributeMatchingModelSchema } from "./models/attribute-matching-model.js";
export {
  AttributeMatchingModelAwsEntityResolutionIdnamespacesApi,
  attributeMatchingModelAwsEntityResolutionIdnamespacesApiSchema,
} from "./models/attribute-matching-model-aws-entity-resolution-idnamespaces-api.js";
export {
  AttributeMatchingModelAwsEntityResolutionMatchingworkflowsApi,
  attributeMatchingModelAwsEntityResolutionMatchingworkflowsApiSchema,
} from "./models/attribute-matching-model-aws-entity-resolution-matchingworkflows-api.js";
export {
  batchDeleteUniqueIdOutputSchema,
  type BatchDeleteUniqueIdOutput,
} from "./models/batch-delete-unique-id-output.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createIdMappingWorkflowOutputSchema,
  type CreateIdMappingWorkflowOutput,
} from "./models/create-id-mapping-workflow-output.js";
export {
  createIdNamespaceOutputSchema,
  type CreateIdNamespaceOutput,
} from "./models/create-id-namespace-output.js";
export {
  createMatchingWorkflowOutputSchema,
  type CreateMatchingWorkflowOutput,
} from "./models/create-matching-workflow-output.js";
export {
  createSchemaMappingOutputSchema,
  type CreateSchemaMappingOutput,
} from "./models/create-schema-mapping-output.js";
export {
  customerProfilesIntegrationConfigSchema,
  type CustomerProfilesIntegrationConfig,
} from "./models/customer-profiles-integration-config.js";
export {
  deleteIdMappingWorkflowOutputSchema,
  type DeleteIdMappingWorkflowOutput,
} from "./models/delete-id-mapping-workflow-output.js";
export {
  deleteIdNamespaceOutputSchema,
  type DeleteIdNamespaceOutput,
} from "./models/delete-id-namespace-output.js";
export {
  deleteMatchingWorkflowOutputSchema,
  type DeleteMatchingWorkflowOutput,
} from "./models/delete-matching-workflow-output.js";
export {
  deletePolicyStatementOutputSchema,
  type DeletePolicyStatementOutput,
} from "./models/delete-policy-statement-output.js";
export {
  deleteSchemaMappingOutputSchema,
  type DeleteSchemaMappingOutput,
} from "./models/delete-schema-mapping-output.js";
export { deleteUniqueIdErrorSchema, type DeleteUniqueIdError } from "./models/delete-unique-id-error.js";
export { deletedUniqueIdSchema, type DeletedUniqueId } from "./models/deleted-unique-id.js";
export { Effect, effectSchema } from "./models/effect.js";
export { errorDetailsSchema, type ErrorDetails } from "./models/error-details.js";
export { ErrorType, errorTypeSchema } from "./models/error-type.js";
export { exceedsLimitExceptionSchema, type ExceedsLimitException } from "./models/exceeds-limit-exception.js";
export {
  exceedsLimitExceptionErrorSchema,
  type ExceedsLimitExceptionError,
} from "./models/exceeds-limit-exception-error.js";
export { failedRecordSchema, type FailedRecord } from "./models/failed-record.js";
export {
  generateMatchIdOutputSchema,
  type GenerateMatchIdOutput,
} from "./models/generate-match-id-output.js";
export {
  getIdMappingJobOutputSchema,
  type GetIdMappingJobOutput,
} from "./models/get-id-mapping-job-output.js";
export {
  getIdMappingWorkflowOutputSchema,
  type GetIdMappingWorkflowOutput,
} from "./models/get-id-mapping-workflow-output.js";
export { getIdNamespaceOutputSchema, type GetIdNamespaceOutput } from "./models/get-id-namespace-output.js";
export { getMatchIdOutputSchema, type GetMatchIdOutput } from "./models/get-match-id-output.js";
export { getMatchingJobOutputSchema, type GetMatchingJobOutput } from "./models/get-matching-job-output.js";
export {
  getMatchingWorkflowOutputSchema,
  type GetMatchingWorkflowOutput,
} from "./models/get-matching-workflow-output.js";
export { getPolicyOutputSchema, type GetPolicyOutput } from "./models/get-policy-output.js";
export {
  getProviderServiceOutputSchema,
  type GetProviderServiceOutput,
} from "./models/get-provider-service-output.js";
export {
  getSchemaMappingOutputSchema,
  type GetSchemaMappingOutput,
} from "./models/get-schema-mapping-output.js";
export {
  idMappingIncrementalRunConfigSchema,
  type IdMappingIncrementalRunConfig,
} from "./models/id-mapping-incremental-run-config.js";
export { idMappingJobMetricsSchema, type IdMappingJobMetrics } from "./models/id-mapping-job-metrics.js";
export {
  idMappingJobOutputSourceSchema,
  type IdMappingJobOutputSource,
} from "./models/id-mapping-job-output-source.js";
export {
  idMappingRuleBasedPropertiesSchema,
  type IdMappingRuleBasedProperties,
} from "./models/id-mapping-rule-based-properties.js";
export { idMappingTechniquesSchema, type IdMappingTechniques } from "./models/id-mapping-techniques.js";
export { IdMappingType, idMappingTypeSchema } from "./models/id-mapping-type.js";
export {
  idMappingWorkflowInputSourceSchema,
  type IdMappingWorkflowInputSource,
} from "./models/id-mapping-workflow-input-source.js";
export {
  idMappingWorkflowOutputSourceSchema,
  type IdMappingWorkflowOutputSource,
} from "./models/id-mapping-workflow-output-source.js";
export {
  idMappingWorkflowSummarySchema,
  type IdMappingWorkflowSummary,
} from "./models/id-mapping-workflow-summary.js";
export {
  idNamespaceIdMappingWorkflowMetadataSchema,
  type IdNamespaceIdMappingWorkflowMetadata,
} from "./models/id-namespace-id-mapping-workflow-metadata.js";
export {
  idNamespaceIdMappingWorkflowPropertiesSchema,
  type IdNamespaceIdMappingWorkflowProperties,
} from "./models/id-namespace-id-mapping-workflow-properties.js";
export {
  idNamespaceInputSourceSchema,
  type IdNamespaceInputSource,
} from "./models/id-namespace-input-source.js";
export { idNamespaceSummarySchema, type IdNamespaceSummary } from "./models/id-namespace-summary.js";
export {
  idmappingworkflowsJobsRequestSchema,
  type IdmappingworkflowsJobsRequest,
} from "./models/idmappingworkflows-jobs-request.js";
export {
  idmappingworkflowsRequestSchema,
  type IdmappingworkflowsRequest,
} from "./models/idmappingworkflows-request.js";
export {
  idmappingworkflowsRequestUpdateIdMappingWorkflowSchema,
  type IdmappingworkflowsRequestUpdateIdMappingWorkflow,
} from "./models/idmappingworkflows-request-update-id-mapping-workflow.js";
export { idnamespacesRequestSchema, type IdnamespacesRequest } from "./models/idnamespaces-request.js";
export {
  idnamespacesRequestUpdateIdNamespaceSchema,
  type IdnamespacesRequestUpdateIdNamespace,
} from "./models/idnamespaces-request-update-id-namespace.js";
export { incrementalRunConfigSchema, type IncrementalRunConfig } from "./models/incremental-run-config.js";
export { IncrementalRunType, incrementalRunTypeSchema } from "./models/incremental-run-type.js";
export {
  IncrementalRunTypeAwsEntityResolutionMatchingworkflowsApi,
  incrementalRunTypeAwsEntityResolutionMatchingworkflowsApiSchema,
} from "./models/incremental-run-type-aws-entity-resolution-matchingworkflows-api.js";
export { inputSourceSchema, type InputSource } from "./models/input-source.js";
export {
  intermediateSourceConfigurationSchema,
  type IntermediateSourceConfiguration,
} from "./models/intermediate-source-configuration.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export { jobMetricsSchema, type JobMetrics } from "./models/job-metrics.js";
export { jobOutputSourceSchema, type JobOutputSource } from "./models/job-output-source.js";
export { jobSummarySchema, type JobSummary } from "./models/job-summary.js";
export { JobType, jobTypeSchema } from "./models/job-type.js";
export {
  JobTypeIdmappingworkflowsJobsRequest,
  jobTypeIdmappingworkflowsJobsRequestSchema,
} from "./models/job-type-idmappingworkflows-jobs-request.js";
export {
  JobTypeStartIdMappingJobOutput,
  jobTypeStartIdMappingJobOutputSchema,
} from "./models/job-type-start-id-mapping-job-output.js";
export {
  listIdMappingJobsOutputSchema,
  type ListIdMappingJobsOutput,
} from "./models/list-id-mapping-jobs-output.js";
export {
  listIdMappingWorkflowsOutputSchema,
  type ListIdMappingWorkflowsOutput,
} from "./models/list-id-mapping-workflows-output.js";
export {
  listIdNamespacesOutputSchema,
  type ListIdNamespacesOutput,
} from "./models/list-id-namespaces-output.js";
export {
  listMatchingJobsOutputSchema,
  type ListMatchingJobsOutput,
} from "./models/list-matching-jobs-output.js";
export {
  listMatchingWorkflowsOutputSchema,
  type ListMatchingWorkflowsOutput,
} from "./models/list-matching-workflows-output.js";
export {
  listProviderServicesOutputSchema,
  type ListProviderServicesOutput,
} from "./models/list-provider-services-output.js";
export {
  listSchemaMappingsOutputSchema,
  type ListSchemaMappingsOutput,
} from "./models/list-schema-mappings-output.js";
export {
  listTagsForResourceOutputSchema,
  type ListTagsForResourceOutput,
} from "./models/list-tags-for-resource-output.js";
export { matchGroupSchema, type MatchGroup } from "./models/match-group.js";
export { MatchPurpose, matchPurposeSchema } from "./models/match-purpose.js";
export { matchedRecordSchema, type MatchedRecord } from "./models/matched-record.js";
export { matchingConfigSchema, type MatchingConfig } from "./models/matching-config.js";
export {
  matchingWorkflowSummarySchema,
  type MatchingWorkflowSummary,
} from "./models/matching-workflow-summary.js";
export {
  matchingworkflowsGenerateMatchesRequestSchema,
  type MatchingworkflowsGenerateMatchesRequest,
} from "./models/matchingworkflows-generate-matches-request.js";
export {
  matchingworkflowsMatchesRequestSchema,
  type MatchingworkflowsMatchesRequest,
} from "./models/matchingworkflows-matches-request.js";
export {
  matchingworkflowsRequestSchema,
  type MatchingworkflowsRequest,
} from "./models/matchingworkflows-request.js";
export {
  matchingworkflowsRequestUpdateMatchingWorkflowSchema,
  type MatchingworkflowsRequestUpdateMatchingWorkflow,
} from "./models/matchingworkflows-request-update-matching-workflow.js";
export {
  namespaceProviderPropertiesSchema,
  type NamespaceProviderProperties,
} from "./models/namespace-provider-properties.js";
export {
  namespaceRuleBasedPropertiesSchema,
  type NamespaceRuleBasedProperties,
} from "./models/namespace-rule-based-properties.js";
export { outputAttributeSchema, type OutputAttribute } from "./models/output-attribute.js";
export { outputSourceSchema, type OutputSource } from "./models/output-source.js";
export { policiesRequestSchema, type PoliciesRequest } from "./models/policies-request.js";
export {
  policiesRequestPutPolicySchema,
  type PoliciesRequestPutPolicy,
} from "./models/policies-request-put-policy.js";
export { ProcessingType, processingTypeSchema } from "./models/processing-type.js";
export {
  providerComponentSchemaSchema,
  type ProviderComponentSchema,
} from "./models/provider-component-schema.js";
export {
  providerEndpointConfigurationSchema,
  type ProviderEndpointConfiguration,
} from "./models/provider-endpoint-configuration.js";
export {
  providerIdNameSpaceConfigurationSchema,
  type ProviderIdNameSpaceConfiguration,
} from "./models/provider-id-name-space-configuration.js";
export {
  providerIntermediateDataAccessConfigurationSchema,
  type ProviderIntermediateDataAccessConfiguration,
} from "./models/provider-intermediate-data-access-configuration.js";
export {
  providerMarketplaceConfigurationSchema,
  type ProviderMarketplaceConfiguration,
} from "./models/provider-marketplace-configuration.js";
export { providerPropertiesSchema, type ProviderProperties } from "./models/provider-properties.js";
export {
  providerSchemaAttributeSchema,
  type ProviderSchemaAttribute,
} from "./models/provider-schema-attribute.js";
export {
  providerServiceSummarySchema,
  type ProviderServiceSummary,
} from "./models/provider-service-summary.js";
export { ProviderServiceType, providerServiceTypeSchema } from "./models/provider-service-type.js";
export { putPolicyOutputSchema, type PutPolicyOutput } from "./models/put-policy-output.js";
export { recordModelSchema, type RecordModel } from "./models/record-model.js";
export { RecordMatchingModel, recordMatchingModelSchema } from "./models/record-matching-model.js";
export {
  RecordMatchingModelAwsEntityResolutionIdnamespacesApi,
  recordMatchingModelAwsEntityResolutionIdnamespacesApiSchema,
} from "./models/record-matching-model-aws-entity-resolution-idnamespaces-api.js";
export { resolutionTechniquesSchema, type ResolutionTechniques } from "./models/resolution-techniques.js";
export { ResolutionType, resolutionTypeSchema } from "./models/resolution-type.js";
export {
  ResolutionTypeMatchingWorkflowSummary,
  resolutionTypeMatchingWorkflowSummarySchema,
} from "./models/resolution-type-matching-workflow-summary.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { ruleSchema, type Rule } from "./models/rule.js";
export { ruleBasedPropertiesSchema, type RuleBasedProperties } from "./models/rule-based-properties.js";
export { ruleConditionSchema, type RuleCondition } from "./models/rule-condition.js";
export {
  ruleConditionPropertiesSchema,
  type RuleConditionProperties,
} from "./models/rule-condition-properties.js";
export { RuleDefinitionType, ruleDefinitionTypeSchema } from "./models/rule-definition-type.js";
export {
  RuleDefinitionTypeAwsEntityResolutionIdnamespacesApi,
  ruleDefinitionTypeAwsEntityResolutionIdnamespacesApiSchema,
} from "./models/rule-definition-type-aws-entity-resolution-idnamespaces-api.js";
export { schemaInputAttributeSchema, type SchemaInputAttribute } from "./models/schema-input-attribute.js";
export { schemaMappingSummarySchema, type SchemaMappingSummary } from "./models/schema-mapping-summary.js";
export { schemasRequestSchema, type SchemasRequest } from "./models/schemas-request.js";
export {
  schemasRequestUpdateSchemaMappingSchema,
  type SchemasRequestUpdateSchemaMapping,
} from "./models/schemas-request-update-schema-mapping.js";
export {
  startIdMappingJobOutputSchema,
  type StartIdMappingJobOutput,
} from "./models/start-id-mapping-job-output.js";
export {
  startMatchingJobOutputSchema,
  type StartMatchingJobOutput,
} from "./models/start-matching-job-output.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAwsEntityResolutionOperationsApi,
  statusAwsEntityResolutionOperationsApiSchema,
} from "./models/status-aws-entity-resolution-operations-api.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { Type, typeSchema } from "./models/type.js";
export {
  TypeAwsEntityResolutionIdnamespacesApi,
  typeAwsEntityResolutionIdnamespacesApiSchema,
} from "./models/type-aws-entity-resolution-idnamespaces-api.js";
export {
  TypeAwsEntityResolutionOperationsApi,
  typeAwsEntityResolutionOperationsApiSchema,
} from "./models/type-aws-entity-resolution-operations-api.js";
export {
  TypeAwsEntityResolutionSchemasApi,
  typeAwsEntityResolutionSchemasApiSchema,
} from "./models/type-aws-entity-resolution-schemas-api.js";
export { TypeIdNamespaceSummary, typeIdNamespaceSummarySchema } from "./models/type-id-namespace-summary.js";
export {
  updateIdMappingWorkflowOutputSchema,
  type UpdateIdMappingWorkflowOutput,
} from "./models/update-id-mapping-workflow-output.js";
export {
  updateIdNamespaceOutputSchema,
  type UpdateIdNamespaceOutput,
} from "./models/update-id-namespace-output.js";
export {
  updateMatchingWorkflowOutputSchema,
  type UpdateMatchingWorkflowOutput,
} from "./models/update-matching-workflow-output.js";
export {
  updateSchemaMappingOutputSchema,
  type UpdateSchemaMappingOutput,
} from "./models/update-schema-mapping-output.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";

export {
  CoreError as AmazonEntityResolutionError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
