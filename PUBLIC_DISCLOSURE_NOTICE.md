# Public Disclosure Notice

FamilyLink-BioID is a humanitarian research and MVP repository.

This public repository is intended to share architecture, governance patterns,
demo code, and safety boundaries for a privacy-preserving identity protection
system. It is not a production deployment and must not be connected to real
cross-agency records without independent legal, privacy, security, and
human-rights review.

## Do Not Commit

Do not commit or publish:

- Real names, addresses, phone numbers, or government identifiers.
- Real medical records, diagnoses, mental-health records, or substance-use records.
- Real criminal records or law-enforcement case data.
- Real bank balances, debts, account numbers, credit data, or financial profiles.
- Raw biometrics such as face images, fingerprints, voiceprints, or iris scans.
- Biometric templates or matchable biometric feature vectors.
- Real QR, NFC, ID, passkey, consent, or access tokens.
- API keys, private keys, passwords, database dumps, or `.env` files.

## Demo Data Only

All examples in this repository must use synthetic demo data only.

Demo references such as `user:123`, `demo-token-child-001`, and
`fingerprint-sample-template` are placeholders. They must never be replaced with
real personal data in a public repository.

## Public Safety Boundary

FamilyLink-BioID must not be used for secret surveillance, biometric watchlists,
cross-agency identity scoring, targeted advertising, coercive identity control,
or unrestricted personal-data lookup.

The intended design is federated, purpose-bound, permission-gated, and
audit-logged. The system should return minimum necessary results rather than raw
sensitive records.

