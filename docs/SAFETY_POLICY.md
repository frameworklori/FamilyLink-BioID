# Safety Policy

FamilyLink-BioID is intended for humanitarian identity protection and accountable care authorization.

## Required Boundaries

- Do not store raw face images, fingerprints, voiceprints, iris scans, or biometric templates on the server.
- Do not use the system for secret surveillance.
- Do not create biometric watchlists.
- Do not perform law-enforcement search or identification without separate legal authorization and human-rights review.
- Do not monetize vulnerable people through advertising, data brokerage, model training, or behavioral scoring.
- Do not condition essential care on biometric success alone.
- Always provide a non-biometric fallback path.
- Require guardian or legally appropriate consent for children and protected adults.
- Keep audit records for accountability, but minimize personal data.

## Preferred Identity Pattern

Use local device biometric unlock only as an activation step for a cryptographic authenticator.

The server should verify cryptographic proof and authorization state. It should not receive or compare biological features.

## High-Risk Populations

Extra protections are required for:

- Children.
- Homeless people.
- Elderly people with dementia.
- Missing persons.
- People with disabilities.
- Refugees and displaced people.
- People in institutions or coercive environments.

## Production Review Gate

Before real deployment, the project should complete:

- Legal review for child privacy, biometric privacy, consent, and data retention.
- Threat modeling.
- Human-rights impact assessment.
- Abuse-case review.
- Security review.
- Accessibility review.
- Incident response plan.

