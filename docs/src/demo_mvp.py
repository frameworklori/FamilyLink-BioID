
# End-to-end minimal demo tying pieces together (console demo)
from verify_biometric import verify_biometric
from logchain import LogChain
from consent_tokens import create_consent_token, verify_consent_token
import hashlib

def main():
    # 1) User presents template (placeholder) and we check against stored hash
    template = b"fingerprint-sample-template"
    stored = "sha256:" + hashlib.sha256(template).hexdigest()
    assert verify_biometric(template, stored)

    # 2) Issue consent token (e.g., allow hospital to read allergy list for 2 minutes)
    token = create_consent_token("user:123", "healthcare.read.allergy", 120)
    payload = verify_consent_token(token)

    # 3) Append-only audit
    log = LogChain()
    log.add("CONSENT_GRANTED", "user:123", {"scope": payload["scope"], "ttl":"120s"})
    log.add("DATA_ACCESSED", "hospital:A", {"resource":"AllergyIntolerance"})

    print("OK – MVP flow executed")

if __name__ == "__main__":
    main()
