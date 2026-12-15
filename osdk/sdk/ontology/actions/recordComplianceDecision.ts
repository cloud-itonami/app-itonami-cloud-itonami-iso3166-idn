import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTrailHash: {
      displayName: 'AuditTrailHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
      nullable: true;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorSignature: {
      displayName: 'GovernorSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Appends an immutable audit-ledger record capturing a compliance decision outcome for a market-entry entity and its applicable statute provisions.
   */
  export interface Params {
    readonly auditTrailHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorSignature: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit-ledger record capturing a compliance decision outcome for a market-entry entity and its applicable statute provisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit-ledger record capturing a compliance decision outcome for a market-entry entity and its applicable statute provisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditTrailHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorSignature
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComplianceDecision extends ActionDefinition<recordComplianceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceDecision';
    description: 'Appends an immutable audit-ledger record capturing a compliance decision outcome for a market-entry entity and its applicable statute provisions.';
    displayName: 'Record Compliance Decision';
    modifiedEntities: {
      ComplianceRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceDecision.ParamsDefinition;
    rid: 'ri.action.record-compliance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-decision';

    signatures: recordComplianceDecision.Signatures;
  };
  apiName: 'recordComplianceDecision';
  type: 'action';
  unsanitizedApiName: 'record-compliance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceDecision: recordComplianceDecision = {
  apiName: 'recordComplianceDecision',
  type: 'action',
  unsanitizedApiName: 'record-compliance-decision',
  osdkMetadata: $osdkMetadata,
};
