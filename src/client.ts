import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Idmappingworkflows } from "./resources/idmappingworkflows.js";
import { Idnamespaces } from "./resources/idnamespaces.js";
import { Jobs } from "./resources/jobs.js";
import { Matchingworkflows } from "./resources/matchingworkflows.js";
import { Operations } from "./resources/operations.js";
import { Policies } from "./resources/policies.js";
import { Schemas } from "./resources/schemas.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS EntityResolution. 5 operation(s).
 */
export class AmazonEntityResolutionClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #idmappingworkflows?: Idmappingworkflows;
  #idnamespaces?: Idnamespaces;
  #jobs?: Jobs;
  #matchingworkflows?: Matchingworkflows;
  #operations?: Operations;
  #policies?: Policies;
  #schemas?: Schemas;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_ENTITY_RESOLUTION_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEntityResolutionClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get idmappingworkflows(): Idmappingworkflows {
    return (this.#idmappingworkflows ??= new Idmappingworkflows(this.#rawClient, this.#servers, this.#auth));
  }

  get idnamespaces(): Idnamespaces {
    return (this.#idnamespaces ??= new Idnamespaces(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get matchingworkflows(): Matchingworkflows {
    return (this.#matchingworkflows ??= new Matchingworkflows(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policies(): Policies {
    return (this.#policies ??= new Policies(this.#rawClient, this.#servers, this.#auth));
  }

  get schemas(): Schemas {
    return (this.#schemas ??= new Schemas(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
