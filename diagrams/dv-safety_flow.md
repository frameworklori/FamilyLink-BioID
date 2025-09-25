# DV Safety Flow (Mermaid)

```mermaid
flowchart TD
A [Victim activates card] --> B {Oppression/Security?}
B -- Security --> C [Normal 1:1 Verification]
C --> D [Agree to Token Issuance]
D --> E [Limited Data Sharing]
B -- Oppression Concerns --> X [Enter Duress PIN]
X --> Y [Display "Non-sensitive" decoy page/fake file]
Y --> Z [Trigger invisible warning (not displayed to perpetrator)]
```
