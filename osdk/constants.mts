export const REPO_FULL_NAME = "cloud-itonami/app-itonami-com-etzhayyim-app-lawyer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-com-etzhayyim-app-lawy-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.etzhayyimlawyerportal" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiComEtzhayyimAppLawyer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Lawyer Portal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the frozen etzhayyim-branded lawyer portal edge facade, modelling matters, grants, drafts, and the dispatcher relay boundary between the portal and the upstream dispatcher servic" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/etzhayyim-lawyer-portal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MatterRecord": "entityId",
  "GrantRecord": "entityId",
  "DraftDocument": "entityId",
  "DispatcherRelay": "entityId",
  "BrandManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-matter": {
    "objectType": "MatterRecord",
    "primaryKey": "entityId"
  },
  "revoke-grant": {
    "objectType": "GrantRecord",
    "primaryKey": "entityId"
  },
  "finalize-draft": {
    "objectType": "DraftDocument",
    "primaryKey": "entityId"
  },
  "probe-relay-health": {
    "objectType": "DispatcherRelay",
    "primaryKey": "entityId"
  },
  "freeze-brand-manifest": {
    "objectType": "BrandManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
