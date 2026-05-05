
# Minimal consent token scaffold (purpose-limited, time-bound; MVP).
# Public repo safety: this demo uses synthetic IDs only. Real deployments must
# use managed secrets, key rotation, issuer/audience claims, and server-side
# revocation.
import base64
import hashlib
import hmac
import json
import os
import time

DEMO_FALLBACK_KEY_TEXT = "familylink-demo-fallback-key-synthetic-only"


def get_secret() -> bytes:
    secret = os.getenv("FAMILYLINK_CONSENT_SECRET")
    if secret:
        return secret.encode()
    if os.getenv("FAMILYLINK_ALLOW_DEMO_SECRET") == "1":
        return DEMO_FALLBACK_KEY_TEXT.encode()
    raise RuntimeError(
        "Set FAMILYLINK_CONSENT_SECRET. For local synthetic demos only, "
        "set FAMILYLINK_ALLOW_DEMO_SECRET=1."
    )

def create_consent_token(user_id: str, scope: str, ttl_seconds: int = 3600) -> str:
    payload = {
        "sub": user_id,
        "scope": scope,           # e.g., "healthcare.read.allergy"
        "iat": int(time.time()),
        "exp": int(time.time()) + ttl_seconds,
        "purpose": "FamilyLink-BioID MVP"
    }
    data = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode()
    sig = hmac.new(get_secret(), data, hashlib.sha256).digest()
    return base64.urlsafe_b64encode(data + b"." + sig).decode()

def verify_consent_token(token: str) -> dict:
    raw = base64.urlsafe_b64decode(token.encode())
    data, sig = raw.rsplit(b".", 1)
    expected = hmac.new(get_secret(), data, hashlib.sha256).digest()
    if not hmac.compare_digest(sig, expected):
        raise ValueError("Invalid signature")
    payload = json.loads(data.decode())
    if payload["exp"] < int(time.time()):
        raise ValueError("Token expired")
    return payload

if __name__ == "__main__":
    os.environ.setdefault("FAMILYLINK_ALLOW_DEMO_SECRET", "1")
    t = create_consent_token("user:123", "healthcare.read.allergy", 120)
    print("TOKEN:", t)
    print("PARSED:", verify_consent_token(t))
