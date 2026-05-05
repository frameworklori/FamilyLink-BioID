# Data Access Matrix

This matrix expresses the safe MVP rule: return only the minimum necessary conclusion for a permitted purpose.

| Requester | Purpose | Allowed result | Not allowed |
| --- | --- | --- | --- |
| Hospital | Emergency care | Emergency contact, guardian link, critical medical alert | Full medical history, psychiatric file, substance-use history without specific basis |
| Police | Missing-person case | Identity match result, safe contact route, active case linkage | General biometric search, family surveillance, full criminal profile |
| City government | Benefits or shelter support | Eligibility-support facts, care contact | Police records, full bank details, medical diagnosis history |
| Financial institution | Consumer-authorized support | Financial summary result with explicit consent | Family tree, medical records, biometrics, police data |
| Court-authorized process | Narrow lawful order | Specific ordered result | Anything outside the order |

## Sensitive Categories

Fingerprint, disease, substance-use, mental-health, criminal, and financial records should not be displayed as raw data in the FamilyLink-BioID hub.

The hub should store:

- Consent status.
- Legal basis reference.
- Query scope.
- Result type.
- Audit trail.

The source institution should retain the raw record.

