export const Agencies = Object.freeze({
  HOSPITAL: "hospital",
  POLICE: "police",
  CITY: "city_government",
  FINANCIAL: "financial_institution"
});

export const Purposes = Object.freeze({
  EMERGENCY_CARE: "emergency_care",
  MISSING_PERSON: "missing_person",
  GUARDIAN_CONSENT: "guardian_consent",
  BENEFITS_ELIGIBILITY: "benefits_eligibility",
  COURT_ORDER: "court_order",
  FINANCIAL_CONSENT: "financial_consent"
});

export const DataScopes = Object.freeze({
  CARE_CONTACT: "care_contact",
  MEDICAL_ALERT: "medical_alert",
  FAMILY_LINK: "family_link",
  BIOMETRIC_MATCH_RESULT: "biometric_match_result",
  CRIMINAL_STATUS_RESULT: "criminal_status_result",
  FINANCIAL_SUMMARY_RESULT: "financial_summary_result"
});

const policy = [
  {
    requester: Agencies.HOSPITAL,
    purpose: Purposes.EMERGENCY_CARE,
    allowedScopes: [DataScopes.CARE_CONTACT, DataScopes.MEDICAL_ALERT, DataScopes.FAMILY_LINK],
    requiredBasis: ["emergency necessity", "licensed care role"],
    responseRule: "return minimum necessary care facts, not full medical history"
  },
  {
    requester: Agencies.POLICE,
    purpose: Purposes.MISSING_PERSON,
    allowedScopes: [DataScopes.CARE_CONTACT, DataScopes.FAMILY_LINK, DataScopes.BIOMETRIC_MATCH_RESULT],
    requiredBasis: ["active missing-person case", "case number", "supervisor approval"],
    responseRule: "return identity match result and safe contact route, not raw biometrics"
  },
  {
    requester: Agencies.CITY,
    purpose: Purposes.BENEFITS_ELIGIBILITY,
    allowedScopes: [DataScopes.CARE_CONTACT, DataScopes.FAMILY_LINK],
    requiredBasis: ["benefits application", "data-subject or guardian consent"],
    responseRule: "return eligibility-support facts only"
  },
  {
    requester: Agencies.FINANCIAL,
    purpose: Purposes.FINANCIAL_CONSENT,
    allowedScopes: [DataScopes.FINANCIAL_SUMMARY_RESULT],
    requiredBasis: ["explicit consumer consent", "institutional compliance approval"],
    responseRule: "return summary result only, not raw account ledger"
  },
  {
    requester: Agencies.POLICE,
    purpose: Purposes.COURT_ORDER,
    allowedScopes: [DataScopes.CRIMINAL_STATUS_RESULT],
    requiredBasis: ["valid court order or statutory authority", "case number"],
    responseRule: "return status result only under audited lawful process"
  }
];

export function accessPolicy() {
  return {
    principle: "federated minimum-necessary queries with no general-purpose person search",
    prohibited: [
      "raw biometric export",
      "full medical history disclosure",
      "mental-health or substance-use disclosure without specific legal basis",
      "full financial account scraping",
      "secret family surveillance",
      "cross-agency identity scoring"
    ],
    policy
  };
}

export function evaluateAccessRequest(input) {
  const match = policy.find((rule) =>
    rule.requester === input?.requester &&
    rule.purpose === input?.purpose &&
    rule.allowedScopes.includes(input?.scope)
  );

  if (!match) {
    return deny("scope_not_allowed_for_requester_and_purpose");
  }

  const suppliedBasis = new Set(input.legalBasis ?? []);
  const missingBasis = match.requiredBasis.filter((basis) => !suppliedBasis.has(basis));
  if (missingBasis.length > 0) {
    return {
      allowed: false,
      reason: "missing_required_legal_basis",
      missingBasis,
      responseRule: match.responseRule
    };
  }

  return {
    allowed: true,
    reason: "minimum_necessary_query_allowed",
    scope: input.scope,
    responseRule: match.responseRule,
    disclosureMode: "result_or_alert_only"
  };
}

export function evaluateAccessRequestWithAudit(store, input) {
  const decision = evaluateAccessRequest(input);
  const audit = {
    id: cryptoRandomId(),
    requester: input?.requester ?? null,
    purpose: input?.purpose ?? null,
    scope: input?.scope ?? null,
    subjectMemberId: input?.subjectMemberId ?? null,
    caseReference: input?.caseReference ?? null,
    allowed: decision.allowed,
    reason: decision.reason,
    disclosureMode: decision.disclosureMode,
    createdAt: new Date().toISOString()
  };
  store.auditLogs.push(audit);
  return {
    decision,
    audit
  };
}

function cryptoRandomId() {
  return `audit_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function deny(reason) {
  return {
    allowed: false,
    reason,
    disclosureMode: "none"
  };
}
