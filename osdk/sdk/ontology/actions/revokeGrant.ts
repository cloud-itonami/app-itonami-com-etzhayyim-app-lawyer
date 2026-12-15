import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeGrant {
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
    grantExpiresAt: {
      displayName: 'GrantExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    grantIssuedAt: {
      displayName: 'GrantIssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    grantLevel: {
      displayName: 'GrantLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    grantRevoked: {
      displayName: 'GrantRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    grantScope: {
      displayName: 'GrantScope';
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
   * Marks an existing grant record as revoked, immediately invalidating its authorization scope.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantExpiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly grantIssuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly grantLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly grantRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly grantScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an existing grant record as revoked, immediately invalidating its authorization scope.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an existing grant record as revoked, immediately invalidating its authorization scope.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} grantExpiresAt
 * @param {ActionParam.PrimitiveType<"timestamp">} grantIssuedAt
 * @param {ActionParam.PrimitiveType<"integer">} [grantLevel]
 * @param {ActionParam.PrimitiveType<"boolean">} [grantRevoked]
 * @param {ActionParam.PrimitiveType<"string">} grantScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeGrant extends ActionDefinition<revokeGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeGrant';
    description: 'Marks an existing grant record as revoked, immediately invalidating its authorization scope.';
    displayName: 'Revoke Grant';
    modifiedEntities: {
      GrantRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeGrant.ParamsDefinition;
    rid: 'ri.action.revoke-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-grant';

    signatures: revokeGrant.Signatures;
  };
  apiName: 'revokeGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeGrant: revokeGrant = {
  apiName: 'revokeGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-grant',
  osdkMetadata: $osdkMetadata,
};
