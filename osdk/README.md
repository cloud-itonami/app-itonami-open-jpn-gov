<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-jpn-gov — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-jpn-gov-v1`
- **Display Name**: Japanese Central Government Directory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openJpnGovDirectoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openJpnGovDirectoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MinistryDirectoryEntry` (PK: `entityId`) — A single entry in the public directory of Japanese central government ministries and agencies, sourced from the 38-entry roster in worker/src/roster.ts.
- `StatuteDocument` (PK: `entityId`) — A Japanese statute (法令) retrieved via the e-Gov API proxy, representing a single law, cabinet order, or regulation.
- `MinistryResolveRequest` (PK: `entityId`) — An inbound request to resolve a ministry name or abbreviation to its canonical DID, processed by the resolveMinistryDid action.
- `StatuteSearchQuery` (PK: `entityId`) — A search query submitted against the e-Gov 法令 API proxy, capturing the search parameters and result set metadata.
- `LawTypeClassification` (PK: `entityId`) — A DMN-driven classification record assigning a statute to a legal type category per dmn/law-type-classification.dmn.
- `MinistryRecord` (PK: `entityId`) — The canonical AT Protocol record for a ministry, fetched from the PDS and used as the authoritative source for DID lookups.
