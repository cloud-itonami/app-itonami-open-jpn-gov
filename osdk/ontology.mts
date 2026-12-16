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

export const objMinistryDirectoryEntry = defineObject({
  apiName: "MinistryDirectoryEntry",
  displayName: "Ministry Directory Entry",
  pluralDisplayName: "Ministry Directory Entrys",
  description: "A single entry in the public directory of Japanese central government ministries and agencies, sourced from the 38-entry roster in worker/src/roster.ts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ministryNameJa: str(),
    ministryNameEn: str(),
    ministryDid: str(),
    isMinistry: bool(),
    lastSyncedAt: ts(),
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

export const objStatuteDocument = defineObject({
  apiName: "StatuteDocument",
  displayName: "Statute Document",
  pluralDisplayName: "Statute Documents",
  description: "A Japanese statute (法令) retrieved via the e-Gov API proxy, representing a single law, cabinet order, or regulation.",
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

export const objMinistryResolveRequest = defineObject({
  apiName: "MinistryResolveRequest",
  displayName: "Ministry Resolve Request",
  pluralDisplayName: "Ministry Resolve Requests",
  description: "An inbound request to resolve a ministry name or abbreviation to its canonical DID, processed by the resolveMinistryDid action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryText: str(),
    resolvedDid: str(),
    isResolved: bool(),
    requestedAt: ts(),
    confidenceScore: dbl(),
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

export const objStatuteSearchQuery = defineObject({
  apiName: "StatuteSearchQuery",
  displayName: "Statute Search Query",
  pluralDisplayName: "Statute Search Querys",
  description: "A search query submitted against the e-Gov 法令 API proxy, capturing the search parameters and result set metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    searchTerm: str(),
    resultCount: int(),
    searchTimestamp: ts(),
    isCached: bool(),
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

export const objLawTypeClassification = defineObject({
  apiName: "LawTypeClassification",
  displayName: "Law Type Classification",
  pluralDisplayName: "Law Type Classifications",
  description: "A DMN-driven classification record assigning a statute to a legal type category per dmn/law-type-classification.dmn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classificationLabel: str(),
    confidence: dbl(),
    classifiedAt: ts(),
    isOverride: bool(),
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

export const objMinistryRecord = defineObject({
  apiName: "MinistryRecord",
  displayName: "Ministry Record",
  pluralDisplayName: "Ministry Records",
  description: "The canonical AT Protocol record for a ministry, fetched from the PDS and used as the authoritative source for DID lookups.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordDid: str(),
    recordUri: str(),
    rosterIndex: int(),
    isActive: bool(),
    fetchedAt: ts(),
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

export const linkMinistryDirectoryEntryHasMinistryRecord = defineLink({
  apiName: "ministryDirectoryEntryHasMinistryRecord",
  one: {
    object: objMinistryDirectoryEntry,
    metadata: {
      apiName: "ministryRecords",
      displayName: "ministryRecords",
      pluralDisplayName: "ministryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinistryRecord,
    metadata: {
      apiName: "directoryEntry",
      displayName: "directoryEntry",
      pluralDisplayName: "directoryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteSearchQueryReturnsStatuteDocument = defineLink({
  apiName: "statuteSearchQueryReturnsStatuteDocument",
  one: {
    object: objStatuteSearchQuery,
    metadata: {
      apiName: "statuteDocuments",
      displayName: "statuteDocuments",
      pluralDisplayName: "statuteDocuments",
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

export const linkStatuteDocumentHasLawTypeClassification = defineLink({
  apiName: "statuteDocumentHasLawTypeClassification",
  one: {
    object: objStatuteDocument,
    metadata: {
      apiName: "lawTypeClassifications",
      displayName: "lawTypeClassifications",
      pluralDisplayName: "lawTypeClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLawTypeClassification,
    metadata: {
      apiName: "statuteDocument",
      displayName: "statuteDocument",
      pluralDisplayName: "statuteDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMinistryResolveRequestResolvesMinistryDirectoryE = defineLink({
  apiName: "ministryResolveRequestResolvesMinistryDirectoryE",
  one: {
    object: objMinistryResolveRequest,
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
      apiName: "resolveRequest",
      displayName: "resolveRequest",
      pluralDisplayName: "resolveRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMinistryRecordHostsStatuteDocument = defineLink({
  apiName: "ministryRecordHostsStatuteDocument",
  one: {
    object: objMinistryRecord,
    metadata: {
      apiName: "statuteDocuments",
      displayName: "statuteDocuments",
      pluralDisplayName: "statuteDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteDocument,
    metadata: {
      apiName: "ministryRecord",
      displayName: "ministryRecord",
      pluralDisplayName: "ministryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openJpnGovDirectoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openJpnGovDirectoryGovernedRecords",
      displayName: "openJpnGovDirectoryGovernedRecords",
      pluralDisplayName: "openJpnGovDirectoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinistryDirectoryEntry,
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
  apiName: "openJpnGovDirectoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openJpnGovDirectoryDomainItems",
      displayName: "openJpnGovDirectoryDomainItems",
      pluralDisplayName: "openJpnGovDirectoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinistryDirectoryEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCacheStatuteSearch = defineCreateObjectAction({
  objectType: objStatuteSearchQuery,
  apiName: "cache-statute-search",
  displayName: "Cache Statute Search",
  description: "Marks a statute search query as cached for subsequent identical lookups, reducing e-Gov API calls.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    searchTerm: reqStr(),
    resultCount: reqInt(),
    searchTimestamp: reqTs(),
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
  description: "Applies the DMN decision table (law-type-classification.dmn) to assign a legal type classification to a statute document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    classificationLabel: reqStr(),
    confidence: reqDbl(),
    classifiedAt: reqTs(),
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
  description: "Re-fetches the ministry directory entry from the AT Protocol PDS and updates the roster sync timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ministryNameJa: reqStr(),
    ministryNameEn: reqStr(),
    ministryDid: reqStr(),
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
  description: "Processes a ministry name query against the roster and AT PDS records to produce a canonical DID resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryText: reqStr(),
    resolvedDid: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncMinistryRoster = defineCreateObjectAction({
  objectType: objMinistryRecord,
  apiName: "sync-ministry-roster",
  displayName: "Sync Ministry Roster",
  description: "Synchronizes the full 38-entry ministry roster from worker/src/roster.ts into the ontology, updating all ministry records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordDid: reqStr(),
    recordUri: reqStr(),
    rosterIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
