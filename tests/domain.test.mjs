import assert from "node:assert/strict";
import {
  ConsentTypes,
  Roles,
  createConsentEvent,
  createFamily,
  createMember,
  createPhysicalId,
  createStore,
  resolveIdentityToken,
  safetyChecklist,
  verifyAuthorization
} from "../src/domain.mjs";
import {
  Agencies,
  DataScopes,
  Purposes,
  evaluateAccessRequest,
  evaluateAccessRequestWithAudit
} from "../src/accessPolicy.mjs";

const store = createStore();
const family = createFamily(store, { name: "Test Family" });
const guardian = createMember(store, {
  familyId: family.id,
  displayName: "Guardian",
  role: Roles.GUARDIAN
});
const child = createMember(store, {
  familyId: family.id,
  displayName: "Child",
  role: Roles.CHILD,
  guardianMemberId: guardian.id
});
createPhysicalId(store, {
  familyId: family.id,
  memberId: child.id,
  objectSerial: "TEST-SERIAL-001",
  objectType: "card",
  identityToken: "test-token-child-001"
});
const consent = createConsentEvent(store, {
  familyId: family.id,
  type: ConsentTypes.PICKUP,
  subjectMemberId: child.id,
  approvedByMemberId: guardian.id,
  reason: "test pickup",
  expiresAt: new Date(Date.now() + 60000).toISOString()
});

const verified = verifyAuthorization(store, {
  physicalObjectSerial: "TEST-SERIAL-001",
  consentEventId: consent.id
});
assert.equal(verified.verified, true);
assert.equal(verified.reason, "authorization_verified");

const wrongSerial = verifyAuthorization(store, {
  physicalObjectSerial: "WRONG",
  consentEventId: consent.id
});
assert.equal(wrongSerial.verified, false);
assert.equal(wrongSerial.reason, "physical_id_not_found");

const safety = safetyChecklist();
assert.equal(safety.storesRawBiometrics, false);
assert.equal(safety.storesBiometricTemplates, false);
assert.equal(safety.usesDeviceLocalBiometricUnlockOnly, true);

assert.throws(() => createConsentEvent(store, {
  familyId: family.id,
  type: ConsentTypes.MEDICAL,
  subjectMemberId: child.id,
  approvedByMemberId: child.id
}), /guardian or care provider/);

const allowedEmergencyCare = evaluateAccessRequest({
  requester: Agencies.HOSPITAL,
  purpose: Purposes.EMERGENCY_CARE,
  scope: DataScopes.MEDICAL_ALERT,
  legalBasis: ["emergency necessity", "licensed care role"]
});
assert.equal(allowedEmergencyCare.allowed, true);
assert.equal(allowedEmergencyCare.disclosureMode, "result_or_alert_only");

const resolved = resolveIdentityToken(store, {
  identityToken: "test-token-child-001"
});
assert.equal(resolved.found, true);
assert.equal(resolved.subject.memberId, child.id);
assert.equal(resolved.allowedNextStep, "submit_purpose_bound_access_request");

const auditedEmergencyCare = evaluateAccessRequestWithAudit(store, {
  requester: Agencies.HOSPITAL,
  purpose: Purposes.EMERGENCY_CARE,
  scope: DataScopes.MEDICAL_ALERT,
  subjectMemberId: resolved.subject.memberId,
  caseReference: "ER-TEST-001",
  legalBasis: ["emergency necessity", "licensed care role"]
});
assert.equal(auditedEmergencyCare.decision.allowed, true);
assert.equal(store.auditLogs.length, 1);
assert.equal(store.auditLogs[0].caseReference, "ER-TEST-001");

const deniedFinancialSearch = evaluateAccessRequest({
  requester: Agencies.POLICE,
  purpose: Purposes.MISSING_PERSON,
  scope: DataScopes.FINANCIAL_SUMMARY_RESULT,
  legalBasis: ["active missing-person case", "case number", "supervisor approval"]
});
assert.equal(deniedFinancialSearch.allowed, false);
assert.equal(deniedFinancialSearch.reason, "scope_not_allowed_for_requester_and_purpose");

const missingFinancialConsent = evaluateAccessRequest({
  requester: Agencies.FINANCIAL,
  purpose: Purposes.FINANCIAL_CONSENT,
  scope: DataScopes.FINANCIAL_SUMMARY_RESULT,
  legalBasis: ["institutional compliance approval"]
});
assert.equal(missingFinancialConsent.allowed, false);
assert.equal(missingFinancialConsent.reason, "missing_required_legal_basis");

console.log("domain tests passed");
