import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDeficiencyNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deficiencyType: {
      displayName: 'DeficiencyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCured: {
      displayName: 'IsCured';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noticeIssuedAt: {
      displayName: 'NoticeIssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    remediationDeadline: {
      displayName: 'RemediationDeadline';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issues a formal deficiency notice to the submitting organization with a remediation deadline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deficiencyType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCured?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noticeIssuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly remediationDeadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a formal deficiency notice to the submitting organization with a remediation deadline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDeficiencyNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDeficiencyNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a formal deficiency notice to the submitting organization with a remediation deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deficiencyType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCured]
 * @param {ActionParam.PrimitiveType<"timestamp">} noticeIssuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} remediationDeadline
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDeficiencyNotice extends ActionDefinition<issueDeficiencyNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDeficiencyNotice';
    description: 'Issues a formal deficiency notice to the submitting organization with a remediation deadline.';
    displayName: 'Issue Deficiency Notice';
    modifiedEntities: {
      DeficiencyNotice: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDeficiencyNotice.ParamsDefinition;
    rid: 'ri.action.issue-deficiency-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-deficiency-notice';

    signatures: issueDeficiencyNotice.Signatures;
  };
  apiName: 'issueDeficiencyNotice';
  type: 'action';
  unsanitizedApiName: 'issue-deficiency-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDeficiencyNotice: issueDeficiencyNotice = {
  apiName: 'issueDeficiencyNotice',
  type: 'action',
  unsanitizedApiName: 'issue-deficiency-notice',
  osdkMetadata: $osdkMetadata,
};
