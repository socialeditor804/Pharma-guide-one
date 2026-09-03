import { GeneralChapter } from "./uspGeneralChapters";

export const uspChapters55to64: GeneralChapter[] = [
  {
    id: "usp-55",
    chapter: "⟨55⟩ BIOLOGICAL INDICATORS—RESISTANCE PERFORMANCE TESTS",
    scope: "Viable spore count, D-value determination (BIER apparatus, Spearman-Karber, Stumbo-Murphy-Cochran), survival time, and kill time testing for biological indicators.",
    totalPages: 3,
    officialDate: "Official as of 01-Nov-2019",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Total Viable Spore Count",
        header: "USP-NF ⟨55⟩ Biological Indicators—Resistance Performance Tests",
        content: `### ⟨55⟩ BIOLOGICAL INDICATORS—RESISTANCE PERFORMANCE TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Nov-2019  
**DocId:** GUID-6C2992F1-FF4E-4CE3-88C9-6C94C6449C80_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98795_02_01  

---

### INTRODUCTION
A biological indicator (BI) is a well-characterized preparation of a specific microorganism with a known resistance to a specific sterilization process. The correct use of BIs in the development, validation, and control of sterilization processes requires that their population and resistance be accurately known. Follow recommendations of *Sterilization of Compendial Articles ⟨1229⟩* and *Microbiological Best Laboratory Practices ⟨1117⟩*.
Although BI manufacturers are required to maintain rigorous control of population and resistance using the specified number of replicates, end users are not required to use the same number of replicates for verification.

---

### TOTAL VIABLE SPORE COUNT

#### Sample Collection & Recovery
* **Paper/Fiber Carrier BIs:**
  * Remove at least 4 test samples from individual containers.
  * Disperse into component fibers in a sterile vessel containing 100 mL of sterilized Purified Water chilled to $2^\\circ - 8^\\circ\\text{C}$.
  * Mechanically disrupt to achieve a homogeneous suspension.
  * For self-contained BIs, aseptically remove 4 BI carriers from containers and proceed as above.
* **Indicators on Other Substrates:**
  * Remove at least 4 samples. Place in 100 mL of sterilized Purified Water chilled to $2^\\circ - 8^\\circ\\text{C}$, and mechanically disrupt to achieve homogeneous spore suspension.
* **Spore Suspensions:**
  * Prepare serial dilution in sterilized Purified Water chilled to $2^\\circ - 8^\\circ\\text{C}$ in a sterile container.
  * Acceptance: Average number of viable spores is within **50%–300%** of labeled count.

#### Viable Spore Count Procedure
1. Transfer a 10-mL aliquot to a sterile tube.
   * **Thermophilic spore formers** (*Geobacillus stearothermophilus*, *Bacillus coagulans*): Heat shock in water bath at $95^\\circ - 100^\\circ\\text{C}$ for 15 min (timing starts when temperature reaches $95^\\circ\\text{C}$).
   * **Nonthermophilic spore formers:** Heat shock in water bath at $80^\\circ - 85^\\circ\\text{C}$ for 10 min (timing starts when spore suspension reaches $80^\\circ\\text{C}$).
2. Rapidly cool in ice-water bath ($0^\\circ - 4^\\circ\\text{C}$).
3. Transfer two 1-mL aliquots and make serial dilutions in Purified Water to yield **30–300 colonies** per plate in duplicate $15 \\times 100\\text{ mm}$ Petri dishes.
4. Add 20 mL of melted Soybean–Casein Digest Agar (SCDA / TSA) cooled to approximately $45^\\circ\\text{C}$ within 20 min. Swirl and solidify.
5. Invert and incubate:
   * Thermophilic: $55^\\circ - 60^\\circ\\text{C}$
   * Nonthermophilic: $30^\\circ - 35^\\circ\\text{C}$ (or manufacturer's optimal recovery temperature).
   * Examine after at least 48 h.
6. **Acceptance Criteria for Vendor-Supplied BIs:** Viable spore count must be between **50% and 300%** of the manufacturer's stated value.`
      },
      {
        pageNum: 2,
        title: "D-Value Determination, Recovery & Survival/Kill Time",
        header: "USP-NF ⟨55⟩ Biological Indicators—Resistance Performance Tests",
        content: `### D-VALUE DETERMINATION

#### Apparatus
* Biological Indicator Evaluation Resistometers (BIERs) as described in ISO 18472 (*Sterilization of Health Care Products—Biological and Chemical Indicators—Test Equipment*).
* Applies to single-phase sterilization processes. Currently no methods available for multiple-phase processes.

#### Procedure
* Use 20 replicate test sample BIs in original individual containers, subjected to at least 5 exposure conditions (total 100 tests).
* Range: from NLT 1 labeled D-value below expected survival time through NLT 1 labeled D-value above expected kill time.
* Differences in sterilizing times across the series are constant, with difference between adjacent times $\\le 75\\%$ of expected D-value. Follow ISO 11138 series standards (Parts 1–4).
* Alternative carriers: Same conditions as paper carriers. For multi-method carriers, data on D-value, survival time, and kill time must be supplied for each method.

#### Recovery
* Within NMT 4 h post-sterilization, aseptically transfer each BI submerged into suitable medium (see *Sterility Tests ⟨71⟩*).
* For self-contained BIs, immerse paper strip in self-contained medium per manufacturer instructions within NMT 4 h.
* Incubate at optimal temperature for **7 days**. Record growth. If anaerobic (*Clostridium sporogenes*), adapt anaerobic recovery conditions.

#### Calculation Methods
1. **Limited Spearman-Karber Method**
2. **Survival Curve Method**
3. **Stumbo-Murphy-Cochran Procedure**
* Note: Use the same method as defined by the BI manufacturer to determine D-values to avoid method-derived discrepancy artifacts.

---

### SURVIVAL TIME AND KILL TIME
* Take 2 groups of BIs (10 test samples each) in original containers.
* Group 1: Expose for labeled **Survival Time** $\\rightarrow$ all samples must show growth / survival.
* Group 2: Expose for labeled **Kill Time** $\\rightarrow$ all samples must show no growth / total kill.
* Recover within NMT 4 h in recovery medium and incubate for 7 days.`
      },
      {
        pageNum: 3,
        title: "References & Compendial Information",
        header: "USP-NF ⟨55⟩ Biological Indicators—Resistance Performance Tests",
        content: `### REFERENCES
1. ANSI/AAMI/ISO 18472:2006: Sterilization of health care products—biological and chemical indicators—test equipment.
2. ANSI/AAMI/ISO 11138-1:2006: Part 1: General requirements.
3. ANSI/AAMI/ISO 11138-2:2006: Part 2: Biological indicators for ethylene oxide sterilization processes.
4. ANSI/AAMI/ISO 11138-3:2006: Part 3: Biological indicators for moist heat sterilization processes.
5. ANSI/AAMI/ISO 11138-4:2006: Part 4: Biological indicators for dry heat sterilization processes.
6. Pflug IJ. Syllabus for an introductory course in microbiology and engineering of sterilization processes. 1980.
7. Pflug IJ, Smith GM. Use of biological indicators for monitoring wet-heat sterilization processes. 1977.
8. Holcomb RG, Pflug IJ. The Spearman-Karber method of analyzing quantal assay microbial destruction data. 1979.

---

### AUXILIARY INFORMATION
* **Topic/Question:** ⟨55⟩ Biological Indicators—Resistance Performance Tests
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-6C2992F1-FF4E-4CE3-88C9-6C94C6449C80_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98795_02_01 (Ref: vv49q)`
      }
    ]
  },
  {
    id: "usp-56",
    chapter: "⟨56⟩ METHODS FOR DETERMINATION OF RESISTANCE OF MICROORGANISMS TO STERILIZATION PROCESSES",
    scope: "Bioburden spore screening, presence/absence heat shock with Ca-DPA/dodecylamine germinants, boil test resistance estimation, and moist heat D-value determinations (≤110°C & >110°C).",
    totalPages: 4,
    officialDate: "Official as of 01-Aug-2022",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Spore Presence/Absence Test",
        header: "USP-NF ⟨56⟩ Resistance of Microorganisms to Sterilization Processes",
        content: `### ⟨56⟩ METHODS FOR DETERMINATION OF RESISTANCE OF MICROORGANISMS TO STERILIZATION PROCESSES

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Aug-2022  
**DocId:** GUID-9426A9DA-F9A0-4E48-A408-33406AC7353B_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M13735_02_01 (Ref: kr30s)  

---

### INTRODUCTION
Information regarding resistance of bioburden to sterilization processes (with the exception of overkill cycles) is essential to confirm efficacy (*Sterilization of Compendial Articles ⟨1229⟩*) and is a required component of a parametric release program. Spores exhibit inherent and varying resistance. Wild-type manufacturing isolates may differ significantly from culture-collection reference strains.
This chapter outlines methods to determine the presence of spores and resistance of microorganisms, spores, and BIs to moist heat sterilization, including variations of the "Boil Test" (*⟨1229.2⟩* and *⟨1229.3⟩*). Radiation sterilization resistance follows ISO 11137.

---

### GENERAL PROCEDURES & SAMPLE PREPARATION
* Avoid extrinsic microbial contamination. Inactivate or neutralize any antimicrobial activity present in the product without microbial toxicity.
* Aqueous products: 10-mL samples from closed primary containers (or composite).
* Insoluble/immiscible: Prepare per *Microbial Enumeration Tests ⟨61⟩*.
* Test a minimum of **10 samples** in sterile, screw-capped tubes to minimize variability.

---

### PRESENCE/ABSENCE TEST FOR SPORES (ALL EXCEPT FILTRATION & RADIATION)
Overkill cycles assume bioburden resistance is negligible compared to the BI challenge. A heat exposure at $70^\\circ - 75^\\circ\\text{C}$ for 30 min kills vegetative cells while promoting spore germination via heat activation in the presence of non-nutrient germinants.

#### Heat Treatment & Recovery
1. Heat screw-capped tubes in a water bath at $70^\\circ - 75^\\circ\\text{C}$ for 30 min.
2. Immediately cool to $30^\\circ - 35^\\circ\\text{C}$.
3. Aseptically add sterile **calcium dipicolinic acid (Ca-DPA)** and **dodecylamine** in Buffered Sodium Chloride-Peptone Solution pH 7.0 or Phosphate Buffer pH 7.2 to generate concentrations of **60 mM Ca-DPA** and **1.2 mM dodecylamine**.
4. Maintain at $30^\\circ - 35^\\circ\\text{C}$ for 30 min.
5. Filter or plate per *⟨61⟩* on Soybean–Casein Digest Agar containing 60 mM Ca-DPA and 1.2 mM dodecylamine, incubated at $30^\\circ - 35^\\circ\\text{C}$ for 5–7 days.`
      },
      {
        pageNum: 2,
        title: "Controls & Boil Test Resistance Estimation",
        header: "USP-NF ⟨56⟩ Resistance of Microorganisms to Sterilization Processes",
        content: `### CONTROLS & METHOD SUITABILITY
* **Positive Control:** Inoculate at least one sample with countable spores of *Bacillus subtilis* (must show growth).
* **Negative Control:** Diluent in screw-capped tube in place of test sample (no growth).
* **Suitability:** Add *B. subtilis* ATCC 6633 / NCIMB 8054 to cooled product; confirm acceptable recovery on SCDA with 60 mM Ca-DPA and 1.2 mM dodecylamine.
* **Interpretation:** Colony forming units indicate presence of spores, requiring definitive estimation of resistance.

---

### RESISTANCE ESTIMATION (BOIL TEST - MOIST HEAT PROCESSES)
Applied to estimate moist heat resistance of spores in pre-sterilization product.
* **Preliminary Resistance Estimation:** Heat samples in water bath at $95^\\circ - 100^\\circ\\text{C}$ for a range of times (10 to 50 min).
* **Maximum Resistance Estimation:** Single dwell time tailored to pre-established resistance limits to support parametric release.

#### Table 1. Moist Heat Resistance Estimation from Boil Test
| Exposure Time at $95^\\circ - 100^\\circ\\text{C}$ with Positive Growth (min) | Approximate $D_{121^\\circ\\text{C}}$-Value (min) |
| :--- | :--- |
| **10** | $\\ge 0.1$ |
| **20** | $\\ge 0.2$ |
| **30** | $\\ge 0.3$ |
| **40** | $\\ge 0.4$ |
| **50** | $\\ge 0.5$ |

* The estimated resistance is established by the maximum heating time where colony growth is observed.`
      },
      {
        pageNum: 3,
        title: "D-Value Determination (≤110°C and >110°C Processes)",
        header: "USP-NF ⟨56⟩ Resistance of Microorganisms to Sterilization Processes",
        content: `### D-VALUE DETERMINATION (MOIST HEAT PROCESSES ONLY)
Required aspect of sterilization cycle development and validation (*⟨1229⟩*, *⟨1222⟩*).

#### D-Value for $>110^\\circ\\text{C}$ Processes
* Follow methods in *Biological Indicators—Resistance Performance Tests ⟨55⟩* and ISO 18472.

#### D-Value for $\\le 110^\\circ\\text{C}$ Processes
* Low-temperature moist heat processes adapt equipment (such as water baths at $95^\\circ - 100^\\circ\\text{C}$).
* **Procedure:**
  * Use 20 replicate test sample items subjected to NLT 5 exposure conditions (total 100 tests).
  * Span from NLT 1 D-value below expected survival time through NLT 1 D-value above expected kill time.
  * Difference between adjacent times $\\le 75\\%$ of expected D-value.
* **Recovery:**
  * Within NMT 4 h, transfer to media (see *Sterility Tests ⟨71⟩*). For spore suspensions on insoluble items, supplement media with 60 mM Ca-DPA and 1.2 mM dodecylamine.
  * Incubate at optimal temperature for **7 days**. Record growth.
* **Calculations:**
  * Limited Spearman-Karber procedure, Survival Curve method, or Stumbo-Murphy-Cochran procedure.`
      },
      {
        pageNum: 4,
        title: "References & Expert Committee",
        header: "USP-NF ⟨56⟩ Resistance of Microorganisms to Sterilization Processes",
        content: `### REFERENCES
1. USP ⟨1229⟩ Sterilization of Compendial Articles.
2. USP ⟨1222⟩ Terminally Sterilized Pharmaceutical Products—Parametric Release.
3. Pflug IJ. Syllabus for an Introductory Course in Microbiology and Engineering of Sterilization Processes. 1980.
4. ISO 11137 Radiation Sterilization.
5. USP ⟨1229.3⟩ Monitoring of Bioburden.
6. ISO 11138-1:2017 & ISO 11138-3:2017 Biological Indicators for Moist Heat.
7. USP ⟨55⟩ Biological Indicators—Resistance Performance Tests.
8. ISO 18472:2018 Test Equipment for Biological and Chemical Indicators.
9. Pflug IJ, Holcomb RG, Gomez MM. Thermal destruction of microorganisms. In: Block SS, Disinfection, Sterilization, and Preservation. 5th ed. 2001.

---

### AUXILIARY INFORMATION
* **Topic/Question:** ⟨56⟩ Methods for Determination of Resistance of Microorganisms to Sterilization Processes
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-9426A9DA-F9A0-4E48-A408-33406AC7353B_2_en-US (Ref: kr30s)`
      }
    ]
  },
  {
    id: "usp-60",
    chapter: "⟨60⟩ MICROBIOLOGICAL EXAMINATION OF NONSTERILE PRODUCTS—TESTS FOR BURKHOLDERIA CEPACIA COMPLEX",
    scope: "Tests for absence of Burkholderia cepacia complex (Bcc) in nonsterile products, inhalation, and aqueous oral/nasal/mucosal preparations using BCSA selective agar.",
    totalPages: 4,
    officialDate: "Official as of 01-Dec-2019",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Test Strains",
        header: "USP-NF ⟨60⟩ Tests for Burkholderia Cepacia Complex",
        content: `### ⟨60⟩ MICROBIOLOGICAL EXAMINATION OF NONSTERILE PRODUCTS—TESTS FOR BURKHOLDERIA CEPACIA COMPLEX

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Dec-2019  
**DocId:** GUID-4C3D84A8-B940-42F0-ABC3-AE9128AA8D95_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M12455_02_01 (Ref: etg4u)  

---

### INTRODUCTION
Tests allow determination of the absence of *Burkholderia cepacia* complex (Bcc). Designed to verify compliance with microbiological quality specifications for nonsterile pharmaceuticals, especially **inhalation use** or **aqueous preparations** for oral, oromucosal, cutaneous, or nasal use.

---

### TEST STRAINS FOR GROWTH PROMOTION & SUITABILITY
Stable suspensions NMT 5 passages removed from original master culture.

#### Table 1. Test Strains
| Microorganism | Standard Strain |
| :--- | :--- |
| *Burkholderia cepacia* | ATCC 25416, NCTC 10743, CIP 80.24 |
| *Burkholderia cenocepacia* | ATCC BAA-245, LMG 16656 |
| *Burkholderia multivorans* | ATCC BAA-247, LMG 13010, CCUG 34080, CIP 105495, DSM 13243, NCTC 13007 |
| *Pseudomonas aeruginosa* | ATCC 9027, NCIMB 8626, CIP 82.118, NBRC 13275 |
| *Staphylococcus aureus* | ATCC 6538, NCIMB 9518, CIP 4.83, NBRC 13276 |

* Grow strains separately in SCDB or on SCDA at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
* Challenge inoculum: **NMT 100 CFU** for growth promotion and suitability testing.`
      },
      {
        pageNum: 2,
        title: "Media Properties, Method Suitability & Testing Procedure",
        header: "USP-NF ⟨60⟩ Tests for Burkholderia Cepacia Complex",
        content: `### MEDIA PROPERTIES & SUITABILITY

#### Table 2. Properties of Burkholderia Cepacia Selective Agar (BCSA)
* **Growth-Promoting & Indicative:** *B. cepacia*, *B. cenocepacia*, or *B. multivorans* (inoculum NMT 100 CFU, growth comparable to previous approved batch).
* **Inhibitory:** *P. aeruginosa*, *S. aureus* (inoculum $\\ge 100\\text{ CFU}$, complete inhibition of growth).

---

### TESTING OF PRODUCTS

#### Sample Preparation & Pre-Incubation
1. Prepare a 1-in-10 dilution of NLT 1 g of product to be examined.
2. Inoculate 10 mL (or quantity corresponding to 1 g / 1 mL) into a suitable amount of Soybean–Casein Digest Broth (SCDB).
3. Mix and incubate at $30^\\circ - 35^\\circ\\text{C}$ for **48–72 h**.

#### Selection & Subculture
* Subculture by streaking onto a plate of **Burkholderia cepacia selective agar (BCSA)**.
* Incubate at $30^\\circ - 35^\\circ\\text{C}$ for **48–72 h**.

#### Interpretation of Results
* **Characteristic Bcc Morphology on BCSA:**
  * **Greenish-brown colonies with yellow halos**, OR
  * **White colonies surrounded by a pink-red zone**.
* Any growth on BCSA is confirmed by identification tests (*Microbial Characterization, Identification, and Strain Typing ⟨1113⟩*).
* **Compliance:** Product complies if colonies of the described types are NOT present, or if confirmatory identification tests are negative for Bcc.`
      },
      {
        pageNum: 3,
        title: "Culture Media Formulations",
        header: "USP-NF ⟨60⟩ Tests for Burkholderia Cepacia Complex",
        content: `### RECOMMENDED CULTURE MEDIA

#### 1. Buffered Sodium Chloride–Peptone Solution pH 7.0 (Table 3)
* Potassium dihydrogen phosphate: 3.6 g
* Disodium hydrogen phosphate dihydrate: 7.2 g (0.067 M phosphate)
* Sodium chloride: 4.3 g
* Peptone (meat or casein): 1.0 g
* Purified Water: 1000 mL (autoclave)

#### 2. Soybean–Casein Digest Broth (Table 4)
* Pancreatic digest of casein: 17.0 g
* Papaic digest of soybean: 3.0 g
* Sodium chloride: 5.0 g
* Dibasic hydrogen phosphate: 2.5 g
* Glucose monohydrate: 2.5 g
* Purified Water: 1000 mL (pH $7.3 \\pm 0.2$ at $25^\\circ\\text{C}$)

#### 3. Burkholderia cepacia Selective Agar (BCSA) (Table 5)
* Casein peptone: 10.0 g
* Lactose: 10.0 g
* Sucrose: 10.0 g
* Sodium chloride: 5.0 g
* Yeast extract: 1.5 g
* Phenol red: 0.08 g
* Crystal violet: 2.0 mg
* Agar: 14.0 g
* Demineralized water: 1000 mL (autoclave at pH $6.8 \\pm 0.3$ at $25^\\circ\\text{C}$, cool to $45^\\circ - 50^\\circ\\text{C}$ and add sterile filtered antibiotics):
  * **Gentamicin:** 10.0 mg
  * **Vancomycin:** 2.5 mg
  * **Polymyxin B:** 600,000 U`
      },
      {
        pageNum: 4,
        title: "Auxiliary Information",
        header: "USP-NF ⟨60⟩ Tests for Burkholderia Cepacia Complex",
        content: `### AUXILIARY INFORMATION
* **Topic/Question:** ⟨60⟩ Microbiological Examination of Nonsterile Products Tests for Burkholderia Cepacia Complex
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-4C3D84A8-B940-42F0-ABC3-AE9128AA8D95_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M12455_02_01 (Ref: etg4u)
* **Most Recently Appeared In:** Pharmacopeial Forum Vol. 44(5)`
      }
    ]
  },
  {
    id: "usp-61",
    chapter: "⟨61⟩ MICROBIOLOGICAL EXAMINATION OF NONSTERILE PRODUCTS: MICROBIAL ENUMERATION TESTS",
    scope: "Quantitative enumeration of mesophilic bacteria and fungi (TAMC & TYMC), membrane filtration, pour-plate, surface-spread, and 9-tube MPN methods.",
    totalPages: 7,
    officialDate: "Official Prior to 2013",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Test Strains",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### ⟨61⟩ MICROBIOLOGICAL EXAMINATION OF NONSTERILE PRODUCTS: MICROBIAL ENUMERATION TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official Prior to 2013  
**DocId:** GUID-0392F79D-1F8A-4B8D-BEC8-C6FD7B39966F_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98800_01_01 (Ref: to8bl)  

---

### INTRODUCTION
Quantitative enumeration of mesophilic bacteria and fungi that may grow under aerobic conditions. Determines compliance with established microbiological quality specifications.
Not applicable to products containing viable microorganisms as active ingredients.

---

### ENUMERATION METHODS
1. **Membrane Filtration Method** (nominal pore size $\\le 0.45\\,\\mu\\text{m}$).
2. **Plate-Count Methods:** Pour-plate or Surface-spread.
3. **Most-Probable-Number (MPN) Method:** Reserved for TAMC in low bioburden products where other methods are not applicable.

---

### PREPARATION OF TEST STRAINS
Seed-lot systems with viable microorganisms $\\le 5$ passages from master seed-lot.
* *Staphylococcus aureus* (ATCC 6538)
* *Pseudomonas aeruginosa* (ATCC 9027)
* *Bacillus subtilis* (ATCC 6633)
* *Candida albicans* (ATCC 10231)
* *Aspergillus brasiliensis* (ATCC 16404)`
      },
      {
        pageNum: 2,
        title: "Growth Promotion & Test Conditions (Table 1)",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### Table 1. Preparation and Use of Test Microorganisms

| Microorganism | Strain Preparation | TAMC Growth Promotion | TYMC Growth Promotion | Suitability in Presence of Product |
| :--- | :--- | :--- | :--- | :--- |
| *S. aureus* | SCDA / SCDB $30^\\circ-35^\\circ$, 18–24 h | SCDA / SCDB $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 3\\text{ d}$ | — | SCDA/MPN $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 3\\text{ d}$ |
| *P. aeruginosa* | SCDA / SCDB $30^\\circ-35^\\circ$, 18–24 h | SCDA / SCDB $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 3\\text{ d}$ | — | SCDA/MPN $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 3\\text{ d}$ |
| *B. subtilis* | SCDA / SCDB $30^\\circ-35^\\circ$, 18–24 h | SCDA / SCDB $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 3\\text{ d}$ | — | SCDA/MPN $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 3\\text{ d}$ |
| *C. albicans* | SDA / SDB $20^\\circ-25^\\circ$, 2–3 d | SCDA $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 5\\text{ d}$ | SDA $\\le 100\\text{ cfu}, 20^\\circ-25^\\circ, \\le 5\\text{ d}$ | SCDA & SDA $\\le 100\\text{ cfu}, \\le 5\\text{ d}$ (MPN N/A) |
| *A. brasiliensis* | SDA / PDA $20^\\circ-25^\\circ$, 5–7 d | SCDA $\\le 100\\text{ cfu}, 30^\\circ-35^\\circ, \\le 5\\text{ d}$ | SDA $\\le 100\\text{ cfu}, 20^\\circ-25^\\circ, \\le 5\\text{ d}$ | SCDA & SDA $\\le 100\\text{ cfu}, \\le 5\\text{ d}$ (MPN N/A) |

* **Growth Promotion Acceptance:** For solid media, recovery must not differ by a **factor greater than 2** (50%–200%) from the calculated value of a standardized inoculum. For liquid media, clearly visible growth comparable to previously approved batches.`
      },
      {
        pageNum: 3,
        title: "Suitability & Neutralization of Antimicrobial Activity",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### SUITABILITY IN THE PRESENCE OF PRODUCT
* **Sample Preparation:**
  * *Water-soluble:* 1:10 dilution in Buffered NaCl-Peptone pH 7.0, Phosphate Buffer pH 7.2, or SCDB. pH 6–8.
  * *Nonfatty water-insoluble:* Suspend in diluent with 1 g/L Polysorbate 80.
  * *Fatty products:* Dissolve in sterile isopropyl myristate or emulsify with Polysorbate 80 heated to NMT $40^\\circ\\text{C}$ ($45^\\circ\\text{C}$ max).
  * *Transdermal patches:* Strip release liner, cover adhesive with sterile gauze, extract in diluent containing lecithin/polysorbate 80, shake vigorously $\\ge 30\\text{ min}$.
* Inoculum volume: $\\le 1\\%$ of diluted product, containing NMT 100 CFU.

#### Neutralization / Inactivation Methods (Table 2)
If recovery is reduced by a factor $>2$, neutralize antimicrobial activity:
* **Glutaraldehyde, mercurials:** Sodium hydrogen sulfite (bisulfite)
* **Phenolics, alcohol, aldehydes, sorbate:** Dilution
* **Aldehydes:** Glycine
* **QACs, parabens, bis-biguanides:** Lecithin
* **QACs, iodine, parabens:** Polysorbate
* **Mercurials:** Thioglycollate
* **Halogens, aldehydes:** Thiosulfate
* **EDTA (edetate):** $\\text{Mg}^{2+}$ or $\\text{Ca}^{2+}$ ions`
      },
      {
        pageNum: 4,
        title: "Recovery Methods: Filtration, Plate-Count & MPN",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### RECOVERY PROCEDURES

#### Membrane Filtration
* Filter $\\le 0.45\\,\\mu\\text{m}$ pore size. Transfer 1 g equivalent of product per filter.
* Wash filter with suitable sterile diluent (NMT $5 \\times 100\\text{ mL}$).
* Transfer one membrane to SCDA for TAMC ($30^\\circ - 35^\\circ\\text{C}$ for 3–5 days).
* Transfer second membrane to SDA for TYMC ($20^\\circ - 25^\\circ\\text{C}$ for 5–7 days).

#### Plate-Count Methods
* **Pour-Plate Method:** Add 1 mL sample to 9-cm dish + 15–20 mL agar ($\le 45^\\circ\\text{C}$). Duplicate plates. Count plates showing highest number of colonies **$< 250$ for TAMC** and **$< 50$ for TYMC**.
* **Surface-Spread Method:** Spread $\\ge 0.1\\text{ mL}$ over solidified agar surface in duplicate.

#### Most-Probable-Number (MPN) Method
* 3 serial 10-fold dilutions (e.g. 0.1 g, 0.01 g, 0.001 g).
* Inoculate 3 tubes of SCDB per dilution level (9 tubes total). Incubate at $30^\\circ - 35^\\circ\\text{C}$ for $\\le 3\\text{ days}$. Refer to Table 3 for MPN values.`
      },
      {
        pageNum: 5,
        title: "MPN Table Values (Part 1)",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### Table 3. Most-Probable-Number Values (0.1, 0.01, 0.001 g or mL)

| Tube Combinations (0.1 / 0.01 / 0.001 g) | MPN per g or mL | 95% Confidence Limits |
| :---: | :---: | :---: |
| 0 - 0 - 0 | **< 3** | 0 – 9.4 |
| 0 - 0 - 1 | **3** | 0.1 – 9.5 |
| 0 - 1 - 0 | **3** | 0.1 – 10 |
| 0 - 1 - 1 | **6.1** | 1.2 – 17 |
| 0 - 2 - 0 | **6.2** | 1.2 – 17 |
| 0 - 3 - 0 | **9.4** | 3.5 – 35 |
| 1 - 0 - 0 | **3.6** | 0.2 – 17 |
| 1 - 0 - 1 | **7.2** | 1.2 – 17 |
| 1 - 0 - 2 | **11** | 4 – 35 |
| 1 - 1 - 0 | **7.4** | 1.3 – 20 |
| 1 - 1 - 1 | **11** | 4 – 35 |
| 1 - 2 - 0 | **11** | 4 – 35 |
| 1 - 2 - 1 | **15** | 5 – 38 |
| 1 - 3 - 0 | **16** | 5 – 38 |
| 2 - 0 - 0 | **9.2** | 1.5 – 35 |
| 2 - 0 - 1 | **14** | 4 – 35 |
| 2 - 0 - 2 | **20** | 5 – 38 |
| 2 - 1 - 0 | **15** | 4 – 38 |
| 2 - 1 - 1 | **20** | 5 – 38 |
| 2 - 1 - 2 | **27** | 9 – 94 |
| 2 - 2 - 0 | **21** | 5 – 40 |
| 2 - 2 - 1 | **28** | 9 – 94 |
| 2 - 2 - 2 | **35** | 9 – 94 |
| 2 - 3 - 0 | **29** | 9 – 94 |
| 2 - 3 - 1 | **36** | 9 – 94 |
| 3 - 0 - 0 | **23** | 5 – 94 |
| 3 - 0 - 1 | **38** | 9 – 104 |
| 3 - 0 - 2 | **64** | 16 – 181 |`
      },
      {
        pageNum: 6,
        title: "MPN Table Values (Part 2) & Product Testing Amounts",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### Table 3 (Continued). Most-Probable-Number Values

| Tube Combinations (0.1 / 0.01 / 0.001 g) | MPN per g or mL | 95% Confidence Limits |
| :---: | :---: | :---: |
| 3 - 1 - 0 | **43** | 9 – 181 |
| 3 - 1 - 1 | **75** | 17 – 199 |
| 3 - 1 - 2 | **120** | 30 – 360 |
| 3 - 1 - 3 | **160** | 30 – 380 |
| 3 - 2 - 0 | **93** | 18 – 360 |
| 3 - 2 - 1 | **150** | 30 – 380 |
| 3 - 2 - 2 | **210** | 30 – 400 |
| 3 - 2 - 3 | **290** | 90 – 990 |
| 3 - 3 - 0 | **240** | 40 – 990 |
| 3 - 3 - 1 | **460** | 90 – 1980 |
| 3 - 3 - 2 | **1100** | 200 – 4000 |
| 3 - 3 - 3 | **> 1100** | — |

---

### AMOUNT OF PRODUCT TO BE TESTED
* Default: **10 g or 10 mL**.
* Fluids/solids in aerosol form: 10 containers. Transdermal patches: 10 patches.
* Active substance $\le 1\\text{ mg}$ per dose unit: NLT amount present in 10 dosage units or 10 g / 10 mL.
* Small batch sizes (< 1000 mL or 1000 g): 1% of batch.`
      },
      {
        pageNum: 7,
        title: "Interpretation of Results & 2-Fold Acceptance Rule",
        header: "USP-NF ⟨61⟩ Microbial Enumeration Tests",
        content: `### INTERPRETATION OF RESULTS
* **TAMC:** Count of colonies on Soybean–Casein Digest Agar (any fungi detected are included in TAMC).
* **TYMC:** Count of colonies on Sabouraud Dextrose Agar (any bacteria detected are included in TYMC). If bacterial overgrowth is expected, antibiotics may be added to SDA.

#### Compendial Interpretation Rule
When an acceptance criterion for microbiological quality is prescribed, it is interpreted as:
* **$10^1\\text{ cfu/g (or mL)}$:** maximum acceptable count = **20**
* **$10^2\\text{ cfu/g (or mL)}$:** maximum acceptable count = **200**
* **$10^3\\text{ cfu/g (or mL)}$:** maximum acceptable count = **2,000**
* **$10^4\\text{ cfu/g (or mL)}$:** maximum acceptable count = **20,000**
*(A factor of 2 is allowed due to biological variability).*

---

### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-0392F79D-1F8A-4B8D-BEC8-C6FD7B39966F_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98800_01_01 (Ref: to8bl)`
      }
    ]
  },
  {
    id: "usp-62",
    chapter: "⟨62⟩ MICROBIOLOGICAL EXAMINATION OF NONSTERILE PRODUCTS: TESTS FOR SPECIFIED MICROORGANISMS",
    scope: "Absence and quantitative limits for Bile-Tolerant Gram-Negative Bacteria, E. coli, Salmonella, P. aeruginosa, S. aureus, Clostridia, and Candida albicans.",
    totalPages: 10,
    officialDate: "Official Prior to 2013",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Aerobic Test Strains",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### ⟨62⟩ MICROBIOLOGICAL EXAMINATION OF NONSTERILE PRODUCTS: TESTS FOR SPECIFIED MICROORGANISMS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official Prior to 2013  
**DocId:** GUID-A68DE4C6-A898-490B-8198-C9FE1ADF1B60_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98802_01_01 (Ref: esw1v)  

---

### INTRODUCTION
Procedures for testing the absence of, or limited occurrence of, specified objectionable microorganisms in nonsterile pharmaceutical articles.

---

### TEST STRAINS (AEROBIC MICROORGANISMS)
* *Staphylococcus aureus* (ATCC 6538, NCIMB 9518, CIP 4.83, NBRC 13276)
* *Pseudomonas aeruginosa* (ATCC 9027, NCIMB 8626, CIP 82.118, NBRC 13275)
* *Escherichia coli* (ATCC 8739, NCIMB 8545, CIP 53.126, NBRC 3972)
* *Salmonella enterica* subsp. *enterica* serovar Typhimurium (ATCC 14028) or serovar Abony (NBRC 100797, NCTC 6017)
* *Candida albicans* (ATCC 10231, NCPF 3179, IP 48.72, NBRC 1594)
* *Clostridium sporogenes* (ATCC 11437 or ATCC 19404) for clostridia.`
      },
      {
        pageNum: 2,
        title: "Media Growth Promoting, Inhibitory & Indicative Properties (Table 1)",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### Table 1. Media Properties & Specified Strains

| Test / Medium | Property | Test Strains |
| :--- | :--- | :--- |
| **Bile-Tolerant Gram-Negative Bacteria** | | |
| EE Broth Mossel | Growth-promoting / Inhibitory | *E. coli*, *P. aeruginosa* / *S. aureus* |
| Violet Red Bile Glucose Agar (VRBGA) | Growth-promoting + Indicative | *E. coli*, *P. aeruginosa* |
| **Escherichia coli** | | |
| MacConkey Broth | Growth-promoting / Inhibitory | *E. coli* / *S. aureus* |
| MacConkey Agar | Growth-promoting + Indicative | *E. coli* |
| **Salmonella** | | |
| Rappaport Vassiliadis Broth (RV) | Growth-promoting / Inhibitory | *Salmonella* Typhimurium or Abony / *S. aureus* |
| Xylose Lysine Deoxycholate Agar (XLD) | Growth-promoting + Indicative | *Salmonella* Typhimurium or Abony |
| **Pseudomonas aeruginosa** | | |
| Cetrimide Agar | Growth-promoting / Inhibitory | *P. aeruginosa* / *E. coli* |
| **Staphylococcus aureus** | | |
| Mannitol Salt Agar (MSA) | Growth-promoting + Indicative / Inhibitory | *S. aureus* / *E. coli* |
| **Clostridia** | | |
| Reinforced Medium for Clostridia (RMC) | Growth-promoting | *Cl. sporogenes* |
| Columbia Agar | Growth-promoting | *Cl. sporogenes* |
| **Candida albicans** | | |
| Sabouraud Dextrose Broth / Agar | Growth-promoting (+ Indicative for agar) | *C. albicans* |`
      },
      {
        pageNum: 3,
        title: "Suitability & Bile-Tolerant Gram-Negative Bacteria",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### BILE-TOLERANT GRAM-NEGATIVE BACTERIA

#### Sample Preparation & Pre-Incubation
* Prepare 1:10 dilution of $\ge 1\\text{ g}$ product in Soybean–Casein Digest Broth.
* Incubate at $20^\\circ - 25^\\circ\\text{C}$ for **2 to 5 h** (resuscitation step without proliferation).

#### Test for Absence
* Inoculate quantity corresponding to 1 g product into Enterobacteria Enrichment Broth Mossel (EE Broth).
* Incubate at $30^\\circ - 35^\\circ\\text{C}$ for **24–48 h**.
* Subculture on Violet Red Bile Glucose Agar (VRBGA); incubate at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
* **Acceptance:** No growth of colonies = Complies.`
      },
      {
        pageNum: 4,
        title: "Quantitative Test for Bile-Tolerant Gram-Negatives & E. coli / Salmonella",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### Table 2. Quantitative Interpretation for Bile-Tolerant Gram-Negative Bacteria

| 0.1 g or 0.1 mL | 0.01 g or 0.01 mL | 0.001 g or 0.001 mL | Probable Number of Bacteria per g or mL |
| :---: | :---: | :---: | :---: |
| **+** | **+** | **+** | **$> 10^3$** |
| **+** | **+** | **–** | **$< 10^3$ and $> 10^2$** |
| **+** | **–** | **–** | **$< 10^2$ and $> 10$** |
| **–** | **–** | **–** | **$< 10$** |

---

### ESCHERICHIA COLI
1. **Pre-Incubation:** 1:10 dilution in SCDB (1 g in 10 mL SCDB), incubate at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
2. **Selection:** Transfer 1 mL into 100 mL MacConkey Broth, incubate at **$42^\\circ - 44^\\circ\\text{C}$** for 24–48 h.
3. **Subculture:** Streak on MacConkey Agar, incubate at $30^\\circ - 35^\\circ\\text{C}$ for 18–72 h.
4. **Interpretation:** Brick-red colonies with bile precipitation zone indicate *E. coli*. Confirmed by identification tests.

---

### SALMONELLA
1. **Pre-Incubation:** NLT 10 g or 10 mL in suitable volume of SCDB, incubate at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
2. **Selection:** Transfer 0.1 mL into 10 mL Rappaport Vassiliadis Broth (RV), incubate at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
3. **Subculture:** Streak on XLD Agar, incubate at $30^\\circ - 35^\\circ\\text{C}$ for 18–48 h.
4. **Interpretation:** Red colonies with or without black centers indicate *Salmonella*. Confirmed by identification.`
      },
      {
        pageNum: 5,
        title: "Pseudomonas, Staphylococcus, Clostridia & Candida",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### PSEUDOMONAS AERUGINOSA
* Pre-incubation in SCDB at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
* Subculture on **Cetrimide Agar** at $30^\\circ - 35^\\circ\\text{C}$ for 18–72 h.
* Greenish-fluorescent colonies (pyocyanin/pyoverdine) confirm possible *P. aeruginosa*.

---

### STAPHYLOCOCCUS AUREUS
* Pre-incubation in SCDB at $30^\\circ - 35^\\circ\\text{C}$ for 18–24 h.
* Subculture on **Mannitol Salt Agar (MSA)** at $30^\\circ - 35^\\circ\\text{C}$ for 18–72 h.
* Yellow/white colonies surrounded by a **yellow zone** (mannitol fermentation) confirm possible *S. aureus*.

---

### CLOSTRIDIA
* Sample in 1:10 dilution (minimum 20 mL). Divide into 2 portions of $\\ge 10\\text{ mL}$.
* Portion 1: Heat at **$80^\\circ\\text{C}$ for 10 min** (spores selection) and cool rapidly.
* Portion 2: Unheated (vegetative forms).
* Inoculate into Reinforced Medium for Clostridia (RMC), incubate **anaerobically** at $30^\\circ - 35^\\circ\\text{C}$ for 48 h.
* Subculture onto **Columbia Agar**, incubate anaerobically at $30^\\circ - 35^\\circ\\text{C}$ for 48–72 h.
* Anaerobic rods giving a **negative catalase reaction** indicate *Clostridia*.

---

### CANDIDA ALBICANS
* Inoculate 10 mL (1 g / 1 mL equivalent) into 100 mL Sabouraud Dextrose Broth; incubate at $30^\\circ - 35^\\circ\\text{C}$ for 3–5 days.
* Subculture on Sabouraud Dextrose Agar at $30^\\circ - 35^\\circ\\text{C}$ for 24–48 h. White, creamy colonies indicate *C. albicans*.`
      },
      {
        pageNum: 6,
        title: "Media Formulations: SCDB, SCDA & Sabouraud Media",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### CULTURE MEDIA FORMULATIONS (1)

#### Buffered Sodium Chloride–Peptone Solution pH 7.0
* $\\text{KH}_2\\text{PO}_4$: 3.6 g; $\\text{Na}_2\\text{HPO}_4\\cdot 2\\text{H}_2\\text{O}$: 7.2 g; NaCl: 4.3 g; Peptone: 1.0 g; Purified Water: 1000 mL. Autoclave.

#### Soybean–Casein Digest Broth (SCDB)
* Pancreatic Digest of Casein: 17.0 g; Papaic Digest of Soybean: 3.0 g; NaCl: 5.0 g; $\\text{K}_2\\text{HPO}_4$: 2.5 g; Glucose monohydrate: 2.5 g; Water: 1000 mL. pH $7.3 \\pm 0.2$.

#### Soybean–Casein Digest Agar (SCDA)
* Pancreatic Digest of Casein: 15.0 g; Papaic Digest of Soybean: 5.0 g; NaCl: 5.0 g; Agar: 15.0 g; Water: 1000 mL. pH $7.3 \\pm 0.2$.

#### Sabouraud Dextrose Agar (SDA)
* Dextrose: 40.0 g; Peptic/Casein digest (1:1): 10.0 g; Agar: 15.0 g; Water: 1000 mL. pH $5.6 \\pm 0.2$.`
      },
      {
        pageNum: 7,
        title: "Media Formulations: Potato Dextrose, EE Broth & VRBGA",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### CULTURE MEDIA FORMULATIONS (2)

#### Potato Dextrose Agar (PDA)
* Infusion from potatoes: 200 g; Dextrose: 20.0 g; Agar: 15.0 g; Water: 1000 mL. pH $5.6 \\pm 0.2$.

#### Enterobacteria Enrichment Broth Mossel (EE Broth)
* Pancreatic digest of gelatin: 10.0 g; Glucose monohydrate: 5.0 g; Dehydrated ox bile: 20.0 g; $\\text{KH}_2\\text{PO}_4$: 2.0 g; $\\text{Na}_2\\text{HPO}_4\\cdot 2\\text{H}_2\\text{O}$: 8.0 g; Brilliant green: 15 mg; Water: 1000 mL.
* Heat at $100^\\circ\\text{C}$ for 30 min and cool immediately. pH $7.2 \\pm 0.2$.

#### Violet Red Bile Glucose Agar (VRBGA)
* Yeast extract: 3.0 g; Pancreatic digest of gelatin: 7.0 g; Bile salts: 1.5 g; NaCl: 5.0 g; Glucose monohydrate: 10.0 g; Agar: 15.0 g; Neutral red: 30 mg; Crystal violet: 2 mg; Water: 1000 mL.
* Boil; do not autoclave. pH $7.4 \\pm 0.2$.`
      },
      {
        pageNum: 8,
        title: "Media Formulations: MacConkey & Rappaport Vassiliadis",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### CULTURE MEDIA FORMULATIONS (3)

#### MacConkey Broth
* Pancreatic digest of gelatin: 20.0 g; Lactose monohydrate: 10.0 g; Dehydrated ox bile: 5.0 g; Bromocresol purple: 10 mg; Water: 1000 mL. Autoclave. pH $7.3 \\pm 0.2$.

#### MacConkey Agar
* Pancreatic digest of gelatin: 17.0 g; Peptones: 3.0 g; Lactose monohydrate: 10.0 g; NaCl: 5.0 g; Bile salts: 1.5 g; Agar: 13.5 g; Neutral red: 30.0 mg; Crystal violet: 1 mg; Water: 1000 mL. Autoclave. pH $7.1 \\pm 0.2$.

#### Rappaport Vassiliadis Salmonella Enrichment Broth (RV)
* Soya peptone: 4.5 g; $\\text{MgCl}_2\\cdot 6\\text{H}_2\\text{O}$: 29.0 g; NaCl: 8.0 g; $\\text{K}_2\\text{HPO}_4$: 0.4 g; $\\text{KH}_2\\text{PO}_4$: 0.6 g; Malachite green: 0.036 g; Water: 1000 mL.
* Autoclave at NMT $115^\\circ\\text{C}$. pH $5.2 \\pm 0.2$.`
      },
      {
        pageNum: 9,
        title: "Media Formulations: XLD, Cetrimide & Mannitol Salt",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### CULTURE MEDIA FORMULATIONS (4)

#### Xylose Lysine Deoxycholate Agar (XLD)
* Xylose: 3.5 g; L-Lysine: 5.0 g; Lactose monohydrate: 7.5 g; Sucrose: 7.5 g; NaCl: 5.0 g; Yeast extract: 3.0 g; Phenol red: 80 mg; Agar: 13.5 g; Sodium deoxycholate: 2.5 g; Sodium thiosulfate: 6.8 g; Ferric ammonium citrate: 0.8 g; Water: 1000 mL.
* Heat to boiling, cool to $50^\\circ\\text{C}$; do not autoclave. pH $7.4 \\pm 0.2$.

#### Cetrimide Agar
* Pancreatic digest of gelatin: 20.0 g; $\\text{MgCl}_2$: 1.4 g; $\\text{K}_2\\text{SO}_4$: 10.0 g; Cetrimide: 0.3 g; Agar: 13.6 g; Glycerol: 10.0 mL; Water: 1000 mL. Autoclave. pH $7.2 \\pm 0.2$.

#### Mannitol Salt Agar (MSA)
* Pancreatic digest of casein: 5.0 g; Peptic digest of animal tissue: 5.0 g; Beef extract: 1.0 g; D-Mannitol: 10.0 g; NaCl: 75.0 g (7.5%); Agar: 15.0 g; Phenol red: 0.025 g; Water: 1000 mL. Autoclave. pH $7.4 \\pm 0.2$.`
      },
      {
        pageNum: 10,
        title: "Media Formulations: Clostridia & Columbia Agar & Contacts",
        header: "USP-NF ⟨62⟩ Tests for Specified Microorganisms",
        content: `### CULTURE MEDIA FORMULATIONS (5)

#### Reinforced Medium for Clostridia (RMC)
* Beef extract: 10.0 g; Peptone: 10.0 g; Yeast extract: 3.0 g; Soluble starch: 1.0 g; Glucose monohydrate: 5.0 g; Cysteine hydrochloride: 0.5 g; NaCl: 5.0 g; Sodium acetate: 3.0 g; Agar: 0.5 g; Water: 1000 mL. Autoclave. pH $6.8 \\pm 0.2$.

#### Columbia Agar
* Pancreatic digest of casein: 10.0 g; Meat peptic digest: 5.0 g; Heart pancreatic digest: 3.0 g; Yeast extract: 5.0 g; Maize starch: 1.0 g; NaCl: 5.0 g; Agar: 10.0–15.0 g; Water: 1000 mL.
* Autoclave. Cool to $45^\\circ - 50^\\circ\\text{C}$; add sterile gentamicin sulfate equivalent to 20 mg base if needed. pH $7.3 \\pm 0.2$.

---

### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-A68DE4C6-A898-490B-8198-C9FE1ADF1B60_1_en-US (Ref: esw1v)`
      }
    ]
  },
  {
    id: "usp-63",
    chapter: "⟨63⟩ MYCOPLASMA TESTS",
    scope: "Detection of cell wall-lacking prokaryotic contaminants in cell cultures and biologics via Culture Method (Hayflick, Frey, Friis) and Indicator Cell Culture (Vero DNA fluorescence).",
    totalPages: 7,
    officialDate: "Official Prior to 2013",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Culture Method Principles",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### ⟨63⟩ MYCOPLASMA TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official Prior to 2013  
**DocId:** GUID-05436D42-6984-45C8-9A43-490147FE118A_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M3687_01_01 (Ref: g74wx)  

---

### INTRODUCTION
The genus *Mycoplasma* comprises minute bacteria lacking cell walls (>120 species), being the smallest self-replicating prokaryotes. They are common causes of serious cell culture contamination that may alter cell metabolism and phenotype without overt turbidity.
Two compulsory detection methods:
* **Method A:** The agar and broth media culture procedure (20–21 days).
* **Method B:** The indicator cell culture procedure (fluorescent DNA staining with bisbenzimide).
Validated Nucleic Acid Amplification Techniques (NAT) or enzymatic activity may also be used if demonstrated comparable.`
      },
      {
        pageNum: 2,
        title: "QC Test Strains & Culture Method Inoculation",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### Table 1. Type Cultures for Test Strains

| Test Organism | NCTC Number | CIP Number | ATCC Number | Application Notes |
| :--- | :--- | :--- | :--- | :--- |
| *Acholeplasma laidlawii* | NCTC 10116 | CIP 75.27 | ATCC 23206 | Vaccines/cell cultures with antibiotics |
| *Mycoplasma gallisepticum* | NCTC 10115 | CIP 104967 | ATCC 19610 | Avian materials / poultry |
| *Mycoplasma fermentans* | NCTC 10117 | CIP 105680 | ATCC 19989 | Dextrose fermenter |
| *Mycoplasma hyorhinis* | NCTC 10130 | CIP 104968 | ATCC 17981 | Nonavian veterinary / cell cultures |
| *Mycoplasma orale* | NCTC 10112 | CIP 104969 | ATCC 23714 | Arginine hydrolyzer / human vaccines |
| *Mycoplasma pneumoniae* | NCTC 10119 | CIP 103766 | ATCC 15531 | Human cell banks / vaccines |
| *Mycoplasma synoviae* | NCTC 10124 | CIP 104970 | ATCC 25204 | Avian materials / poultry |

* Strains must be $\le 15$ passages from isolation.
* Incubation: Liquid media in tightly stoppered containers at $36 \\pm 1^\\circ\\text{C}$. Solid media in microaerophilic conditions ($5\\% - 10\\%\\text{ CO}_2$).
* Inoculate $\\ge 10\\text{ mL}$ test article per 100 mL broth; 0.2 mL on each agar plate.
* Broth incubated 20–21 days; subculture on agar on days 2–4, 6–8, 13–15, and 19–21.`
      },
      {
        pageNum: 3,
        title: "Recommended Solutions for Culture Method",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### RECOMMENDED SOLUTIONS FOR CULTURE METHOD

#### 1. Beef Heart Infusion Broth
* Beef heart (for infusion): 500 g; Peptone: 10 g; NaCl: 5 g; Distilled water: to 1000 mL.

#### 2. Essential Vitamins Solution
* Biotin: 100 mg; Calcium pantothenate: 100 mg; Choline chloride: 100 mg; Folic acid: 100 mg; *i*-Inositol: 200 mg; Nicotinamide: 100 mg; Pyridoxal HCl: 100 mg; Riboflavine: 10 mg; Thiamine HCl: 100 mg; Distilled water: to 1000 mL.

#### 3. Hanks' Balanced Salt Solution (HBSS, Modified)
* NaCl: 6.4 g; KCl: 0.32 g; $\\text{MgSO}_4\\cdot 7\\text{H}_2\\text{O}$: 0.08 g; $\\text{MgCl}_2\\cdot 6\\text{H}_2\\text{O}$: 0.08 g; $\\text{CaCl}_2$ (anhydrous): 0.112 g; $\\text{Na}_2\\text{HPO}_4\\cdot 2\\text{H}_2\\text{O}$: 0.0596 g; $\\text{KH}_2\\text{PO}_4$ (anhydrous): 0.048 g; Distilled water: to 800 mL.`
      },
      {
        pageNum: 4,
        title: "Media Formulations: Hayflick Media",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### HAYFLICK MEDIA (GENERAL DETECTION)

#### Hayflick Liquid Medium
* Beef heart infusion broth: 90.0 mL
* Horse serum (unheated): 20.0 mL
* Yeast extract (250 g/L): 10.0 mL
* Phenol red (0.6 g/L solution): 5.0 mL
* Penicillin (20,000 IU/mL): 0.25 mL
* Deoxyribonucleic acid (DNA, 2 g/L solution): 1.2 mL
* Adjust pH to **7.8**.

#### Hayflick Solid Medium
* Prepare as described above, replacing beef heart infusion broth by beef heart infusion agar containing 15 g/L agar.`
      },
      {
        pageNum: 5,
        title: "Media Formulations: Frey & Friis Media",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### FREY & FRIIS MEDIA

#### Frey Media (*M. synoviae*)
* **Liquid:** Beef heart infusion broth 90.0 mL, Essential vitamins 0.025 mL, Glucose (500 g/L) 2.0 mL, Swine serum (inactivated at $56^\\circ\\text{C}$ for 30 min) 12.0 mL, $\\beta$-NAD (10 g/L) 1.0 mL, Cysteine HCl (10 g/L) 1.0 mL, Phenol red 5.0 mL, Penicillin 0.25 mL. pH 7.8.
* **Solid:** Beef heart infusion broth 90.0 mL, Purified agar 1.4 g, with vitamins, glucose, unheated swine serum, $\\beta$-NAD, cysteine, phenol red, penicillin.

#### Friis Media (Nonavian Mycoplasmas)
* **Liquid:** HBSS modified 800 mL, Distilled water 67 mL, Brain heart infusion 135 mL, PPLO Broth 248 mL, Yeast extract (170 g/L) 60 mL, Bacitracin 250 mg, Meticillin 250 mg, Phenol red (5 g/L) 4.5 mL, Horse serum 165 mL, Swine serum 165 mL. pH 7.40–7.45.`
      },
      {
        pageNum: 6,
        title: "Indicator Cell Culture Method (Vero Cells)",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### INDICATOR CELL CULTURE METHOD (METHOD B)
Uses **Vero cells** or equivalent cell line without antibiotics, inoculated with test product and stained with fluorescent DNA-binding dye (**bisbenzimide / Hoechst 33258**).

#### Procedure
1. Seed indicator cells at $2 \\times 10^4$ to $2 \\times 10^5\\text{ cells/mL}$ in culture vessel. Inoculate 1 mL test product. Incubate at $36 \\pm 1^\\circ\\text{C}$ for 3 days to confluence.
2. Subculture onto coverslips or chambered slides at low density to reach **50% confluence after 3–5 days** (avoid complete confluence to prevent masking).
3. Fix with freshly prepared acetic acid:methanol (1:3).
4. Stain with bisbenzimide working solution for 10 min.
5. Mount in glycerol / phosphate-citrate buffer pH 5.5.
6. Examine by fluorescence microscopy at **$400\\times$ or greater** (excitation 330/380 nm, barrier filter LP 440 nm).`
      },
      {
        pageNum: 7,
        title: "Interpretation of Results & Contacts",
        header: "USP-NF ⟨63⟩ Mycoplasma Tests",
        content: `### INTERPRETATION OF RESULTS
* **Negative (Pass):** Clear cell nuclei with no extranuclear particulate or filamentous fluorescence on cell surface or intercellular spaces.
* **Positive (Contaminated):** Characteristic pinpoints or filaments of fluorescence over indicator cell cytoplasm and intercellular spaces.
* **Validity:** Positive control cultures (*M. hyorhinis* and *M. orale*) must show typical fluorescence; negative control must show no extranuclear fluorescence.

---

### AUXILIARY INFORMATION
* **Contact:** Leslie Furr, Associate Scientific Liaison
* **Expert Committee:** GCM2022 General Chapters - Microbiology 2022
* **Current DocID:** GUID-05436D42-6984-45C8-9A43-490147FE118A_1_en-US (Ref: g74wx)`
      }
    ]
  },
  {
    id: "usp-64",
    chapter: "⟨64⟩ PROBIOTIC TESTS",
    scope: "Identification of probiotic strains via PCR, enumeration of Lactobacillus/Bifidobacterium on MRS agar/broth, and contaminant limits (IDF 153, Salmonella, E. coli).",
    totalPages: 5,
    officialDate: "Official as of 01-Mar-2024",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & PCR Strain Identification",
        header: "USP-NF ⟨64⟩ Probiotic Tests",
        content: `### ⟨64⟩ PROBIOTIC TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Mar-2024  
**DocId:** GUID-804A3FF9-39F3-4C5D-A4B0-2A387EF95F96_3_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M11076_03_01 (Ref: 0olhj)  

---

### INTRODUCTION
Probiotics are live microorganisms conferring health benefits. Quality attributes include strain-level identification, enumeration of viable counts, and control of microbial contaminants.

---

### IDENTIFICATION BY PCR (LACTOBACILLUS & BIFIDOBACTERIUM)
* **Reagents:** Molecular biology grade. Tris-EDTA buffer pH 8.0 TS.
* **Master Mix:** Taq DNA polymerase (62.5 U/mL), 2.5X reaction buffer [125 mM KCl, 75 mM Tris-HCl pH 8.3, 4 mM $\\text{Mg}^{2+}$], $500\\,\\mu\\text{M}$ dNTPs.
* **Sample:** 100 mg/mL suspension of probiotic powder in Buffer.
* **Reaction Mixture:** $1\\,\\mu\\text{L}$ sample, $10\\,\\mu\\text{L}$ master mix, $1\\,\\mu\\text{L}$ forward primer ($25\\,\\mu\\text{M}$), $1\\,\\mu\\text{L}$ reverse primer ($25\\,\\mu\\text{M}$), $12\\,\\mu\\text{L}$ DNase/RNase-free water.
* **Thermal Cycling:** $95^\\circ\\text{C}$ for 7 min (heat lysis); then 30–34 cycles of: $95^\\circ\\text{C}$ for 30 s, annealing temperature for 30 s, $72^\\circ\\text{C}$ for 30 s; final extension $72^\\circ\\text{C}$ for 5 min, hold $4^\\circ\\text{C}$.
* **Separation:** 1% agarose gel in 1X TAE buffer, stained with ethidium bromide ($0.5\\text{ mg/mL}$) or capillary/chip electrophoresis. 1 KB plus DNA ladder.`
      },
      {
        pageNum: 2,
        title: "Enumeration of Viable Counts (MRS Media)",
        header: "USP-NF ⟨64⟩ Probiotic Tests",
        content: `### ENUMERATION OF LACTOBACILLUS & BIFIDOBACTERIUM

#### Table 1. Lactobacilli MRS Agar
* Proteose peptone #3: 10.0 g
* Beef extract: 10.0 g
* Yeast extract: 5.0 g
* Dextrose: 20.0 g
* Polysorbate 80: 1.0 g
* Ammonium citrate: 2.0 g
* Sodium acetate: 5.0 g
* Magnesium sulfate: 0.1 g
* Manganese sulfate: 0.05 g
* Dipotassium phosphate: 2.0 g
* Agar: 15.0 g
* Purified Water: to 1000 mL. Autoclave at $121^\\circ\\text{C}$ for 15 min. Cool to $45^\\circ\\text{C}$.`
      },
      {
        pageNum: 3,
        title: "Sample Preparation & Dilution Protocol",
        header: "USP-NF ⟨64⟩ Probiotic Tests",
        content: `### SAMPLE PREPARATION & PROTOCOL
* **MRS Broth:** Same formula as Table 1 without agar.
* **Peptone Diluent:** 0.1% peptone in water adjusted to pH 7.0 with lactic acid. Autoclave at $121^\\circ\\text{C}$ for $\\ge 15\\text{ min}$.
* **Sample Preparation:**
  * Transfer 11.0 g probiotic powder into a stomacher bag.
  * Add 99 mL sterile MRS broth.
  * Blend at 230 rpm for 30 s (*Bifidobacterium*) or 2 min (*Lactobacillus*).
  * Hold at room temperature for 30 min for rehydration, then blend again. This is $10^{-1}$ dilution.
  * Make serial dilutions in 99.0 mL Peptone diluent ($10^{-3}$, etc.) to yield **25–250 CFU/mL**.
* **Pour Plating:** Transfer 1.0 mL sample dilution in triplicate into Petri plates, pour 10–15 mL MRS agar ($45^\\circ\\text{C}$).
* **Incubation:** Under **anaerobic conditions at $38 \\pm 1^\\circ\\text{C}$ for 2–3 days**.
* Count plates containing 25–250 colonies. Report as CFU/g.`
      },
      {
        pageNum: 4,
        title: "Contaminant Microorganisms & Pathogen Limits",
        header: "USP-NF ⟨64⟩ Probiotic Tests",
        content: `### CONTAMINANTS & ACCEPTANCE CRITERIA

#### Table 3. Contaminant Microorganisms in Probiotics
| Probiotic Classification | Test | Method | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| Non-spore-forming bacteria | Non-lactic acid bacteria | ISO 13559 (IDF 153) | NMT $5 \\times 10^3\\text{ cfu/g}$ |
| Non-spore-forming bacteria | Total yeasts and molds | *⟨2021⟩* | NMT $100\\text{ cfu/g}$ |
| Spore-forming bacteria | Total yeasts and molds | *⟨2021⟩* | NMT $100\\text{ cfu/g}$ |
| Yeasts and molds | Total aerobic microbial count | *⟨2021⟩* | NMT $1 \\times 10^3\\text{ cfu/g}$ |

#### Table 4. Specified Microorganisms
* ***Escherichia coli*: Absence in 10 g** (*⟨2022⟩*)
* ***Salmonella* species: Absence in 10 g** (*⟨2022⟩*)
* Additional risk-based testing: *Listeria monocytogenes*, *S. aureus*, *P. aeruginosa*.
* For **infant use**: Absence of *Clostridium perfringens* and *Cronobacter sakazakii* must be demonstrated.`
      },
      {
        pageNum: 5,
        title: "Packaging, Storage, Labeling & Contacts",
        header: "USP-NF ⟨64⟩ Probiotic Tests",
        content: `### PACKAGING, STORAGE & LABELING
* **Packaging & Storage:** Store bulk probiotic ingredients in high-barrier foil-laminate bags at or below **$4^\\circ\\text{C}$** for long-term storage. Store dosage forms in tight containers in a cool, dry place.
* **Labeling:**
  * Must state genus, species, and **strain designation** for each strain.
  * Formulated enumeration throughout shelf life in CFU/g or CFU/serving.

---

### AUXILIARY INFORMATION
* **Contact:** Maria Monagas, Scientific Liaison
* **Expert Committee:** NBDS2020 Non-botanical Dietary Supplements
* **Current DocID:** GUID-804A3FF9-39F3-4C5D-A4B0-2A387EF95F96_3_en-US (Ref: 0olhj)`
      }
    ]
  }
];
