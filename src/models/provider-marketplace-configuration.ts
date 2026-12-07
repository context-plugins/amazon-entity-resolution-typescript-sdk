import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderMarketplaceConfiguration = {
  /** The dataset ID on Data Exchange. */
  dataSetId: string;
  /** The revision ID on Data Exchange. */
  revisionId: string;
  /** The asset ID on Data Exchange. */
  assetId: string;
  /** The listing ID on Data Exchange. */
  listingId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerMarketplaceConfigurationSchema: Schema<ProviderMarketplaceConfiguration> =
  s.object<ProviderMarketplaceConfiguration>(
    {
      dataSetId: s.string(),
      revisionId: s.string(),
      assetId: s.string(),
      listingId: s.string(),
    },
    { additionalProperties: s.json() },
  );
