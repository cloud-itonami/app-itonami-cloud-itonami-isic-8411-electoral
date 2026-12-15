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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8411-electoral under ADR-2608130100 and ADR-0093.",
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

export const objFilingReceipt = defineObject({
  apiName: "FilingReceipt",
  displayName: "Filing Receipt",
  pluralDisplayName: "Filing Receipts",
  description: "A received filing document from a political organization, timestamped and acknowledged by the electoral authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingReference: str(),
    receivedAt: ts(),
    jurisdictionCode: str(),
    documentCount: int(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormalReview = defineObject({
  apiName: "FormalReview",
  displayName: "Formal Review",
  pluralDisplayName: "Formal Reviews",
  description: "The structured review process applied to a received filing, covering completeness, timeliness, and regulatory compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewStartedAt: ts(),
    reviewCompletedAt: ts(),
    reviewOutcome: str(),
    complianceScore: dbl(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeficiencyNotice = defineObject({
  apiName: "DeficiencyNotice",
  displayName: "Deficiency Notice",
  pluralDisplayName: "Deficiency Notices",
  description: "A formal notice issued to a submitting organization identifying gaps or defects in a filing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noticeIssuedAt: ts(),
    deficiencyType: str(),
    remediationDeadline: ts(),
    isCured: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicRegisterEntry = defineObject({
  apiName: "PublicRegisterEntry",
  displayName: "Public Register Entry",
  pluralDisplayName: "Public Register Entrys",
  description: "An entry in the public electoral register recording a completed and accepted filing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registeredAt: ts(),
    registerStatus: str(),
    publicationUrl: str(),
    auditTrailHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingCatalogEntry = defineObject({
  apiName: "FilingCatalogEntry",
  displayName: "Filing Catalog Entry",
  pluralDisplayName: "Filing Catalog Entrys",
  description: "A single row in the shared senkyo filing catalog defining what must be received, by whom, and by when.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogCode: str(),
    requiredDocuments: str(),
    deadlineDays: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable, append-only record in the audit ledger capturing state transitions and actions taken on filings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    previousState: str(),
    newState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFilingReceiptHasFormalReview = defineLink({
  apiName: "filingReceiptHasFormalReview",
  one: {
    object: objFilingReceipt,
    metadata: {
      apiName: "formalReviews",
      displayName: "formalReviews",
      pluralDisplayName: "formalReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormalReview,
    metadata: {
      apiName: "filingReceipt",
      displayName: "filingReceipt",
      pluralDisplayName: "filingReceipt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormalReviewGeneratedDeficiencyNotice = defineLink({
  apiName: "formalReviewGeneratedDeficiencyNotice",
  one: {
    object: objFormalReview,
    metadata: {
      apiName: "deficiencyNotices",
      displayName: "deficiencyNotices",
      pluralDisplayName: "deficiencyNotices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeficiencyNotice,
    metadata: {
      apiName: "formalReview",
      displayName: "formalReview",
      pluralDisplayName: "formalReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormalReviewProducedRegisterEntry = defineLink({
  apiName: "formalReviewProducedRegisterEntry",
  one: {
    object: objFormalReview,
    metadata: {
      apiName: "registerEntries",
      displayName: "registerEntries",
      pluralDisplayName: "registerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRegisterEntry,
    metadata: {
      apiName: "formalReview",
      displayName: "formalReview",
      pluralDisplayName: "formalReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingCatalogEntryGovernsFilingReceipt = defineLink({
  apiName: "filingCatalogEntryGovernsFilingReceipt",
  one: {
    object: objFilingCatalogEntry,
    metadata: {
      apiName: "filingReceipts",
      displayName: "filingReceipts",
      pluralDisplayName: "filingReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingReceipt,
    metadata: {
      apiName: "filingCatalogEntry",
      displayName: "filingCatalogEntry",
      pluralDisplayName: "filingCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordTracksFilingReceipt = defineLink({
  apiName: "auditLedgerRecordTracksFilingReceipt",
  one: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "filingReceipts",
      displayName: "filingReceipts",
      pluralDisplayName: "filingReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingReceipt,
    metadata: {
      apiName: "auditLedgerRecord",
      displayName: "auditLedgerRecord",
      pluralDisplayName: "auditLedgerRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAcknowledgeFilingReceipt = defineCreateObjectAction({
  objectType: objFilingReceipt,
  apiName: "acknowledge-filing-receipt",
  displayName: "Acknowledge Filing Receipt",
  description: "Marks a newly received filing as acknowledged and triggers formal review scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingReference: reqStr(),
    receivedAt: reqTs(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateFormalReview = defineCreateObjectAction({
  objectType: objFormalReview,
  apiName: "initiate-formal-review",
  displayName: "Initiate Formal Review",
  description: "Creates a formal review record and begins automated compliance checks against the senkyo catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStartedAt: reqTs(),
    reviewCompletedAt: reqTs(),
    reviewOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDeficiencyNotice = defineCreateObjectAction({
  objectType: objDeficiencyNotice,
  apiName: "issue-deficiency-notice",
  displayName: "Issue Deficiency Notice",
  description: "Issues a formal deficiency notice to the submitting organization with a remediation deadline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noticeIssuedAt: reqTs(),
    deficiencyType: reqStr(),
    remediationDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPublicEntry = defineCreateObjectAction({
  objectType: objPublicRegisterEntry,
  apiName: "register-public-entry",
  displayName: "Register Public Entry",
  description: "Adds a completed and accepted filing to the public electoral register with audit trail hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registeredAt: reqTs(),
    registerStatus: reqStr(),
    publicationUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEvent = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "append-audit-ledger-event",
  displayName: "Append Audit Ledger Event",
  description: "Appends an immutable event to the audit ledger capturing a state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
