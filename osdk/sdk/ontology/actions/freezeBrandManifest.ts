import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace freezeBrandManifest {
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
    manifestActive: {
      displayName: 'ManifestActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestBrandName: {
      displayName: 'ManifestBrandName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestFrozenAt: {
      displayName: 'ManifestFrozenAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    manifestIsicCode: {
      displayName: 'ManifestIsicCode';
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
   * Records the freeze timestamp on the brand manifest, locking the etzhayyim brand identity for this portal copy.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestBrandName: ActionParam.PrimitiveType<'string'>;

    readonly manifestFrozenAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly manifestIsicCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the freeze timestamp on the brand manifest, locking the etzhayyim brand identity for this portal copy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: freezeBrandManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<freezeBrandManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the freeze timestamp on the brand manifest, locking the etzhayyim brand identity for this portal copy.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [manifestActive]
 * @param {ActionParam.PrimitiveType<"string">} manifestBrandName
 * @param {ActionParam.PrimitiveType<"timestamp">} manifestFrozenAt
 * @param {ActionParam.PrimitiveType<"string">} manifestIsicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface freezeBrandManifest extends ActionDefinition<freezeBrandManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'freezeBrandManifest';
    description: 'Records the freeze timestamp on the brand manifest, locking the etzhayyim brand identity for this portal copy.';
    displayName: 'Freeze Brand Manifest';
    modifiedEntities: {
      BrandManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: freezeBrandManifest.ParamsDefinition;
    rid: 'ri.action.freeze-brand-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'freeze-brand-manifest';

    signatures: freezeBrandManifest.Signatures;
  };
  apiName: 'freezeBrandManifest';
  type: 'action';
  unsanitizedApiName: 'freeze-brand-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const freezeBrandManifest: freezeBrandManifest = {
  apiName: 'freezeBrandManifest',
  type: 'action',
  unsanitizedApiName: 'freeze-brand-manifest',
  osdkMetadata: $osdkMetadata,
};
