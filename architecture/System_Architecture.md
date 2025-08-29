# 🏗️ FamilyLink-BioID – System Architecture

## Domains
- 🔒 **PSV**: portable ID + biometrics + family index.
- 🏥 **Healthcare**: clinical & mental health, FHIR/TEFCA compliant.
- 🚓 **Public Safety**: DV flags, protection orders, CJIS-compliant.
- 💳 **Finance**: debt consolidation, income-linked repayment.

## Cross-Domain Gateway
- Dual firewalls + DMZ separation.
- Dual 2FA (human FIDO2 + CDAT tokens).
- OPA/Rego policy engine for PurposeOfUse enforcement.
- AI Umbrella ensemble for misuse detection.
- Immutable audit trail (LogChain).

## Example Flows
- **Emergency intake**: PSV + biometrics → med history + safety flag.
- **DV shelter**: check PO validity → notify safe contacts only.
- **Reintegration**: log income → auto repayment allocation.

## Governance
- Oversight board with NGOs, ethics experts, gov reps.
- Quarterly audits and transparency reports.

### AI-assisted Training Path (New)
- **AI Personality Assessment** → produces a recommended **Training Path**.
- **X-Gateway** enforces consent & minimal data sharing with the Training module.
- Outputs feed into **Financial Recovery** (start repayment only after stable employment).
