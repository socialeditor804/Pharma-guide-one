import { SopDocument } from "../types";

export const SEED_SOP_DOCUMENTS: SopDocument[] = [
  {
    title: "SOP-QC-042: HPLC Column Calibration and Maintenance Protocol",
    description: "Standard operating procedure for the performance verification, operation, storage, and cleaning of High-Performance Liquid Chromatography columns to comply with US-FDA 21 CFR Part 211.",
    departmentId: "quality-control",
    type: "text",
    content: `# SOP-QC-042: HPLC Column Calibration and Maintenance Protocol

## 1. OBJECTIVE
To define the detailed, step-by-step procedure for the installation, performance calibration, routine maintenance, washing, and storage of HPLC columns in the Quality Control Laboratory to ensure highly accurate analytical chromatographic separation.

## 2. SCOPE
Applies to all analytical and preparative silica-based, reverse-phase (C18, C8, Cyano) and normal-phase HPLC columns utilized for raw material, in-process, and finished product assays.

## 3. RESPONSIBILITIES
- **QC Analyst**: Responsible for performing column runs, recording injection counts, washing, and logging performance indicators.
- **QC Supervisor**: Responsible for verifying column logbooks, calibrating column performance parameters (resolution, tailing factor, plate count), and approving column retirement.

## 4. SYSTEM CALIBRATION CRITERIA
Before declaring any newly unboxed column fit-for-use, or at monthly intervals, analysts must perform a Standard Test Mixture injection.
- **Tailing Factor (Tf)**: Must be between 0.8 and 1.5.
- **Theoretical Plate Count (N)**: Must be > 10,000 plates per meter (or as specified in the column's certificate of analysis).
- **Relative Standard Deviation (RSD)**: For retention times and peak areas of 5 replicate injections, RSD must be ≤ 1.0%.

## 5. PROCEDURE
### 5.1 Column Receipt and Logging
1. Inspect the box for physical damage. Verify the Certificate of Analysis (CoA).
2. Assign a unique inventory ID to the column using the format: **QC/HPLC-COL/YYYY-XXX** (e.g., QC/HPLC-COL/2026-004).
3. Record the column dimensions (length, ID, particle size), serial number, and stationary phase chemistry in the Column Register.

### 5.2 Dynamic Wash and Re-equilibration
- **Reverse-Phase Wash Sequence**:
  1. Wash with 100% HPLC Grade Water at 0.5 mL/min for 30 minutes to remove any buffer salts.
  2. Transition to 100% Acetonitrile or Methanol for 45 minutes to rinse organic impurities.
  3. Never store reverse-phase columns in high water ratios; maintain a minimum of 50:50 Organic:Water or 100% Acetonitrile for long-term storage.

### 5.3 Daily Column Shutdown
1. Flush the HPLC system with 10% organic solvent in water (to prevent salt precipitation if buffer was used) for 20 minutes at 1.0 mL/min.
2. Flush with 100% Acetonitrile for 20 minutes.
3. Turn off detector lamps and lower pump flow rate gradually to 0.0 mL/min.

## 6. PREVENTIVE TROUBLESHOOTING
- **Splitting Peaks**: Indicates column void or silica bed degradation. Flush in reverse direction (only if column is specified as bidirectional by manufacturer).
- **High Backpressure**: Indicates frit contamination. Wash with hot HPLC water (45°C) to dissolve salt build-ups.

## 7. DOCUMENTATION & RECORDBUILDING
Keep a manual or electronic logbook of injection counts. Retain all calibration chromatograms with the unique Column ID clearly visible.`,
    isFeatured: true,
    author: "Dr. Tariq Mahmood, QA Director",
    createdAt: Date.now() - 86400000 * 5 // 5 days ago
  },
  {
    title: "SOP-QA-109: Corrective and Preventive Action (CAPA) Program",
    description: "Defines the quality system framework for identifying, documenting, investigating, and resolving pharmaceutical manufacturing deviations, and establishing robust preventive barriers.",
    departmentId: "quality-assurance",
    type: "text",
    content: `# SOP-QA-109: Corrective and Preventive Action (CAPA) Program

## 1. PURPOSE
This procedure establishes a robust system for the lifecycle management of Corrective and Preventive Actions (CAPA) resulting from deviations, OOS (Out of Specification) results, audit findings, customer complaints, and regulatory inspections.

## 2. SCOPE
This standard applies to all production, laboratory, packaging, utility, and software facilities operating under cGMP mandates within the plant.

## 3. KEY TERMINOLOGY
- **Correction**: Immediate action taken to eliminate a detected non-conformity.
- **Corrective Action (CA)**: Action taken to eliminate the *root cause* of a detected non-conformity to prevent its recurrence.
- **Preventive Action (PA)**: Action taken to eliminate the cause of a *potential* non-conformity to prevent its occurrence.

## 4. STEP-BY-STEP CAPA WORKFLOW

\`\`\`
[1. Event Detection] ---> [2. Containment / Correction]
                                      |
                                      v
[4. Implementation]  <--- [3. Root Cause Investigation]
       |
       v
[5. Effectiveness Verification] ---> [6. Formal CAPA Closure]
\`\`\`

### Step 4.1: Detection & Initial Containment
1. Any operator observing a deviation must instantly initiate immediate mitigation/correction (e.g., stopping the machine, segregating batches).
2. Report the event to Quality Assurance within 24 hours.
3. QA logs the deviation into the CAPA Registry with a unique identifier: **CAPA-YYYY-XXXX**.

### Step 4.2: Root Cause Analysis (RCA)
All CAPA investigations must utilize structured root cause methodologies:
- **The 5 Whys**: Drill down layers of causality.
- **Ishikawa (Fishbone) Diagrams**: Group causes under Machine, Method, Material, Measurement, Man, and Environment.
- **Failure Mode & Effects Analysis (FMEA)**: For high-risk deviations.

### Step 4.3: Action Plan Drafting
The CAPA plan must specify:
- Clear ownership (assigned person)
- Target completion dates
- Verifiable criteria of implementation

### Step 4.4: Effectiveness Verification (EV)
No CAPA shall be closed until an independent audit is performed (usually 30 to 90 days post-implementation) to prove the error has not recurred and that the correction did not trigger new manufacturing risks.

## 5. CAPA REGULATORY COMPLIANCE
Under FDA 21 CFR 211.192, a thorough investigation of any unexplained discrepancy or failure of a batch to meet any of its specifications must be performed, whether or not the batch has already been distributed.

## 6. DOCUMENT RETENTION
All investigation documents, testing chromatograms, training logs, and effectiveness audits must be retained for at least 5 years or 1 year after the expiration date of the affected batch, whichever is longer.`,
    isFeatured: true,
    author: "Sarah Jenkins, Head of QA",
    createdAt: Date.now() - 86400000 * 3
  },
  {
    title: "SOP-MIC-015: Environmental Monitoring of Class A and B Cleanrooms",
    description: "Detailed protocols for microbiological monitoring of clean areas, active air sampling, passive settle plates, glove prints, and contact plate surface sampling.",
    departmentId: "microbiology",
    type: "text",
    content: `# SOP-MIC-015: Environmental Monitoring of Class A and B Cleanrooms

## 1. PURPOSE
To define the requirements and sample acquisition pathways for maintaining biological safety envelopes in critical sterile filling zones (Class A) and active surrounding areas (Class B).

## 2. STANDARD LIMITS FOR COLONY FORMING UNITS (CFU)
According to EU GMP Annex 1 guidelines, environmental microbiological limits are strictly enforced as follows:

| Zone Class | Active Air (CFU/m³) | Settle Plates (90mm, CFU/4h) | Contact Plates (55mm, CFU/plate) | 5-Glove Print (CFU/glove) |
| :--- | :---: | :---: | :---: | :---: |
| **Class A (Sterile Core)** | < 1 | < 1 | < 1 | < 1 |
| **Class B (Background)** | 10 | 5 | 5 | 5 |
| **Class C (Clean Prep)** | 100 | 50 | 25 | N/A |

## 3. MONITORING EQUIPMENT
1. **Active Air Sampler**: Calibrated flow rate of 100 Liters/minute.
2. **Growth Media**: Tryptone Soya Agar (TSA) for general bacteria, Sabouraud Dextrose Agar (SDA) for yeasts/molds. Ensure plates contain neutralizers (Lecithin, Polysorbate 80) if surface sampling was preceded by sanitization.

## 4. SAMPLING METHODOLOGY
### 4.1 Settle Plates (Passive Monitoring)
1. Position settle plates at pre-assigned coordinates mapped in the Environmental Plan.
2. Carefully unscrew the lid, placing it face down under the plate margin (never over the exposed agar).
3. Expose for exactly 4 hours. If filling extends beyond 4 hours, replace with fresh plates.
4. Close and seal with Parafilm before transport.

### 4.2 Contact Plates (Surface Monitoring)
1. Apply the contact plate's convex meniscus of agar directly to the surface with a uniform pressure (approx. 500g) for 5 seconds using a calibrated applicator.
2. Wipe the tested surface immediately with a sterile 70% IPA swab to remove residual growth media.

## 5. INCUBATION PARADIGMS
- **Bacterial Plates (TSA)**: Incubate at 30°C - 35°C for 48 - 72 hours.
- **Fungal Plates (SDA)**: Incubate at 20°C - 25°C for 5 - 7 days.

## 6. ALERT AND ACTION LIMIT ACTIONS
- **Alert Level Exceedance**: QC microbiologist triggers an investigation note. Trend reviews are initiated.
- **Action Level Exceedance**: Production is halted. An immediate investigation under **SOP-QA-109** (CAPA) is triggered, accompanied by media fill audits and validation checks. No sterile production can resume until decontamination cycles (VHP - Vaporized Hydrogen Peroxide) are complete and validated.`,
    isFeatured: true,
    author: "Zainab Raza, Lead Microbiologist",
    createdAt: Date.now() - 86400000 * 10
  },
  {
    title: "SOP-PROD-201: Granulation and Blender Line Clearance Protocol",
    description: "Detailed checklist procedures to be completed before starting any new batch granulation, ensuring absolute elimination of cross-contamination risks.",
    departmentId: "production",
    type: "text",
    content: `# SOP-PROD-201: Granulation and Blender Line Clearance Protocol

## 1. OBJECTIVE
To outline strict rules for completing line clearance in the Granulation and Dry Blending areas. This prevents mechanical mix-ups, cross-contamination, and structural errors between product campaigns.

## 2. GENERAL PRINCIPLES
- **No two products** can be handled simultaneously in the same room.
- Line clearance must be performed and recorded by the Production Executive and independently verified by a QA Inspector.
- No starting materials can be brought into the cleanroom until a physical line clearance certificate is signed.

## 3. STEP-BY-STEP CLEARANCE CHECKLIST
Before requesting QA review, the Production Executive must physically ensure:

1. **Previous Batch Removal**: All materials, waste bins, tablet cores, powder residues, labels, and production logs from the previous campaign are completely removed.
2. **Equipment Status**: The high shear granulator (HSG) and double-cone blender have "CLEANED" status labels affixed, signed, and dated.
3. **Logbook Entries**: The equipment logbooks are filled, showing the clean status and wash certificates.
4. **Tool Verification**: Spatulas, scoops, sieves, and transport bins are clean and sterilized (if aseptic processing is involved).
5. **Air Handling Unit (AHU)**: Pressure differentials are within 15-25 Pascals, and temperature/humidity conform to specifications.

## 4. SIGN-OFF PROCEDURES
Upon completion:
1. AFFIX the "LINE CLEARED" label to the main cleanroom door.
2. Record the clearance check in the Batch Manufacturing Record (BMR) with double signatures.`,
    isFeatured: false,
    author: "Sajid Anwar, Production Manager",
    createdAt: Date.now() - 86400000 * 8
  },
  {
    title: "GMP-GUIDE-001: Key cGMP Tenets for Pharma Personnel",
    description: "An overview of Good Manufacturing Practices under WHO and FDA guidelines. Critical introductory reading for sterile core and tablet manufacture personnel.",
    departmentId: "gmp-guide",
    type: "text",
    content: `# GMP-GUIDE-001: Key cGMP Tenets for Pharma Personnel

This guide serves as an essential compliance baseline for all personnel working in the pharmaceutical production, packaging, and QA/QC departments.

## The 10 Golden Rules of cGMP

1. **Write Step-by-Step Procedures**: Standard operating procedures (SOPs) provide the roadmap for consistent quality.
2. **Follow Written Procedures**: Never deviate from an SOP. If a change is needed, initiate a formal Change Control.
3. **Document Work Instantly**: Good documentation practices (GDP) require real-time recording. Never back-date.
4. **Validate Systems and Processes**: Validation proves that your equipment and methods consistently produce what they promise.
5. **Design Facilities for Quality**: Keep areas clean, maintain proper pressure hierarchies, and segregate workflows.
6. **Maintain Equipment Regularly**: Prevent breakdowns and contamination through strict scheduling of calibrations and PM.
7. **Define and Build Competence**: Ensure every worker has the formal education, hands-on training, and periodic evaluation required for their task.
8. **Practice Immaculate Hygiene**: Wash hands, wear designated cleanroom garments, and follow aseptic gowning steps.
9. **Build Quality Into Products**: Control materials, monitor parameters, and run assays at each phase—do not just test at the end.
10. **Perform Regular Audits**: Conduct internal self-inspections to discover gaps before regulatory agencies do.

## Compliance References
- **US FDA**: 21 CFR Part 210 & 211
- **World Health Organization**: Technical Report Series (TRS) 981
- **EU GMP**: Volume 4 EudraLex`,
    isFeatured: true,
    author: "Director of Compliance",
    createdAt: Date.now() - 86400000 * 15
  },
  {
    title: "GLP-GUIDE-001: Key cGLP Tenets for Laboratory Personnel",
    description: "An overview of Good Laboratory Practices under OECD and FDA guidelines. Critical introductory reading for analytical, microbiological, and instrumental laboratory personnel.",
    departmentId: "glp-guide",
    type: "text",
    content: `# GLP-GUIDE-001: Key cGLP Tenets for Laboratory Personnel

This guide serves as an essential compliance baseline for all personnel working in the analytical, wet chemistry, instrumental, and microbiology laboratories.

## The Core Principles of GLP

1. **Resources**: Ensure clean, well-segregated laboratory spaces with properly calibrated instruments (HPLC, GC, UV-Vis, balances).
2. **Characterization**: Clearly label and characterize all test items, reagents, reference standards, and materials with purity, batch number, and expiration dates.
3. **Rules**: Establish detailed study protocols (SOPs) approved before work begins.
4. **Results**: Record all raw data transparently. Any calculations must be fully traceable and verified by a second scientist.
5. **Quality Assurance**: Operate an independent QA unit to audit laboratory runs and verify compliance to regulatory standards.

## Laboratory Safety & Compliance
- **Reagent Traceability**: Every reagent bottle must contain a preparation date, analyst initials, concentration, and expiration date.
- **Out of Specification (OOS)**: If any test result falls outside specified limits, immediately freeze the system and trigger an OOS investigation—do not simply repeat the test.`,
    isFeatured: true,
    author: "Director of Lab Compliance",
    createdAt: Date.now() - 86400000 * 15
  },
  {
    title: "GDP-GUIDE-001: Good Documentation Practices & Data Integrity",
    description: "Crucial principles of Good Documentation Practices (GDP) aligning with ALCOA+ standards for pharmaceutical personnel.",
    departmentId: "gdp-guide",
    type: "text",
    content: `# GDP-GUIDE-001: Good Documentation Practices & Data Integrity

Data integrity is the absolute foundation of pharmaceutical compliance. If a task is not documented, it did not happen.

## ALCOA+ Principles for Data Integrity

- **Attributable**: Who performed the action? Every record must bear the unique signature/initials of the person who generated the data.
- **Legible**: Records must be easy to read and permanent. Use blue or black indelible ink; never use pencils or erasable pens.
- **Contemporaneous**: Record findings in real-time. Documenting in advance or back-dating is a severe compliance violation.
- **Original**: Retain the first recording of data (e.g., balance printout, HPLC chromatogram raw file).
- **Accurate**: Records must represent the absolute truth. Errors must be corrected via a single line strike-through, accompanied by an explanation, date, and initials.
- **Complete**: All data—including failed, repeated, or aborted runs—must be archived and visible.
- **Consistent**: Chronological order must be strictly preserved across all logs and batch records.
- **Enduring**: Media must be robust and readable over the entire shelf-life of the product plus archive periods.
- **Available**: Documents must be instantly retrievable for QA review or regulatory audits.`,
    isFeatured: true,
    author: "Data Integrity Officer",
    createdAt: Date.now() - 86400000 * 15
  }
];
