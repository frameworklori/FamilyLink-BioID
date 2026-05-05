
# Minimal 1:1 biometric verification (hash-based placeholder for match-on-card).
# Public repo safety: this uses synthetic bytes only. In production, biometric
# templates must never leave the card, secure element, or certified reader.
import hashlib

def verify_biometric(input_template: bytes, stored_hash: str) -> bool:
    algo, expected = stored_hash.split(":", 1)
    if algo != "sha256":
        raise ValueError("Unsupported hash algo in MVP placeholder")
    return hashlib.sha256(input_template).hexdigest() == expected

if __name__ == "__main__":
    sample = b"synthetic-biometric-placeholder"
    stored = "sha256:" + hashlib.sha256(sample).hexdigest()
    print("VERIFY:", verify_biometric(sample, stored))
