import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceLocalContentRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeId: {
      displayName: 'ChangeId';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    minimumLocalRatio: {
      displayName: 'MinimumLocalRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ruleCategory: {
      displayName: 'RuleCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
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
   * Toggle enforcement status of a local-content rule and notify affected operators.
   */
  export interface Params {
    readonly changeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly minimumLocalRatio: ActionParam.PrimitiveType<'double'>;

    readonly registrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ruleCategory: ActionParam.PrimitiveType<'string'>;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggle enforcement status of a local-content rule and notify affected operators.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceLocalContentRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceLocalContentRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggle enforcement status of a local-content rule and notify affected operators.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [changeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"double">} minimumLocalRatio
 * @param {ActionParam.PrimitiveType<"string">} [registrationId]
 * @param {ActionParam.PrimitiveType<"string">} ruleCategory
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceLocalContentRule extends ActionDefinition<enforceLocalContentRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceLocalContentRule';
    description: 'Toggle enforcement status of a local-content rule and notify affected operators.';
    displayName: 'Enforce Local Content Rule';
    modifiedEntities: {
      LocalContentRule: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceLocalContentRule.ParamsDefinition;
    rid: 'ri.action.enforce-local-content-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-local-content-rule';

    signatures: enforceLocalContentRule.Signatures;
  };
  apiName: 'enforceLocalContentRule';
  type: 'action';
  unsanitizedApiName: 'enforce-local-content-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceLocalContentRule: enforceLocalContentRule = {
  apiName: 'enforceLocalContentRule',
  type: 'action',
  unsanitizedApiName: 'enforce-local-content-rule',
  osdkMetadata: $osdkMetadata,
};
