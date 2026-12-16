import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace probeRelayHealth {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastProbeAt: {
      displayName: 'LastProbeAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    probeLatencyMs: {
      displayName: 'ProbeLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    relayHost: {
      displayName: 'RelayHost';
      multiplicity: false;
      nullable: false;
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
   * Executes a health probe against the dispatcher relay endpoint, updating health status and latency metrics.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy: ActionParam.PrimitiveType<'boolean'>;

    readonly lastProbeAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly probeLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly relayHost: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a health probe against the dispatcher relay endpoint, updating health status and latency metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: probeRelayHealth.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<probeRelayHealth.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a health probe against the dispatcher relay endpoint, updating health status and latency metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHealthy
 * @param {ActionParam.PrimitiveType<"timestamp">} lastProbeAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [probeLatencyMs]
 * @param {ActionParam.PrimitiveType<"string">} relayHost
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeRelayHealth extends ActionDefinition<probeRelayHealth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeRelayHealth';
    description: 'Executes a health probe against the dispatcher relay endpoint, updating health status and latency metrics.';
    displayName: 'Probe Relay Health';
    modifiedEntities: {
      DispatcherRelay: {
        created: true;
        modified: false;
      };
    };
    parameters: probeRelayHealth.ParamsDefinition;
    rid: 'ri.action.probe-relay-health';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'probe-relay-health';

    signatures: probeRelayHealth.Signatures;
  };
  apiName: 'probeRelayHealth';
  type: 'action';
  unsanitizedApiName: 'probe-relay-health';
  osdkMetadata: typeof $osdkMetadata;
}

export const probeRelayHealth: probeRelayHealth = {
  apiName: 'probeRelayHealth',
  type: 'action',
  unsanitizedApiName: 'probe-relay-health',
  osdkMetadata: $osdkMetadata,
};
