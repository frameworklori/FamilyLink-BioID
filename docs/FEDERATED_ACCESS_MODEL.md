# Federated Access Model

FamilyLink-BioID can support separated databases for hospitals, police, city government, and financial institutions only through a controlled federated access model.

It must not become a general-purpose cross-agency person search engine.

## Core Principle

Each institution keeps its own database. FamilyLink-BioID coordinates permission, purpose, and audit, then returns only the minimum necessary result.

The system should answer questions like:

- Is there an emergency care contact?
- Is there a valid guardian or family link?
- Is this physical ID associated with the same protected person?
- Is there a lawful missing-person case match?
- Is there explicit consent to return a financial summary result?

The system should not return unrestricted raw records.

## Separated Databases

Recommended separation:

- Hospital database: emergency alerts, care contacts, limited clinical flags.
- Police database: missing-person case references, lawful status result, no general watchlist.
- City government database: benefits, shelter coordination, social-service eligibility.
- Financial database: consent-based financial summary result.
- FamilyLink database: family/care links, consent events, physical ID references, audit log.

## High-Risk Data

The following categories require heightened protection:

- Fingerprints and other biometrics.
- Criminal records.
- Family relationships.
- Disease or disability status.
- Substance-use history.
- Mental-health status.
- Bank deposits, debts, account history, and credit data.

The default response for these categories should be denial unless a narrow legal basis, consent basis, or emergency basis is present.

## Query Pattern

1. Requester authenticates with institutional credentials.
2. Requester declares agency, role, purpose, case number or consent record, and requested scope.
3. Policy engine checks whether that purpose can access that scope.
4. Data-owning institution decides whether to answer.
5. Response returns a result, alert, or contact route instead of raw records.
6. Audit log records requester, purpose, scope, legal basis, response type, and retention deadline.

## Forbidden Design

- One dashboard that shows a person's full finance, disease, drug-use, mental-health, criminal, biometric, and family data to every agency.
- Cross-agency scoring.
- Secret searches by family members, employers, landlords, lenders, or police officers.
- Raw biometric export.
- Full account ledger export.
- Full medical history export.

