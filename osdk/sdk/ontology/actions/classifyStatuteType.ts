import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyStatuteType {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    classificationLabel: {
      displayName: 'ClassificationLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classifiedAt: {
      displayName: 'ClassifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isOverride: {
      displayName: 'IsOverride';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Applies the DMN decision table (law-type-classification.dmn) to assign a legal type classification to a statute document.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly classificationLabel: ActionParam.PrimitiveType<'string'>;

    readonly classifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverride?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies the DMN decision table (law-type-classification.dmn) to assign a legal type classification to a statute document.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyStatuteType.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyStatuteType.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies the DMN decision table (law-type-classification.dmn) to assign a legal type classification to a statute document.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} classificationLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} classifiedAt
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverride]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyStatuteType extends ActionDefinition<classifyStatuteType.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyStatuteType';
    description: 'Applies the DMN decision table (law-type-classification.dmn) to assign a legal type classification to a statute document.';
    displayName: 'Classify Statute Type';
    modifiedEntities: {
      LawTypeClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyStatuteType.ParamsDefinition;
    rid: 'ri.action.classify-statute-type';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-statute-type';

    signatures: classifyStatuteType.Signatures;
  };
  apiName: 'classifyStatuteType';
  type: 'action';
  unsanitizedApiName: 'classify-statute-type';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyStatuteType: classifyStatuteType = {
  apiName: 'classifyStatuteType',
  type: 'action',
  unsanitizedApiName: 'classify-statute-type',
  osdkMetadata: $osdkMetadata,
};
