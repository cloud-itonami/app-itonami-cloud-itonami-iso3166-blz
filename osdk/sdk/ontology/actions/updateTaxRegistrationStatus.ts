import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateTaxRegistrationStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingFrequency: {
      displayName: 'FilingFrequency';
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
    gstNumber: {
      displayName: 'GstNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxRegId: {
      displayName: 'TaxRegId';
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
   * Update the status of an existing tax registration record based on authority feedback.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingFrequency: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gstNumber: ActionParam.PrimitiveType<'string'>;

    readonly lastFilingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly taxRegId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the status of an existing tax registration record based on authority feedback.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTaxRegistrationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTaxRegistrationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the status of an existing tax registration record based on authority feedback.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingFrequency
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gstNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFilingDate]
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"string">} taxRegId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateTaxRegistrationStatus extends ActionDefinition<updateTaxRegistrationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTaxRegistrationStatus';
    description: 'Update the status of an existing tax registration record based on authority feedback.';
    displayName: 'Update Tax Registration Status';
    modifiedEntities: {
      TaxRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: updateTaxRegistrationStatus.ParamsDefinition;
    rid: 'ri.action.update-tax-registration-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-tax-registration-status';

    signatures: updateTaxRegistrationStatus.Signatures;
  };
  apiName: 'updateTaxRegistrationStatus';
  type: 'action';
  unsanitizedApiName: 'update-tax-registration-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTaxRegistrationStatus: updateTaxRegistrationStatus = {
  apiName: 'updateTaxRegistrationStatus',
  type: 'action',
  unsanitizedApiName: 'update-tax-registration-status',
  osdkMetadata: $osdkMetadata,
};
