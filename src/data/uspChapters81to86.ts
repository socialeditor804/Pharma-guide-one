import { GeneralChapter } from "./uspGeneralChapters";

export const uspChapters81to86: GeneralChapter[] = [
  {
    id: "usp-81",
    chapter: "⟨81⟩ ANTIBIOTICS—MICROBIAL ASSAYS",
    scope: "Cylinder-plate diffusion and turbidimetric biological potency determinations for compendial antibiotics, 5-dose standard curves, log-linear regression, and outlier testing.",
    totalPages: 24,
    officialDate: "Official as of 01-Jan-2024",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Assay Techniques (Table 1)",
        header: "USP-NF ⟨81⟩ Antibiotics—Microbial Assays",
        content: `### ⟨81⟩ ANTIBIOTICS—MICROBIAL ASSAYS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Jan-2024  
**DocId:** GUID-05E7D599-06FC-451A-A82C-01014B49FA5E_5_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98820_05_01 (Ref: 1q9xk)  

---

### INTRODUCTION & GENERAL PRINCIPLES
Biological potency of antibiotics quantified by inhibitory effect on microorganisms.
Two general techniques:
1. **Cylinder-Plate Assay (Diffusion):** Antibiotic diffuses from vertical cylinder through agar layer; inhibition zones measured in mm.
2. **Turbidimetric Assay (Spectrophotometric):** Inhibition of microbial growth in liquid broth measured at 530 or 580 nm.

#### Table 1. Antibiotics and Designated Assay Technique
* **Amoxicillin:** Cylinder-plate
* **Amphotericin B:** Cylinder-plate
* **Bacitracin:** Cylinder-plate
* **Bleomycin:** Cylinder-plate
* **Capreomycin:** Turbidimetric
* **Chloramphenicol:** Turbidimetric
* **Chlortetracycline:** Turbidimetric
* **Cloxacillin:** Cylinder-plate
* **Colistimethate:** Cylinder-plate
* **Colistin:** Cylinder-plate
* **Dihydrostreptomycin:** Cylinder-plate / Turbidimetric
* **Erythromycin:** Cylinder-plate
* **Gentamicin:** Cylinder-plate
* **Gramicidin:** Turbidimetric
* **Nafcillin:** Cylinder-plate
* **Neomycin:** Cylinder-plate / Turbidimetric
* **Novobiocin:** Cylinder-plate
* **Nystatin:** Cylinder-plate
* **Oxytetracycline:** Turbidimetric
* **Paromomycin:** Cylinder-plate
* **Penicillin G:** Cylinder-plate
* **Polymyxin B:** Cylinder-plate
* **Tetracycline:** Turbidimetric
* **Thiostrepton:** Turbidimetric
* **Tylosin:** Turbidimetric
* **Vancomycin:** Cylinder-plate`
      },
      {
        pageNum: 2,
        title: "Units, Reference Standards & Inocula Preparation",
        header: "USP-NF ⟨81⟩ Antibiotics—Microbial Assays",
        content: `### UNITS & REFERENCE STANDARDS
* Potency is expressed in USP Units or $\\mu\\text{g}$ of activity.
* USP Reference Standards are calibrated against WHO International Standards for Antibiotics (ISA) or previous USP lots.

---

### APPARATUS & TEMPERATURE CONTROL
* Stainless steel / porcelain cylinders: $8 \\pm 0.1\\text{ mm}$ o.d., $6 \\pm 0.1\\text{ mm}$ i.d., $10 \\pm 0.1\\text{ mm}$ high. Clean in acid bath ($2\\text{ N } \\text{HNO}_3$ or chromic acid).
* Thermostatic control during incubation is critical to minimize intra- and inter-plate variation.

---

### INOCULA & HARVEST SUSPENSIONS
* Suspend test organism from fresh slant in 3 mL sterile saline TS.
* Inoculate agar surface or Roux bottle ($250\\text{ mL}$).
* Harvest with 50 mL sterile saline TS.
* Standardize harvest suspension to **approximately 25% transmittance at 580 nm** using spectrophotometer.
* Add standardized suspension to seed layer agar cooled to $45^\\circ - 50^\\circ\\text{C}$ to yield distinct inhibition zones of **14–16 mm diameter** for the median standard ($S_3$).`
      },
      {
        pageNum: 3,
        title: "Assay Design & Potency Calculations",
        header: "USP-NF ⟨81⟩ Antibiotics—Microbial Assays",
        content: `### ASSAY DESIGNS & POTENCY CONSIDERATIONS
* Standard curve uses **5 concentrations** ($S_1, S_2, S_3, S_4, S_5$) stepping in a ratio of $1 : 1.25$.
* $S_3$ is the **median reference concentration**.
* Sample ($U_3$) is diluted to an assumed nominal concentration equivalent to $S_3$.
* Valid assay requires computed potency to fall between **80% and 125%** of assumed potency.
* Three or more independent assays are required to establish reliable potency.

#### Cylinder-Plate Setup
* 6 cylinders placed on each plate at radius of 2.8 cm.
* For standard curve (15 plates): 3 plates per standard comparison, alternating 3 cylinders with $S_3$ and 3 cylinders with $S_1, S_2, S_4$, or $S_5$.
* For sample: 3 plates alternating $S_3$ and $U_3$.

#### Plate-to-Plate Correction Formula
$$X_c = \\bar{X}_s - (\\bar{X}_r - P)$$
* $X_c$: corrected standard or sample mean zone
* $\\bar{X}_s$: original mean of standard or sample on the 3 plates
* $\\bar{X}_r$: mean of the 9 reference ($S_3$) zones on those 3 plates
* $P$: overall reference mean across all plates (correction point)`
      },
      {
        pageNum: 4,
        title: "Regression Line & Statistical Potency Example",
        header: "USP-NF ⟨81⟩ Antibiotics—Microbial Assays",
        content: `### STANDARD CURVE REGRESSION
Plot corrected zone diameter $Z$ vs $\\ln(C)$ or $\\log_{10}(C)$:
$$Z = b \\cdot \\ln(C) + a$$
* Acceptance: Coefficient of determination $R^2 \\ge 95\\%$ (cylinder-plate) or $\\ge 90\\%$ (turbidimetric).

#### Sample Potency Determination
$$L_u = \\frac{\\bar{U} - a}{b}$$
$$C_u = e^{L_u} \\quad (\\text{or } 10^{L_u})$$
$$\\text{Potency \\%} = \\frac{C_u}{\\text{Target Reference } S_3} \\times 100$$

---

### OUTLIER TESTING (APPENDIX 2 - DIXON'S Q / G-TEST)
Arrange measurements $y_1 \\le y_2 \\le \\dots \\le y_N$.
For $N = 3 - 7$:
* Smallest outlier: $G_1 = \\frac{y_2 - y_1}{y_N - y_1}$
* Largest outlier: $G_1 = \\frac{y_N - y_{N-1}}{y_N - y_1}$
* Compare $G$ against critical values in Table A2-1 ($P = 0.01 / 0.02$). Reject if $G > G_{\\text{crit}}$. Maximum 1 potency excluded as outlier.`
      }
    ]
  },
  {
    id: "usp-85",
    chapter: "⟨85⟩ BACTERIAL ENDOTOXINS TEST",
    scope: "Gel-clot, turbidimetric, and chromogenic endotoxin testing using Limulus/Tachypleus amoebocyte lysate, Maximum Valid Dilution (MVD), K/M limits, and inhibition/enhancement controls.",
    totalPages: 7,
    officialDate: "Official as of 01-May-2018",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, Apparatus & Solutions",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### ⟨85⟩ BACTERIAL ENDOTOXINS TEST (BET)

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2018  
**DocId:** GUID-F9D9BFA5-099F-452C-9711-47674B37C1CC_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98830_02_01 (Ref: m30r7)  
*Harmonized with EP and JP.*

---

### INTRODUCTION
Test to detect or quantify endotoxins from Gram-negative bacteria using amoebocyte lysate from the horseshoe crab (*Limulus polyphemus* or *Tachypleus tridentatus*).
Three techniques:
1. **Gel-Clot Technique:** Based on gel formation (official arbiter in dispute).
2. **Turbidimetric Technique:** Turbidity development upon substrate cleavage (photometric).
3. **Chromogenic Technique:** Color development from synthetic peptide-chromogen cleavage.

---

### APPARATUS & SOLUTIONS
* Depyrogenate glassware in hot air oven: **$250^\\circ\\text{C}$ for at least 30 min**.
* Water for BET: Sterile water showing no reaction at lysate detection limit.
* Standard Endotoxin Stock Solution: Prepared from USP Endotoxin RS calibrated to WHO International Standard (1 USP EU = 1 IU).
* Reconstituted Lysate TS stored refrigerated or frozen per manufacturer directions.`
      },
      {
        pageNum: 2,
        title: "MVD & Endotoxin Limit Formulas (K/M)",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### DETERMINATION OF MAXIMUM VALID DILUTION (MVD)
The maximum allowable dilution of a specimen at which the endotoxin limit can be determined:

$$\\text{MVD} = \\frac{\\text{Endotoxin Limit} \\times \\text{Concentration of Sample Solution}}{\\lambda}$$

* $\\lambda$: labeled sensitivity in Gel-Clot (EU/mL) or lowest standard concentration in photometric methods.

---

### ENDOTOXIN LIMIT FORMULA ($K/M$)
$$\\text{Endotoxin Limit} = \\frac{K}{M}$$
* $K$: threshold pyrogenic dose of endotoxin per kg of body weight:
  * **$K = 5.0\\text{ USP-EU/kg}$** for parenteral routes other than intrathecal.
  * **$K = 0.2\\text{ USP-EU/kg}$** for intrathecal administration.
  * **$K = 100\\text{ EU/m}^2$** for anticancer formulations administered per square meter of body surface ($K/M$ with $M$ in $\\text{dose/m}^2$).
  * Radiopharmaceuticals: $175\\text{ EU}/V$ ($14\\text{ EU}/V$ for intrathecal), where $V$ is max dose in mL.
* $M$: maximum recommended bolus dose of product per kg of body weight administered in a single hour period.`
      },
      {
        pageNum: 3,
        title: "Gel-Clot Technique & Interfering Factors",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### GEL-CLOT TECHNIQUE

#### Confirmation of Labeled Lysate Sensitivity ($\\lambda$)
* Prepare standards at $2\\lambda, \\lambda, 0.5\\lambda$, and $0.25\\lambda$ in 4 replicates.
* Mix equal volume of Lysate TS and Standard Solution (e.g. 0.1 mL each).
* Incubate at $37 \\pm 1^\\circ\\text{C}$ for **$60 \\pm 2\\text{ min}$** avoiding vibration.
* Invert tube smoothly through $180^\\circ$: firm gel remaining in place = positive (+).
* Geometric mean endpoint must fall between **$0.5\\lambda$ and $2\\lambda$** to confirm sensitivity:
$$\\text{Geometric Mean} = \\text{antilog}\\left(\\frac{\\sum e}{f}\\right)$$

---

### TEST FOR INTERFERING FACTORS (TABLE 1)
* **Solution A:** Sample solution free of detectable endotoxins.
* **Solution B:** Sample solution spiked with $2\\lambda$ endotoxin (inhibition/enhancement test).
* **Solution C:** Water for BET spiked with $2\\lambda, \\lambda, 0.5\\lambda, 0.25\\lambda$ (lysate sensitivity control).
* **Solution D:** Water for BET (negative control).
* **Criteria:** Solution B geometric mean must be between **$0.5\\lambda$ and $2\\lambda$** (recovery 50%–200%).`
      },
      {
        pageNum: 4,
        title: "Gel-Clot Limit & Quantitative Assays",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### GEL-CLOT LIMIT TEST (TABLE 2)
* Solution A: Diluted sample solution (duplicate) $\\rightarrow$ must be **negative**.
* Solution B: Diluted sample $+ 2\\lambda$ endotoxin (duplicate) $\\rightarrow$ must be **positive**.
* Solution C: Water for BET $+ 2\\lambda$ (duplicate) $\\rightarrow$ must be **positive**.
* Solution D: Water for BET alone (duplicate) $\\rightarrow$ must be **negative**.
* **Interpretation:** Sample complies if both replicates of Solution A are negative.

---

### GEL-CLOT QUANTITATIVE TEST (TABLE 3)
* Titrate sample in 2-fold dilution series ($1, 1/2, 1/4, 1/8$) in duplicate.
* Endpoint concentration is calculated by multiplying the endpoint dilution factor by $\\lambda$.
* Report endotoxin concentration in original sample.`
      },
      {
        pageNum: 5,
        title: "Photometric Quantitative Techniques",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### PHOTOMETRIC TECHNIQUES (TURBIDIMETRIC & CHROMOGENIC)
* **Turbidimetric Technique:** Measures turbidity increase (endpoint or kinetic onset time / reaction rate).
* **Chromogenic Technique:** Measures yellow chromophore ($p$-nitroaniline) released from synthetic peptide at 405 nm.

#### Standard Curve Criteria
* At least 3 standard concentrations within the labeled range.
* Absolute correlation coefficient: **$|r| \\ge 0.980$**.
* If range $>2\\log_{10}$, include additional standards to bracket each log increase.`
      },
      {
        pageNum: 6,
        title: "Photometric Interfering Factors & Calculations",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### PHOTOMETRIC TEST FOR INTERFERING FACTORS
* **Solution A:** Sample solution (unspiked).
* **Solution B:** Sample solution spiked with middle concentration of standard curve.
* **Solution C:** Standard curve in Water for BET ($|r| \\ge 0.980$).
* **Solution D:** Negative control (Water for BET).

#### Spike Recovery Formula
$$\\text{Mean Recovery} = \\frac{\\text{Mean } [B] - \\text{Mean } [A]}{\\text{Spike Concentration}} \\times 100$$
* **Acceptance:** Recovery must be within **50% to 200%**.
* Sample complies if calculated mean endotoxin concentration of Solution A is less than the compendial endotoxin limit.`
      },
      {
        pageNum: 7,
        title: "Auxiliary Information",
        header: "USP-NF ⟨85⟩ Bacterial Endotoxins Test",
        content: `### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-F9D9BFA5-099F-452C-9711-47674B37C1CC_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98830_02_01 (Ref: m30r7)`
      }
    ]
  },
  {
    id: "usp-86",
    chapter: "⟨86⟩ BACTERIAL ENDOTOXINS TEST USING RECOMBINANT REAGENTS",
    scope: "Nonanimal alternative endotoxin testing using recombinant Factor C (rFC) or recombinant cascade reagents (rCR) via fluorometric (ΔRFU) and chromogenic techniques.",
    totalPages: 4,
    officialDate: "Official as of 01-May-2025",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Recombinant Reagents",
        header: "USP-NF ⟨86⟩ BET Using Recombinant Reagents",
        content: `### ⟨86⟩ BACTERIAL ENDOTOXINS TEST USING RECOMBINANT REAGENTS

**Status:** Currently Official on 08-Aug-2026  
**Official Date:** Official as of 01-May-2025  
**DocId:** GUID-340F38C0-BC8B-4A80-A8BD-F9BA702EEF7B_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M16015_02_01  

---

### INTRODUCTION
Provides nonanimal-derived alternative techniques to *Bacterial Endotoxins Test ⟨85⟩*. Uses:
1. **Recombinant Factor C (rFC)** protein, OR
2. **Recombinant Cascade Reagent (rCR)** containing recombinant Factor C, recombinant Factor B, and recombinant proclotting enzyme.
Derived from horseshoe crab gene sequences (*L. polyphemus*, *T. tridentatus*, or *C. rotundicauda*).
* **Two detection techniques:**
  * Endpoint fluorescence technique (fluorophore cleavage).
  * Chromogenic technique (chromophore cleavage).
* Free from Factor G ($\beta$-glucan) false-positive pathways.
* Verification follows *Verification of Compendial Procedures ⟨1226⟩*.`
      },
      {
        pageNum: 2,
        title: "MVD & Quantitative Techniques (ΔRFU)",
        header: "USP-NF ⟨86⟩ BET Using Recombinant Reagents",
        content: `### MVD & ENDOTOXIN LIMIT
* $\\text{MVD} = \\frac{\\text{Endotoxin Limit} \\times \\text{Concentration of Sample Solution}}{\\lambda}$
* Endotoxin Limit = $K/M$.

---

### FLUOROMETRIC TECHNIQUE (ENDPOINT)
Measures relative fluorescence units (RFU) emitted by fluorophore after cleavage by endotoxin-activated Factor C.
* **Blank-corrected $\\Delta\\text{RFU}$:**
$$\\Delta\\text{RFU} = \\text{RFU}_{\\text{end}} - \\text{RFU}_{\\text{start}}$$
* Incubation temperature: $37 \\pm 1^\\circ\\text{C}$.

---

### CHROMOGENIC TECHNIQUE (KINETIC)
Measures onset time or rate of color development from synthetic peptide-chromophore cleavage at $37 \\pm 1^\\circ\\text{C}$.`
      },
      {
        pageNum: 3,
        title: "Standard Curve & Interfering Factors (Table 1)",
        header: "USP-NF ⟨86⟩ BET Using Recombinant Reagents",
        content: `### STANDARD CURVE CRITERIA
* At least 3 endotoxin concentrations.
* Correlation coefficient: **$|r| \\ge 0.980$**.

---

### VERIFICATION—TEST FOR INTERFERING FACTORS
* **Table 1 Setup:**
  * Solution A: Sample solution (within MVD).
  * Solution B: Sample solution + middle curve endotoxin spike (positive product control).
  * Solution C: Standard endotoxin in Water for BET ($|r| \\ge 0.980$).
  * Solution D: Water for BET (negative control; below recombinant reagent LOD).
* **Acceptance:**
  * Mean endotoxin recovery in Solution B must be **50%–200%** of added spike.`
      },
      {
        pageNum: 4,
        title: "Calculation, Interpretation & Auxiliary Information",
        header: "USP-NF ⟨86⟩ BET Using Recombinant Reagents",
        content: `### CALCULATION & INTERPRETATION
* Reagents validated with USP Endotoxin RS.
* Sample complies if mean endotoxin concentration of Solution A, corrected for dilution, is less than the compendial endotoxin limit for the product.

---

### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2025 Microbiology
* **DOI:** https://doi.org/10.31003/USPNF_M16015_02_01`
      }
    ]
  }
];
