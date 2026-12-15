import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-com-etzhayyim-app-lawyer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMatterRecord = defineObject({
  apiName: "MatterRecord",
  displayName: "Matter Record",
  pluralDisplayName: "Matter Records",
  description: "A legal matter tracked through the portal, representing a case or engagement that flows through the dispatcher relay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    matterCategory: str(),
    matterOpenedAt: ts(),
    matterClosedAt: ts(),
    matterPriority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrantRecord = defineObject({
  apiName: "GrantRecord",
  displayName: "Grant Record",
  pluralDisplayName: "Grant Records",
  description: "An authorization grant issued through the portal, controlling access to matter resources via the dispatcher relay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantScope: str(),
    grantIssuedAt: ts(),
    grantExpiresAt: ts(),
    grantRevoked: bool(),
    grantLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDraftDocument = defineObject({
  apiName: "DraftDocument",
  displayName: "Draft Document",
  pluralDisplayName: "Draft Documents",
  description: "A draft artifact produced within the portal, pending review or relay to the dispatcher.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftTitle: str(),
    draftContent: str(),
    draftCreatedAt: ts(),
    draftUpdatedAt: ts(),
    draftFinalized: bool(),
    draftVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatcherRelay = defineObject({
  apiName: "DispatcherRelay",
  displayName: "Dispatcher Relay",
  pluralDisplayName: "Dispatcher Relays",
  description: "The edge facade relay boundary that forwards /xrpc requests to dispatcher.etzhayyim.com without local judgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayEndpoint: str(),
    relayActive: bool(),
    relayLatencyMs: dbl(),
    relayLastHealthCheck: ts(),
    relayRequestCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrandManifest = defineObject({
  apiName: "BrandManifest",
  displayName: "Brand Manifest",
  pluralDisplayName: "Brand Manifests",
  description: "The frozen brand manifest artifact that defines the etzhayyim brand identity for this portal copy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestBrandName: str(),
    manifestFrozenAt: ts(),
    manifestIsicCode: str(),
    manifestActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasDraft = defineLink({
  apiName: "matterHasDraft",
  one: {
    object: objMatterRecord,
    metadata: {
      apiName: "draftDocuments",
      displayName: "draftDocuments",
      pluralDisplayName: "draftDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDraftDocument,
    metadata: {
      apiName: "parentMatter",
      displayName: "parentMatter",
      pluralDisplayName: "parentMatter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterHasGrant = defineLink({
  apiName: "matterHasGrant",
  one: {
    object: objMatterRecord,
    metadata: {
      apiName: "grantRecords",
      displayName: "grantRecords",
      pluralDisplayName: "grantRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrantRecord,
    metadata: {
      apiName: "parentMatter",
      displayName: "parentMatter",
      pluralDisplayName: "parentMatter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrantAuthorizesRelay = defineLink({
  apiName: "grantAuthorizesRelay",
  one: {
    object: objGrantRecord,
    metadata: {
      apiName: "authorizedRelays",
      displayName: "authorizedRelays",
      pluralDisplayName: "authorizedRelays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatcherRelay,
    metadata: {
      apiName: "authorizingGrant",
      displayName: "authorizingGrant",
      pluralDisplayName: "authorizingGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrandManifestGovernsRelay = defineLink({
  apiName: "brandManifestGovernsRelay",
  one: {
    object: objBrandManifest,
    metadata: {
      apiName: "governedRelays",
      displayName: "governedRelays",
      pluralDisplayName: "governedRelays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatcherRelay,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDraftBelongsToMatter = defineLink({
  apiName: "draftBelongsToMatter",
  one: {
    object: objDraftDocument,
    metadata: {
      apiName: "parentMatters",
      displayName: "parentMatters",
      pluralDisplayName: "parentMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterRecord,
    metadata: {
      apiName: "childDrafts",
      displayName: "childDrafts",
      pluralDisplayName: "childDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenMatter = defineCreateObjectAction({
  objectType: objMatterRecord,
  apiName: "open-matter",
  displayName: "Open Matter",
  description: "Creates a new matter record with initial status set to open and records the opening timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    matterCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeGrant = defineCreateObjectAction({
  objectType: objGrantRecord,
  apiName: "revoke-grant",
  displayName: "Revoke Grant",
  description: "Marks an existing grant record as revoked, immediately invalidating its authorization scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantScope: reqStr(),
    grantIssuedAt: reqTs(),
    grantExpiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeDraft = defineCreateObjectAction({
  objectType: objDraftDocument,
  apiName: "finalize-draft",
  displayName: "Finalize Draft",
  description: "Marks a draft document as finalized, incrementing the version counter and recording the finalization timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftContent: reqStr(),
    draftCreatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProbeRelayHealth = defineCreateObjectAction({
  objectType: objDispatcherRelay,
  apiName: "probe-relay-health",
  displayName: "Probe Relay Health",
  description: "Executes a health check against the dispatcher relay endpoint and updates the last health check timestamp and latency measurement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayEndpoint: reqStr(),
    relayActive: reqBool(),
    relayLatencyMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFreezeBrandManifest = defineCreateObjectAction({
  objectType: objBrandManifest,
  apiName: "freeze-brand-manifest",
  displayName: "Freeze Brand Manifest",
  description: "Records the freeze timestamp on the brand manifest, locking the etzhayyim brand identity for this portal copy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestBrandName: reqStr(),
    manifestFrozenAt: reqTs(),
    manifestIsicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
