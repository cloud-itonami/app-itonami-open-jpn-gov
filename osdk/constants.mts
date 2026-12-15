export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-jpn-gov" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-jpn-gov-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openjpngov" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenJpnGov" as const;
export const ONTOLOGY_DISPLAY_NAME = "Japanese Central Government Directory" as const;
export const ONTOLOGY_SUMMARY = "Public reference ontology for the Japanese central government directory, ministry registry, and e-Gov statute proxy — read-only, no PII, no outbound decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/open-jpn-gov-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MinistryRecord": "entityId",
  "StatuteDocument": "entityId",
  "MinistryDirectoryEntry": "entityId",
  "StatuteSearchQuery": "entityId",
  "LawTypeClassification": "entityId",
  "MinistryResolveRequest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-ministry-roster": {
    "objectType": "MinistryRecord",
    "primaryKey": "entityId"
  },
  "resolve-ministry-did": {
    "objectType": "MinistryResolveRequest",
    "primaryKey": "entityId"
  },
  "classify-statute-type": {
    "objectType": "LawTypeClassification",
    "primaryKey": "entityId"
  },
  "cache-statute-search": {
    "objectType": "StatuteSearchQuery",
    "primaryKey": "entityId"
  },
  "refresh-directory-entry": {
    "objectType": "MinistryDirectoryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
