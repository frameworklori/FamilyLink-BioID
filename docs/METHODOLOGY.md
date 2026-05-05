# Methodology

FamilyLink-BioID separates identity protection from biometric data collection.

## Model

The system has five core records:

- Family circle.
- Member.
- Physical ID object.
- Consent event.
- Verification log.

The physical ID object represents something carried or presented. The consent event represents a time-bound permission from a guardian or care provider. Verification succeeds only when the object and consent refer to the same protected subject and the consent is active.

## Biometric Handling

The MVP deliberately avoids server-side biometric storage.

Recommended production biometric flow:

1. User unlocks their device locally with Face ID, Touch ID, Windows Hello, or another platform authenticator.
2. The device uses passkey/WebAuthn to sign a challenge.
3. The server verifies the cryptographic signature.
4. The server records only the verification result and authorization decision.

## Why This Matters

Biometric characteristics are difficult or impossible to rotate after compromise. Centralized biometric databases create severe harm if breached or misused. Vulnerable populations face extra risk from coercive tracking and identity abuse.

FamilyLink-BioID therefore treats biometrics as local device activation, not as a central identity database.

