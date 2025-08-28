# 🚑 Field Workflows – FamilyLink-BioID

Defines **end-to-end processes** for outreach, emergency care, shelter admission, and family reconnection.

---

## 1. Outreach Encounter (Street → Shelter/Hospital)
1. Outreach worker scans PSV (card/bracelet).
2. PSV returns identity template match (biometric + object).
3. Minimal profile loaded: name, medical allergies, DV flag.
4. Worker arranges shelter intake or hospital transport.

---

## 2. Emergency Hospital Intake
1. Patient arrives with PSV → biometric match.
2. Healthcare queries PSV for consented medical/family info.
3. X-Gateway checks:
   - Active DV protection orders?
   - Safety flags?
4. CarePlan created:
   - Bed assignment
   - Medication review
   - Family notification (if consented)

---

## 3. Shelter Admission
1. PSV identity verified at shelter entry.
2. DV status checked → if high risk, secure placement in protected area.
3. Consent-driven family contact initiated (only safe contacts).
4. Daily check-ins logged.

---

## 4. Family Reconnection
- Triggered by consent or social worker request.
- PSV provides encrypted family contact endpoints.
- No raw addresses disclosed; all communication via secure relay.
