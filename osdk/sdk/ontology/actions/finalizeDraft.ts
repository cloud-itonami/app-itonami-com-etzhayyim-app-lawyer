import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftContent: {
      displayName: 'DraftContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftCreatedAt: {
      displayName: 'DraftCreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftFinalized: {
      displayName: 'DraftFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    draftTitle: {
      displayName: 'DraftTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftUpdatedAt: {
      displayName: 'DraftUpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    draftVersion: {
      displayName: 'DraftVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Marks a draft document as finalized, incrementing the version counter and recording the finalization timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftContent: ActionParam.PrimitiveType<'string'>;

    readonly draftCreatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly draftTitle: ActionParam.PrimitiveType<'string'>;

    readonly draftUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly draftVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a draft document as finalized, incrementing the version counter and recording the finalization timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a draft document as finalized, incrementing the version counter and recording the finalization timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftContent
 * @param {ActionParam.PrimitiveType<"timestamp">} draftCreatedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [draftFinalized]
 * @param {ActionParam.PrimitiveType<"string">} draftTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftUpdatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [draftVersion]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeDraft extends ActionDefinition<finalizeDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeDraft';
    description: 'Marks a draft document as finalized, incrementing the version counter and recording the finalization timestamp.';
    displayName: 'Finalize Draft';
    modifiedEntities: {
      DraftDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeDraft.ParamsDefinition;
    rid: 'ri.action.finalize-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-draft';

    signatures: finalizeDraft.Signatures;
  };
  apiName: 'finalizeDraft';
  type: 'action';
  unsanitizedApiName: 'finalize-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeDraft: finalizeDraft = {
  apiName: 'finalizeDraft',
  type: 'action',
  unsanitizedApiName: 'finalize-draft',
  osdkMetadata: $osdkMetadata,
};
