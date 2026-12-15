import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openMatter {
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
    matterCategory: {
      displayName: 'MatterCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterClosedAt: {
      displayName: 'MatterClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    matterOpenedAt: {
      displayName: 'MatterOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    matterPriority: {
      displayName: 'MatterPriority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    matterStatus: {
      displayName: 'MatterStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterTitle: {
      displayName: 'MatterTitle';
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
   * Creates a new matter record with initial status set to open and records the opening timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matterCategory: ActionParam.PrimitiveType<'string'>;

    readonly matterClosedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly matterOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly matterPriority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly matterStatus: ActionParam.PrimitiveType<'string'>;

    readonly matterTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new matter record with initial status set to open and records the opening timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openMatter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openMatter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new matter record with initial status set to open and records the opening timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} matterCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [matterClosedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [matterOpenedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [matterPriority]
 * @param {ActionParam.PrimitiveType<"string">} matterStatus
 * @param {ActionParam.PrimitiveType<"string">} matterTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openMatter extends ActionDefinition<openMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openMatter';
    description: 'Creates a new matter record with initial status set to open and records the opening timestamp.';
    displayName: 'Open Matter';
    modifiedEntities: {
      MatterRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: openMatter.ParamsDefinition;
    rid: 'ri.action.open-matter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-matter';

    signatures: openMatter.Signatures;
  };
  apiName: 'openMatter';
  type: 'action';
  unsanitizedApiName: 'open-matter';
  osdkMetadata: typeof $osdkMetadata;
}

export const openMatter: openMatter = {
  apiName: 'openMatter',
  type: 'action',
  unsanitizedApiName: 'open-matter',
  osdkMetadata: $osdkMetadata,
};
