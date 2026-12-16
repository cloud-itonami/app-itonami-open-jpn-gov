export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-jpn-gov" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-jpn-gov-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openjpngovdirectory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenJpnGov" as const;
export const ONTOLOGY_DISPLAY_NAME = "Japanese Central Government Directory" as const;
export const ONTOLOGY_SUMMARY = "Public reference ontology for the Japanese central government ministry directory, statute search, and ministry DID resolution, governing no actors and holding no keys." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "openJpnGovDirectoryToRepositoryAnchor",
    "fromObject": "MinistryDirectoryEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "openJpnGovDirectoryToCanonicalParent",
    "fromObject": "MinistryDirectoryEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/open-jpn-gov-directory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MinistryDirectoryEntry": "entityId",
  "StatuteDocument": "entityId",
  "MinistryResolveRequest": "entityId",
  "StatuteSearchQuery": "entityId",
  "LawTypeClassification": "entityId",
  "MinistryRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "cache-statute-search": {
    "objectType": "StatuteSearchQuery",
    "primaryKey": "entityId"
  },
  "classify-statute-type": {
    "objectType": "LawTypeClassification",
    "primaryKey": "entityId"
  },
  "refresh-directory-entry": {
    "objectType": "MinistryDirectoryEntry",
    "primaryKey": "entityId"
  },
  "resolve-ministry-did": {
    "objectType": "MinistryResolveRequest",
    "primaryKey": "entityId"
  },
  "sync-ministry-roster": {
    "objectType": "MinistryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
