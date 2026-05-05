# Discovery Workflow

This is the core FamilyLink-BioID execution path for a discovered vulnerable person, such as an elderly person with dementia, a missing child, or another protected person who cannot safely explain their identity.

## Flow

1. A person is found.
2. A responder scans a QR, NFC tag, bracelet, card, or other physical ID object.
3. The scan returns an identity token.
4. The responder submits the token to `POST /api/identity/resolve`.
5. The system resolves only a limited subject reference, not full personal records.
6. The responder submits a purpose-bound request to `POST /api/access/evaluate`.
7. `accessPolicy` evaluates:
   - requester role, such as hospital or police;
   - purpose, such as emergency care or missing-person case;
   - requested data scope;
   - legal basis, consent basis, emergency basis, or case reference.
8. The system returns:
   - `allow` or `deny`;
   - response scope;
   - disclosure mode;
   - the rule for minimum necessary response.
9. The source institution returns only the minimum necessary result.
10. The system writes an audit log.

## Example Token Resolution

```http
POST /api/identity/resolve
Content-Type: application/json
```

```json
{
  "identityToken": "demo-token-child-001"
}
```

Example response:

```json
{
  "found": true,
  "reason": "identity_token_resolved",
  "subject": {
    "memberId": "subject-id",
    "familyId": "family-id",
    "role": "child"
  },
  "allowedNextStep": "submit_purpose_bound_access_request"
}
```

## Example Access Evaluation

```http
POST /api/access/evaluate
Content-Type: application/json
```

```json
{
  "requester": "hospital",
  "purpose": "emergency_care",
  "scope": "medical_alert",
  "subjectMemberId": "subject-id",
  "caseReference": "ER-2026-0001",
  "legalBasis": ["emergency necessity", "licensed care role"]
}
```

Example response:

```json
{
  "decision": {
    "allowed": true,
    "reason": "minimum_necessary_query_allowed",
    "scope": "medical_alert",
    "responseRule": "return minimum necessary care facts, not full medical history",
    "disclosureMode": "result_or_alert_only"
  },
  "audit": {
    "requester": "hospital",
    "purpose": "emergency_care",
    "scope": "medical_alert",
    "allowed": true,
    "reason": "minimum_necessary_query_allowed"
  }
}
```

## Minimum Necessary Result

The FamilyLink-BioID hub should not display raw fingerprints, full disease records, full psychiatric history, substance-use files, full criminal records, or full bank data.

It should return a narrow result such as:

- emergency contact available;
- guardian link verified;
- critical medical alert exists;
- missing-person match confirmed;
- financial summary authorized;
- access denied due to missing legal basis.

