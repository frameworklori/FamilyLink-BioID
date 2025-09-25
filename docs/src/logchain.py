
# Append-only log with hash chaining (conceptual MVP)
from hashlib import sha256
from time import time
import json

class LogChain:
    def __init__(self):
        self.chain = []

    def add(self, action: str, actor: str, context: dict | None = None):
        prev_hash = self.chain[-1]["hash"] if self.chain else "GENESIS"
        entry = {
            "ts": time(),
            "actor": actor,
            "action": action,
            "context": context or {},
            "prev_hash": prev_hash
        }
        entry["hash"] = sha256(json.dumps(entry, sort_keys=True).encode()).hexdigest()
        self.chain.append(entry)
        return entry["hash"]

if __name__ == "__main__":
    lc = LogChain()
    lc.add("CONSENT_GRANTED", "user:123", {"scope":"healthcare","ttl":"72h"})
    lc.add("DATA_ACCESSED", "hospital:A", {"resource":"AllergyIntolerance"})
    print(json.dumps(lc.chain, indent=2))
