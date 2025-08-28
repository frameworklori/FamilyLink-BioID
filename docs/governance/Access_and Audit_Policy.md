# 🔍 Access and Audit Policy – FamilyLink-BioID

This policy governs **who can access what data, under what conditions, and how all actions are logged and reviewed**.

---

## 1. Access Control Principles
- **Role-based (RBAC)** + **Attribute-based (ABAC)** authorization.
- **Dual 2FA** required for all operators (FIDO2 hardware key + second factor).
- **Purpose of Use** must match **ConsentID** and **Resource Class**.

---

## 2. Roles & Permissions
- **Clinician**: Access to medical records and PSV (if consented). No access to police/financial data.
- **Social Worker**: Access to PSV, family contact, limited financial assistance modules.
- **DV Advocate**: Access to protection order status, safety flags, safe contacts only.
- **Police Liaison**: Access to protection order details and safety risk flags. No access to medical/financial.
- **Finance Caseworker**: Access to financial recovery module. No access to medical/police.

---

## 3. Audit Trail
- Every request logs:
  - `RequesterID`
  - `Role`
  - `PurposeOfUse`
  - `ConsentID`
  - `ResourceClass`
  - `Time`
  - `GeoLocation (bucketized)`
  - `AI Umbrella verdict`
- Logs are **immutable (WORM storage)** and **cryptographically chained**.

---

## 4. Oversight & Review
- **Quarterly audits** by independent oversight board.
- **Random spot checks** across roles and domains.
- **Break-glass events** must be reviewed within 72 hours.
- **Suspicious access** (high frequency, mismatched purpose, after-hours) flagged to SIEM/UEBA.

---

## 5. Enforcement
- Unauthorized access attempts → auto-block + supervisor notification.
- Repeated violations → account suspension + mandatory investigation.
- All logs retained for **7 years** in compliance with HIPAA/CJIS.
