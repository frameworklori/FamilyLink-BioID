# 🏗️ FamilyLink-BioID – System Architecture

This document describes the high-level architecture of the FamilyLink-BioID system, which integrates **personal safety**, **healthcare**, **public safety**, and **financial recovery** domains under a secure, consent-driven, and privacy-first framework.

---

## 1. Core Components

### 🔒 Personal Safety Vault (PSV)
- Portable identity wallet (NFC card/bracelet)
- Biometric templates (fingerprint/face/voice, encrypted & revocable)
- Family linkage index (parents, siblings, children, guardians)
- Consent management (per domain: medical, family contact, police, finance)

### 🏥 Healthcare Domain
- Clinical data (diagnoses, prescriptions, vital signs, psychological screenings)
- Mental health and addiction treatment records
- FHIR R4 resources (`Patient`, `RelatedPerson`, `Observation`, `CarePlan`, `Consent`)
- Integration with regional HIE/TEFCA networks
- Break-glass emergency override with mandatory audit

### 🚓 Public Safety Domain
- Domestic violence protection orders
- Crime alerts / incident reports
- High-risk flags (assault risk, stalking, restraining orders)
- Police data exchange via CJIS-compliant secure interfaces
- Restricted visibility: medical staff only see "safety flags," not full police files

### 💳 Financial Recovery Domain
- Income-linked repayment system
- Debt consolidation engine (credit cards, medical bills, fines, child support)
- Minimum Living Expense Baseline (LEB) calculation per region
- Secure creditor interface (banks, courts, NGOs)
- Credit rebuilding + matched savings program

---

## 2. Cross-Domain Gateway (X-Gateway)

Acts as the **secure mediator** between all domains.

- **Dual firewalls + DMZ** separating PSV, Healthcare, Police, and Finance domains.
- **Cross-domain 2FA**: FIDO2 key + short-lived access token (CDAT).
- **Minimal disclosure**: only relevant flags or confirmation results cross boundaries.
- **Policy Engine (OPA/Rego)** enforces consent, purpose limitation, and role-based access.
- **Immutable Audit Trail** (LogChain) for every cross-domain transaction.

---

## 3. Security Layers

1. **Biometric + Object Binding**
   - All identity checks require both a physical token (card/bracelet) + biometric match.
   - Prevents impersonation, theft, and "proxy usage."

2. **Zero-Trust Segmentation**
   - Each domain maintains independent databases.
   - No raw biometrics or full records are centralized.

3. **Consent Ledger**
   - Every data-sharing event is tied to explicit, revocable consent.
   - Emergency overrides trigger special audits.

4. **Encryption & Keys**
   - Data in transit: TLS 1.3 with mutual authentication.
   - Data at rest: AES-256 with field-level encryption for sensitive fields.
   - Key management: HSM-backed, domain-isolated.

---

## 4. Data Flow (Example Scenarios)

### Scenario A: Emergency Medical Intake
1. Individual arrives at ER with card/bracelet.
2. PSV biometric match confirms identity.
3. Healthcare system queries PSV → retrieves medical history + family contacts.
4. X-Gateway checks Public Safety flags (active restraining order?).
5. CarePlan generated; family notified if consented.

### Scenario B: Domestic Violence Shelter
1. Survivor checks into shelter → PSV identity check.
2. X-Gateway queries Police domain → confirms protection order.
3. Healthcare receives DV high-risk flag → activates special protocols.
4. Shelter social worker triggers safe contact to approved family members only.

### Scenario C: Reintegration + Debt Repayment
1. Individual begins part-time work.
2. Income logged in Financial Recovery module.
3. LEB calculated → excess applied to repayment pool (10–20%).
4. Payments distributed to creditors; compliance reported to credit bureau.
5. Credit score gradually improves; savings-match grows.

---

## 5. Governance & Oversight

- **Independent Oversight Board**: NGOs, medical ethics boards, privacy experts, and lived-experience representatives.
- **Quarterly Audits**: validate cross-domain access logs and emergency overrides.
- **Role-Based Access Control (RBAC/ABAC)**: ensures police, doctors, social workers, and finance staff only see what they need.
- **Prohibited Uses**:
  - Mass surveillance
  - Unauthorized law enforcement searches
  - Commercial exploitation of biometric or financial data

---

## 6. Roadmap

- **Phase 1**: Architecture blueprint + pilot governance framework
- **Phase 2**: Deploy PSV (identity wallet) + Healthcare + Police flag integration
- **Phase 3**: Add Financial Recovery module with banking + court APIs
- **Phase 4**: Scale across regions with standardized FHIR/CJIS/finance connectors

---

## 7. Key Outcomes
- Rapid and secure identity verification without centralizing raw biometrics.
- Safer medical and social interventions for vulnerable populations.
- Transparent linkage between family, healthcare, public safety, and financial systems.
- Pathway to restore dignity, accountability, and independence.

---
