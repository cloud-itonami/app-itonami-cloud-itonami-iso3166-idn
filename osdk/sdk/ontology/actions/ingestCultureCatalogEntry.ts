import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCultureCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryName: {
      displayName: 'EntryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    summary: {
      displayName: 'Summary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a new regional-culture catalog entry for Indonesia with mandatory source-URL citation and retrieval timestamp, enforcing the no-fabrication invariant.
   */
  export interface Params {
    readonly catalogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly summary: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new regional-culture catalog entry for Indonesia with mandatory source-URL citation and retrieval timestamp, enforcing the no-fabrication invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCultureCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCultureCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new regional-culture catalog entry for Indonesia with mandatory source-URL citation and retrieval timestamp, enforcing the no-fabrication invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogEntryId
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} summary
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCultureCatalogEntry extends ActionDefinition<ingestCultureCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCultureCatalogEntry';
    description: 'Adds a new regional-culture catalog entry for Indonesia with mandatory source-URL citation and retrieval timestamp, enforcing the no-fabrication invariant.';
    displayName: 'Ingest Culture Catalog Entry';
    modifiedEntities: {
      CultureCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCultureCatalogEntry.ParamsDefinition;
    rid: 'ri.action.ingest-culture-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-culture-catalog-entry';

    signatures: ingestCultureCatalogEntry.Signatures;
  };
  apiName: 'ingestCultureCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'ingest-culture-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCultureCatalogEntry: ingestCultureCatalogEntry = {
  apiName: 'ingestCultureCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'ingest-culture-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
