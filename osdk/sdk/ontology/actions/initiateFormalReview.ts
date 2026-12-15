import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFormalReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    reviewCompletedAt: {
      displayName: 'ReviewCompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewOutcome: {
      displayName: 'ReviewOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStartedAt: {
      displayName: 'ReviewStartedAt';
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
   * Creates a formal review record and begins automated compliance checks against the senkyo catalog.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewCompletedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewOutcome: ActionParam.PrimitiveType<'string'>;

    readonly reviewStartedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a formal review record and begins automated compliance checks against the senkyo catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFormalReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFormalReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a formal review record and begins automated compliance checks against the senkyo catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewCompletedAt
 * @param {ActionParam.PrimitiveType<"string">} [reviewerId]
 * @param {ActionParam.PrimitiveType<"string">} reviewOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewStartedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateFormalReview extends ActionDefinition<initiateFormalReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFormalReview';
    description: 'Creates a formal review record and begins automated compliance checks against the senkyo catalog.';
    displayName: 'Initiate Formal Review';
    modifiedEntities: {
      FormalReview: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFormalReview.ParamsDefinition;
    rid: 'ri.action.initiate-formal-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-formal-review';

    signatures: initiateFormalReview.Signatures;
  };
  apiName: 'initiateFormalReview';
  type: 'action';
  unsanitizedApiName: 'initiate-formal-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFormalReview: initiateFormalReview = {
  apiName: 'initiateFormalReview',
  type: 'action',
  unsanitizedApiName: 'initiate-formal-review',
  osdkMetadata: $osdkMetadata,
};
