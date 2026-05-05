# End-to-end minimal demo tying pieces together (console demo).
# Uses synthetic data only. Do not replace these placeholders with real
# biometrics, medical records, or identity records in a public repository.
import hashlib
import os

from consent_tokens import create_consent_token, verify_consent_token
from logchain import LogChain
from verify_biometric import verify_biometric


def main():
    os.environ.setdefault("FAMILYLINK_ALLOW_DEMO_SECRET", "1")

    # 1) User presents a synthetic template placeholder.
    template = b"synthetic-biometric-placeholder"
    stored = "sha256:" + hashlib.sha256(template).hexdigest()
    assert verify_biometric(template, stored)

    # 2) Issue a synthetic consent token.
    token = create_consent_token("user:123", "healthcare.read.allergy", 120)
    payload = verify_consent_token(token)

    # 3) Append-only audit.
    log = LogChain()
    log.add("CONSENT_GRANTED", "user:123", {"scope": payload["scope"], "ttl": "120s"})
    log.add("DATA_ACCESSED", "hospital:A", {"resource": "AllergyIntolerance"})

    print("OK - synthetic MVP flow executed")


if __name__ == "__main__":
    main()
