---

## 15) AI Self-Intrusion Defense

Beyond protecting against **human misuse** and **external attackers**, the AI Umbrella must also assume that **AI models themselves can act as potential adversaries** (malfunction, prompt-injection, insider collusion, or compromised training).

### A. Principles
- **No AI can impersonate a human operator**:  
  All access requests require hardware-rooted **human 2FA** (FIDO2 key + biometric or OTP). AI processes cannot generate these tokens.
- **Short-lived system credentials**:  
  Every cross-domain access requires a **CDAT** (Cross-Domain Access Token) bound to both human identity and device. Even if an AI model attempts to issue requests internally, it cannot mint valid CDATs.
- **Separation of duties**:  
  No single AI model’s approval is sufficient; decisions must pass through **multi-AI quorum** (e.g., 3 of 5 providers).

### B. AI Mutual Oversight (“Watchdog Network”)
- **Parallel review**: Each request envelope is evaluated by multiple independent AI providers.  
- **Cross-checking logs**: Providers exchange hashed audit trails; discrepancies trigger alerts.  
- **Peer scoring**: If one AI consistently deviates (e.g., abnormally permissive), others can down-weight or quarantine its vote.  
- **Isolation mode**: A suspicious AI can be temporarily excluded from quorum until reviewed by human oversight.

### C. Intrusion Scenarios & Defenses
| Scenario | Defense |
|----------|---------|
| AI tries to generate fake access tokens | CDATs are hardware-anchored; only gateways + HSMs can mint them. |
| AI “cooperates” with insider to bypass PurposeOfUse | Multi-AI semantic analysis + OPA policy enforcement reject mismatched justification. |
| AI tampered logs | Cross-signed, append-only (WORM) logs shared across AI vendors; tampering is detectable. |
| One AI goes rogue (supply-chain attack) | Quorum + peer scoring detect anomaly; system defaults to **manual review**. |

### D. Diagram Placeholder
- `docs/diagrams/AI_Watchdog_Network.png`  
  *Illustration: Multiple AI providers arranged in a ring, cross-verifying each other’s votes. Central Gateway only accepts a quorum decision. Each AI node has outbound “watchdog” links to neighbors for anomaly detection.*

---

**Key Insight:**  
This layer ensures that **AI cannot be both judge and actor**. Human 2FA provides the outer anchor, while **multi-AI mutual surveillance** prevents any single AI from silently subverting the system.
