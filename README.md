# 🌍 FamilyLink-BioID

Why this project exists

This project was created with a simple hope:

That no one who still has a family should be left wandering in the world without a way back.

Many people living on the streets are not truly without a home.
They may be disconnected due to illness, memory loss, mental health challenges, financial hardship, or broken support systems.

Treating everyone as if they made the same choice leads to misunderstanding and ineffective help.

FamilyLink-BioID is designed to support a more humane approach:
- Understand each person’s situation instead of assuming intent
- Provide appropriate support pathways (medical, social, legal, financial)
- Allow authorized institutions to evaluate based on their expertise
- Reconnect individuals with trusted contacts or family when appropriate

This system is not designed for surveillance.

It is built to protect identity, restore connections, and ensure that help is given with purpose and permission.

All data handling follows strict principles:
- decentralized storage (no central monitoring database)
- purpose-limited access
- minimum necessary information
- full auditability

Because no matter how far someone drifts,

home should always remain the last place they can return to.

------

為什麼會有這個專案

這個專案的出發點很簡單：

希望每一個其實有家的人，不會流浪在外卻找不到回去的路。

這個世界上，有些流浪在外的人，並不是真的沒有家。
他們可能因為疾病、失智、心理健康問題、經濟困境，或與原本的支持系統斷開連結，而迷失了方向。

如果一視同仁地認為所有人都是自願流浪，
往往會造成誤解，也讓真正需要幫助的人無法得到適當的支持。

FamilyLink-BioID 的設計理念是：

- 先理解每個人的處境，而不是先假設原因
- 提供最適合的支援（醫療、社會、法律、金融）
- 由具備權限的機構依專業進行評估
- 在適當情況下，協助重新連結家人或可信任聯絡人

這個系統不是用來監控人的。

它的目的是保護身份、修復連結，並在有明確目的與授權的前提下提供幫助。

所有資料處理皆遵循以下原則：
- 分散式資料儲存（不建立中央監控資料庫）
- 目的導向存取
- 最小必要資訊
- 全程可審計

因為不管走得多遠，

家，應該永遠是最後的避風港。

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
