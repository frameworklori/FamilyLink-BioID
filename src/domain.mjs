import { createHash, randomUUID } from "node:crypto";

export const Roles = Object.freeze({
  GUARDIAN: "guardian",
  CHILD: "child",
  VULNERABLE_ADULT: "vulnerable_adult",
  TRUSTED_CONTACT: "trusted_contact",
  CARE_PROVIDER: "care_provider"
});

export const ConsentTypes = Object.freeze({
  PICKUP: "pickup_authorization",
  EMERGENCY: "emergency_contact",
  MEDICAL: "medical_release",
  WELFARE: "welfare_check",
  ID_RECOVERY: "identity_recovery"
});

export function nowIso() {
  return new Date().toISOString();
}

export function hashIdentifier(value, salt = "familylink-bioid-mvp") {
  if (!value || typeof value !== "string") {
    throw new Error("identifier value must be a non-empty string");
  }
  return createHash("sha256").update(`${salt}:${value}`).digest("hex");
}

export function createStore(seed = {}) {
  return {
    families: seed.families ?? [],
    members: seed.members ?? [],
    physicalIds: seed.physicalIds ?? [],
    consentEvents: seed.consentEvents ?? [],
    verificationLogs: seed.verificationLogs ?? [],
    auditLogs: seed.auditLogs ?? []
  };
}

export function createFamily(store, input) {
  assertString(input?.name, "family name");
  const family = {
    id: randomUUID(),
    name: input.name,
    purpose: input.purpose ?? "humanitarian_family_authorization",
    createdAt: nowIso()
  };
  store.families.push(family);
  return family;
}

export function createMember(store, input) {
  assertString(input?.familyId, "familyId");
  assertString(input?.displayName, "displayName");
  if (!Object.values(Roles).includes(input.role)) {
    throw new Error(`unsupported role: ${input.role}`);
  }
  requireFamily(store, input.familyId);

  const member = {
    id: randomUUID(),
    familyId: input.familyId,
    displayName: input.displayName,
    role: input.role,
    guardianMemberId: input.guardianMemberId ?? null,
    devicePublicKeyRef: input.devicePublicKeyRef ?? null,
    biometricStorage: "none_server_side",
    createdAt: nowIso()
  };
  store.members.push(member);
  return member;
}

export function createPhysicalId(store, input) {
  assertString(input?.familyId, "familyId");
  assertString(input?.memberId, "memberId");
  assertString(input?.objectSerial, "objectSerial");
  requireFamily(store, input.familyId);
  requireMember(store, input.memberId);

  const physicalId = {
    id: randomUUID(),
    familyId: input.familyId,
    memberId: input.memberId,
    objectType: input.objectType ?? "card",
    objectSerialHash: hashIdentifier(input.objectSerial),
    identityToken: input.identityToken ?? `flbioid_${randomUUID()}`,
    status: "active",
    createdAt: nowIso()
  };
  store.physicalIds.push(physicalId);
  return physicalId;
}

export function resolveIdentityToken(store, input) {
  assertString(input?.identityToken, "identityToken");
  const physicalId = store.physicalIds.find((item) => item.identityToken === input.identityToken);
  if (!physicalId || physicalId.status !== "active") {
    return {
      found: false,
      reason: "identity_token_not_found",
      subject: null,
      allowedNextStep: "contact_public_emergency_channel"
    };
  }

  const member = requireMember(store, physicalId.memberId);
  return {
    found: true,
    reason: "identity_token_resolved",
    physicalId: physicalId.id,
    subject: {
      memberId: member.id,
      familyId: member.familyId,
      role: member.role
    },
    allowedNextStep: "submit_purpose_bound_access_request"
  };
}

export function createConsentEvent(store, input) {
  assertString(input?.familyId, "familyId");
  assertString(input?.subjectMemberId, "subjectMemberId");
  assertString(input?.approvedByMemberId, "approvedByMemberId");
  if (!Object.values(ConsentTypes).includes(input.type)) {
    throw new Error(`unsupported consent type: ${input.type}`);
  }
  requireFamily(store, input.familyId);
  const subject = requireMember(store, input.subjectMemberId);
  const approver = requireMember(store, input.approvedByMemberId);
  if (![Roles.GUARDIAN, Roles.CARE_PROVIDER].includes(approver.role)) {
    throw new Error("consent approver must be a guardian or care provider");
  }
  if (subject.familyId !== input.familyId || approver.familyId !== input.familyId) {
    throw new Error("consent members must belong to the same family");
  }

  const event = {
    id: randomUUID(),
    familyId: input.familyId,
    type: input.type,
    subjectMemberId: input.subjectMemberId,
    approvedByMemberId: input.approvedByMemberId,
    trustedContactMemberId: input.trustedContactMemberId ?? null,
    reason: input.reason ?? "",
    expiresAt: input.expiresAt ?? null,
    status: "active",
    createdAt: nowIso()
  };
  store.consentEvents.push(event);
  return event;
}

export function verifyAuthorization(store, input) {
  assertString(input?.physicalObjectSerial, "physicalObjectSerial");
  assertString(input?.consentEventId, "consentEventId");
  const physicalHash = hashIdentifier(input.physicalObjectSerial);
  const physicalId = store.physicalIds.find((item) => item.objectSerialHash === physicalHash);
  const consent = store.consentEvents.find((item) => item.id === input.consentEventId);

  const result = {
    id: randomUUID(),
    consentEventId: input.consentEventId,
    physicalId: physicalId?.id ?? null,
    verified: false,
    reason: "",
    biometricClaim: "device_local_unlock_only",
    createdAt: nowIso()
  };

  if (!physicalId) {
    result.reason = "physical_id_not_found";
  } else if (!consent) {
    result.reason = "consent_event_not_found";
  } else if (physicalId.status !== "active") {
    result.reason = "physical_id_inactive";
  } else if (consent.status !== "active") {
    result.reason = "consent_inactive";
  } else if (consent.expiresAt && Date.parse(consent.expiresAt) < Date.now()) {
    result.reason = "consent_expired";
  } else if (physicalId.memberId !== consent.subjectMemberId) {
    result.reason = "physical_id_subject_mismatch";
  } else {
    result.verified = true;
    result.reason = "authorization_verified";
  }

  store.verificationLogs.push(result);
  return result;
}

export function safetyChecklist() {
  return {
    storesRawBiometrics: false,
    storesBiometricTemplates: false,
    permitsSecretSurveillance: false,
    requiresGuardianConsentForChildren: true,
    usesDeviceLocalBiometricUnlockOnly: true,
    keepsAuditTrail: true
  };
}

function requireFamily(store, familyId) {
  const family = store.families.find((item) => item.id === familyId);
  if (!family) {
    throw new Error(`family not found: ${familyId}`);
  }
  return family;
}

function requireMember(store, memberId) {
  const member = store.members.find((item) => item.id === memberId);
  if (!member) {
    throw new Error(`member not found: ${memberId}`);
  }
  return member;
}

function assertString(value, label) {
  if (!value || typeof value !== "string") {
    throw new Error(`${label} must be a non-empty string`);
  }
}
