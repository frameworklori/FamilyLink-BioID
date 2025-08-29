# 🖼️ Diagram Prompts – FamilyLink-BioID

This file contains semantic prompts for regenerating the key diagrams of FamilyLink-BioID using AI drawing tools (e.g., DALL·E, MidJourney, Excalidraw AI).  
Each description is text-based and tool-agnostic, ensuring reproducibility.

---

## 1. FamilyLink-BioID System Architecture

**Type**: Infographic, flat design, white background, clean arrows.

**Elements & Layout**:
- Left: Large box → `PSV (Personal Safety Vault)`
- Center top: Box → `Healthcare`
- Center middle: Box → `Public Safety`
- Center bottom: Box → `Finance`
- Right center: Box → `X-Gateway (Cross-Domain)` (yellow highlight)
- Right top: Cloud symbol → `AI Umbrella (Multi-AI Ensemble)` (blue highlight)
- Right bottom: Box → `Pre-Employment Training (AI Personality Assessment → Training Path Recommendation)` (green highlight)

**Connections**:
- `PSV` → connects to → `Healthcare`, `Public Safety`, `Finance`
- These three domains → connect to → `X-Gateway`
- `X-Gateway` → connects to → `AI Umbrella`
- `X-Gateway` → connects to → `Pre-Employment Training`

**Style**:
- Flat infographic, minimal colors
- Arrows in black, with clear labels
- Use color coding: Blue = AI, Yellow = Gateway, Green = Training

---

## 2. DV Safety Flow (Domestic Violence Survivor Intake)

**Type**: Flowchart, flat design.

**Steps**:
1. Start (oval) → `DV Survivor arrives at Shelter`
2. Rectangle → `PSV Identity Verification`
3. Rectangle → `Check Protection Order (Police Domain)`
4. Decision diamond → `Protection Order Active?`
   - **Yes branch**:
     - Rectangle → `Mark Case as Protected`
     - Rectangle → `Secure Housing Placement`
     - End (oval) → `Safe Shelter Access`
   - **No branch**:
     - Rectangle → `Standard Shelter Intake`
     - End (oval) → `Safe Shelter Access`

**Style**:
- White or light background
- Black arrows
- Yes branch highlighted in green, No branch in gray
- Shapes: Ovals for start/end, rectangles for steps, diamond for decision

---

## 3. Financial Recovery Flow (Debt Reintegration)

**Type**: Flowchart, flat design.

**Steps**:
1. Start (oval) → `Individual obtains stable income (post-training or employment)`
2. Rectangle → `Assess basic living expenses (LEB)`
3. Decision diamond → `Is income > LEB?`
   - **No branch**:
     - Rectangle → `All income reserved for survival needs`
     - End (oval) → `No repayment obligation until surplus income`
   - **Yes branch**:
     - Rectangle → `Calculate surplus income`
     - Rectangle → `Allocate fixed % of surplus → Debt Repayment`
     - Rectangle → `Record payment in Financial Recovery Ledger`
     - End (oval) → `Debt reduced, credit gradually restored`

**Style**:
- White background, flat diagram
- Black arrows, Yes branch green, No branch gray
- Clear labels for each step

---

## Notes
- All diagrams follow **flat infographic style** with minimalistic design.
- Use clear arrows, no decorative clutter.
- These prompts are **open resources**: reproducible by any AI drawing tool.
