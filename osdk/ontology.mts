import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMatterRecord = defineObject({
  apiName: "MatterRecord",
  displayName: "Matter Record",
  pluralDisplayName: "Matter Records",
  description: "A legal matter tracked through the etzhayyim lawyer portal, representing the full lifecycle from intake to resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterStatus: str(),
    openedAt: ts(),
    priorityLevel: int(),
    isUrgent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDraftDocument = defineObject({
  apiName: "DraftDocument",
  displayName: "Draft Document",
  pluralDisplayName: "Draft Documents",
  description: "A working draft artifact associated with a matter, subject to finalize-before-freeze governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftContent: str(),
    draftVersion: int(),
    isFinalized: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrantRecord = defineObject({
  apiName: "GrantRecord",
  displayName: "Grant Record",
  pluralDisplayName: "Grant Records",
  description: "An access grant record controlling who may view or act on a matter, with revocation capability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantedTo: str(),
    grantScope: str(),
    grantedAt: ts(),
    isRevoked: bool(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrandManifest = defineObject({
  apiName: "BrandManifest",
  displayName: "Brand Manifest",
  pluralDisplayName: "Brand Manifests",
  description: "A frozen brand manifest artifact that locks the etzhayyim visual and structural identity for the portal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    isFrozen: bool(),
    frozenAt: ts(),
    brandVersion: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatcherRelay = defineObject({
  apiName: "DispatcherRelay",
  displayName: "Dispatcher Relay",
  pluralDisplayName: "Dispatcher Relays",
  description: "The edge relay endpoint that proxies requests to dispatcher.etzhayyim.com, with health probe tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayHost: str(),
    isHealthy: bool(),
    lastProbeAt: ts(),
    probeLatencyMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasDrafts = defineLink({
  apiName: "matterHasDrafts",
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

export const linkMatterHasGrants = defineLink({
  apiName: "matterHasGrants",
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

export const linkDraftValidatedByManifest = defineLink({
  apiName: "draftValidatedByManifest",
  one: {
    object: objDraftDocument,
    metadata: {
      apiName: "validatedManifests",
      displayName: "validatedManifests",
      pluralDisplayName: "validatedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandManifest,
    metadata: {
      apiName: "validatingDraft",
      displayName: "validatingDraft",
      pluralDisplayName: "validatingDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterRoutedViaRelay = defineLink({
  apiName: "matterRoutedViaRelay",
  one: {
    object: objMatterRecord,
    metadata: {
      apiName: "relayEndpoints",
      displayName: "relayEndpoints",
      pluralDisplayName: "relayEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatcherRelay,
    metadata: {
      apiName: "routedMatter",
      displayName: "routedMatter",
      pluralDisplayName: "routedMatter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrantScopedToManifest = defineLink({
  apiName: "grantScopedToManifest",
  one: {
    object: objGrantRecord,
    metadata: {
      apiName: "scopedManifests",
      displayName: "scopedManifests",
      pluralDisplayName: "scopedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandManifest,
    metadata: {
      apiName: "scopingGrant",
      displayName: "scopingGrant",
      pluralDisplayName: "scopingGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "etzhayyimLawyerPortalToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "etzhayyimLawyerPortalGovernedRecords",
      displayName: "etzhayyimLawyerPortalGovernedRecords",
      pluralDisplayName: "etzhayyimLawyerPortalGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "etzhayyimLawyerPortalToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "etzhayyimLawyerPortalDomainItems",
      displayName: "etzhayyimLawyerPortalDomainItems",
      pluralDisplayName: "etzhayyimLawyerPortalDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatterRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenMatter = defineCreateObjectAction({
  objectType: objMatterRecord,
  apiName: "open-matter",
  displayName: "Open Matter",
  description: "Creates a new matter record and sets its status to open, initiating the legal matter lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterStatus: reqStr(),
    openedAt: reqTs(),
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
  description: "Marks a draft document as finalized, computing its validation digest and locking further edits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftContent: reqStr(),
    draftVersion: reqInt(),
    isFinalized: reqBool(),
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
  description: "Freezes the brand manifest making it immutable, recording the frozen timestamp and digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    isFrozen: reqBool(),
    frozenAt: reqTs(),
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
  description: "Revokes an active access grant, setting isRevoked to true and recording the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantedTo: reqStr(),
    grantScope: reqStr(),
    grantedAt: reqTs(),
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
  description: "Executes a health probe against the dispatcher relay endpoint, updating health status and latency metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayHost: reqStr(),
    isHealthy: reqBool(),
    lastProbeAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
