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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-blz under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated business entity (e.g. a cloud-itonami blueprint fork) seeking Belize market-entry compliance support.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    incorporationDate: ts(),
    isPublicSectorVendor: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for the operator with the Belize Government Procurement Board or equivalent public-procurement authority.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    status: str(),
    submittedAt: ts(),
    reviewedAt: ts(),
    completenessScore: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistration = defineObject({
  apiName: "TaxRegistration",
  displayName: "Tax Registration",
  pluralDisplayName: "Tax Registrations",
  description: "A record of the operator's local business and tax registration with the Belize Tax Service Department.",
  primaryKeyPropertyApiName: "taxRegId",
  titlePropertyApiName: "taxRegId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRegId: str(),
    gstNumber: str(),
    registrationStatus: str(),
    filingFrequency: str(),
    lastFilingDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalContentRule = defineObject({
  apiName: "LocalContentRule",
  displayName: "Local Content Rule",
  pluralDisplayName: "Local Content Rules",
  description: "A regulatory rule governing local-content requirements for government contracts in Belize.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCategory: str(),
    minimumLocalRatio: dbl(),
    effectiveDate: ts(),
    isEnforced: bool(),
    registrationId: str(),
    changeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The independent Market-Entry Compliance Governor actor that monitors, validates, and governs the operator's compliance journey.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorVersion: str(),
    lastAuditAt: ts(),
    isActive: bool(),
    alertThreshold: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A tracked regulatory change affecting Belize market-entry or procurement compliance requirements.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    changeDescription: str(),
    detectedAt: ts(),
    impactLevel: str(),
    requiresAction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorProcurementRegistration = defineLink({
  apiName: "operatorProcurementRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorTaxRegistration = defineLink({
  apiName: "operatorTaxRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementRegistrationLocalContentRule = defineLink({
  apiName: "procurementRegistrationLocalContentRule",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "procurementRegistration",
      displayName: "procurementRegistration",
      pluralDisplayName: "procurementRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkComplianceGovernorOperator = defineLink({
  apiName: "complianceGovernorOperator",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governedOperators",
      displayName: "governedOperators",
      pluralDisplayName: "governedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "complianceGovernor",
      displayName: "complianceGovernor",
      pluralDisplayName: "complianceGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRegulatoryChangeLocalContentRule = defineLink({
  apiName: "regulatoryChangeLocalContentRule",
  one: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "affectedRules",
      displayName: "affectedRules",
      pluralDisplayName: "affectedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "regulatoryChange",
      displayName: "regulatoryChange",
      pluralDisplayName: "regulatoryChange",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "changeId",
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Submit a new procurement registration for the operator with the Belize procurement authority.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTaxRegistrationStatus = defineCreateObjectAction({
  objectType: objTaxRegistration,
  apiName: "update-tax-registration-status",
  displayName: "Update Tax Registration Status",
  description: "Update the status of an existing tax registration record based on authority feedback.",
  status: "active",
  parameterConfiguration: {
    taxRegId: reqStr(),
    gstNumber: reqStr(),
    registrationStatus: reqStr(),
    filingFrequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "activate-compliance-governor",
  displayName: "Activate Compliance Governor",
  description: "Activate the compliance governor for an operator to begin monitoring and validation.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorVersion: reqStr(),
    lastAuditAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "flag-regulatory-change",
  displayName: "Flag Regulatory Change",
  description: "Record a newly detected regulatory change and assess its impact on affected operators.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    changeDescription: reqStr(),
    detectedAt: reqTs(),
    impactLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceLocalContentRule = defineCreateObjectAction({
  objectType: objLocalContentRule,
  apiName: "enforce-local-content-rule",
  displayName: "Enforce Local Content Rule",
  description: "Toggle enforcement status of a local-content rule and notify affected operators.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleCategory: reqStr(),
    minimumLocalRatio: reqDbl(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
