import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace cacheStatuteSearch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cachedResult: {
      displayName: 'CachedResult';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    queryTextEn: {
      displayName: 'QueryTextEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    queryTextJa: {
      displayName: 'QueryTextJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resultCount: {
      displayName: 'ResultCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Store a statute search query result for subsequent identical queries to be served from cache.
   */
  export interface Params {
    readonly cachedResult?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly queryTextEn: ActionParam.PrimitiveType<'string'>;

    readonly queryTextJa: ActionParam.PrimitiveType<'string'>;

    readonly resultCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Store a statute search query result for subsequent identical queries to be served from cache.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: cacheStatuteSearch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<cacheStatuteSearch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Store a statute search query result for subsequent identical queries to be served from cache.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [cachedResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} queryTextEn
 * @param {ActionParam.PrimitiveType<"string">} queryTextJa
 * @param {ActionParam.PrimitiveType<"integer">} resultCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface cacheStatuteSearch extends ActionDefinition<cacheStatuteSearch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'cacheStatuteSearch';
    description: 'Store a statute search query result for subsequent identical queries to be served from cache.';
    displayName: 'Cache Statute Search Result';
    modifiedEntities: {
      StatuteSearchQuery: {
        created: true;
        modified: false;
      };
    };
    parameters: cacheStatuteSearch.ParamsDefinition;
    rid: 'ri.action.cache-statute-search';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cache-statute-search';

    signatures: cacheStatuteSearch.Signatures;
  };
  apiName: 'cacheStatuteSearch';
  type: 'action';
  unsanitizedApiName: 'cache-statute-search';
  osdkMetadata: typeof $osdkMetadata;
}

export const cacheStatuteSearch: cacheStatuteSearch = {
  apiName: 'cacheStatuteSearch',
  type: 'action',
  unsanitizedApiName: 'cache-statute-search',
  osdkMetadata: $osdkMetadata,
};
