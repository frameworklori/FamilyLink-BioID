
# 🔒 Biometric Template Handling – FamilyLink-BioID

Defines how biometric data (fingerprint, face, voice) is **collected, stored, revoked, and secured**.

---

## 1. Collection
- Voluntary enrollment only.
- Collected via certified devices.
- Raw samples never stored beyond initial capture.

---

## 2. Template Generation
- Convert raw input → non-reversible feature vector.
- Apply salted hashing and encryption.
- Store only the template, never raw biometrics.

---

## 3. Revocation & Renewal
- Templates can be revoked at any time.
- New template = new salted hash → old template invalid.
- Supports “identity reset” in case of compromise.

---

## 4. Verification
- Dual-factor:
  - PSV card/bracelet (object)
  - Biometric template match
- Comparison done locally; only match result sent upstream.

---

## 5. Security Controls
- AES-256 encryption at rest.
- HSM-managed keys.
- Access strictly limited to PSV and X-Gateway modules.
- Periodic red-team testing for template inversion attacks.
