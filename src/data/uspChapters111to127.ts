import { GeneralChapter } from "./uspGeneralChapters";

export const uspChapters111to127: GeneralChapter[] = [
  {
    id: "usp-111",
    chapter: "⟨111⟩ DESIGN AND ANALYSIS OF BIOLOGICAL ASSAYS",
    scope: "Biometrical procedures for bioassays: outlier tests (Dixon's Q/G-test, Grubbs ESD test), Fieller's theorem for relative potency confidence intervals, and combination of independent assays (unweighted & weighted chi-square).",
    totalPages: 5,
    officialDate: "Official as of 01-Aug-2020",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Dixon's Outlier Test (Criterion 1)",
        header: "USP-NF ⟨111⟩ Design and Analysis of Biological Assays",
        content: `### ⟨111⟩ DESIGN AND ANALYSIS OF BIOLOGICAL ASSAYS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Aug-2020  
**DocId:** GUID-E40D050D-B163-43F4-8D82-891AF3907355_3_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98860_03_01 (Ref: h2qq0)  

---

### INTRODUCTION
Presents essential biometrical procedures for bioassays: outlier identification, confidence intervals for relative potency measurements, and combination of independent assays. For general background, see *Analysis of Biological Assays ⟨1034⟩*.

---

### REJECTION OF OUTLYING OR ABERRANT OBSERVATIONS
Arbitrary rejection is forbidden. Suspected aberrant responses may be tested against two criteria assuming approximately normal distribution.

#### Criterion 1 (Dixon's Test for $N = 3$ to $13$)
Arrange responses in increasing order: $y_1 \le y_2 \le \dots \le y_N$.
Compute relative gap $G$:

#### Table 1. Dixon's Gap Formulas
* **$N = 3 - 7$:**
  * Smallest ($y_1$): $G_1 = (y_2 - y_1) / (y_N - y_1)$
  * Largest ($y_N$): $G_1 = (y_N - y_{N-1}) / (y_N - y_1)$
* **$N = 8 - 10$:**
  * Smallest ($y_1$): $G_2 = (y_2 - y_1) / (y_{N-1} - y_1)$
  * Largest ($y_N$): $G_2 = (y_N - y_{N-1}) / (y_N - y_2)$
* **$N = 11 - 13$:**
  * Smallest ($y_1$): $G_3 = (y_3 - y_1) / (y_{N-1} - y_1)$
  * Largest ($y_N$): $G_3 = (y_N - y_{N-2}) / (y_N - y_2)$

#### Table 2. Critical Values for Outlier Test ($P = 0.01 / 0.02$)
| $N$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$G$** | 0.988 | 0.889 | 0.780 | 0.698 | 0.637 | 0.683 | 0.635 | 0.597 | 0.679 | 0.642 | 0.615 |

* If calculated $G > G_{\\text{crit}}$, the observation is an outlier. For $N > 13$, use Criterion 2.`
      },
      {
        pageNum: 2,
        title: "Grubbs' Test (Criterion 2) & Fieller's Theorem",
        header: "USP-NF ⟨111⟩ Design and Analysis of Biological Assays",
        content: `### CRITERION 2 (GRUBBS / EXTREME STUDENTIZED DEVIATE TEST)
For value $R$ furthest from mean $\\bar{R}$:
$$Z = \\frac{|R - \\bar{R}|}{S}$$
For residuals from least squares fit, $\\bar{R} = 0$, and $S = \\sqrt{\\text{Residual Mean Square}}$.
Critical threshold $C$:
$$C = \\frac{(N - 1) t_{df-1, p}}{\\sqrt{N(N - 2 + t_{df-1, p}^2)}}, \\quad p = 1 - \\frac{0.01}{2N}$$
If $|Z| > C$, $R$ is identified as an outlier at the 1% significance level.

---

### FIELLER'S THEOREM (CONFIDENCE INTERVAL OF RELATIVE POTENCY)
For log relative potency ratio $M = a/b$:
$$(M_{\\text{Low}}, M_{\\text{Up}}) = \\frac{M - \\frac{g \\cdot \\text{Cov}}{\\text{SE}_b^2} \\pm \\frac{t}{b}\\sqrt{(1-g)\\text{SE}_a^2 + M^2 \\text{SE}_b^2 - 2M\\text{Cov} + \\frac{g(\\text{Cov})^2}{\\text{SE}_b^2}}}{1 - g}$$
where:
$$g = \\frac{t^2 \\text{SE}_b^2}{b^2}$$
* If $g \\ge 1$, the denominator $b$ is not statistically different from 0, and the ratio cannot be used.
* When estimates $a$ and $b$ are uncorrelated ($\\text{Cov} = 0$):
$$(M_{\\text{Low}}, M_{\\text{Up}}) = \\frac{M \\pm \\frac{t}{b}\\sqrt{(1-g)\\text{SE}_a^2 + M^2 \\text{SE}_b^2}}{1 - g}$$`
      },
      {
        pageNum: 3,
        title: "Combination of Independent Assays (Methods 1 & 2)",
        header: "USP-NF ⟨111⟩ Design and Analysis of Biological Assays",
        content: `### COMBINATION OF INDEPENDENT ASSAYS

#### Method 1 (Unweighted Combination)
For $h$ independent assay results ($M_i$):
* **Mean:** $\\bar{M} = \\frac{1}{h} \\sum_{i=1}^h M_i$
* **Standard Deviation:** $S = \\sqrt{\\frac{1}{h-1}\\sum_{i=1}^h (M_i - \\bar{M})^2}$
* **Standard Error:** $\\text{SE} = S / \\sqrt{h}$
* **Confidence Interval:** $\\bar{M} \\pm t_{h-1, \\alpha/2} \\cdot \\text{SE}$ (width $L = 2 t \\cdot \\text{SE}$).

---

#### Method 2 (Weighted Combination & Chi-Square Homogeneity)
* Weight: $w_i = \\frac{4 t_i^2}{L_i^2}$ (where $L_i$ is interval width of $i$-th assay).
* **Weighted Mean:** $\\bar{M} = \\frac{\\sum w_i M_i}{\\sum w_i}$, with $\\text{SE} = 1 / \\sqrt{\\sum w_i}$.
* **Approximate $\\chi^2$ Test for Homogeneity:**
$$\\chi_M^2 = \\sum w_i (M_i - \\bar{M})^2 = \\sum w_i M_i^2 - w \\bar{M}^2$$

#### Table 3. Critical Values for Approximate $\\chi^2$ Test
| $h$ | 5% Critical | 20% Critical |
| :---: | :---: | :---: |
| **2** | 3.841 | 1.642 |
| **3** | 5.991 | 3.219 |
| **4** | 7.815 | 4.642 |
| **5** | 9.488 | 5.989 |
| **6** | 11.070 | 7.289 |`
      },
      {
        pageNum: 4,
        title: "Table 3 (Cont.) & Alternate Weights (Inter-assay Variance)",
        header: "USP-NF ⟨111⟩ Design and Analysis of Biological Assays",
        content: `### Table 3 (Continued). Critical Values for $\\chi^2$ Test
| $h$ | 5% Critical | 20% Critical |
| :---: | :---: | :---: |
| **7** | 12.592 | 8.558 |
| **8** | 14.067 | 9.803 |
| **9** | 15.507 | 11.030 |
| **10** | 16.919 | 12.242 |

---

### ALTERNATE WEIGHTS (WHEN HETEROGENEITY IS DETECTED)
When $\\chi_M^2$ is not well under the critical value:
* Intra-assay variance: $V_i = 1 / w_i$
* Inter-assay variance component:
$$S_B^2 = \\max\\left\\{0, \\frac{1}{h-1}\\sum_{i=1}^h (M_i - \\bar{M})^2 - \\frac{1}{h}\\sum_{i=1}^h V_i\\right\\}$$
* Adjusted weights: $w_i' = \\frac{1}{V_i + S_B^2}$
* Adjusted standard error: $\\text{SE}' = 1 / \\sqrt{\\sum w_i'}$
* Confidence interval: $\\bar{M} \\pm t \\times \\text{SE}'$ (where $t \\approx 2$).`
      },
      {
        pageNum: 5,
        title: "Key Literature & Auxiliary Information",
        header: "USP-NF ⟨111⟩ Design and Analysis of Biological Assays",
        content: `### APPENDIX—KEY LITERATURE
* Bliss CI. Analysis of biological assays in USP XV. Drug Standards 1956.
* Böhrer A. Critical values for Dixon's outlier test for sample sizes up to $n=30$. 2008.
* Cochran WG. The combination of estimates from different experiments. Biometrics 1954.
* Fieller EC. Some problems in interval estimation. JRSS B 1954.
* Iglewicz B, Hoaglin DC. How to Detect and Handle Outliers. ASQC 1993.

---

### AUXILIARY INFORMATION
* **Contact:** Ravi Dasari, Statistician
* **Expert Committee:** GCSTAT2020 General Chapters - Statistics
* **Current DocID:** GUID-E40D050D-B163-43F4-8D82-891AF3907355_3_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98860_03_01 (Ref: h2qq0)`
      }
    ]
  },
  {
    id: "usp-115",
    chapter: "⟨115⟩ DEXPANTHENOL ASSAY",
    scope: "Liquid chromatographic determination of dexpanthenol in dietary supplements and pharmaceutical oral solutions (Procedure 1) using L1 column at 210 nm.",
    totalPages: 2,
    officialDate: "Official as of 01-Dec-2017",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & HPLC Procedure 1",
        header: "USP-NF ⟨115⟩ Dexpanthenol Assay",
        content: `### ⟨115⟩ DEXPANTHENOL ASSAY

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Dec-2017  
**DocId:** GUID-A160D6F1-944D-4136-83AE-8DD835CDB2E9_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98865_01_01 (Ref: 3n6hx)  

---

### INTRODUCTION
Liquid chromatographic procedure for determination of dexpanthenol in dietary supplements or pharmaceutical oral dosage forms. Protect solutions from light using low-actinic glassware.

---

### CHROMATOGRAPHIC METHODS, PROCEDURE 1
Applicable to:
* Oil- and Water-Soluble Vitamins Oral Solution
* Oil- and Water-Soluble Vitamins with Minerals Oral Solution
* Water-Soluble Vitamins with Minerals Oral Solution

#### Solutions & Conditions
* **Mobile Phase:** 0.2 M monobasic sodium phosphate and methanol (97:3), adjusted with 1.7 M phosphoric acid to **pH $3.2 \\pm 0.1$**.
* **Standard Solution:** $80\\,\\mu\\text{g/mL}$ of USP Dexpanthenol RS in Mobile phase.
* **System Suitability Solution:** $80\\,\\mu\\text{g/mL}$ of USP Calcium Pantothenate RS in Mobile phase mixed 1:1 with Standard solution.
* **Sample Solution:** Diluted oral solution equivalent to $80\\,\\mu\\text{g/mL}$ dexpanthenol in Mobile phase.
* **Chromatographic System:**
  * Mode: LC, UV detector at **210 nm**
  * Column: $4.0\\text{ mm} \\times 10\\text{ cm}$, packing L1 (C18)
  * Flow rate: $1\\text{ mL/min}$, Injection volume: $20\\,\\mu\\text{L}$
* **System Suitability Requirements:**
  * Resolution: **NLT 1.5** between dexpanthenol and calcium pantothenate.
  * Tailing factor: **NMT 2.0** for dexpanthenol.
  * RSD: **NMT 2.0%** for Standard solution.

#### Analysis & Calculation
$$\\text{Result \\%} = \\left(\\frac{r_U}{r_S}\\right) \\times \\left(\\frac{C_S}{C_U}\\right) \\times 100$$
* $r_U$: peak response of dexpanthenol in Sample
* $r_S$: peak response in Standard
* $C_S$: concentration of USP Dexpanthenol RS (mg/mL)
* $C_U$: nominal concentration of dexpanthenol in Sample (mg/mL)`
      },
      {
        pageNum: 2,
        title: "USP Reference Standards & Auxiliary Information",
        header: "USP-NF ⟨115⟩ Dexpanthenol Assay",
        content: `### ADDITIONAL REQUIREMENTS
* **USP Reference Standards ⟨11⟩:**
  * USP Calcium Pantothenate RS
  * USP Dexpanthenol RS

---

### AUXILIARY INFORMATION
* **Topic/Question:** ⟨115⟩ Dexpanthenol Assay
* **Contact:** Natalia Davydova, Scientific Liaison
* **Expert Committee:** NBDS2020 Non-botanical Dietary Supplements
* **Current DocID:** GUID-A160D6F1-944D-4136-83AE-8DD835CDB2E9_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98865_01_01 (Ref: 3n6hx)`
      }
    ]
  },
  {
    id: "usp-121",
    chapter: "⟨121⟩ INSULIN ASSAYS",
    scope: "Biological potency and bioidentity of insulins via Rabbit Blood Sugar Method (quantitative 4-group crossover with Fieller's CI ≤0.082), In Vivo Bioidentity (≥15 Units/mg), and In Vitro Cell-Based Bioidentity (CHO INSR 1284).",
    totalPages: 7,
    officialDate: "Official as of 01-Dec-2020",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Rabbit Blood Sugar Assay Design (Table 1)",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### ⟨121⟩ INSULIN ASSAYS

**Status:** Currently Official on 17-Feb-2025  
**Official Date:** Official as of 01-Dec-2020  
**DocId:** GUID-76345062-D120-4006-B133-AB1EA5CDAB75_6_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M98870_06_01 (Ref: uvh1b)  

---

### INTRODUCTION
Provides methods to assess biological potency and bioidentity of insulin and insulin analogs:
1. **Rabbit Blood Sugar Method—Quantitative:** Assesses potency of Reference Standards, stability validation, and specific activities.
2. **In Vivo Bioidentity Test:** Required for compendial insulins.
3. **In Vitro Cell-Based Bioidentity Test:** Used for Insulin glargine and Insulin lispro using CHO INSR 1284 cells.

---

### RABBIT BLOOD SUGAR METHOD—QUANTITATIVE
* Diluent: 0.1%–0.25% cresol/phenol, 1.4%–1.8% glycerin, pH 2.5–3.5.
* Standard stock: 40 USP Units/mL; Standard 1: 1.0 Unit/mL; Standard 2: 2.0 Units/mL.
* Sample solutions: Diluted to expected 1.0 Unit/mL (Sample 1) and 2.0 Units/mL (Sample 2).
* Healthy rabbits ($\ge 1.8\\text{ kg}$), 4 groups of NLT 6 rabbits each.

#### Table 1. Twin-Crossover Injection Design
| Group | First Injection | Second Injection |
| :---: | :--- | :--- |
| **1** | Standard solution 2 (2.0 U/mL) | Sample solution 1 (1.0 U/mL) |
| **2** | Standard solution 1 (1.0 U/mL) | Sample solution 2 (2.0 U/mL) |
| **3** | Sample solution 2 (2.0 U/mL) | Standard solution 1 (1.0 U/mL) |
| **4** | Sample solution 1 (1.0 U/mL) | Standard solution 2 (2.0 U/mL) |`
      },
      {
        pageNum: 2,
        title: "Blood Sampling, Potency & Fieller's Interval (Table 2)",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### BLOOD SAMPLING & DEXTROSE DETERMINATION
* Marginal ear vein blood samples collected at **1 h $\\pm$ 5 min** and **2.5 h $\\pm$ 5 min** post-injection.
* Dextrose measured with glucose oxidase/peroxidase automated colorimetry at 600 nm.
* Response $y$ for each rabbit = sum of blood sugars for injection 1 minus sum for injection 2.

#### Table 2. Group Responses
* $T_1, T_2, T_3, T_4$ are totals of $y$ in Groups 1 to 4; $S_1, S_2, S_3, S_4$ are standard deviations.
$$T_a = -T_1 + T_2 + T_3 - T_4$$
$$T_b = T_1 + T_2 + T_3 + T_4$$
$$\\text{Log Relative Potency: } M' = 0.301 \\times \\frac{T_a}{T_b}$$
$$\\text{Potency (Units/mg)} = \\text{antilog}(\\log R + M'), \\quad R = v_s / v_u$$

---

### FIELLER'S CONFIDENCE INTERVAL LIMIT
* 95% confidence interval width $(U - L)$ must be **$\\le 0.082$** (corresponding to $\\pm 10\\%$ confidence limits at $P=0.95$). If $>0.082$, repeat assay and combine per *⟨111⟩*.`
      },
      {
        pageNum: 3,
        title: "Fieller's Ratio Formula & In Vivo Bioidentity Test",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### FIELLER'S FORMULA FOR RATIO $(L, U)$
$$(L, U) = \\frac{M' \\pm \\frac{t}{T_b}\\sqrt{(1-g)S_N^2 + (M')^2 S_D^2}}{1 - g}$$
* $g = \\frac{t^2 S_D^2}{T_b^2}$ (must be $<1$).
* $S_N = 0.301 \\sqrt{k(S_1^2 + S_2^2 + S_3^2 + S_4^2)}$
* $S_D = \\sqrt{k(S_1^2 + S_2^2 + S_3^2 + S_4^2)}$
* $f = 4(k - 1)$, where $k$ is rabbits per group.

