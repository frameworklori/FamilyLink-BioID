
# Minimal consent token scaffold (purpose-limited, time-bound; MVP)
import time, json, hmac, hashlib, base64

SECRET = b"mvp-consent-secret-change-me"

def create_consent_token(user_id: str, scope: str, ttl_seconds: int = 3600) -> str:
    payload = {
        "sub": user_id,
        "scope": scope,           # e.g., "healthcare.read.allergy"
        "iat": int(time.time()),
        "exp": int(time.time()) + ttl_seconds,
        "purpose": "FamilyLink-BioID MVP"
    }
    data = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode()
    sig = hmac.new(SECRET, data, hashlib.sha256).digest()
    return base64.urlsafe_b64encode(data + b"." + sig).decode()

def verify_consent_token(token: str) -> dict:
    raw = base64.urlsafe_b64decode(token.encode())
    data, sig = raw.rsplit(b".", 1)
    expected = hmac.new(SECRET, data, hashlib.sha256).digest()
    if not hmac.compare_digest(sig, expected):
        raise ValueError("Invalid signature")
    payload = json.loads(data.decode())
    if payload["exp"] < int(time.time()):
        raise ValueError("Token expired")
    return payload

if __name__ == "__main__":
    t = create_consent_token("user:123", "healthcare.read.allergy", 120)
    print("TOKEN:", t)
    print("PARSED:", verify_consent_token(t))
