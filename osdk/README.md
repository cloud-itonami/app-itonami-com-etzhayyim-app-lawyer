<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-com-etzhayyim-app-lawyer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-com-etzhayyim-app-lawy-v1`
- **Display Name**: Etzhayyim Lawyer Portal Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `etzhayyimLawyerPortalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `etzhayyimLawyerPortalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MatterRecord` (PK: `entityId`) — A legal matter tracked through the etzhayyim lawyer portal, representing the full lifecycle from intake to resolution.
- `DraftDocument` (PK: `entityId`) — A working draft artifact associated with a matter, subject to finalize-before-freeze governance.
- `GrantRecord` (PK: `entityId`) — An access grant record controlling who may view or act on a matter, with revocation capability.
- `BrandManifest` (PK: `entityId`) — A frozen brand manifest artifact that locks the etzhayyim visual and structural identity for the portal.
- `DispatcherRelay` (PK: `entityId`) — The edge relay endpoint that proxies requests to dispatcher.etzhayyim.com, with health probe tracking.