---

### IN VIVO BIOIDENTITY TEST
* 4 groups of 2 rabbits each.
* **Acceptance Criteria:** Potency must be **NLT 15 USP Units/mg**. If $<15$, retest with 8 more rabbits; average of both must be NLT 15 Units/mg.`
      },
      {
        pageNum: 4,
        title: "In Vitro Cell-Based Bioidentity (CHO INSR 1284 Setup)",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### IN VITRO CELL-BASED BIOIDENTITY TEST (GLARGINE & LISPRO)
* **Cell Line:** CHO INSR 1284 cells (expressing human insulin receptor) cultured in Ham's F-12 + 10% FBS + 0.03% hygromycin B at $37^\\circ\\text{C}$ ($5\\%\\text{ CO}_2$).
* Seed 96-well black clear-bottom plates at $0.5 - 1 \\times 10^5\\text{ cells/mL}$ (Table 3: 20,000 cells/well for 2 days). Confluence $\ge 90\\%$.
* Starve cells in Minimal Medium for 3–5 h prior to assay.

#### Serial Dilutions
* **Insulin glargine:** 3-fold serial dilutions from $340 \\times 10^{-3}$ to $0.16 \\times 10^{-3}\\text{ Units/mL}$.
* **Insulin lispro:** Serial dilutions from $300 \\times 10^{-3}$ to $0.004 \\times 10^{-3}\\text{ Units/mL}$.`
      },
      {
        pageNum: 5,
        title: "Plate Layout (Table 4) & Immunodetection Procedure",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### ASSAY PLATE INCUBATION & IMMUNODETECTION
* Incubate cells with insulin dilutions for **20 min at $37^\\circ\\text{C}$ ($5\\%\\text{ CO}_2$)**.
* Fix with 3.7% formaldehyde in D-PBS (20 min). Permeabilize with 0.1% Triton X-100 (10 min, repeat once).
* Block with 2% BSA in D-PBS overnight at $2^\\circ - 8^\\circ\\text{C}$.
* Primary antibody: Mouse anti-phosphotyrosine (4G10) 1:2000 (2 h).
* Secondary antibody: IRDye 800CW goat-anti-mouse ($1\\,\\mu\\text{g/mL}$) + cell/DNA counterstains (Sapphire700 1:1000 and DRAQ5 $0.5\\,\\mu\\text{M}$) (1 h).
* Dual-wavelength fluorescence scanning: **800 nm (insulin receptor phosphorylation)** and **700 nm (cell number normalization)**.`
      },
      {
        pageNum: 6,
        title: "Dose-Response 4-PL Model & Calculations",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### DATA ANALYSIS & 4-PL LOGISTIC MODEL
* Signal normalized: $800\\text{ nm} / 700\\text{ nm}$ ratio minus background.
* Fit normalized responses to 4-parameter logistic (4-PL) model to determine $\\text{EC}_{50}$.

#### Relative Potency & System Suitability
$$\\text{RP} = \\frac{\\text{EC}_{50,\\text{Standard}}}{\\text{EC}_{50,\\text{Sample}}} \\times 100$$
$$M_U = \\sqrt{\\text{RP}_{U,1} \\times \\text{RP}_{U,2}} \\quad (\\text{geometric mean across 2 plates})$$
$$\\text{Potency (Units/mg)} = \\frac{C_S \\times M_U}{C_U \\times 100}$$
* **System Suitability:**
  * RSD of $\\text{EC}_{50} \\le 25\\%$ across triplicates.
  * Signal-to-noise ratio: Highest conc signal $\\ge 1.5\\times$ lowest conc signal.
  * Relative bias of each individual sample $\\le 35\\%$.
* **Acceptance Criteria:** **NLT 15 USP Insulin Units/mg** (as-is basis).`
      },
      {
        pageNum: 7,
        title: "USP Reference Standards & Auxiliary Information",
        header: "USP-NF ⟨121⟩ Insulin Assays",
        content: `### USP REFERENCE STANDARDS ⟨11⟩
* USP Dextrose RS
* USP Insulin Aspart RS
* USP Insulin Glargine RS
* USP Insulin Human RS
* USP Insulin Lispro RS
* USP Insulin Pork RS

---

### AUXILIARY INFORMATION
* **Contact:** Jennifer Tong Sun, Senior Scientist II
* **Expert Committee:** BIO2 Biologics Monographs 2 - Proteins
* **Current DocID:** GUID-76345062-D120-4006-B133-AB1EA5CDAB75_6_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M98870_06_01 (Ref: uvh1b)`
      }
    ]
  },
  {
    id: "usp-121-1",
    chapter: "⟨121.1⟩ PHYSICOCHEMICAL ANALYTICAL PROCEDURES FOR INSULINS",
    scope: "Peptide mapping of human insulin and analogues (aspart, glargine, glulisine, lispro, porcine, bovine) using S. aureus V8 endoproteinase Glu-C, and High Molecular Weight Proteins (HMWP) by SEC (L20).",
    totalPages: 4,
    officialDate: "Official as of 01-Dec-2016",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & S. aureus V8 Protease Cleavage",
        header: "USP-NF ⟨121.1⟩ Physicochemical Procedures for Insulins",
        content: `### ⟨121.1⟩ PHYSICOCHEMICAL ANALYTICAL PROCEDURES FOR INSULINS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Dec-2016  
**DocId:** GUID-89C973B6-5753-4C4C-BDA4-9DAB725A536C_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M7582_01_01 (Ref: 9mj59)  

---

### INTRODUCTION & PEPTIDE MAPPING
Provides peptide mapping and high molecular weight protein determination across human insulin, insulin analogues, and animal-derived insulins.
* Digestion uses *Staphylococcus aureus* strain V8 protease (**Endoproteinase Glu-C**). Specifically cleaves glutamyl peptide bonds at pH 7.8 (without cleaving aspartyl bonds). Proline on the carboxy side inhibits cleavage.
* Generates **4 diagnostic fragments** (Fragments I, II, III, IV).

#### Table 1. Amino Acid Differences from Insulin Human
* **Insulin aspart:** B28 Asp (instead of Pro)
* **Insulin glargine:** A21 Gly (instead of Asn), plus two Arg added to C-terminus of B chain (B31-Arg, B32-Arg)
* **Insulin glulisine:** B3 Lys, B29 Glu
* **Insulin lispro:** B28 Lys, B29 Pro (sequence inversion)
* **Insulin porcine:** B30 Ala (instead of Thr)
* **Insulin bovine:** A8 Ala, A10 Val, B30 Ala`
      },
      {
        pageNum: 2,
        title: "Digestion Protocol & Gradient HPLC (Table 3)",
        header: "USP-NF ⟨121.1⟩ Physicochemical Procedures for Insulins",
        content: `### DIGESTION PROCEDURE
* **Buffers:**
  * HEPES buffer: 2.38 g HEPES in 100 mL water, pH 7.5 with 5 M NaOH.
  * Sulfate buffer: 2.0 M ammonium sulfate and 0.5 M sulfuric acid (1:1).
* **Digestion:**
  * Sample: $2.0\\text{ mg/mL}$ insulin in 0.01 N HCl ($25\\,\\mu\\text{L}$).
  * Add $100\\,\\mu\\text{L}$ HEPES buffer and $20\\,\\mu\\text{L}$ Enzyme solution ($1\\text{ mg/mL } S. aureus\\text{ V8}$).
  * Incubate at **$25^\\circ\\text{C}$ for 6 h**. Stop with equal volume of Sulfate buffer.

#### Table 3. Peptide Mapping Mobile Phase Gradient
* Solution A: Acetonitrile : water : Sulfate buffer (100:700:200).
* Solution B: Acetonitrile : water : Sulfate buffer (400:400:200).

| Time (min) | Solution A (%) | Solution B (%) |
| :---: | :---: | :---: |
| 0 | 95 | 5 |
| 3 | 95 | 5 |
| 30 | 41 | 59 |
| 35 | 20 | 80 |
| 40 | 95 | 5 |
| 50 | 95 | 5 |`
      },
      {
        pageNum: 3,
        title: "Peptide Mapping Chromatography & HMWP Assay",
        header: "USP-NF ⟨121.1⟩ Physicochemical Procedures for Insulins",
        content: `### CHROMATOGRAPHIC SYSTEM (PEPTIDE MAPPING)
* Column: $4.6\\text{ mm} \\times 10\\text{ cm}$, $5\\,\\mu\\text{m}$ L1 (C18), $40^\\circ\\text{C}$.
* UV detection at **214 nm**, Flow rate: $1.0\\text{ mL/min}$, Injection: 50–100 $\\mu\\text{L}$.
* **System Suitability:**
  * Complete separation of digest fragments II and III.
  * Tailing factor: **NMT 1.5** for fragments II and III.
  * Sample profile corresponds to Reference Standard.

---

### LIMIT OF HIGH MOLECULAR WEIGHT PROTEINS (HMWP)
* **Principle:** Size-exclusion chromatography for insulin dimers and polymeric complexes.
* **Mobile Phase:** $1\\text{ mg/mL}$ L-arginine in water, acetonitrile, glacial acetic acid (65:20:15).
* **Column:** $7.8\\text{ mm} \\times 30\\text{ cm}$, 5- to 10-$\\mu\\text{m}$ packing **L20** (SEC).
* Flow rate: $0.5\\text{ mL/min}$, UV detection at **276 nm**, injection $100\\,\\mu\\text{L}$.
* **Retention Times:** Polymeric complexes (13–17 min), Covalent dimer ($\approx 17.5\\text{ min}$), Monomer (18–22 min).`
      },
      {
        pageNum: 4,
        title: "HMWP Calculations & Auxiliary Information",
        header: "USP-NF ⟨121.1⟩ Physicochemical Procedures for Insulins",
        content: `### HMWP SYSTEM SUITABILITY & CALCULATION
* **Peak-to-Valley Ratio:** Height of covalent dimer peak to height of valley between dimer and monomer is **NLT 2.0**.
* **Calculation:**
$$\\text{HMWP (\\%)} = \\frac{\\sum r_H}{\\sum r_H + r_M} \\times 100$$
* $\\sum r_H$: sum of responses of all peaks eluting before monomer.
* $r_M$: peak response of insulin monomer.

---

### AUXILIARY INFORMATION
* **Contact:** Jennifer Tong Sun, Senior Scientist II
* **Expert Committee:** BIO12020 Biologics Monographs 1 - Peptides
* **Current DocID:** GUID-89C973B6-5753-4C4C-BDA4-9DAB725A536C_1_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M7582_01_01 (Ref: 9mj59)`
      }
    ]
  },
  {
    id: "usp-123",
    chapter: "⟨123⟩ GLUCAGON BIOIDENTITY TESTS",
    scope: "Bioidentity testing for Glucagon for Injection via Primary Rat Hepatocyte glucose release (ex vivo, L ≤0.1938) or In Vitro Cell-Based cAMP reporter assay (AlphaScreen/luminescence, 4-PL fit, NLT 0.80 Units/mg).",
    totalPages: 7,
    officialDate: "Official as of 01-Aug-2022",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Primary Liver Cell Bioidentity",
        header: "USP-NF ⟨123⟩ Glucagon Bioidentity Tests",
        content: `### ⟨123⟩ GLUCAGON BIOIDENTITY TESTS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Aug-2022  
**DocId:** GUID-1E931FF5-3C40-47BE-9249-1653566221F5_7_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M3768_07_01 (Ref: q7v8r)  

---

### INTRODUCTION
Glucagon increases blood glucose by mobilizing liver glycogen. While chromatographic potency is on a mass basis, bioidentity is required for *Glucagon for Injection*. Two procedure options:
* **Option A:** Primary Liver Cell Bioidentity Test (glucose release from fresh rat hepatocytes ex vivo).
* **Option B:** In Vitro Cell-Based Bioidentity Test (cAMP production in glucagon receptor cell line).
Meeting either Option A or B satisfies bioidentity requirements.

---

### OPTION A: PRIMARY LIVER CELL BIOIDENTITY TEST
* Male Sprague-Dawley rats (300–400 g) administered 100 U heparin subcutaneously.
* Retrograde/portal vein perfusion in situ with oxygenated Calcium-free perfusion buffer at $25\\text{ mL/min}$ followed by Collagenase buffer ($0.02\\% - 0.05\\%$) at $37^\\circ\\text{C}$.
* Disperse hepatocytes, wash, and check viability by trypan blue exclusion: requires **$2.5 \\times 10^6$ to $3.4 \\times 10^6\\text{ viable cells/mL}$**.`
      },
      {
        pageNum: 2,
        title: "Hepatocyte Incubation & Glucose Measurement",
        header: "USP-NF ⟨123⟩ Glucagon Bioidentity Tests",
        content: `### GLUCOSE DETERMINATION PROCEDURE
* Standard preparations: 200, 100, 50, 25, and $12.5\\,\\mu\\text{U/mL}$ USP Glucagon (Human) RS in 0.5% BSA.
* Assay preparations: Diluted sample at same 5 concentrations.
* Dispense 5 mL hepatocyte suspension into conical flasks with 0.1 mL of standard or sample dilutions.
* Orbiting water bath at 125 rpm, $30^\\circ - 35^\\circ\\text{C}$ for 30 min.
* Centrifuge supernatants (13,000 rpm, 15 s) and quantify glucose (mg/L) using an automated glucose analyzer.

#### Option A Calculations & Acceptance
* Parallel-line assay comparing standard and sample curves.
* Combine minimum of 2 valid assays per *⟨111⟩*.
* 95% confidence interval width $L$ must be **$\\le 0.1938$**.
* **Acceptance Criteria:** **Not less than 0.80 USP Glucagon (Human) Units/mg**.`
      },
      {
        pageNum: 3,
        title: "In Vitro Cell-Based Bioidentity Setup (Option B)",
        header: "USP-NF ⟨123⟩ Glucagon Bioidentity Tests",
        content: `### OPTION B: IN VITRO CELL-BASED BIOIDENTITY TEST
* **Cell Line:** Glucagon receptor cell line cultured in DMEM + 10% FBS + 4 mM L-alanyl-L-glutamine + 0.5 mg/mL G418.
* Seed white 96-well plates at $4 - 5 \\times 10^4\\text{ cells/mL}$ (0.1 mL/well). Incubate overnight at $37^\\circ\\text{C}$ ($5\\%\\text{ CO}_2$).
* Wash with Medium C (Krebs salt + HSA + HEPES).
* Add anti-cAMP acceptor beads ($20\\,\\mu\\text{L}$) + $30\\,\\mu\\text{L}$ standard/sample/cAMP solutions.
* Incubate 35–60 min at $37^\\circ\\text{C}$.
* Add Donor biotin-cAMP beads ($60\\,\\mu\\text{L}$). Rotate in dark for 30 min, hold 16–30 h in dark.
* Read top luminescence (excitation 680 nm, emission 520–620 nm).`
      },
      {
        pageNum: 4,
        title: "Option B Layouts & cAMP Calibration (Tables 1–3)",
        header: "USP-NF ⟨123⟩ Glucagon Bioidentity Tests",
        content: `### Table 1. cAMP Standard Dilutions
* C1 ($25\\,\\mu\\text{M}$), C2 ($7.5\\,\\mu\\text{M}$), C3 ($2.5\\,\\mu\\text{M}$), C4 ($0.75\\,\\mu\\text{M}$), C5 (250 nM), C6 (75 nM), C7 (25 nM), C8 (7.5 nM), C9 (No cAMP).

---

### SYSTEM SUITABILITY CRITERIA (OPTION B)
* Lower asymptote of 4-PL curves must be above C3.
* $\ge 3\\text{-fold}$ signal difference between R1 (no glucagon) and R8 (max glucagon).
* NMT 4 technical outliers omitted per standard curve.
* 4-PL parallel-curve analysis: slope and parallelism must pass at 95% confidence level.
* Combine minimum of 3 valid assays per *⟨111⟩*. Confidence limits must fall within **64% and 156%**.
* **Acceptance Criteria:** **Not less than 0.80 USP Glucagon (Human) Units/mg**.`
      },
      {
        pageNum: 5,
        title: "Reagents, Solutions & Auxiliary Information",
        header: "USP-NF ⟨123⟩ Glucagon Bioidentity Tests",
        content: `### ADDITIONAL REQUIREMENTS
* **USP Reference Standards ⟨11⟩:**
  * USP Dextrose RS
  * USP Glucagon (Human) RS

---

### AUXILIARY INFORMATION
* **Contact:** Julie Zhang, Associate Science & Standards Liaison
* **Expert Committee:** BIO12020 Biologics Monographs 1 - Peptides
* **Current DocID:** GUID-1E931FF5-3C40-47BE-9249-1653566221F5_7_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M3768_07_01 (Ref: q7v8r)`
      }
    ]
  },
  {
    id: "usp-124",
    chapter: "⟨124⟩ ERYTHROPOIETIN BIOASSAYS",
    scope: "Normocythemic mouse in vivo bioassay for erythropoietin (EPO), flow cytometric reticulocyte counts with thiazole orange (620 nm), parallel-line assay, and in vitro potency transfer.",
    totalPages: 2,
    officialDate: "Official as of 01-Dec-2014",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Normocythemic Mice Assay Protocol",
        header: "USP-NF ⟨124⟩ Erythropoietin Bioassays",
        content: `### ⟨124⟩ ERYTHROPOIETIN BIOASSAYS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Dec-2014  
**DocId:** GUID-C9C15A11-EB87-41B1-BF15-111012A6AE40_1_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M3548_01_01 (Ref: z9hr4)  

---

### INTRODUCTION
Measurement of biological activity of erythropoietin (EPO) using relative potency comparison against USP Erythropoietin for Bioassays RS (calibrated against WHO International Standard).
* In vivo / in vitro potency ratio depends on terminal sialylation: highly sialylated EPO has higher in vivo half-life and activity.
* Standard can be used directly for normocythemic mouse bioassay, or to calibrate process-specific standards for in vitro transfer.

---

### NORMOCYTHEMIC MICE ASSAY
* **Solution A:** $10.75\\text{ g } \\text{Na}_2\\text{HPO}_4\\cdot 12\\text{H}_2\\text{O}$, $7.6\\text{ g NaCl}$, $10\\text{ g BSA}$ in 1000 mL water, pH $7.2$.
* **Standard Solutions:** Standard 1 ($80\\text{ IU/mL}$), Standard 2 (1:1 with Sol A, $40\\text{ IU/mL}$), Standard 3 (1:1 with Sol A, $20\\text{ IU/mL}$).
* **Sample Solutions:** Sample 1 ($80\\text{ IU/mL}$ nominal), Sample 2 ($40\\text{ IU/mL}$), Sample 3 ($20\\text{ IU/mL}$).
* **Animals:** 8-week-old B6D2F1 mice, 6 cages (min 8 mice/cage). Inject 0.5 mL subcutaneously.`
      },
      {
        pageNum: 2,
        title: "Flow Cytometry, Calculations & Acceptance Criteria",
        header: "USP-NF ⟨124⟩ Erythropoietin Bioassays",
        content: `### RETICULOCYTE COUNT BY FLOW CYTOMETRY
* 4 days post-injection, collect blood samples.
* Dilute whole blood 500-fold in buffer, then 2-fold with concentrated **thiazole orange** solution.
* Stain 3–10 min.
* Measure percentage of reticulocytes microfluorometrically on flow cytometer (biparametric histogram: cell count vs red fluorescence at **620 nm**).

---

### CALCULATIONS & ACCEPTANCE CRITERIA
* Potency calculated by standard statistical methods for parallel-line assays (*⟨1034⟩*).
* **Confidence Limits ($P = 0.95$):** **NLT 64% and NMT 156%** of estimated potency.
* **Estimated Potency:** **NLT 80% and NMT 125%** of stated potency.

---

### AUXILIARY INFORMATION
* **Contact:** Rebecca C. Potts, Associate Scientific Liaison
* **Expert Committee:** BIO2 Biologics Monographs 2 - Proteins
* **Current DocID:** GUID-C9C15A11-EB87-41B1-BF15-111012A6AE40_1_en-US (Ref: z9hr4)`
      }
    ]
  },
  {
    id: "usp-126",
    chapter: "⟨126⟩ SOMATROPIN BIOIDENTITY TEST",
    scope: "In vitro cell-based bioidentity testing of human growth hormone (somatropin) using rat Nb2-11 lymphoma cells, ATP chemiluminescence, parallel-line 4-PL fit (NLT 2 Units/mg).",
    totalPages: 3,
    officialDate: "Official as of 01-May-2023",
    pages: [
      {
        pageNum: 1,
        title: "Introduction & Nb2-11 Cell Culture Preparation",
        header: "USP-NF ⟨126⟩ Somatropin Bioidentity Test",
        content: `### ⟨126⟩ SOMATROPIN BIOIDENTITY TEST

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-May-2023  
**DocId:** GUID-EA0131B6-8C2D-4525-8FAF-70BC080E5D58_2_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M3769_02_01 (Ref: q6iln)  

---

### INTRODUCTION
Somatropin has the identical amino acid sequence to pituitary human growth hormone. Potency is determined on a mass basis by HPLC, and bioidentity is established via an in vitro rat-cell-line bioassay measuring **ATP production** as a direct indicator of cell proliferation.

---

### CELL CULTURE (Nb2-11 RAT LYMPHOMA CELLS)
* **Medium A (Growth):** Fischer's medium + 10% heat-inactivated FBS + 10% heat-inactivated horse serum + 0.075% $\\text{NaHCO}_3$ + 0.05 mM 2-mercaptoethanol.
* **Medium B (Assay):** Fischer's medium + 1% horse serum + 0.075% $\\text{NaHCO}_3$ + 0.05 mM 2-mercaptoethanol.
* Resuspend washed Nb2-11 cells in Medium B at $1 \\times 10^5\\text{ cells/mL}$.
* Dispense $50\\,\\mu\\text{L}$ cell suspension into 96-well black clear-bottom plates ($5000\\text{ cells/well}$).
* Standard & Test Solutions: Diluted to $2.0\\text{ ng/mL}$ in Medium B (diluted 1:2 on adding to wells $\\rightarrow 1.0\\text{ ng/mL}$ top concentration).`
      },
      {
        pageNum: 2,
        title: "Serial Dilution (Table 1), Chemiluminescence & Calculations",
        header: "USP-NF ⟨126⟩ Somatropin Bioidentity Test",
        content: `### Table 1. Final Assay Plate Schematic
* Column 1: Blanks (no somatropin, no cells).
* Columns 2, 5, 8: Test Solution A (two-fold serial dilutions #1–#8).
* Columns 3, 6, 9: Standard Solution (two-fold serial dilutions #1–#8).
* Columns 4, 7, 10: Test Solution B (two-fold serial dilutions #1–#8).
* Column 11: Negative Control (cells with Medium B, no somatropin).
* Column 12: Positive Control ($10\\text{ ng/mL}$ somatropin).

#### Incubation & Luminescence
* Incubate seeded plate for **$30 \\pm 2\\text{ h}$ at $37^\\circ\\text{C}$ ($5\\%\\text{ CO}_2$)**.
* Add $100\\,\\mu\\text{L}$ reconstituted luminescent ATP reagent (CellTiter-Glo).
* Shake for 15 min, hold 15 min protected from light. Read chemiluminescence.

#### Calculations & Acceptance Criteria
* Parallel-line bioassay analysis using $\\text{EC}_{50}$ values.
* Linearity, slope, and parallelism must pass at 95% level.
* Valid range: 50%–200% relative potency; confidence limit 75%–133%.
* Signal-to-noise ratio: Positive control / Negative control **$\\ge 3$**.
* **Acceptance Criteria:** **Not less than 2 USP Somatropin Units/mg** ($1\\text{ mg} \\approx 3.0\\text{ USP Units}$).`
      },
      {
        pageNum: 3,
        title: "Auxiliary Information",
        header: "USP-NF ⟨126⟩ Somatropin Bioidentity Test",
        content: `### AUXILIARY INFORMATION
* **Contact:** Rebecca C. Potts, Associate Scientific Liaison
* **Expert Committee:** BIO2 Biologics Monographs 2 - Proteins
* **Current DocID:** GUID-EA0131B6-8C2D-4525-8FAF-70BC080E5D58_2_en-US
* **DOI:** https://doi.org/10.31003/USPNF_M3769_02_01 (Ref: q6iln)`
      }
    ]
  },
  {
    id: "usp-127",
    chapter: "⟨127⟩ FLOW CYTOMETRIC ENUMERATION OF CD34+ CELLS",
    scope: "Single-platform flow cytometric ISHAGE/ISCT protocol for absolute CD34+ stem cell enumeration using CD34-PE, CD45-FITC, 7-AAD viability dye, and fluorescent counting beads.",
    totalPages: 8,
    officialDate: "Official as of 01-Jun-2017",
    pages: [
      {
        pageNum: 1,
        title: "Introduction, 5 Parameters & Counting Beads",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### ⟨127⟩ FLOW CYTOMETRIC ENUMERATION OF CD34+ CELLS

**Status:** Currently Official on 12-Feb-2025  
**Official Date:** Official as of 01-Jun-2017  
**DocId:** GUID-EB6F2E2F-AC90-4ACF-BC77-0E754B37AAD6_4_en-US  
**DOI:** https://doi.org/10.31003/USPNF_M9697_04_01 (Ref: f514b)  

---

### INTRODUCTION & PRINCIPLE
Single-platform flow cytometric enumeration of CD34+ hematopoietic stem cells (HSCs) in peripheral blood, leukapheresis products, cord blood, and bone marrow based on the **ISHAGE/ISCT protocol**.
* **5 Parameters:**
  1. Forward scatter (FSC)
  2. Side scatter (SSC)
  3. CD34 fluorescence (PE, yellow/orange 560–590 nm)
  4. CD45 fluorescence (FITC, green 510–550 nm)
  5. Viability dye (7-AAD, red >600 nm)
* **Single-Platform Enumeration:** Employs known concentration of internal fluorescent counting microspheres (beads) without wash steps.`
      },
      {
        pageNum: 2,
        title: "Sample Preparation & RBC Lysis Protocol",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### SAMPLE PREPARATION
* Reverse pipetting for accurate micro-volume transfers.
* Adjust cell concentration to $10 - 30 \\times 10^6\\text{ nucleated cells/mL}$.
* Add Anti-CD45 FITC, Anti-CD34 PE, and 7-AAD ($1\\,\\mu\\text{g/mL}$) to tube containing $100\\,\\mu\\text{L}$ cell sample.
* Incubate 20 min in dark.
* Add 2 mL ammonium chloride RBC lysis buffer ($1.5\\text{ M } \\text{NH}_4\\text{Cl}$, $0.01\\text{ M } \\text{NaHCO}_3$, $0.01\\text{ M EDTA}$). Incubate 10 min.
* Add $100\\,\\mu\\text{L}$ counting beads immediately prior to acquisition.
* Collect minimum of **75,000 CD45+ events** and **100 CD34+ cells**.`
      },
      {
        pageNum: 3,
        title: "Sequential Gating Strategy (Steps 1 to 4)",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### SEQUENTIAL BOOLEAN GATING STRATEGY (TABLE 1)

* **Step 1 (Viability Gate):**
  * Plot: SSC (linear) vs 7-AAD (log).
  * Gate **R1:** Low fluorescence (viable cells, exclude dead/dying cells and beads).
* **Step 2 (CD45 Leukocytes & Lymphocytes):**
  * Plot: SSC (linear) vs CD45 (log) on R1.
  * Gate **R2:** All CD45+ leukocytes (excludes debris/unlysed RBCs).
  * Gate **R3:** High CD45+, low SSC (lymphocytes).
* **Step 3 (CD34+ Events):**
  * Plot: SSC (linear) vs CD34 (log) on R2.
  * Gate **R4:** CD34+ events with low SSC.
* **Step 4 (Lymphocyte Blast Cluster):**
  * Plot: SSC (linear) vs FSC (linear) on R3.
  * Gate **R5:** Lymphocyte/blast light-scatter cluster.`
      },
      {
        pageNum: 4,
        title: "Sequential Gating Strategy (Steps 5 to 8)",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### SEQUENTIAL BOOLEAN GATING STRATEGY (CONTINUED)

* **Step 5 (CD45dim CD34+ HSCs):**
  * Plot: SSC (linear) vs CD45 (log) on R4.
  * Gate **R6:** Events with low-to-intermediate SSC and intermediate/dim CD45 expression.
* **Step 6 (Confirmed CD34+ HSCs):**
  * Plot: SSC vs FSC on R6, projected onto R5 gate parameters.
  * Confirmed viable CD34+ HSCs must fall within the lymph/blast scatter window.
* **Step 7 (Total Counting Beads):**
  * Plot: CD34 (log) vs CD45 (log) on all ungated events.
  * Gate **R7:** Dual high CD34+ / high CD45+ fluorescent bead population.
* **Step 8 (Singlet Beads):**
  * Plot: CD45 vs Time. Gate **R8:** Singlet beads (excluding doublets/aggregates).`
      },
      {
        pageNum: 5,
        title: "Calculation Formula & System Suitability",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### CALCULATION OF ABSOLUTE CD34+ CELLS/µL
$$\\text{Viable CD34}^+\\text{ cells/}\\mu\\text{L} = \\frac{\\text{Number of CD34}^+\\text{ cells (R5)}}{\\text{Number of counting beads (R7 or R8)}} \\times (\\text{Bead Concentration} \\times \\text{DF})$$
* $\\text{DF}$: dilution factor.

---

### SYSTEM SUITABILITY
* Evaluated using **USP CD34+ Cell Enumeration System Suitability RS**.
* Viability: $\ge 85\\%$. Cell clumps: $\le 15\\%$.
* Absolute count must fall within specified certificate range.`
      },
      {
        pageNum: 6,
        title: "Troubleshooting Guidelines (Table 2)",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### Table 2. Flow Cytometry Troubleshooting
* **Bead gate obscured by debris:** Gate beads using far-red channel (>600 nm) instead of FITC.
* **Unable to resolve CD34+ population:** Check fluorescence compensation between PE and 7-AAD. Ensure counting beads were not in the compensation tube.
* **Antibody Clone Selection:** Use Class II (e.g. QBEnd10) or Class III (e.g. 8G12, 581, Birma K3) CD34 antibody clones. Class I clones do not detect all CD34 glycoforms.`
      },
      {
        pageNum: 7,
        title: "References & Auxiliary Information",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### REFERENCES & STANDARDS
* Sutherland DR et al. Enumeration of CD34+ hematopoietic stem and progenitor cells. *Curr Protoc Cytom.* 2003.
* **USP Reference Standard:** USP CD34+ Cell Enumeration System Suitability RS.

---

### AUXILIARY INFORMATION
* **Contact:** Rebecca C. Potts, Associate Scientific Liaison
* **Expert Committee:** BIO52020 Biologics Monographs 5 - Advanced Therapies
* **Current DocID:** GUID-EB6F2E2F-AC90-4ACF-BC77-0E754B37AAD6_4_en-US (Ref: f514b)`
      },
      {
        pageNum: 8,
        title: "Revision History",
        header: "USP-NF ⟨127⟩ Flow Cytometric Enumeration of CD34+ Cells",
        content: `### DOCUMENT REVISION HISTORY
* Published in Pharmacopeial Forum Vol. 41(5).
* Previous DocIDs: GUID-EB6F2E2F-AC90-4ACF-BC77-0E754B37AAD6_1_en-US and _3_en-US.`
      }
    ]
  }
];
