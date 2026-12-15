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
  description: "Common governed interface for cloud-itonami/app-itonami-open-jpn-gov under ADR-2608130100 and ADR-0093.",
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

export const objMinistryRecord = defineObject({
  apiName: "MinistryRecord",
  displayName: "府省庁 Record",
  pluralDisplayName: "府省庁 Records",
  description: "A single entry in the 38-entry ministry roster (roster.ts), representing a Japanese central government ministry or agency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ministryNameJa: str(),
    ministryNameEn: str(),
    ministryCode: str(),
    establishedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteDocument = defineObject({
  apiName: "StatuteDocument",
  displayName: "法令 Document",
  pluralDisplayName: "法令 Documents",
  description: "A statute or legal document retrieved via the e-Gov 法令 API proxy (xrpc-proxy.ts), representing a single law, cabinet order, or regulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteTitleJa: str(),
    statuteTitleEn: str(),
    statuteType: str(),
    enactmentDate: ts(),
    revisionCount: int(),
    isCurrentlyInForce: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinistryDirectoryEntry = defineObject({
  apiName: "MinistryDirectoryEntry",
  displayName: "府省庁 Directory Entry",
  pluralDisplayName: "府省庁 Directory Entrys",
  description: "A PDS (AT Protocol) record entry in the kotoba registry (registry.ts) mapping a ministry to its DID and directory metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pdsDid: str(),
    directorySlug: str(),
    lastSyncedAt: ts(),
    syncStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteSearchQuery = defineObject({
  apiName: "StatuteSearchQuery",
  displayName: "法令 Search Query",
  pluralDisplayName: "法令 Search Querys",
  description: "A recorded search request against the e-Gov statute proxy, used for audit and caching purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryTextJa: str(),
    queryTextEn: str(),
    resultCount: int(),
    executedAt: ts(),
    cachedResult: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLawTypeClassification = defineObject({
  apiName: "LawTypeClassification",
  displayName: "法令種別 Classification",
  pluralDisplayName: "法令種別 Classifications",
  description: "A classification rule from the DMN decision table (law-type-classification.dmn) used to categorize statutes by legal type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classificationCode: str(),
    classificationLabelJa: str(),
    classificationLabelEn: str(),
    priority: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinistryResolveRequest = defineObject({
  apiName: "MinistryResolveRequest",
  displayName: "府省庁 Resolve Request",
  pluralDisplayName: "府省庁 Resolve Requests",
  description: "An inbound request to resolve a ministry DID lookup, as handled by the BPMN resolve-ministry flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestedMinistryName: str(),
    resolvedDid: str(),
    resolutionTimestamp: ts(),
    resolutionOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMinistryHasDirectoryEntry = defineLink({
  apiName: "ministryHasDirectoryEntry",
  one: {
    object: objMinistryRecord,
    metadata: {
      apiName: "directoryEntries",
      displayName: "directoryEntries",
      pluralDisplayName: "directoryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinistryDirectoryEntry,
    metadata: {
      apiName: "ministryRecord",
      displayName: "ministryRecord",
      pluralDisplayName: "ministryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMinistryIssuedStatute = defineLink({
  apiName: "ministryIssuedStatute",
  one: {
    object: objMinistryRecord,
    metadata: {
      apiName: "issuedStatutes",
      displayName: "issuedStatutes",
      pluralDisplayName: "issuedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteDocument,
    metadata: {
      apiName: "issuingMinistry",
      displayName: "issuingMinistry",
      pluralDisplayName: "issuingMinistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteClassifiedByLawType = defineLink({
  apiName: "statuteClassifiedByLawType",
  one: {
    object: objStatuteDocument,
    metadata: {
      apiName: "classifications",
      displayName: "classifications",
      pluralDisplayName: "classifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLawTypeClassification,
    metadata: {
      apiName: "classifiedStatute",
      displayName: "classifiedStatute",
      pluralDisplayName: "classifiedStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDirectoryEntryResolvedByRequest = defineLink({
  apiName: "directoryEntryResolvedByRequest",
  one: {
    object: objMinistryDirectoryEntry,
    metadata: {
      apiName: "resolveRequests",
      displayName: "resolveRequests",
      pluralDisplayName: "resolveRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinistryResolveRequest,
    metadata: {
      apiName: "resolvedDirectoryEntry",
      displayName: "resolvedDirectoryEntry",
      pluralDisplayName: "resolvedDirectoryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSearchQueryReturnedStatute = defineLink({
  apiName: "searchQueryReturnedStatute",
  one: {
    object: objStatuteSearchQuery,
    metadata: {
      apiName: "returnedStatutes",
      displayName: "returnedStatutes",
      pluralDisplayName: "returnedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteDocument,
    metadata: {
      apiName: "searchQuery",
      displayName: "searchQuery",
      pluralDisplayName: "searchQuery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSyncMinistryRoster = defineCreateObjectAction({
  objectType: objMinistryRecord,
  apiName: "sync-ministry-roster",
  displayName: "Sync Ministry Roster",
  description: "Refresh the 38-entry ministry roster from the authoritative source, updating isActive and establishedDate fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ministryNameJa: reqStr(),
    ministryNameEn: reqStr(),
    ministryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveMinistryDid = defineCreateObjectAction({
  objectType: objMinistryResolveRequest,
  apiName: "resolve-ministry-did",
  displayName: "Resolve Ministry DID",
  description: "Execute the BPMN resolve-ministry flow to look up a ministry's DID from the directory entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestedMinistryName: reqStr(),
    resolvedDid: reqStr(),
    resolutionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyStatuteType = defineCreateObjectAction({
  objectType: objLawTypeClassification,
  apiName: "classify-statute-type",
  displayName: "Classify Statute Type",
  description: "Apply the DMN law-type-classification decision table to assign a classification to a statute document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    classificationCode: reqStr(),
    classificationLabelJa: reqStr(),
    classificationLabelEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCacheStatuteSearch = defineCreateObjectAction({
  objectType: objStatuteSearchQuery,
  apiName: "cache-statute-search",
  displayName: "Cache Statute Search Result",
  description: "Store a statute search query result for subsequent identical queries to be served from cache.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryTextJa: reqStr(),
    queryTextEn: reqStr(),
    resultCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshDirectoryEntry = defineCreateObjectAction({
  objectType: objMinistryDirectoryEntry,
  apiName: "refresh-directory-entry",
  displayName: "Refresh Directory Entry",
  description: "Re-sync a single ministry directory entry from its AT Protocol PDS record, updating lastSyncedAt and syncStatus.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pdsDid: reqStr(),
    directorySlug: reqStr(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
