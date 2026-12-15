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
    relayActive: {
      displayName: 'RelayActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    relayEndpoint: {
      displayName: 'RelayEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayLastHealthCheck: {
      displayName: 'RelayLastHealthCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    relayLatencyMs: {
      displayName: 'RelayLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    relayRequestCount: {
      displayName: 'RelayRequestCount';
      multiplicity: false;
      nullable: true;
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
   * Executes a health check against the dispatcher relay endpoint and updates the last health check timestamp and latency measurement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly relayActive: ActionParam.PrimitiveType<'boolean'>;

    readonly relayEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly relayLastHealthCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly relayLatencyMs: ActionParam.PrimitiveType<'double'>;

    readonly relayRequestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a health check against the dispatcher relay endpoint and updates the last health check timestamp and latency measurement.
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
 * Executes a health check against the dispatcher relay endpoint and updates the last health check timestamp and latency measurement.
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
 * @param {ActionParam.PrimitiveType<"boolean">} relayActive
 * @param {ActionParam.PrimitiveType<"string">} relayEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} [relayLastHealthCheck]
 * @param {ActionParam.PrimitiveType<"double">} relayLatencyMs
 * @param {ActionParam.PrimitiveType<"integer">} [relayRequestCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeRelayHealth extends ActionDefinition<probeRelayHealth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeRelayHealth';
    description: 'Executes a health check against the dispatcher relay endpoint and updates the last health check timestamp and latency measurement.';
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
