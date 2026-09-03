import { GeneralChapter } from "./uspGeneralChapters";

export const uspChapters129to198: GeneralChapter[] = [
  {
    id: "usp-129",
    chapter: "⟨129⟩ ANALYTICAL PROCEDURES FOR RECOMBINANT THERAPEUTIC MONOCLONAL ANTIBODIES",
    scope: "Analytical procedures for murine, chimeric, and humanized IgG mAbs: Size-Exclusion HPLC (monomer, HMWS, LMWS), Capillary SDS Electrophoresis (CE-SDS reduced and nonreduced), and Oligosaccharide/Sialic acid profiling.",
    totalPages: 7,
    officialDate: "Official as of 01-May-2016",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Size-Exclusion Chromatography (SE-HPLC)",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### ⟨129⟩ ANALYTICAL PROCEDURES FOR RECOMBINANT THERAPEUTIC MONOCLONAL ANTIBODIES

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2016  
**DocId:** GUID-AEE677A4-5F8C-46B3-B949-D5D3DF112DB8_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M6297_02_01 (Ref: ry4rx)  

---

### INTRODUCTION
Analytical procedures for murine, chimeric, and humanized IgG isotype monoclonal antibodies (e.g., IgG1, IgG2). Recombinant therapeutic monoclonal antibodies (~150 kDa) consist of two heavy (~50 kDa) and two light (~25 kDa) chains joined by disulfide bonds with Fc and Fab domains.
* Purity assessments:
  1. Size-Exclusion Chromatography (SE-HPLC)
  2. Capillary SDS Electrophoresis (CE-SDS)
  3. Oligosaccharide & Sialic Acid Analysis

---

### SIZE-EXCLUSION CHROMATOGRAPHY (SE-HPLC)
Measures monomer and high-molecular-weight species (HMWS/aggregates).
* **Mobile Phase:** 10.5 g $\\text{K}_2\\text{HPO}_4$, 19.1 g $\\text{KH}_2\\text{PO}_4$, 18.6 g KCl per liter of water. **pH $6.2 \\pm 0.1$**, filtered $\le 0.45\\,\\mu\\text{m}$.
* **System Suitability Solution:** $10\\text{ mg/mL}$ USP Monoclonal IgG System Suitability RS.
* **Sample Solution:** Diluted to $10\\text{ mg/mL}$ in Mobile phase.`
      },
      {
        pageNum: 2,
        title: "SE-HPLC Parameters & CE-SDS Setup",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### SE-HPLC CHROMATOGRAPHIC CONDITIONS
* Column: $7.8\\text{ mm} \\times 30\\text{ cm}$, $5\\,\\mu\\text{m}$ packing **L59**.
* Autosampler: $2^\\circ - 8^\\circ\\text{C}$, Column: Ambient.
* Flow rate: $0.5\\text{ mL/min}$, UV at **280 nm**, Injection: $20\\,\\mu\\text{L}$, Run time: 30 min.
* **Retention Times:** Polymer ($\approx 12\\text{ min}$), Dimer ($\approx 15\\text{ min}$), Monomer ($\approx 18\\text{ min}$), LMWS ($\approx 22\\text{ min}$).
* **Suitability Quantitative Criteria:**
  * HMWS peak area: **0.4%–0.67%**
  * Main peak area: **99.1%–99.6%**
  * LMWS peak area: **NMT 0.2%**

---

### CAPILLARY SDS ELECTROPHORESIS (CE-SDS)
Separates intact IgG (nonreduced) and LC/HC (reduced) using SDS and molecular sieving polymers.
* **SDS Sample Buffer:** 100 mM Tris-HCl, pH $8.95 \\pm 0.05$, 1% (w/w) SDS.
* **Alkylation Solution:** 250 mM iodoacetamide in water (fresh).
* **Internal Standard:** 10 kDa protein internal standard ($5\\text{ mg/mL}$).
* Nonreduced prep: Alkylate with iodoacetamide at $70^\\circ\\text{C}$ for 15 min.
* Reduced prep: Denature with $\\beta$-mercaptoethanol at $70^\\circ\\text{C}$ for 15 min.`
      },
      {
        pageNum: 3,
        title: "CE-SDS Instrumental Conditions & System Suitability",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### CE-SDS INSTRUMENTAL PARAMETERS
* Capillary: Bare fused-silica ($50\\,\\mu\\text{m}$ i.d., 30 cm total length, 20 cm effective).
* Detection: UV or PDA at **220 nm**.
* Injection: Electrokinetic, 5.0 kV reversed polarity for 20 s.
* Separation: 15 kV reversed polarity, 40 min, $25^\\circ\\text{C}$.

---

### CE-SDS SYSTEM SUITABILITY REQUIREMENTS

#### Reducing Conditions
* Resolution: Intact heavy chain and nonglycosylated heavy chain $\ge 1.2$.
* Ratio of nonglycosylated to total heavy chain: **0.75%–1.34%** in USP Monoclonal IgG System Suitability RS.

#### Nonreducing Conditions
* Resolution: Main IgG peak and Fragment 1 (F1) $\ge 1.3$.
* Main IgG peak area: **61.4%–86.4%**.
* RSD of internal standard migration $\le 2\\%$.`
      },
      {
        pageNum: 4,
        title: "Oligosaccharide Analysis (Methods A & B)",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### OLIGOSACCHARIDE ANALYSIS (N-LINKED GLYCANS)
Enzymatic release of N-glycans with PNGase F ($37^\\circ\\text{C}$ for 18 h).

#### Method A: CE with Laser-Induced Fluorescence (CE-LIF)
* Fluorophore: 8-aminopyrene-1,3,6-trisulfonate (**APTS**) + sodium cyanoborohydride at $55^\\circ\\text{C}$ for 90 min.
* Capillary: $50\\,\\mu\\text{m}$ fused-silica, 50 cm length. Run buffer: 100 mM TEA + 10% glycerol, pH 7.5.
* Detection: LIF (excitation 488 nm, emission 520 nm). Separation at 22 kV for 50 min.

#### Method B: HPLC with Fluorescence Detection (2-AA)
* Fluorophore: Anthranilic acid (**2-AA**) + sodium cyanoborohydride at $70^\\circ\\text{C}$ for 2 h.
* Purify on hydrophilic-interaction solid-phase extraction (HILIC SPE) cartridge.
* Column: $4.6\\text{ mm} \\times 15\\text{ cm}$, $3\\,\\mu\\text{m}$ **L68**.
* Mobile phase gradient: 50 mM ammonium formate pH 4.4 (Sol A) / Acetonitrile (Sol B).
* Detection: Fluorescence (excitation 360 nm, emission 420 nm).`
      },
      {
        pageNum: 5,
        title: "Table 1 Gradient & Sialic Acid Analysis Protocol",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### Table 1. Method B Mobile Phase Gradient (2-AA Glycans)
| Time (min) | Solution A (50 mM Ammonium Formate) (%) | Solution B (Acetonitrile) (%) |
| :---: | :---: | :---: |
| 0.0 | 32.5 | 67.5 |
| 48.0 | 42.5 | 57.5 |
| 49.0 | 100 | 0 |
| 53.0 | 100 | 0 |
| 54.0 | 32.5 | 67.5 |
| 60.0 | 32.5 | 67.5 |

---

### SIALIC ACID ANALYSIS (NeuAc & NeuGc)
Measures N-acetylneuraminic acid (NeuAc) and N-glycolylneuraminic acid (NeuGc).
* Digest sample with neuraminidase (5 h at $37^\\circ\\text{C}$).
* Internal Standard: 3-deoxy-D-glycero-D-galacto-2-nonulosonic acid (**KDN**).
* Mobile phase gradient (Table 2): 100 mM NaOH (Sol A) and 100 mM NaOH + 1 M sodium acetate (Sol B).`
      },
      {
        pageNum: 6,
        title: "HPAEC-PAD Waveform (Table 4) & Standard Curves",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### HPAEC-PAD CHROMATOGRAPHIC CONDITIONS
* Detector: Integrated amperometric detector with gold working electrode.
* Column: $4\\text{ mm} \\times 25\\text{ cm}$, $10\\,\\mu\\text{m}$ packing **L46**. Flow rate: $1.0\\text{ mL/min}$.

#### Table 4. Electrochemical Detector Potential Waveform
| Time (s) | Potential (V) | Integration |
| :---: | :---: | :---: |
| 0.00 | +0.10 | — |
| 0.20 | +0.10 | Begin |
| 0.40 | +0.10 | End |
| 0.41 | -2.00 | — |
| 0.42 | -2.00 | — |
| 0.43 | +0.60 | — |
| 0.44 | -0.10 | — |
| 0.50 | -0.10 | — |

* Peak areas of NeuAc and NeuGc normalized to KDN internal standard. Quantified via standard curves (0.4 to $10\\,\\mu\\text{M}$).`
      },
      {
        pageNum: 7,
        title: "Molar Ratio Reporting & Auxiliary Information",
        header: "USP-NF ⟨129⟩ Procedures for Recombinant mAbs",
        content: `### REPORTING
* Calculate moles of NeuAc and NeuGc per mole of monoclonal antibody (molar ratio).

---

### AUXILIARY INFORMATION
* **Contact:** Julie Zhang, Associate Science & Standards Liaison
* **Expert Committee:** BIO2 Biologics Monographs 2 - Proteins
* **Current DocID:** GUID-AEE677A4-5F8C-46B3-B949-D5D3DF112DB8_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M6297_02_01 (Ref: ry4rx)`
      }
    ]
  },
  {
    id: "usp-151",
    chapter: "⟨151⟩ PYROGEN TEST",
    scope: "In vivo rabbit pyrogen test measuring febrile temperature rise following IV ear vein injection (10 mL/kg within 10 min), 3-rabbit initial test and 5-rabbit continuation (max 3.3°C rise for 8 rabbits), and radioactive pharmaceuticals.",
    totalPages: 2,
    officialDate: "Official as of 01-May-2017",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, Test Animals & Test Procedure",
        header: "USP-NF ⟨151⟩ Pyrogen Test",
        content: `### ⟨151⟩ PYROGEN TEST

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2017  
**DocId:** GUID-162C7E78-8A02-4423-970C-5DF047F57DC2_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98900_01_01 (Ref: txr5a)  

---

### INTRODUCTION & APPARATUS
Assesses febrile risk from intravenous injection of pharmaceutical articles. Involves measuring rectal temperature rise in rabbits following IV injection of test solution ($10\\text{ mL/kg}$ within 10 min).
* Depyrogenate glassware/syringes at **$250^\\circ\\text{C}$ for NLT 30 min**.
* Clinical thermometer or calibrated thermistor probe inserted to depth of **NLT 7.5 cm**.

---

### TEST ANIMALS & TEMPERATURE BASELINE
* Healthy, mature rabbits individually housed at $20^\\circ - 23^\\circ\\text{C}$ (variation $\\le \\pm 3^\\circ\\text{C}$).
* Sham-tested within 7 days prior to initial use. Do not use rabbits more frequently than once every 48 h, nor within 2 weeks of a pyrogenic response ($\ge 0.6^\\circ\\text{C}$).
* Control baseline temperature determined $\le 30\\text{ min}$ prior to injection; must not vary by $>1^\\circ\\text{C}$ between rabbits in a group; no rabbit exceeding $39.8^\\circ\\text{C}$.

---

### PROCEDURE & ACCEPTANCE CRITERIA
* Warm test solution to $37 \\pm 2^\\circ\\text{C}$. Inject $10\\text{ mL/kg}$ into ear vein of 3 rabbits within 10 min.
* Record rectal temperature at 30-min intervals between 1 and 3 h post-injection.
* Any temperature decrease is counted as zero rise.
* **Pass (Initial):** If no rabbit shows a rise $\ge 0.5^\\circ\\text{C}$, the product passes.
* **Continuation (8 Rabbits Total):** If any rabbit shows a rise $\ge 0.5^\\circ\\text{C}$, continue test using 5 additional rabbits.
* **Pass (Final):** Product complies if **NMT 3 of the 8 rabbits** show individual rises $\ge 0.5^\\circ\\text{C}$, AND the **sum of the 8 maximum temperature rises does not exceed $3.3^\\circ\\text{C}$**.`
      },
      {
        pageNum: 2,
        title: "Radioactive Pharmaceuticals & Auxiliary Information",
        header: "USP-NF ⟨151⟩ Pyrogen Test",
        content: `### RADIOACTIVE PHARMACEUTICALS

#### Preformulated Ready-to-Use Products
* **Aggregated Albumin:** Dilute with $0.9\\%\\text{ NaCl}$ to NLT $100\\,\\mu\\text{Ci/mL}$; inject $3\\text{ mL/kg}$.
* **Half-life $>1\\text{ day}$:** Inject minimum 10 times the human volume dose per kg (total injected volume $1 - 10\\text{ mL}$).
* **Half-life $<1\\text{ day}$:** Same volume calculation; test must be initiated within 36 h of product release.

#### Cold Kits & Reagents to Be Labeled
* Assume entire vial injected into 70-kg human ($1/70$ per kg). Inject $1/70$ of vial contents per kg (max dose per rabbit is 1 whole vial; volume $1 - 10\\text{ mL}$).

---

### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-162C7E78-8A02-4423-970C-5DF047F57DC2_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98900_01_01 (Ref: txr5a)`
      }
    ]
  },
  {
    id: "usp-161",
    chapter: "⟨161⟩ MEDICAL DEVICES—BACTERIAL ENDOTOXIN AND PYROGEN TESTS",
    scope: "Endotoxin and pyrogen testing of medical devices contacting cardiovascular, lymphatic, or cerebrospinal fluid: limits (NMT 20 EU/device, NMT 2.15 EU/device for CSF), extraction at 37°C for NLT 1 h, and MVD.",
    totalPages: 4,
    officialDate: "Official as of 01-Dec-2017",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, Scope & Endotoxin Limits",
        header: "USP-NF ⟨161⟩ Medical Devices—Endotoxin & Pyrogen Tests",
        content: `### ⟨161⟩ MEDICAL DEVICES—BACTERIAL ENDOTOXIN AND PYROGEN TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Dec-2017  
**DocId:** GUID-3553FBAE-2484-4850-ACC0-ECF20BDF9C46_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98910_01_01 (Ref: hm55z)  

---

### INTRODUCTION & SCOPE
Applies to medical devices and assemblies labeled sterile and nonpyrogenic contacting cardiovascular, lymphatic, or cerebrospinal fluid systems:
* Catheters, infusion sets, implants, blood sets, dialysate, vascular grafts, bone matrix gels.
* Performs Bacterial Endotoxins Test as per *⟨85⟩* substituting device extract for product sample.

---

### ENDOTOXIN LIMITS
* **Finished Medical Device:** **NMT 20 USP Endotoxin Units per device**.
* **Intrathecal / Cerebrospinal Fluid Contact:** **NMT 2.15 USP Endotoxin Units per device**.
* Device extract limit formula:
$$\\text{Limit (EU/mL)} = \\frac{K \\times N}{V}$$
* $K$: limit per device (20 or 2.15 EU).
* $N$: number of devices tested.
* $V$: total volume of extract or rinse (mL).`
      },
      {
        pageNum: 2,
        title: "Selection of Units (Table 1), Sampling & Extraction",
        header: "USP-NF ⟨161⟩ Medical Devices—Endotoxin & Pyrogen Tests",
        content: `### Table 1. Selection of Product Units for Testing
* Individual medical device: Test individual device.
* Component set: Test combination of components assembled together.
* Multiple identical units in single package: Test single device from package.
* Procedure kits: Test each type of device having nonpyrogenic claim, or all items together.

---

### SAMPLING & EXTRACTION METHOD
* **Sample Size:** Typically NMT 10 devices taken at random from each production lot.
* **Extraction Fluid:** Water for BET (heated to $37 \\pm 1^\\circ\\text{C}$).
* **Standard Extraction:** Immerse device or flush fluid pathways with Water for BET ($37^\\circ\\text{C}$) for **NLT 1 h** at room temperature.
* Extracts from individual devices are typically pooled for testing.`
      },
      {
        pageNum: 3,
        title: "Suitability Testing & Maximum Valid Dilution (MVD)",
        header: "USP-NF ⟨161⟩ Medical Devices—Endotoxin & Pyrogen Tests",
        content: `### METHOD SUITABILITY (TEST FOR INTERFERING FACTORS)
* Evaluated per *Bacterial Endotoxins Test ⟨85⟩*.
* Adjust pH of extract to 6.0–8.0 if necessary.
* Use glucan-blocking buffer if non-endotoxin $\\beta$-glucans cause enhancement.

#### Maximum Valid Dilution (MVD)
$$\\text{MVD} = \\frac{\\text{Endotoxin Limit of Extract (EU/mL)}}{\\lambda}$$
* $\\lambda$: lysate sensitivity (EU/mL).

---

### INTERPRETATION OF RESULTS
* Complies if mean endotoxin concentration of Solution A is **$< 20\\text{ EU/device}$** ($< 2.15\\text{ EU/device}$ for CSF contact).
* A failed, valid BET assay **may NOT be repeated using Pyrogen Test ⟨151⟩ in its place**.

---

### PYROGEN TEST (FALLBACK)
* For devices with nonremovable BET inhibition/enhancement, *Pyrogen Test ⟨151⟩* is applied using pooled saline extract of NMT 10 devices (extract volume $\le 40\\text{ mL}$ saline per device).`
      },
      {
        pageNum: 4,
        title: "References & Auxiliary Information",
        header: "USP-NF ⟨161⟩ Medical Devices—Endotoxin & Pyrogen Tests",
        content: `### REFERENCES
1. US FDA Guidance for Industry: Pyrogen and Endotoxins Testing (2012).
2. ANSI/AAMI ST72: Bacterial endotoxins—Test methods, routine monitoring, and alternatives to batch testing (2011).

---

### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-3553FBAE-2484-4850-ACC0-ECF20BDF9C46_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98910_01_01 (Ref: hm55z)`
      }
    ]
  },
  {
    id: "usp-162",
    chapter: "⟨162⟩ DIPHTHERIA ANTITOXIN POTENCY TESTING FOR HUMAN IMMUNE GLOBULINS",
    scope: "In vitro Vero cell cytopathogenic neutralization assay with MTT colorimetric reduction at 540 nm to determine diphtheria antitoxin potency in human immune globulins.",
    totalPages: 3,
    officialDate: "Official as of 01-May-2022",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Cell Culture Preparation",
        header: "USP-NF ⟨162⟩ Diphtheria Antitoxin Potency Testing",
        content: `### ⟨162⟩ DIPHTHERIA ANTITOXIN POTENCY TESTING FOR HUMAN IMMUNE GLOBULINS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2022  
**DocId:** GUID-E527D185-E090-4C6E-9F06-322A053CFB16_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M3971_02_01 (Ref: ojo9j)  

---

### INTRODUCTION
In vitro cell-based neutralization assay to determine potency of diphtheria antitoxin in human immune globulins.
* **Principle:** Diphtheria toxin (*C. diphtheriae*) exerts cytotoxic effect on Vero cells (African green monkey kidney epithelial cells). Antitoxin neutralizes toxin, preserving Vero cell viability.
* Mitochondrial dehydrogenases of live cells reduce MTT dye to blue-black formazan measured at **540 nm**. Dead cells remain white/colorless.

---

### REAGENTS & CELL CULTURE
* **DMEM-5:** DMEM + 5% FBS + 2 mM L-glutamine + gentamicin + fungizone.
* **DMEM-2:** DMEM + 2% FBS + 2 mM L-glutamine + antibiotics.
* **MTT Solution:** $5\\text{ mg/mL}$ MTT in PBS.
* **Extraction Solution:** 0.4 N HCl in isopropanol.
* **Toxin Test Solution:** Titrated to $\\text{LCD}/40$ ($0.025\\text{ units/mL}$).
* **Cell Preparation:** Culture Vero cells (ATCC CCL-81) to confluence in $75\\text{-cm}^2$ flasks. Trypsinize and resuspend at $1 \\times 10^5\\text{ cells/mL}$ in DMEM-5.`
      },
      {
        pageNum: 2,
        title: "Plate Layout, Serial Dilutions & MTT Formazan Analysis",
        header: "USP-NF ⟨162⟩ Diphtheria Antitoxin Potency Testing",
        content: `### ASSAY PROCEDURE
* **Standard:** Diphtheria Antitoxin Human IgG calibrated to 1, 0.5, 0.25, and 0.1 units/mL.
* **Sample:** Human immune globulin diluted to 1.25% protein, then diluted to expected 0.1–1 units/mL.
* Setup 96-well culture plates in duplicate:
  * Rows B–H: Two-fold serial dilutions down columns.
  * Add $75\\,\\mu\\text{L}$ Toxin test solution to rows B–H.
  * Column 11: Cell control (no toxin). Column 12: Toxin control (no antitoxin).
* Incubate toxin-antitoxin mixture 1 h at $36 \\pm 1^\\circ\\text{C}$ ($5\\%\\text{ CO}_2$).
* Add $150\\,\\mu\\text{L}$ Vero cell suspension. Incubate 4–5 days.
* Add $15\\,\\mu\\text{L}$ MTT solution, incubate 3 h at $37^\\circ\\text{C}$.
* Discard medium, add $150\\,\\mu\\text{L}$ Extraction solution (0.4 N HCl in isopropanol), shake gently to dissolve blue formazan. Read at **540 nm**.`
      },
      {
        pageNum: 3,
        title: "Calculations, System Suitability & Auxiliary Information",
        header: "USP-NF ⟨162⟩ Diphtheria Antitoxin Potency Testing",
        content: `### CALCULATIONS & CUTOFF DILUTION
* Cutoff dilution: highest dilution with absorbance greater than 50% cell control absorbance.
* Plot reciprocal cutoff dilution vs standard units; determine linear regression.
* Calculate geometric mean cutoff dilution of sample replicates; determine titer from regression line.

---

### SYSTEM SUITABILITY CRITERIA
* Standard curve correlation coefficient: **$r > 0.995$**.
* Standard curve slope: **between 26 and 38**.
* Toxicity controls (Row A) appear normal and similar to cell control (Column 11).

---

### AUXILIARY INFORMATION
* **Contact:** Kishan Chandra, Senior Scientist I
* **Expert Committee:** BIO32020 Biologics Monographs 3 - Complex Biologics and Vaccines
* **Current DocID:** GUID-E527D185-E090-4C6E-9F06-322A053CFB16_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M3971_02_01 (Ref: ojo9j)`
      }
    ]
  },
  {
    id: "usp-165",
    chapter: "⟨165⟩ PREKALLIKREIN ACTIVATOR",
    scope: "Spectrophotometric assay at 405 nm for Prekallikrein Activator (PKA / Factor XIIa) in albumin and immunoglobulins using activated prekallikrein and synthetic chromogenic substrate.",
    totalPages: 2,
    officialDate: "Official as of 01-May-2017",
    pages: [
      {
        pageNum: 1,
        title: "Definition, Solutions & Substrate Activation",
        header: "USP-NF ⟨165⟩ Prekallikrein Activator",
        content: `### ⟨165⟩ PREKALLIKREIN ACTIVATOR

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2017  
**DocId:** GUID-5BE588B0-D2D5-499F-AEBD-0159FBE9DBBE_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M3969_01_01 (Ref: we74e)  

---

### DEFINITION & PRINCIPLE
Prekallikrein activator (PKA / Factor XIIa) activates prekallikrein to kallikrein, which cleaves synthetic peptide substrate to release a chromophore measured at **405 nm**. Used for human plasma derivatives (albumin and immunoglobulin).

---

### REAGENTS & SOLUTIONS
* **Buffer A:** 0.05 M Tris, 0.15 M NaCl, pH $7.95 - 8.05$.
* **Buffer B:** 1.0 M Tris, pH $7.95 - 8.05$.
* **Solution A:** 0.33 N HCl; **Solution B:** 0.33 N NaOH; **Solution C:** 50% acetic acid (stop solution).
* **Chromogenic Substrate:** 1.2 mM kallikrein-specific amidolytic substrate in Buffer A.
* **Prekallikrein Substrate Acid Treatment:** Thaw at $35^\\circ - 39^\\circ\\text{C}$. Add 2.0 mL Sol A to 4 mL substrate (15 min at $23^\\circ - 25^\\circ\\text{C}$) to eliminate inhibitors. Neutralize with 2.0 mL Sol B + 0.2 mL Buffer B.
* **Standard Solutions:** USP Prekallikrein Activator RS diluted in Buffer A to 5 evenly spaced concentrations between 0 and $8.5\\text{ IU/mL}$.`
      },
      {
        pageNum: 2,
        title: "Procedure, Linear Regression & Auxiliary Information",
        header: "USP-NF ⟨165⟩ Prekallikrein Activator",
        content: `### ASSAY PROCEDURE (MICROTITER PLATE)
* Transfer $25\\,\\mu\\text{L}$ of Standard or Sample dilutions to 4 wells of microtiter plate. Prewarm at $35^\\circ - 39^\\circ\\text{C}$ for 2–3 min.
* To 2 wells add $100\\,\\mu\\text{L}$ Buffer A (blank); to other 2 wells add $100\\,\\mu\\text{L}$ Prekallikrein substrate. Incubate 10 min.
* Add $125\\,\\mu\\text{L}$ Chromogenic substrate to all wells. Incubate 20 min at $35^\\circ - 39^\\circ\\text{C}$.
* Stop with $50\\,\\mu\\text{L}$ Solution C (50% acetic acid).
* Read absorbance at **405 nm** within 2 h.

---

### CALCULATION & SYSTEM SUITABILITY
* Corrected $A_{405} = A_{405,\\text{Substrate}} - A_{405,\\text{Buffer A Blank}}$.
* Standard curve by linear regression ($A_{405}$ vs IU/mL).
* **System Suitability:** Correlation coefficient **$r \\ge 0.99$**.

---

### AUXILIARY INFORMATION
* **Contact:** Jennifer Tong Sun, Senior Scientist II
* **Expert Committee:** BIO32020 Biologics Monographs 3 - Complex Biologics and Vaccines
* **Current DocID:** GUID-5BE588B0-D2D5-499F-AEBD-0159FBE9DBBE_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M3969_01_01 (Ref: we74e)`
      }
    ]
  },
  {
    id: "usp-171",
    chapter: "⟨171⟩ VITAMIN B12 ACTIVITY ASSAY",
    scope: "Microbiological turbidimetric potency determination of cyanocobalamin using Lactobacillus leichmannii (ATCC 7830) spectrophotometrically at 530 nm.",
    totalPages: 3,
    officialDate: "Official Prior to 2013",
    pages: [
      {
        pageNum: 1,
        title: "Assay Preparation & Basal Medium Formulation",
        header: "USP-NF ⟨171⟩ Vitamin B12 Activity Assay",
        content: `### ⟨171⟩ VITAMIN B12 ACTIVITY ASSAY

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official Prior to 2013  
**DocId:** GUID-9C815A63-2BCA-4C8D-B2E6-B9C057690BDF_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98920_01_01 (Ref: b09hv)  

---

### INTRODUCTION & ASSAY PREPARATION
Microbiological assay for Vitamin $\\text{B}_{12}$ activity.
* **Extraction:** Extract sample in aqueous buffer containing 1.29 g disodium phosphate, 1.1 g citric acid, and 1.0 g sodium metabisulfite per 100 mL. Autoclave at $121^\\circ\\text{C}$ for 10 min.
* Dilute to expected concentration equivalent to Standard cyanocobalamin solution ($0.01 - 0.04\\text{ ng/mL}$).

---

### BASAL MEDIUM STOCK FORMULA (PER 250 mL)
* L-Cystine: 0.1 g, L-Tryptophane: 0.05 g in 10 mL 1 N HCl.
* Adenine-Guanine-Uracil Solution: 5 mL; Xanthine Solution: 5 mL.
* Vitamin Solutions I & II: 10 mL each; Salt Solutions A & B: 5 mL each.
* Asparagine Solution: 5 mL; Acid-hydrolyzed Casein: 25 mL.
* Dextrose: 10 g, Sodium Acetate: 5 g, Ascorbic Acid: 1 g, Polysorbate 80: 5 mL. pH $5.5 - 6.0$.`
      },
      {
        pageNum: 2,
        title: "Lactobacillus leichmannii Culture & Inoculation",
        header: "USP-NF ⟨171⟩ Vitamin B12 Activity Assay",
        content: `### TEST ORGANISM & INOCULUM
* *Lactobacillus leichmannii* (ATCC 7830).
* Maintained on tomato juice agar stab cultures, incubated at $30^\\circ - 40^\\circ\\text{C}$ for 16–24 h, stored refrigerated.
* Inoculum suspension adjusted to **70% transmittance at 530 nm** in saline TS, then diluted 1:400 in Basal medium.

---

### TUBE SETUP & INCUBATION
* Clean glassware meticulously, heat at **$250^\\circ\\text{C}$ for 2 h**.
* Standard series: 1.0, 1.5, 2.0, 3.0, 4.0, 5.0 mL standard solution + 5.0 mL Basal medium + water to 10 mL.
* Assay series: 1.0, 1.5, 2.0, 3.0, 4.0 mL sample preparation + 5.0 mL Basal medium + water to 10 mL.
* Autoclave tubes at $121^\\circ\\text{C}$ for 5 min, cool rapidly.
* Inoculate 0.5 mL inoculum. Incubate at $30^\\circ - 40^\\circ\\text{C}$ for 16–24 h.
* Terminate growth at $\ge 80^\\circ\\text{C}$ for 5 min. Read transmittance at **530 nm**.`
      },
      {
        pageNum: 3,
        title: "Calculations, Replication Limits & Auxiliary Information",
        header: "USP-NF ⟨171⟩ Vitamin B12 Activity Assay",
        content: `### CALCULATIONS
* Standard response curve: $y = 2.00 - \\Sigma$ (where $\\Sigma$ is sum of duplicate transmittances).
* Plot $y$ vs $\\log(\\text{mL standard})$.
* Sample potency:
$$\\text{antilog } M = \\text{antilog}(M' + \\log R)$$
* **Replication Acceptance:** Difference between two independent log potencies $M$ must be **$\\le 0.08$**; if $>0.08$, average of values differing by $\le 0.15$ is used.

---

### AUXILIARY INFORMATION
* **Contact:** Natalia Davydova, Scientific Liaison
* **Expert Committee:** NBDS2020 Non-botanical Dietary Supplements
* **Current DocID:** GUID-9C815A63-2BCA-4C8D-B2E6-B9C057690BDF_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98920_01_01 (Ref: b09hv)`
      }
    ]
  },
  {
    id: "usp-181",
    chapter: "⟨181⟩ IDENTIFICATION—ORGANIC NITROGENOUS BASES",
    scope: "Infrared spectroscopic identification of tertiary amine compounds following carbon disulfide and 1 N sodium hydroxide extraction (7 to 15 µm / 1430 to 650 cm^-1).",
    totalPages: 1,
    officialDate: "Official Prior to 2013",
    pages: [
      {
        pageNum: 1,
        title: "Procedure, IR Spectrum & Auxiliary Information",
        header: "USP-NF ⟨181⟩ Identification—Organic Nitrogenous Bases",
        content: `### ⟨181⟩ IDENTIFICATION—ORGANIC NITROGENOUS BASES

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official Prior to 2013  
**DocId:** GUID-A87EB337-8482-42D5-A171-128444F8F6A5_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98930_01_01 (Ref: 7hu5g)  

---

### INTRODUCTION & PRINCIPLE
Spectroscopic identification of tertiary amine compounds. Conformance with all additional monograph identification tests is required due to limited specificity of the extraction.

---

### PROCEDURE
* **Standard & Sample Solutions:** 50 mg of Reference Standard or sample dissolved in 25 mL of 0.01 N HCl in a separator.
* Add 2 mL 1 N NaOH and 4 mL **carbon disulfide ($\text{CS}_2$)**. Shake for 2 min.
* Clarify lower phase by centrifugation, filter through dry paper into stoppered flask.

---

### INSTRUMENTAL CONDITIONS & ACCEPTANCE
* **Mode:** Mid-IR Spectroscopy (*⟨854⟩*).
* **Wavelength Range:** **$7 - 15\\,\\mu\\text{m}$ ($1430 - 650\\text{ cm}^{-1}$)**.
* **Cell:** 1-mm cell. **Blank:** Carbon disulfide.
* **Acceptance Criteria:** Sample spectrum must show all significant absorption bands present in the Reference Standard spectrum.

---

### AUXILIARY INFORMATION
* **Contact:** Yang Liu, Manager, Product Quality and Analytical Methods
* **Expert Committee:** GCCA2020 General Chapters - Chemical Analysis 2020
* **Current DocID:** GUID-A87EB337-8482-42D5-A171-128444F8F6A5_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98930_01_01 (Ref: 7hu5g)`
      }
    ]
  },
  {
    id: "usp-191",
    chapter: "⟨191⟩ IDENTIFICATION TESTS—GENERAL",
    scope: "Chemical and instrumental identification tests for common pharmaceutical cations and anions (acetate to zinc) and instrumental methods (XRF, AA, ICP-OES, ICP-MS, IC, Raman, Mid-IR).",
    totalPages: 7,
    officialDate: "Official as of 01-May-2021",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, Acetate to Bismuth",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### ⟨191⟩ IDENTIFICATION TESTS—GENERAL

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2021  
**DocId:** GUID-59D76ACA-B77B-4C6E-AC8C-3E12D6CCE9A6_9_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98940_09_01 (Ref: x0doe)  

---

### INTRODUCTION
General chemical and instrumental procedures referenced in monographs for identifying official ionic species.

---

### CHEMICAL TESTS (A TO B)
* **Acetate:**
  * A. Add lanthanum nitrate TS + iodine/KI TS + ammonia TS; boiling yields dark blue precipitate.
  * B. Ferric chloride TS produces red color destroyed by mineral acids.
* **Aluminum:**
  * A. 6 N $\\text{NH}_4\\text{OH}$ yields gelatinous white precipitate insoluble in excess.
  * B. 1 N NaOH or $\\text{Na}_2\\text{S}$ yields white precipitate soluble in excess.
* **Ammonium:** Liberates ammonia gas with MgO turning methyl red indicator yellow; sodium cobaltinitrite TS gives yellow precipitate.
* **Antimony:** $\\text{H}_2\\text{S}$ in acid yields orange precipitate soluble in ammonium sulfide.
* **Barium:** $2\\text{ N } \\text{H}_2\\text{SO}_4$ yields white precipitate insoluble in $\\text{HCl}$ and $\\text{HNO}_3$.
* **Benzoate:** Ferric chloride TS yields salmon-colored precipitate. Acidification yields benzoic acid soluble in ether.
* **Bicarbonate:** Effervesces with acids evolving $\\text{CO}_2$ (white precipitate in $\\text{Ca(OH)}_2$). Cold 1:20 solution unchanged or faintly pink with phenolphthalein.
* **Bismuth:** Acid solutions precipitate white on water dilution; turns brown with $\\text{H}_2\\text{S}$.`
      },
      {
        pageNum: 2,
        title: "Borate to Hypophosphite",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### CHEMICAL TESTS (B TO H)
* **Borate:** Acidified solution + iodine TS + 1:50 polyvinyl alcohol yields intense blue color.
* **Bromide:**
  * A. Chlorine TS liberates bromine (chloroform layer colored red to reddish-brown).
  * B. $\\text{AgNO}_3$ yields yellowish-white precipitate insoluble in $\\text{HNO}_3$, slightly soluble in 6 N $\\text{NH}_4\\text{OH}$.
* **Calcium:** Ammonium oxalate TS yields white precipitate insoluble in 6 N acetic acid, soluble in HCl.
* **Carbonate:** Effervesces with acid ($\text{Ca(OH)}_2$ test). Cold 1:20 solution colored red by phenolphthalein.
* **Chlorate:** $\\text{AgNO}_3$ yields no precipitate; sulfurous acid addition produces white $\\text{AgCl}$. Dry chlorate decrepitates with $\\text{H}_2\\text{SO}_4$ with greenish-yellow gas.
* **Chloride:** $\\text{AgNO}_3$ yields white curdy precipitate insoluble in $\\text{HNO}_3$, readily soluble in 6 N $\\text{NH}_4\\text{OH}$.
* **Citrate:** Pyridine + acetic anhydride yields light red color.
* **Cobalt:** 1-nitroso-2-naphthol in acetic acid yields red precipitate. Saturated KCl + $\\text{KNO}_2$ yields yellow precipitate.
* **Copper:** Deposits red metallic copper on iron wire. Excess $\\text{NH}_4\\text{OH}$ yields deep blue color. Potassium ferrocyanide yields reddish-brown precipitate.
* **Hypophosphite:** $\\text{HgCl}_2$ yields white precipitate turning gray with excess hypophosphite. Warmed with $\\text{CuSO}_4$ yields red precipitate.`
      },
      {
        pageNum: 3,
        title: "Iodide to Nitrate",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### CHEMICAL TESTS (I TO N)
* **Iodide:**
  * A. Chlorine TS liberates iodine (violet in chloroform; blue with starch TS).
  * B. $\\text{AgNO}_3$ yields yellow curdy precipitate insoluble in $\\text{HNO}_3$ and 6 N $\\text{NH}_4\\text{OH}$.
* **Iron:**
  * Ammonium sulfide yields black FeS precipitate soluble in 3 N HCl.
  * *Ferric:* Potassium ferrocyanide yields dark blue precipitate (Prussian blue). Ammonium thiocyanate yields deep red color.
  * *Ferrous:* Potassium ferricyanide yields dark blue precipitate (Turnbull's blue). 1 N NaOH yields greenish-white precipitate rapidly browning.
* **Lactate:** Acidification with $\\text{H}_2\\text{SO}_4$ + $\\text{KMnO}_4$ evolves acetaldehyde (blue color on morpholine/sodium nitroferricyanide paper).
* **Lead:** $2\\text{ N } \\text{H}_2\\text{SO}_4$ yields white precipitate soluble in ammonium acetate. Potassium chromate yields yellow precipitate.
* **Lithium:** Sodium carbonate on boiling yields white precipitate soluble in $\\text{NH}_4\\text{Cl}$. Unprecipitated by $\\text{H}_2\\text{SO}_4$.
* **Magnesium:** In presence of $\\text{NH}_4\\text{Cl}$, dibasic sodium phosphate yields white crystalline precipitate insoluble in 6 N $\\text{NH}_4\\text{OH}$.
* **Manganese:** Ammonium sulfide yields salmon-colored precipitate soluble in acetic acid.
* **Mercury:** Deposits silvery coating on copper foil. $\\text{H}_2\\text{S}$ yields black precipitate. $\\text{Hg}^{2+}$ with KI yields scarlet precipitate soluble in excess.
* **Nitrate:** Brown ring with ferrous sulfate superimposed on sulfuric acid. Copper + $\\text{H}_2\\text{SO}_4$ evolves brownish-red fumes.`
      },
      {
        pageNum: 4,
        title: "Nitrite to Tartrate",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### CHEMICAL TESTS (N TO T)
* **Nitrite:** Dilute mineral acid evolves brownish-red fumes; colors starch-iodide paper blue.
* **Oxalate:** $\\text{CaCl}_2$ yields white precipitate insoluble in acetic acid. Decolorizes hot acidified $\\text{KMnO}_4$.
* **Permanganate:** Decolorized by $\\text{H}_2\\text{O}_2$ or bisulfite in cold acid, or oxalic acid in hot acid.
* **Peroxide:** Potassium dichromate + ether yields deep blue color in ether layer.
* **Phosphate:**
  * *Orthophosphate:* $\\text{AgNO}_3$ yields yellow precipitate; ammonium molybdate yields yellow precipitate.
  * *Pyrophosphate:* $\\text{AgNO}_3$ yields white precipitate; ammonium molybdate yields yellow precipitate.
* **Potassium:** Sodium bitartrate yields white crystalline precipitate soluble in 6 N $\\text{NH}_4\\text{OH}$.
* **Salicylate:** Ferric chloride yields violet color. Acidification produces white salicylic acid crystals (mp 158°–161°C).
* **Silver:** HCl yields white curdy precipitate soluble in 6 N $\\text{NH}_4\\text{OH}$. Formaldehyde + $\\text{NH}_4\\text{OH}$ deposits silver mirror on warming.
* **Sodium:** Potassium pyroantimonate TS produces dense precipitate upon cooling in ice water.
* **Sulfate:** Barium chloride TS yields white precipitate insoluble in $\\text{HCl}$ and $\\text{HNO}_3$.
* **Sulfite & Bisulfite:** 3 N HCl yields $\\text{SO}_2$ gas which blackens mercurous nitrate test paper.
* **Tartrate:** Sodium metaperiodate + $\\text{H}_2\\text{SO}_4$ + fuchsin-sulfurous acid yields reddish-pink color within 15 min.`
      },
      {
        pageNum: 5,
        title: "Thiocyanate, Thiosulfate, Zinc & Instrumental Techniques",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### CHEMICAL TESTS (T TO Z)
* **Thiocyanate:** Ferric chloride TS yields red color unaffected by dilute mineral acids.
* **Thiosulfate:** HCl yields white precipitate turning yellow with $\\text{SO}_2$ evolution (blackens $\\text{Hg}_2(\\text{NO}_3)_2$ paper). Ferric chloride yields fleeting dark violet color.
* **Zinc:** $\\text{H}_2\\text{S}$ in sodium acetate buffer yields white precipitate soluble in 3 N HCl. Potassium ferrocyanide yields white precipitate.

---

### INSTRUMENTAL IDENTIFICATION TESTS
Validated instrumental procedures may replace chemical tests (*Validation of Compendial Procedures ⟨1225⟩*).
* **X-Ray Fluorescence Spectrometry (XRF) ⟨735⟩:** For elements from magnesium to uranium.
* **Atomic Spectroscopy (AA ⟨852⟩, ICP-OES / ICP-MS ⟨730⟩):** At least two characteristic wavelengths (optical) or two isotopes (mass).`
      },
      {
        pageNum: 6,
        title: "Ion Chromatography, Raman & Mid-IR Instrumental Methods",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### INSTRUMENTAL METHODS (CONTINUED)
* **Ion Chromatography (IC) ⟨1065⟩:** Suppressed conductivity for counterion identification against Reference Standard retention time.
* **Liquid Chromatography ⟨621⟩:** Alternative LC techniques with retention time confirmation.
* **Raman Spectroscopy ⟨1858⟩:** Non-invasive comparison of solid or liquid counterion spectra.
* **Mid-Infrared Spectroscopy ⟨854⟩ & ⟨197⟩:** Spectral match from 3800 to $650\\text{ cm}^{-1}$ ($2.6 - 15\\,\\mu\\text{m}$). If monograph specifies both ⟨197⟩ and ⟨191⟩, Mid-IR cannot substitute for ⟨191⟩.`
      },
      {
        pageNum: 7,
        title: "Auxiliary Information",
        header: "USP-NF ⟨191⟩ Identification Tests—General",
        content: `### AUXILIARY INFORMATION
* **Contact:** Antonio Hernandez-Cardoso, Senior Scientific Liaison
* **Expert Committee:** GCCA2020 General Chapters - Chemical Analysis 2020
* **Current DocID:** GUID-59D76ACA-B77B-4C6E-AC8C-3E12D6CCE9A6_9_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98940_09_01 (Ref: x0doe)`
      }
    ]
  },
  {
    id: "usp-193",
    chapter: "⟨193⟩ IDENTIFICATION—TETRACYCLINES",
    scope: "Chromatographic identification of tetracyclines (doxycycline, oxytetracycline, tetracycline, chlortetracycline) via Paper Chromatography (Method I) and Octylsilanized TLC (Method II).",
    totalPages: 2,
    officialDate: "Official as of 01-May-2018",
    pages: [
      {
        pageNum: 1,
        title: "Methods I (Paper) & II (TLC)",
        header: "USP-NF ⟨193⟩ Identification—Tetracyclines",
        content: `### ⟨193⟩ IDENTIFICATION—TETRACYCLINES

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2018  
**DocId:** GUID-3C54F4A3-3BE3-49D2-A1B7-C3AF1882AB56_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98942_02_01 (Ref: uq00q)  

---

### INTRODUCTION
Chromatographic confirmation of tetracyclines (doxycycline, oxytetracycline, tetracycline).

---

### METHOD I: DESCENDING/ASCENDING PAPER CHROMATOGRAPHY
* **pH 3.5 Buffer:** 13.4 g anhydrous citric acid + 16.3 g $\\text{Na}_2\\text{HPO}_4$ in 1000 mL water.
* **Developing Solvent:** Chloroform : nitromethane : pyridine (10:20:3).
* **Sheet:** Whatman No. 1 paper ($20 \\times 20\\text{ cm}$) impregnated with pH 3.5 Buffer.
* **Procedure:** Apply $2\\,\\mu\\text{L}$ Standard, Test, and Mixed solutions. Develop $\approx 10\\text{ cm}$, expose to ammonia vapor, inspect under long-wave UV light.

---

### METHOD II: OCTYLSILANIZED THIN-LAYER CHROMATOGRAPHY
* **Plate:** 0.25-mm layer of octylsilanized silica gel (C8), activated at $130^\\circ\\text{C}$ for 20 min.
* **Developing Solvent:** 0.5 M oxalic acid pH 2.0 : acetonitrile : methanol (80:20:20).
* **Resolution Solution:** Chlortetracycline HCl, Doxycycline hyclate, Oxytetracycline, Tetracycline HCl ($0.5\\text{ mg/mL}$ each in methanol).
* **Procedure:** Apply $1\\,\\mu\\text{L}$, develop 3/4 length, air-dry, expose to ammonia vapors for 5 min, view under long-wavelength UV light.`
      },
      {
        pageNum: 2,
        title: "USP Reference Standards & Auxiliary Information",
        header: "USP-NF ⟨193⟩ Identification—Tetracyclines",
        content: `### USP REFERENCE STANDARDS ⟨11⟩
* USP Doxycycline Hyclate RS
* USP Oxytetracycline RS
* USP Tetracycline Hydrochloride RS

---

### AUXILIARY INFORMATION
* **Contact:** Documentary Standards Support
* **Expert Committee:** SM12020 Small Molecules 1
* **Current DocID:** GUID-3C54F4A3-3BE3-49D2-A1B7-C3AF1882AB56_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98942_02_01 (Ref: uq00q)`
      }
    ]
  },
  {
    id: "usp-197",
    chapter: "⟨197⟩ SPECTROSCOPIC IDENTIFICATION TESTS",
    scope: "Compendial spectroscopic identity tests: Mid-IR (197A ATR, 197D, 197E, 197F, 197K KBr, 197M mull, 197S solution), NIR (197NIR), Raman (197R), UV-Vis (197U / 197U-LC), and XRD (197XR).",
    totalPages: 3,
    officialDate: "Official as of 01-Sep-2021",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, Methodology & Infrared Techniques (Table 1)",
        header: "USP-NF ⟨197⟩ Spectroscopic Identification Tests",
        content: `### ⟨197⟩ SPECTROSCOPIC IDENTIFICATION TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Sep-2021  
**DocId:** GUID-37232E7C-5275-4B7B-9007-9587E166E4C1_5_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98947_05_01 (Ref: lkh2c)  

---

### INTRODUCTION & METHODOLOGY
Compendial identity verification across infrared (IR, NIR), Raman, ultraviolet-visible (UV-Vis), and X-ray powder diffraction (XRPD).

---

### Table 1. Infrared Spectroscopy Sample Techniques
* **⟨197A⟩ (ATR):** Intimate contact with internal reflection element (Attenuated Total Reflection).
* **⟨197D⟩ (Diffuse Reflection):** Mixed with KBr in sample cup.
* **⟨197E⟩ (Microscopic IR):** Pressed as thin sample against IR plate.
* **⟨197F⟩ (Thin Film):** Neat liquid or melt between NaCl or KBr plates.
* **⟨197K⟩ (KBr Pellet):** Mixed with KBr and pressed into transparent disk.
* **⟨197M⟩ (Mineral Oil Mull):** Dispersed in drop of Nujol mineral oil between salt plates.
* **⟨197S⟩ (Solution):** Dissolved in specified solvent in 0.1-mm cell.`
      },
      {
        pageNum: 2,
        title: "Polymorph Recrystallization & NIR/Raman Chemometrics",
        header: "USP-NF ⟨197⟩ Spectroscopic Identification Tests",
        content: `### SPECTRAL COMPARISON & SOLID-STATE POLYMORPHISM
* Compare spectra over **$3800 - 650\\text{ cm}^{-1}$**.
* If solid-state differences (polymorphs) occur: dissolve equal portions of sample and RS in solvent, evaporate to dryness under identical conditions, and retest residues.

---

### NEAR-INFRARED (⟨197NIR⟩) & RAMAN (⟨197R⟩) SPECTROSCOPY
* Direct, non-invasive interrogation through glass or plastic.
* Employs chemometric spectral library comparison (*⟨1039⟩*, *⟨1856⟩*, *⟨1858⟩*).`
      },
      {
        pageNum: 3,
        title: "UV-Vis (197U), XRPD (197XR) & Auxiliary Information",
        header: "USP-NF ⟨197⟩ Spectroscopic Identification Tests",
        content: `### ULTRAVIOLET-VISIBLE SPECTROSCOPY (⟨197U⟩ & ⟨197U-LC⟩)
* Examined in 1-cm cells from **200 to 400 nm** (*⟨857⟩*). Maxima/minima match within $\pm 2\\text{ nm}$.
* ⟨197U-LC⟩: PDA/diode array detector in tandem with liquid chromatography.

---

### X-RAY POWDER DIFFRACTION (⟨197XR⟩)
* Examined from near $0^\\circ$ to at least $32^\\circ$ $2\\theta$ (*⟨941⟩*). Diffraction peak positions must conform to USP Reference Standard.

---

### AUXILIARY INFORMATION
* **Contact:** Edmond Biba, Senior Scientific Liaison
* **Expert Committee:** GCCA2020 General Chapters - Chemical Analysis 2020
* **Current DocID:** GUID-37232E7C-5275-4B7B-9007-9587E166E4C1_5_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98947_05_01 (Ref: lkh2c)`
      }
    ]
  },
  {
    id: "usp-198",
    chapter: "⟨198⟩ NUCLEAR MAGNETIC RESONANCE SPECTROSCOPY IDENTITY TESTING OF BACTERIAL POLYSACCHARIDES USED IN VACCINE MANUFACTURE",
    scope: "1H NMR identity testing (≥400 MHz) of bacterial polysaccharides and glycoconjugates (Pneumococcal, Hib, Meningococcal, Vi), O-acetylation determination, and NaOD de-O-acetylation.",
    totalPages: 4,
    officialDate: "Official as of 01-Aug-2018",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, Scope & Equipment (NLT 400 MHz)",
        header: "USP-NF ⟨198⟩ NMR of Bacterial Polysaccharides",
        content: `### ⟨198⟩ NUCLEAR MAGNETIC RESONANCE SPECTROSCOPY IDENTITY TESTING OF BACTERIAL POLYSACCHARIDES USED IN VACCINE MANUFACTURE

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Aug-2018  
**DocId:** GUID-D9D3DD51-3FF6-4CF2-86F4-4F737CA0CB62_5_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M10157_05_01 (Ref: 2260h)  

---

### INTRODUCTION & SCOPE
Application of proton ($^1\\text{H}$) NMR spectroscopy to confirm identity of bacterial polysaccharides and glycoconjugate vaccine bulks.
* Assesses primary repeating structure, branching, and degree of O-acetylation.
* Solvents: Deuterated water ($\text{D}_2\text{O} > 99.9\\%$ atom D).
* **Spectrometer:** Proton resonance frequency **NLT 400 MHz**, temperature stability within run $\le 0.5^\\circ\\text{C}$, 5-mm NMR tubes.`
      },
      {
        pageNum: 2,
        title: "Reagents, Chemical Shift Standards & Sample Prep",
        header: "USP-NF ⟨198⟩ NMR of Bacterial Polysaccharides",
        content: `### REAGENTS & INTERNAL STANDARDS
* **Chemical Shift References:** Sodium 2,2-dimethyl-2-silapentane-5-sulfonate (**DSS**; preferred) or **TSP** set to 0.00 ppm.
* **Sodium Deuteroxide (NaOD):** 40% w/v (10 M) NaOD in $\\text{D}_2\\text{O}$ used to induce base-catalyzed de-O-acetylation.
* **Sample Preparation:** 0.5–20 mg polysaccharide dissolved in 0.7 mL deuterated solvent in 5-mm tube. Deuterium exchange by lyophilization may be used to minimize HOD peak.`
      },
      {
        pageNum: 3,
        title: "Procedures 1a, 1b & 2 (In-Tube De-O-acetylation)",
        header: "USP-NF ⟨198⟩ NMR of Bacterial Polysaccharides",
        content: `### PROCEDURES

#### Procedure 1a (Visual / Diagnostic Peaks)
* For non-O-acetylated polysaccharides (e.g., *Haemophilus influenzae* type b) or consistent O-acetylated profiles. Requires match of at least 5 diagnostic resonances (or 3 for simple repeat units).

#### Procedure 1b (Correlation Coefficient Comparison)
* For *Streptococcus pneumoniae* polysaccharides: Mathematical comparison of diagnostic spectral region (e.g., 4.64–5.89 ppm).
* **Acceptance:** Correlation coefficient **$\\rho \\ge 0.95$**.

#### Procedure 2 (In-Tube Base-Catalyzed De-O-Acetylation)
* Useful for *S. typhi* Vi and Meningococcal A, C, W135, Y.
* Add $14\\,\\mu\\text{L}$ 10 M NaOD to 0.7 mL tube ($\approx 200\\text{ mM}$). Quantify free acetate vs polysaccharide backbone integral.

#### Temperature Calibration from HOD Shift
$$\\delta = 5.051 - 0.0111(T)$$`
      },
      {
        pageNum: 4,
        title: "System Suitability & Auxiliary Information",
        header: "USP-NF ⟨198⟩ NMR of Bacterial Polysaccharides",
        content: `### SYSTEM SUITABILITY (USP PS NMR SYSTEM SUITABILITY RS)
* Dissolve 1 vial in 1 mL $\\text{D}_2\\text{O}$ containing 0.01% DSS.
* Acquire $^1\\text{H}$ spectrum: 64 scans, 90° pulse, spectral width 12 ppm, recycle delay $\ge 30\\text{ s}$, 64k data points at $25 \\pm 3^\\circ\\text{C}$.
* **Acceptance Criteria:**
  * $N$-acetyl resonance: **$2.01 \\pm 0.05\\text{ ppm}$** (fwhh line width **NMT 3.5 Hz**).
  * GlcA H-2: **$3.33 \\pm 0.05\\text{ ppm}$**.
  * GlcNAc H-1 anomeric: **$5.15 \\pm 0.05\\text{ ppm}$**.

---

### AUXILIARY INFORMATION
* **Contact:** Julie Zhang, Associate Science & Standards Liaison
* **Expert Committee:** BIO32020 Biologics Monographs 3 - Complex Biologics and Vaccines
* **Current DocID:** GUID-D9D3DD51-3FF6-4CF2-86F4-4F737CA0CB62_5_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M10157_05_01 (Ref: 2260h)`
      }
    ]
  }
];
