# System Architecture Diagram (Mermaid)

```mermaid
flowchart LR
    U[User] -- "NFC/Biometric Authentication" --> CARD[NFC Card/Wristband]
    CARD -- "1:1 Authentication" --> PSV[Personal Safety Vault]
    PSV -- "Consent/Permissions" --> XGW[X-Gateway (Policy + Consent)]
    XGW --> HC[Healthcare (FHIR Read-Only: Allergies/Medication)]
    XGW --> PS[Public Safety (DV Protection Order Hash Verification)]
    XGW --> FIN[Finance (Referral/No Funds Held)]
    XGW --> TRN[Pre-Employment Training]

    subgraph Security
        LC[LogChain Audit]:::audit
        AIU[AI Umbrella Monitoring]:::ai
    end

    XGW --> LC
    XGW --> AIU

    classDef audit stroke:#333,stroke-width:2px,fill:#f9f9f9;
    classDef ai stroke:#333,stroke-dasharray: 3 3,fill:#fff;
```
