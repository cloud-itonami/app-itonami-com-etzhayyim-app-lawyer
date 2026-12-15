import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GrantRecord } from './GrantRecord.js';
import type { BrandManifest } from './BrandManifest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DispatcherRelay {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'relayActive'
    | 'relayEndpoint'
    | 'relayLastHealthCheck'
    | 'relayLatencyMs'
    | 'relayRequestCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingGrant: $SingleLinkAccessor<GrantRecord>;
    readonly governingManifest: $SingleLinkAccessor<BrandManifest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayActive'
     */
    readonly relayActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayEndpoint'
     */
    readonly relayEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayLastHealthCheck'
     */
    readonly relayLastHealthCheck: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayLatencyMs'
     */
    readonly relayLatencyMs: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayRequestCount'
     */
    readonly relayRequestCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DispatcherRelay, DispatcherRelay.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispatcherRelay.Props = keyof DispatcherRelay.Props,
  > = $Osdk.Instance<DispatcherRelay, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispatcherRelay.Props = keyof DispatcherRelay.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DispatcherRelay extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DispatcherRelay';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DispatcherRelay.ObjectSet;
    props: DispatcherRelay.Props;
    linksType: DispatcherRelay.Links;
    strictProps: DispatcherRelay.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DispatcherRelay';
    description: 'The edge facade relay boundary that forwards /xrpc requests to dispatcher.etzhayyim.com without local judgment.';
    displayName: 'Dispatcher Relay';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authorizingGrant: $ObjectMetadata.Link<GrantRecord, false>;
      governingManifest: $ObjectMetadata.Link<BrandManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayActive'
       */
      relayActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayEndpoint'
       */
      relayEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayLastHealthCheck'
       */
      relayLastHealthCheck: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayLatencyMs'
       */
      relayLatencyMs: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayRequestCount'
       */
      relayRequestCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DispatcherRelay';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DispatcherRelay = {
  type: 'object',
  apiName: 'DispatcherRelay',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DispatcherRelay',
  },
} satisfies DispatcherRelay & { internalDoNotUseMetadata: { rid: string } } as DispatcherRelay;
