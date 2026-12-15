export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8411-electoral" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-841-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electoraladministrationfilingreceipt" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8411Electo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electoral Filing Receipt & Formal Review" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the receiving side of an election under ISIC Rev.5 8411: filing receipt, formal review, deficiency notice, and public register entry." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electoral-administration-filing-receipt-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FilingReceipt": "entityId",
  "FormalReview": "entityId",
  "DeficiencyNotice": "entityId",
  "PublicRegisterEntry": "entityId",
  "FilingCatalogEntry": "entityId",
  "AuditLedgerRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "acknowledge-filing-receipt": {
    "objectType": "FilingReceipt",
    "primaryKey": "entityId"
  },
  "initiate-formal-review": {
    "objectType": "FormalReview",
    "primaryKey": "entityId"
  },
  "issue-deficiency-notice": {
    "objectType": "DeficiencyNotice",
    "primaryKey": "entityId"
  },
  "register-public-entry": {
    "objectType": "PublicRegisterEntry",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-event": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
