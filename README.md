# 🌍 FamilyLink-BioID

## Public Safety Notice

This repository may be made public as a humanitarian research and executable MVP
repository, but it must contain **synthetic demo data only**.

Do not commit real personal data, real medical records, real criminal records,
real financial records, raw biometrics, biometric templates, real QR/NFC/ID
tokens, API keys, private keys, passwords, database dumps, or `.env` files.

See [PUBLIC_DISCLOSURE_NOTICE.md](PUBLIC_DISCLOSURE_NOTICE.md) before changing
repository visibility to public.

---

## Idea Originator

The original idea, project direction, and repository concept for
**FamilyLink-BioID** were proposed and created by **LORI-FRAMEWORK
(beautysungirl@gmail.com)**, associated with **frameworklori**, no later than
the repository creation date of **2025-08-28**.

See [CREATOR_STATEMENT.md](CREATOR_STATEMENT.md).

---

**FamilyLink-BioID** is a humanitarian + accountability framework designed to protect vulnerable individuals (homeless, elderly with dementia, missing persons, children, and domestic violence survivors) through **biometric + physical ID binding**, and to ensure **family reconnection, legal responsibility tracking, financial recovery, and reintegration via pre-employment training**.

---

## 🚀 Overview
This project integrates five domains:
- 🔒 **Personal Safety Vault (PSV)** – portable identity wallet, biometric templates, family linkage index.
- 🏥 **Healthcare domain** – mental/physical health data, treatment plans, FHIR interoperability.
- 🚓 **Public safety domain** – domestic violence alerts, protection orders, high-risk flags.
- 💳 **Financial recovery domain** – debt consolidation, income-linked repayment, credit rebuilding.
- 🎓 **Pre-Employment Training domain** – digital literacy, vocational skills, and **AI personality-oriented career analysis** to enable reintegration.

All domains are mediated through a **Cross-Domain Gateway (X-Gateway)** with:
- Dual 2FA authentication (human + system)
- AI Umbrella protection net (multi-AI cross-check, external defense, and AI mutual watchdog)
- Consent-driven data sharing
- Immutable audit trail (LogChain)

---

## Executable MVP

This repository now includes a zero-dependency Node.js MVP that demonstrates the field discovery workflow:

1. A vulnerable person is found.
2. A responder scans a QR / NFC / bracelet / card identity token.
3. The system resolves a limited subject reference through `POST /api/identity/resolve`.
4. A hospital, police department, city office, or financial institution submits a purpose-bound request through `POST /api/access/evaluate`.
5. `accessPolicy` decides `allow` or `deny` based on requester role, purpose, scope, and legal or consent basis.
6. The system returns the minimum necessary result rule.
7. The query is recorded in `GET /api/audit`.

Run locally:

```bash
npm start
```

Then open:

```text
http://localhost:8792
```

Run tests:

```bash
npm test
```

New executable files:

- `src/server.mjs`
- `src/domain.mjs`
- `src/accessPolicy.mjs`
- `public/index.html`
- `tests/domain.test.mjs`

New execution docs:

- [Discovery Workflow](docs/DISCOVERY_WORKFLOW.md)
- [Federated Access Model](docs/FEDERATED_ACCESS_MODEL.md)
- [Data Access Matrix](docs/DATA_ACCESS_MATRIX.md)
- [Safety Policy](docs/SAFETY_POLICY.md)

---

## 🛡️ Key Features
- **Dual-layer identity**: physical object (card/bracelet) + biometric verification.
- **Family reconnection**: secure contact with relatives/guardians (consent-driven).
- **Responsibility chain**: integrate child support/legal obligations.
- **Domestic violence safety**: protection-order integration with shelters & police.
- **Financial recovery**: income-linked repayment with survival-cost guarantees.
- **Pre-employment training**:
  - Digital literacy, vocational & soft skills
  - AI-assisted personality & aptitude assessment
  - Tailored career-path recommendations
- **AI Umbrella security**: cross-vendor AI ensemble + watchdog to prevent abuse, including from AI itself.
- **Privacy-first**: encrypted templates, minimal disclosure, strict consent controls.

---

## 📑 Documentation Index
### Core Concept
- [Whitepaper](docs/whitepaper/FamilyLink-BioID_Concept.md)  
- [System Architecture](docs/architecture/System_Architecture.md)  
- [AI Umbrella Security](docs/architecture/AI-Umbrella_Security.md)  

### Governance
- [Privacy and Consent Policy](docs/governance/Privacy_and_Consent_Policy.md)  
- [Access and Audit Policy](docs/governance/Access_and_Audit_Policy.md)  

### Modules & Operations
- [Financial Recovery Module](docs/modules/Financial-Recovery-Module.md)  
- [Pre-Employment Training Module](docs/modules/Pre-Employment-Training.md)  
- [Field Workflows](docs/operations/Field_Workflows.md)  
- [DV Safety Flow](docs/operations/DV_Safety_Flow.md)  

### Security
- [Biometric Template Handling](docs/security/Biometric_Template_Handling.md)  
- [Cross-Domain Security Blueprint](docs/security/Cross-Domain_Security_Blueprint.md)  
- [SECURITY Policy](docs/SECURITY.md)  

### Roadmap
- [Development Plan](docs/roadmap/Development_Plan.md)  
 
### Diagrams
- [System Architecture Diagram](docs/diagrams/System_Architecture.png)  
- [AI Watchdog Network](docs/diagrams/AI_Watchdog_Network.png)  
- [DV Safety Flow Diagram](docs/diagrams/DV_Safety_Flow.png)  
- [Financial Recovery Flow](docs/diagrams/Financial_Recovery_Flow.png)  
- [Diagram Prompts (AI rendering)](docs/diagrams/Diagram_Prompts.md)
- 
### Community & Contribution
- [CONTRIBUTING Guide](CONTRIBUTING.md)  
- [CODE OF CONDUCT](CODE_OF_CONDUCT.md)  
- [LICENSE](LICENSE)  

---

## 📅 Roadmap Highlights
- **Phase 1**: PSV prototype & pilot with one hospital + shelter  
- **Phase 2**: Cross-domain integration (DV + finance)  
- **Phase 3**: AI Umbrella rollout & Pre-Employment Training pilots  
- **Phase 4**: National scale-up with oversight board & AI watchdog federation  

---

## 🤝 Contributing
We welcome NGOs, developers, researchers, and policymakers.  
See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines and [CODE OF CONDUCT](CODE_OF_CONDUCT.md) for ethical standards.  

---

## 📜 License
This project is released under the **FamilyLink-BioID License v1.0 (Humanitarian, Non-Commercial Use)**.  
See [LICENSE](LICENSE) for details.

This system is designed for identity protection and humanitarian assistance,
not for surveillance or unrestricted personal data access.

All queries are purpose-limited, permission-gated, and audit-logged,
and only minimal necessary results are returned.
