import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshDirectoryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directorySlug: {
      displayName: 'DirectorySlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    pdsDid: {
      displayName: 'PdsDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    syncStatus: {
      displayName: 'SyncStatus';
      multiplicity: false;
      nullable: true;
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
   * Re-sync a single ministry directory entry from its AT Protocol PDS record, updating lastSyncedAt and syncStatus.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directorySlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly pdsDid: ActionParam.PrimitiveType<'string'>;

    readonly syncStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-sync a single ministry directory entry from its AT Protocol PDS record, updating lastSyncedAt and syncStatus.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshDirectoryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshDirectoryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-sync a single ministry directory entry from its AT Protocol PDS record, updating lastSyncedAt and syncStatus.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} directorySlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncedAt
 * @param {ActionParam.PrimitiveType<"string">} pdsDid
 * @param {ActionParam.PrimitiveType<"string">} [syncStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshDirectoryEntry extends ActionDefinition<refreshDirectoryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshDirectoryEntry';
    description: 'Re-sync a single ministry directory entry from its AT Protocol PDS record, updating lastSyncedAt and syncStatus.';
    displayName: 'Refresh Directory Entry';
    modifiedEntities: {
      MinistryDirectoryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshDirectoryEntry.ParamsDefinition;
    rid: 'ri.action.refresh-directory-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-directory-entry';

    signatures: refreshDirectoryEntry.Signatures;
  };
  apiName: 'refreshDirectoryEntry';
  type: 'action';
  unsanitizedApiName: 'refresh-directory-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshDirectoryEntry: refreshDirectoryEntry = {
  apiName: 'refreshDirectoryEntry',
  type: 'action',
  unsanitizedApiName: 'refresh-directory-entry',
  osdkMetadata: $osdkMetadata,
};
