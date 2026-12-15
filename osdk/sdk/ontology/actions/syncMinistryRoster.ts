import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncMinistryRoster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    establishedDate: {
      displayName: 'EstablishedDate';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ministryCode: {
      displayName: 'MinistryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ministryNameEn: {
      displayName: 'MinistryNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ministryNameJa: {
      displayName: 'MinistryNameJa';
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
   * Refresh the 38-entry ministry roster from the authoritative source, updating isActive and establishedDate fields.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly establishedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ministryCode: ActionParam.PrimitiveType<'string'>;

    readonly ministryNameEn: ActionParam.PrimitiveType<'string'>;

    readonly ministryNameJa: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refresh the 38-entry ministry roster from the authoritative source, updating isActive and establishedDate fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncMinistryRoster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncMinistryRoster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refresh the 38-entry ministry roster from the authoritative source, updating isActive and establishedDate fields.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [establishedDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} ministryCode
 * @param {ActionParam.PrimitiveType<"string">} ministryNameEn
 * @param {ActionParam.PrimitiveType<"string">} ministryNameJa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncMinistryRoster extends ActionDefinition<syncMinistryRoster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncMinistryRoster';
    description: 'Refresh the 38-entry ministry roster from the authoritative source, updating isActive and establishedDate fields.';
    displayName: 'Sync Ministry Roster';
    modifiedEntities: {
      MinistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: syncMinistryRoster.ParamsDefinition;
    rid: 'ri.action.sync-ministry-roster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-ministry-roster';

    signatures: syncMinistryRoster.Signatures;
  };
  apiName: 'syncMinistryRoster';
  type: 'action';
  unsanitizedApiName: 'sync-ministry-roster';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncMinistryRoster: syncMinistryRoster = {
  apiName: 'syncMinistryRoster',
  type: 'action',
  unsanitizedApiName: 'sync-ministry-roster',
  osdkMetadata: $osdkMetadata,
};
