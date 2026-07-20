import React, { useState } from "react";
import { Calculator, HelpCircle, ArrowLeftRight, Check, Beaker, RotateCcw, ChevronDown, Plus, Trash2, Layers, Search, Sliders, Table } from "lucide-react";

interface Chemical {
  id: string;
  name: string;
  formula: string;
  density: number; // g/mL
  formulaWeight: number; // g/mol
  weightPercentage: number; // % w/w
  valence: number;
}

const CHEMICALS: Chemical[] = [
  { id: "acetic-acid", name: "Acetic Acid", formula: "CH₃CO₂H", density: 1.049, formulaWeight: 60.05, weightPercentage: 99.7, valence: 1 },
  { id: "ammonium-hydroxide", name: "Ammonium Hydroxide", formula: "NH₄OH", density: 0.90, formulaWeight: 35.05, weightPercentage: 28.0, valence: 1 },
  { id: "formic-acid", name: "Formic Acid", formula: "HCOOH", density: 1.22, formulaWeight: 46.03, weightPercentage: 88.0, valence: 1 },
  { id: "hydrochloric-acid", name: "Hydrochloric Acid", formula: "HCl", density: 1.18, formulaWeight: 36.46, weightPercentage: 37.0, valence: 1 },
  { id: "hydrofluoric-acid", name: "Hydrofluoric Acid", formula: "HF", density: 1.16, formulaWeight: 20.01, weightPercentage: 49.0, valence: 1 },
  { id: "nitric-acid", name: "Nitric Acid", formula: "HNO₃", density: 1.42, formulaWeight: 63.01, weightPercentage: 70.0, valence: 1 },
  { id: "perchloric-acid", name: "Perchloric Acid", formula: "HClO₄", density: 1.67, formulaWeight: 100.46, weightPercentage: 70.0, valence: 1 },
  { id: "phosphoric-acid", name: "Phosphoric Acid", formula: "H₃PO₄", density: 1.685, formulaWeight: 98.00, weightPercentage: 85.0, valence: 3 },
  { id: "potassium-hydroxide", name: "Potassium Hydroxide", formula: "KOH", density: 1.45, formulaWeight: 56.11, weightPercentage: 45.0, valence: 1 },
  { id: "sodium-hydroxide", name: "Sodium Hydroxide", formula: "NaOH", density: 1.52, formulaWeight: 40.00, weightPercentage: 50.0, valence: 1 },
  { id: "sulfuric-acid", name: "Sulfuric Acid", formula: "H₂SO₄", density: 1.84, formulaWeight: 98.08, weightPercentage: 96.0, valence: 2 },
];

export interface ParticleSieveRecord {
  mesh: string;
  inches: number;
  mm: number;
  microns: number;
}

export const ASTM_SIEVE_TABLE: ParticleSieveRecord[] = [
  { mesh: "1 in.", inches: 1.0000, mm: 25.400, microns: 25400 },
  { mesh: "7/8 in.", inches: 0.8750, mm: 22.600, microns: 22600 },
  { mesh: "3/4 in.", inches: 0.7500, mm: 19.000, microns: 19000 },
  { mesh: "5/8 in.", inches: 0.6250, mm: 16.000, microns: 16000 },
  { mesh: "0.530 in.", inches: 0.5300, mm: 13.500, microns: 13500 },
  { mesh: "1/2 in.", inches: 0.5000, mm: 12.700, microns: 12700 },
  { mesh: "7/16 in.", inches: 0.4380, mm: 11.200, microns: 11200 },
  { mesh: "3/8 in.", inches: 0.3750, mm: 9.510, microns: 9510 },
  { mesh: "5/16 in.", inches: 0.3120, mm: 8.000, microns: 8000 },
  { mesh: "0.265 in.", inches: 0.2650, mm: 6.730, microns: 6730 },
  { mesh: "1/4 in.", inches: 0.2500, mm: 6.350, microns: 6350 },
  { mesh: "No. 3 1/2", inches: 0.2230, mm: 5.660, microns: 5660 },
  { mesh: "No. 4", inches: 0.1870, mm: 4.760, microns: 4760 },
  { mesh: "No. 5", inches: 0.1570, mm: 4.000, microns: 4000 },
  { mesh: "No. 6", inches: 0.1320, mm: 3.360, microns: 3360 },
  { mesh: "No. 7", inches: 0.1110, mm: 2.830, microns: 2830 },
  { mesh: "No. 8", inches: 0.0937, mm: 2.380, microns: 2380 },
  { mesh: "No. 10", inches: 0.0787, mm: 2.000, microns: 2000 },
  { mesh: "No. 12", inches: 0.0661, mm: 1.680, microns: 1680 },
  { mesh: "No. 14", inches: 0.0555, mm: 1.410, microns: 1410 },
  { mesh: "No. 16", inches: 0.0469, mm: 1.190, microns: 1190 },
  { mesh: "No. 18", inches: 0.0394, mm: 1.000, microns: 1000 },
  { mesh: "No. 20", inches: 0.0331, mm: 0.841, microns: 841 },
  { mesh: "No. 25", inches: 0.0278, mm: 0.707, microns: 707 },
  { mesh: "No. 30", inches: 0.0234, mm: 0.595, microns: 595 },
  { mesh: "No. 35", inches: 0.0197, mm: 0.500, microns: 500 },
  { mesh: "No. 40", inches: 0.0165, mm: 0.420, microns: 420 },
  { mesh: "No. 45", inches: 0.0139, mm: 0.354, microns: 354 },
  { mesh: "No. 50", inches: 0.0117, mm: 0.297, microns: 297 },
  { mesh: "No. 60", inches: 0.0098, mm: 0.250, microns: 250 },
  { mesh: "No. 70", inches: 0.0083, mm: 0.210, microns: 210 },
  { mesh: "No. 80", inches: 0.0070, mm: 0.177, microns: 177 },
  { mesh: "No. 100", inches: 0.0059, mm: 0.149, microns: 149 },
  { mesh: "No. 120", inches: 0.0049, mm: 0.125, microns: 125 },
  { mesh: "No. 140", inches: 0.0041, mm: 0.105, microns: 105 },
  { mesh: "No. 170", inches: 0.0035, mm: 0.088, microns: 88 },
  { mesh: "No. 200", inches: 0.0029, mm: 0.074, microns: 74 },
  { mesh: "No. 230", inches: 0.0025, mm: 0.063, microns: 63 },
  { mesh: "No. 270", inches: 0.0021, mm: 0.053, microns: 53 },
  { mesh: "No. 325", inches: 0.0017, mm: 0.044, microns: 44 },
  { mesh: "No. 400", inches: 0.0015, mm: 0.037, microns: 37 }
];

export function findMeshRecord(input: string): ParticleSieveRecord | null {
  const clean = input.trim().toLowerCase();
  if (!clean) return null;

  // Try exact match first (e.g. "no. 200" or "1 in.")
  let match = ASTM_SIEVE_TABLE.find(r => r.mesh.toLowerCase() === clean);
  if (match) return match;

  // Try match after stripping extra descriptors
  const normalizedInput = clean
    .replace(/no\./g, "")
    .replace(/mesh/g, "")
    .replace(/in\./g, "")
    .replace(/inch(es)?/g, "")
    .trim();

  match = ASTM_SIEVE_TABLE.find(r => {
    const normMesh = r.mesh
      .toLowerCase()
      .replace(/no\./g, "")
      .replace(/mesh/g, "")
      .replace(/in\./g, "")
      .replace(/inch(es)?/g, "")
      .trim();
    return normMesh === normalizedInput;
  });
  if (match) return match;

  // Partial match
  match = ASTM_SIEVE_TABLE.find(r => r.mesh.toLowerCase().includes(clean));
  if (match) return match;

  // Parse pure number to find standard ASTM Sieve
  const num = parseInt(normalizedInput, 10);
  if (!isNaN(num)) {
    match = ASTM_SIEVE_TABLE.find(r => {
      const rNumStr = r.mesh.replace(/[^0-9]/g, "");
      return rNumStr !== "" && parseInt(rNumStr, 10) === num;
    });
    if (match) return match;
  }

  return null;
}

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<"general_molarity" | "stock_dilution" | "molarity" | "maco" | "alerts" | "ppm" | "hplc_rsd" | "particle_size">("particle_size");

  // General Molarity state
  const [genFormulaWeight, setGenFormulaWeight] = useState<string>("180.16");
  const [genVolume, setGenVolume] = useState<string>("100");
  const [genVolumeUnit, setGenVolumeUnit] = useState<"L" | "mL" | "µL">("mL");
  const [genConcentration, setGenConcentration] = useState<string>("10");
  const [genConcentrationUnit, setGenConcentrationUnit] = useState<"M" | "mM" | "µM" | "nM" | "pM" | "fM">("mM");
  const [genResult, setGenResult] = useState<{
    mass: number;
    moles: number;
  } | null>({
    mass: 0.1802,
    moles: 0.0010
  });
  const [genError, setGenError] = useState<string | null>(null);

  // Stock Dilution state
  const [stockConc, setStockConc] = useState<string>("10");
  const [stockConcUnit, setStockConcUnit] = useState<"M" | "mM" | "µM" | "nM" | "pM" | "fM">("mM");
  const [dilutionVol, setDilutionVol] = useState<string>("100");
  const [dilutionVolUnit, setDilutionVolUnit] = useState<"L" | "mL" | "µL">("mL");
  const [desiredConc, setDesiredConc] = useState<string>("1");
  const [desiredConcUnit, setDesiredConcUnit] = useState<"M" | "mM" | "µM" | "nM" | "pM" | "fM">("mM");
  const [dilutionResult, setDilutionResult] = useState<{
    stockVolume: number;
    diluentVolume: number;
    stockVolumeL: number;
    diluentVolumeL: number;
  } | null>({
    stockVolume: 10,
    diluentVolume: 90,
    stockVolumeL: 0.01,
    diluentVolumeL: 0.09
  });
  const [dilutionError, setDilutionError] = useState<string | null>(null);

  // Acid & Base Molarity state
  const [selectedChemId, setSelectedChemId] = useState<string>("acetic-acid");
  const [density, setDensity] = useState<string>("1.049");
  const [formulaWeight, setFormulaWeight] = useState<string>("60.05");
  const [weightPercentage, setWeightPercentage] = useState<string>("99.7");
  const [desiredVolume, setDesiredVolume] = useState<string>("100");
  const [desiredConcentration, setDesiredConcentration] = useState<string>("1.0");
  const [concentrationUnit, setConcentrationUnit] = useState<"Molar" | "Normal">("Molar");

  const [molarityResult, setMolarityResult] = useState<{
    stockMolarity: number;
    stockNormality: number;
    requiredStockVolume: number;
    waterToAdd: number;
  } | null>({
    stockMolarity: 17.4173,
    stockNormality: 17.4173,
    requiredStockVolume: 5.7414,
    waterToAdd: 94.2586
  });

  // MACO state
  const [macoInput, setMacoInput] = useState({
    activeA: 10, // smallest dose of Active A in mg
    batchB: 500000, // batch size of Product B in grams
    safetyFactor: 1000, // 1000 for oral, 10000 for sterile
    maxDoseA: 20 // max daily dose of Active A in mg
  });
  const [macoResult, setMacoResult] = useState<number | null>(null);

  // Alerts state
  const [alertInputs, setAlertInputs] = useState("2, 3, 1, 0, 4, 2, 5, 1, 3, 2");
  const [alertResult, setAlertResult] = useState<{
    mean: number;
    sd: number;
    alertLimit: number;
    actionLimit: number;
  } | null>(null);

  // PPM state
  const [ppmInput, setPpmInput] = useState("15");
  const [percentInput, setPercentInput] = useState("0.0015");

  // HPLC %RSD state
  const [hplcReadings, setHplcReadings] = useState<string[]>([
    "1502431",
    "1503892",
    "1499824",
    "1501115",
    "1504102"
  ]);
  const [hplcResult, setHplcResult] = useState<{
    count: number;
    mean: number;
    sd: number;
    rsd: number;
  } | null>({
    count: 5,
    mean: 1502272.8,
    sd: 1825.5089,
    rsd: 0.1215
  });
  const [hplcError, setHplcError] = useState<string | null>(null);

  // Particle Size Conversion state
  const [particleInput, setParticleInput] = useState<string>("74");
  const [particleUnit, setParticleUnit] = useState<"µm" | "mm" | "inch" | "mesh">("µm");
  const [particleResult, setParticleResult] = useState<{
    microns: number;
    mm: number;
    inch: number;
    mesh: string;
    closestSieve: {
      mesh: string;
      inches: number;
      mm: number;
      microns: number;
      diffPercent: number;
    } | null;
  } | null>({
    microns: 74,
    mm: 0.074,
    inch: 0.0029,
    mesh: "No. 200",
    closestSieve: {
      mesh: "No. 200",
      inches: 0.0029,
      mm: 0.074,
      microns: 74,
      diffPercent: 0
    }
  });
  const [particleError, setParticleError] = useState<string | null>(null);
  const [sieveSearchQuery, setSieveSearchQuery] = useState<string>("");

  const handleParticleConvert = () => {
    setParticleError(null);
    const trimmedInput = particleInput.trim();
    if (!trimmedInput) {
      setParticleError("Please enter a particle size value.");
      return;
    }

    let microns = 0;
    let matchedMeshStr = "N/A";

    if (particleUnit === "mesh") {
      const record = findMeshRecord(trimmedInput);
      if (!record) {
        setParticleError(`Could not find a standard ASTM mesh matching "${trimmedInput}". Please try a standard value like 40, 200, No. 100, or 1/2 in.`);
        return;
      }
      microns = record.microns;
      matchedMeshStr = record.mesh;
    } else {
      const val = parseFloat(trimmedInput);
      if (isNaN(val) || val <= 0) {
        setParticleError("Please enter a positive numeric value.");
        return;
      }

      if (particleUnit === "µm") {
        microns = val;
      } else if (particleUnit === "mm") {
        microns = val * 1000;
      } else if (particleUnit === "inch") {
        microns = val * 25.4 * 1000;
      }
    }

    const exact_um = microns;
    const exact_mm = microns / 1000;
    const exact_inch = microns / 25400;

    let closest: typeof ASTM_SIEVE_TABLE[0] | null = null;
    let minDiff = Infinity;
    for (const record of ASTM_SIEVE_TABLE) {
      const diff = Math.abs(record.microns - microns);
      if (diff < minDiff) {
        minDiff = diff;
        closest = record;
      }
    }

    let closestSieve = null;
    if (closest) {
      const diffPercent = (minDiff / closest.microns) * 100;
      closestSieve = {
        mesh: closest.mesh,
        inches: closest.inches,
        mm: closest.mm,
        microns: closest.microns,
        diffPercent: diffPercent
      };
      if (particleUnit === "mesh" && matchedMeshStr === "N/A") {
        matchedMeshStr = closest.mesh;
      }
    }

    setParticleResult({
      microns: exact_um,
      mm: exact_mm,
      inch: exact_inch,
      mesh: particleUnit === "mesh" ? matchedMeshStr : (closest ? closest.mesh : "N/A"),
      closestSieve
    });
  };

  const handleResetParticle = () => {
    setParticleInput("74");
    setParticleUnit("µm");
    setParticleError(null);
    setParticleResult({
      microns: 74,
      mm: 0.074,
      inch: 0.0029,
      mesh: "No. 200",
      closestSieve: {
        mesh: "No. 200",
        inches: 0.0029,
        mm: 0.074,
        microns: 74,
        diffPercent: 0
      }
    });
  };

  // General Molarity handlers
  const calculateGeneralMolarity = () => {
    setGenError(null);
    const fw = parseFloat(genFormulaWeight);
    const vol = parseFloat(genVolume);
    const conc = parseFloat(genConcentration);

    if (
      isNaN(fw) ||
      isNaN(vol) ||
      isNaN(conc) ||
      fw <= 0 ||
      vol <= 0 ||
      conc <= 0
    ) {
      setGenError("All fields must be filled with numbers greater than zero.");
      setGenResult(null);
      return;
    }

    // Convert Volume to Liters (L)
    let volL = vol;
    if (genVolumeUnit === "mL") {
      volL = vol * 1e-3;
    } else if (genVolumeUnit === "µL") {
      volL = vol * 1e-6;
    }

    // Convert Concentration to Molar (M)
    let concM = conc;
    if (genConcentrationUnit === "mM") {
      concM = conc * 1e-3;
    } else if (genConcentrationUnit === "µM") {
      concM = conc * 1e-6;
    } else if (genConcentrationUnit === "nM") {
      concM = conc * 1e-9;
    } else if (genConcentrationUnit === "pM") {
      concM = conc * 1e-12;
    } else if (genConcentrationUnit === "fM") {
      concM = conc * 1e-15;
    }

    const moles = concM * volL;
    const mass = fw * moles;

    setGenResult({
      mass,
      moles
    });
  };

  const handleResetGeneralMolarity = () => {
    setGenFormulaWeight("180.16");
    setGenVolume("100");
    setGenVolumeUnit("mL");
    setGenConcentration("10");
    setGenConcentrationUnit("mM");
    setGenResult({
      mass: 0.1802,
      moles: 0.0010
    });
    setGenError(null);
  };

  // Stock Dilution handlers
  const calculateStockDilution = () => {
    setDilutionError(null);
    const c1 = parseFloat(stockConc);
    const v2 = parseFloat(dilutionVol);
    const c2 = parseFloat(desiredConc);

    if (
      isNaN(c1) ||
      isNaN(v2) ||
      isNaN(c2) ||
      c1 <= 0 ||
      v2 <= 0 ||
      c2 <= 0
    ) {
      setDilutionError("All fields must be filled with numbers greater than zero.");
      setDilutionResult(null);
      return;
    }

    // Convert Concentration 1 to Molar (M)
    let c1_M = c1;
    if (stockConcUnit === "mM") c1_M = c1 * 1e-3;
    else if (stockConcUnit === "µM") c1_M = c1 * 1e-6;
    else if (stockConcUnit === "nM") c1_M = c1 * 1e-9;
    else if (stockConcUnit === "pM") c1_M = c1 * 1e-12;
    else if (stockConcUnit === "fM") c1_M = c1 * 1e-15;

    // Convert Concentration 2 to Molar (M)
    let c2_M = c2;
    if (desiredConcUnit === "mM") c2_M = c2 * 1e-3;
    else if (desiredConcUnit === "µM") c2_M = c2 * 1e-6;
    else if (desiredConcUnit === "nM") c2_M = c2 * 1e-9;
    else if (desiredConcUnit === "pM") c2_M = c2 * 1e-12;
    else if (desiredConcUnit === "fM") c2_M = c2 * 1e-15;

    // Check if stock concentration is less than desired concentration
    if (c1_M < c2_M) {
      setDilutionError("Stock concentration (C₁) cannot be less than desired concentration (C₂). Dilution is impossible.");
      setDilutionResult(null);
      return;
    }

    // Convert Volume 2 to Liters (L)
    let v2_L = v2;
    if (dilutionVolUnit === "mL") v2_L = v2 * 1e-3;
    else if (dilutionVolUnit === "µL") v2_L = v2 * 1e-6;

    // Calculate V1 in Liters: V1 = (C2 * V2) / C1
    const v1_L = (c2_M * v2_L) / c1_M;
    const diluent_L = v2_L - v1_L;

    // Convert V1 and diluent back to the user's selected Volume Unit for display
    let stockVolume = v1_L;
    let diluentVolume = diluent_L;
    if (dilutionVolUnit === "mL") {
      stockVolume = v1_L * 1e3;
      diluentVolume = diluent_L * 1e3;
    } else if (dilutionVolUnit === "µL") {
      stockVolume = v1_L * 1e6;
      diluentVolume = diluent_L * 1e6;
    }

    setDilutionResult({
      stockVolume,
      diluentVolume,
      stockVolumeL: v1_L,
      diluentVolumeL: diluent_L
    });
  };

  const handleResetStockDilution = () => {
    setStockConc("10");
    setStockConcUnit("mM");
    setDilutionVol("100");
    setDilutionVolUnit("mL");
    setDesiredConc("1");
    setDesiredConcUnit("mM");
    setDilutionResult({
      stockVolume: 10,
      diluentVolume: 90,
      stockVolumeL: 0.01,
      diluentVolumeL: 0.09
    });
    setDilutionError(null);
  };

  // HPLC %RSD handlers
  const calculateHplcRsd = () => {
    setHplcError(null);
    const parsedReadings = hplcReadings
      .map(r => r.trim())
      .filter(r => r !== "")
      .map(r => parseFloat(r));

    if (parsedReadings.length < 2) {
      setHplcError("At least 2 readings are required to calculate %RSD.");
      setHplcResult(null);
      return;
    }

    if (parsedReadings.length > 10) {
      setHplcError("A maximum of 10 readings is supported.");
      setHplcResult(null);
      return;
    }

    if (parsedReadings.some(isNaN)) {
      setHplcError("All readings must be valid numeric values.");
      setHplcResult(null);
      return;
    }

    if (parsedReadings.some(val => val < 0)) {
      setHplcError("Peak area readings must be non-negative numbers.");
      setHplcResult(null);
      return;
    }

    const n = parsedReadings.length;
    const sum = parsedReadings.reduce((acc, val) => acc + val, 0);
    const mean = sum / n;

    if (mean === 0) {
      setHplcError("The calculated Mean is zero, cannot divide by zero for %RSD calculation.");
      setHplcResult(null);
      return;
    }

    // Sample standard deviation (n - 1)
    const squaredDiffsSum = parsedReadings.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0);
    const sd = Math.sqrt(squaredDiffsSum / (n - 1));
    const rsd = (sd / mean) * 100;

    setHplcResult({
      count: n,
      mean,
      sd,
      rsd
    });
  };

  const handleResetHplcRsd = () => {
    setHplcReadings([
      "1502431",
      "1503892",
      "1499824",
      "1501115",
      "1504102"
    ]);
    setHplcResult({
      count: 5,
      mean: 1502272.8,
      sd: 1825.5089,
      rsd: 0.1215
    });
    setHplcError(null);
  };

  // Acid & Base Molarity handlers
  const handleChemicalChange = (chemId: string) => {
    setSelectedChemId(chemId);
    if (chemId === "custom") {
      return;
    }
    const chem = CHEMICALS.find((c) => c.id === chemId);
    if (chem) {
      setDensity(chem.density.toString());
      setFormulaWeight(chem.formulaWeight.toString());
      setWeightPercentage(chem.weightPercentage.toString());
    }
  };

  const calculateMolarity = () => {
    const d = parseFloat(density);
    const fw = parseFloat(formulaWeight);
    const wp = parseFloat(weightPercentage);
    const dv = parseFloat(desiredVolume);
    const dc = parseFloat(desiredConcentration);

    if (
      isNaN(d) ||
      isNaN(fw) ||
      isNaN(wp) ||
      isNaN(dv) ||
      isNaN(dc) ||
      d <= 0 ||
      fw <= 0 ||
      wp <= 0 ||
      dv <= 0 ||
      dc <= 0
    ) {
      setMolarityResult(null);
      return;
    }

    // Stock Molarity = (density * 10 * weightPercentage) / formulaWeight
    const stockMolarity = (d * 10 * wp) / fw;

    // Determine valence
    let valence = 1;
    if (selectedChemId !== "custom") {
      const chem = CHEMICALS.find((c) => c.id === selectedChemId);
      if (chem) {
        valence = chem.valence;
      }
    }

    const stockNormality = stockMolarity * valence;
    const targetMolar = concentrationUnit === "Molar" ? dc : dc / valence;

    // Check if target concentration exceeds stock concentration
    if (targetMolar > stockMolarity) {
      setMolarityResult({
        stockMolarity: Number(stockMolarity.toFixed(4)),
        stockNormality: Number(stockNormality.toFixed(4)),
        requiredStockVolume: -1, // Indicates error
        waterToAdd: -1
      });
      return;
    }

    const requiredStockVolume = (targetMolar * dv) / stockMolarity;
    const waterToAdd = dv - requiredStockVolume;

    setMolarityResult({
      stockMolarity: Number(stockMolarity.toFixed(4)),
      stockNormality: Number(stockNormality.toFixed(4)),
      requiredStockVolume: Number(requiredStockVolume.toFixed(4)),
      waterToAdd: Number(waterToAdd.toFixed(4))
    });
  };

  const handleResetMolarity = () => {
    setSelectedChemId("acetic-acid");
    setDensity("1.049");
    setFormulaWeight("60.05");
    setWeightPercentage("99.7");
    setDesiredVolume("100");
    setDesiredConcentration("1.0");
    setConcentrationUnit("Molar");
    setMolarityResult({
      stockMolarity: 17.4173,
      stockNormality: 17.4173,
      requiredStockVolume: 5.7414,
      waterToAdd: 94.2586
    });
  };

  // Calculate MACO
  const calculateMaco = () => {
    const { activeA, batchB, safetyFactor, maxDoseA } = macoInput;
    if (activeA > 0 && batchB > 0 && safetyFactor > 0 && maxDoseA > 0) {
      // MACO in mg = (ActiveA * BatchB_in_mg) / (SF * MaxDoseA)
      // BatchB in grams. Let's convert to mg (multiply by 1000)
      const batchBMg = batchB * 1000;
      const result = (activeA * batchBMg) / (safetyFactor * maxDoseA);
      setMacoResult(Number(result.toFixed(2))); // in mg
    } else {
      setMacoResult(null);
    }
  };

  // Calculate Alerts
  const calculateAlerts = () => {
    const nums = alertInputs
      .split(",")
      .map((x) => parseFloat(x.trim()))
      .filter((x) => !isNaN(x));

    if (nums.length < 2) {
      setAlertResult(null);
      return;
    }

    const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
    const variance = nums.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (nums.length - 1);
    const sd = Math.sqrt(variance);

    // Alert = Mean + 2*SD, Action = Mean + 3*SD
    setAlertResult({
      mean: Number(mean.toFixed(2)),
      sd: Number(sd.toFixed(3)),
      alertLimit: Math.max(0, Math.ceil(mean + 2 * sd)),
      actionLimit: Math.max(0, Math.ceil(mean + 3 * sd))
    });
  };

  // PPM Converters
  const convertPpmToPercent = (val: string) => {
    setPpmInput(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setPercentInput((num / 10000).toString());
    } else {
      setPercentInput("");
    }
  };

  const convertPercentToPpm = (val: string) => {
    setPercentInput(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setPpmInput((num * 10000).toString());
    } else {
      setPpmInput("");
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden max-w-4xl mx-auto p-6 md:p-8">
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-5 mb-6">
        <div className="p-3 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold font-sans text-slate-950 dark:text-slate-50">
            cGMP Validation & Quality Calculators
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Industry standard tools for cleaning validation limits, environmental alert triggers, and concentration metrics.
          </p>
        </div>
      </div>

      {/* Calculator Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-6 w-full">
        <button
          onClick={() => setActiveTab("particle_size")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "particle_size"
              ? "bg-red-500 text-white shadow-md shadow-red-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          Particle Size Conversion
        </button>
        <button
          onClick={() => setActiveTab("general_molarity")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "general_molarity"
              ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          General Molarity
        </button>
        <button
          onClick={() => setActiveTab("stock_dilution")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "stock_dilution"
              ? "bg-red-500 text-white shadow-md shadow-red-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          Stock Dilution
        </button>
        <button
          onClick={() => setActiveTab("molarity")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "molarity"
              ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          Acid & Base Molarity
        </button>
        <button
          onClick={() => setActiveTab("maco")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "maco"
              ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          MACO Cleaning Limit
        </button>
        <button
          onClick={() => setActiveTab("alerts")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "alerts"
              ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          Microbiology Alerts
        </button>
        <button
          onClick={() => setActiveTab("ppm")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "ppm"
              ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          PPM / % Converter
        </button>
        <button
          onClick={() => setActiveTab("hplc_rsd")}
          className={`px-2 py-2.5 text-[10px] sm:text-xs md:text-sm font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center leading-tight h-full ${
            activeTab === "hplc_rsd"
              ? "bg-red-500 text-white shadow-md shadow-red-500/20 font-extrabold"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          HPLC %RSD
        </button>
      </div>

      {/* Tab: General Molarity */}
      {activeTab === "general_molarity" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn animate-duration-300" id="general-molarity-container">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2" id="general-molarity-title">
                <Beaker className="w-5 h-5 text-red-500" />
                General Molarity
              </h3>
              <button
                id="btn-reset-general-molarity"
                onClick={handleResetGeneralMolarity}
                className="text-slate-450 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs"
                title="Reset fields"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Calculate the mass of compound needed to prepare a solution of a specified volume and concentration.
            </p>

            <div className="space-y-4 pt-1">
              {/* Formula Weight */}
              <div>
                <label htmlFor="gen-formula-weight" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  Formula Weight (g/mol)
                </label>
                <input
                  id="gen-formula-weight"
                  type="number"
                  step="any"
                  placeholder="e.g. 180.16"
                  value={genFormulaWeight}
                  onChange={(e) => setGenFormulaWeight(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* Desired Final Volume */}
              <div>
                <label htmlFor="gen-volume" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  Desired Final Volume
                </label>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <input
                    id="gen-volume"
                    type="number"
                    step="any"
                    placeholder="e.g. 100"
                    value={genVolume}
                    onChange={(e) => setGenVolume(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none font-semibold border-r border-slate-200 dark:border-slate-800"
                  />
                  <select
                    id="gen-volume-unit"
                    value={genVolumeUnit}
                    onChange={(e) => setGenVolumeUnit(e.target.value as "L" | "mL" | "µL")}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="L">L</option>
                    <option value="mL">mL</option>
                    <option value="µL">µL</option>
                  </select>
                </div>
              </div>

              {/* Desired Concentration */}
              <div>
                <label htmlFor="gen-concentration" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  Desired Concentration
                </label>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <input
                    id="gen-concentration"
                    type="number"
                    step="any"
                    placeholder="e.g. 10"
                    value={genConcentration}
                    onChange={(e) => setGenConcentration(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none font-semibold border-r border-slate-200 dark:border-slate-800"
                  />
                  <select
                    id="gen-concentration-unit"
                    value={genConcentrationUnit}
                    onChange={(e) => setGenConcentrationUnit(e.target.value as "M" | "mM" | "µM" | "nM" | "pM" | "fM")}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="M">M</option>
                    <option value="mM">mM</option>
                    <option value="µM">µM</option>
                    <option value="nM">nM</option>
                    <option value="pM">pM</option>
                    <option value="fM">fM</option>
                  </select>
                </div>
              </div>

              {/* Calculate Button */}
              <button
                id="btn-calculate-general-molarity"
                onClick={calculateGeneralMolarity}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl cursor-pointer transition-colors shadow-lg shadow-red-500/15 text-center flex items-center justify-center gap-2 mt-4"
              >
                <Calculator className="w-5 h-5" />
                Calculate
              </button>
            </div>
          </div>

          {/* Right column: outputs layout */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50" id="general-molarity-results-panel">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Calculation Outputs
              </h4>

              {genError && (
                <div id="general-molarity-error" className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl p-4 text-sm font-semibold mb-4">
                  {genError}
                </div>
              )}

              {genResult ? (
                <div className="space-y-4 animate-fadeIn" id="general-molarity-results">
                  {/* Required Mass (g) */}
                  <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-xl text-center space-y-1">
                    <span className="block text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest">
                      Required Mass
                    </span>
                    <div className="text-3xl font-black text-red-600 dark:text-red-400 font-mono" id="result-mass-g">
                      {genResult.mass.toFixed(4)} <span className="text-base font-bold">g</span>
                    </div>
                    {genResult.mass < 0.0001 && genResult.mass > 0 && (
                      <p className="text-[10px] text-slate-500 font-mono">
                        ({genResult.mass.toExponential(4)} g)
                      </p>
                    )}
                    <p className="text-[10px] text-slate-500">
                      Formula: Mass = Formula Weight × Molarity × Volume
                    </p>
                  </div>

                  {/* Required Moles (mol) */}
                  <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-xl text-center space-y-1">
                    <span className="block text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest">
                      Required Moles
                    </span>
                    <div className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono" id="result-moles-mol">
                      {genResult.moles.toFixed(4)} <span className="text-base font-bold">mol</span>
                    </div>
                    {genResult.moles < 0.0001 && genResult.moles > 0 && (
                      <p className="text-[10px] text-slate-500 font-mono">
                        ({genResult.moles.toExponential(4)} mol)
                      </p>
                    )}
                    <p className="text-[10px] text-slate-500">
                      Formula: Moles = Molarity × Volume
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-slate-400 py-12 text-sm flex flex-col items-center gap-2 text-center">
                  <HelpCircle className="w-10 h-10 opacity-30 animate-pulse" />
                  <span>Enter parameter values and click "Calculate" to view required laboratory proportions.</span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
              <h5 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Unit Conversion Guides</h5>
              <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-100 dark:border-slate-800 space-y-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                <div>• Volume: 1 L = 10³ mL = 10⁶ µL</div>
                <div>• Concentration: 1 M = 10³ mM = 10⁶ µM = 10⁹ nM = 10¹² pM = 10¹⁵ fM</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Stock Dilution */}
      {activeTab === "stock_dilution" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn animate-duration-300" id="stock-dilution-container">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2" id="stock-dilution-title">
                <ArrowLeftRight className="w-5 h-5 text-red-500" />
                Stock Solution Dilution
              </h3>
              <button
                id="btn-reset-stock-dilution"
                onClick={handleResetStockDilution}
                className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs font-semibold"
                title="Reset fields"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Calculate the precise volume of stock solution and water needed to prepare a diluted solution using the standard dilution formula: <code className="font-mono bg-slate-100 dark:bg-slate-950 px-1.5 py-0.5 rounded font-bold text-red-500">C₁V₁ = C₂V₂</code>.
            </p>

            <div className="space-y-4 pt-1">
              {/* Stock Concentration C1 */}
              <div>
                <label htmlFor="stock-concentration" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">
                  Stock Concentration (C₁)
                </label>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <input
                    id="stock-concentration"
                    type="number"
                    step="any"
                    placeholder="e.g. 10"
                    value={stockConc}
                    onChange={(e) => setStockConc(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none font-semibold border-r border-slate-200 dark:border-slate-800"
                  />
                  <select
                    id="stock-concentration-unit"
                    value={stockConcUnit}
                    onChange={(e) => setStockConcUnit(e.target.value as any)}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="M">M</option>
                    <option value="mM">mM</option>
                    <option value="µM">µM</option>
                    <option value="nM">nM</option>
                    <option value="pM">pM</option>
                    <option value="fM">fM</option>
                  </select>
                </div>
              </div>

              {/* Desired Final Volume V2 */}
              <div>
                <label htmlFor="desired-volume" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">
                  Desired Final Volume (V₂)
                </label>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <input
                    id="desired-volume"
                    type="number"
                    step="any"
                    placeholder="e.g. 100"
                    value={dilutionVol}
                    onChange={(e) => setDilutionVol(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none font-semibold border-r border-slate-200 dark:border-slate-800"
                  />
                  <select
                    id="desired-volume-unit"
                    value={dilutionVolUnit}
                    onChange={(e) => setDilutionVolUnit(e.target.value as any)}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="L">L</option>
                    <option value="mL">mL</option>
                    <option value="µL">µL</option>
                  </select>
                </div>
              </div>

              {/* Desired Concentration C2 */}
              <div>
                <label htmlFor="desired-concentration" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">
                  Desired Concentration (C₂)
                </label>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <input
                    id="desired-concentration"
                    type="number"
                    step="any"
                    placeholder="e.g. 1"
                    value={desiredConc}
                    onChange={(e) => setDesiredConc(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none font-semibold border-r border-slate-200 dark:border-slate-800"
                  />
                  <select
                    id="desired-concentration-unit"
                    value={desiredConcUnit}
                    onChange={(e) => setDesiredConcUnit(e.target.value as any)}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="M">M</option>
                    <option value="mM">mM</option>
                    <option value="µM">µM</option>
                    <option value="nM">nM</option>
                    <option value="pM">pM</option>
                    <option value="fM">fM</option>
                  </select>
                </div>
              </div>

              {/* Calculate Button */}
              <button
                id="btn-calculate-stock-dilution"
                onClick={calculateStockDilution}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl cursor-pointer transition-colors shadow-lg shadow-red-500/15 text-center flex items-center justify-center gap-2 mt-4"
              >
                <Calculator className="w-5 h-5" />
                Calculate Dilution
              </button>
            </div>
          </div>

          {/* Right column: outputs layout */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50" id="stock-dilution-results-panel">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Dilution Outputs
              </h4>

              {dilutionError && (
                <div id="stock-dilution-error" className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl p-4 text-sm font-semibold mb-4">
                  {dilutionError}
                </div>
              )}

              {dilutionResult ? (
                <div className="space-y-4 animate-fadeIn" id="stock-dilution-results">
                  {/* Required Stock Volume V1 */}
                  <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-xl text-center space-y-1">
                    <span className="block text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest">
                      Required Stock Volume (V₁)
                    </span>
                    <div className="text-3xl font-black text-red-600 dark:text-red-400 font-mono" id="result-stock-vol">
                      {dilutionResult.stockVolume.toFixed(4)} <span className="text-base font-bold">{dilutionVolUnit}</span>
                    </div>
                    {dilutionResult.stockVolumeL < 1e-3 && (
                      <p className="text-[10px] text-slate-500 font-mono">
                        ({(dilutionResult.stockVolumeL * 1e6).toFixed(4)} µL / {dilutionResult.stockVolumeL.toExponential(4)} L)
                      </p>
                    )}
                    <p className="text-[10px] text-slate-500">
                      Formula: V₁ = (C₂ × V₂) / C₁
                    </p>
                  </div>

                  {/* Required Diluent Volume */}
                  <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-xl text-center space-y-1">
                    <span className="block text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest">
                      Diluent (Water) Volume
                    </span>
                    <div className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono" id="result-diluent-vol">
                      {dilutionResult.diluentVolume.toFixed(4)} <span className="text-base font-bold">{dilutionVolUnit}</span>
                    </div>
                    {dilutionResult.diluentVolumeL < 1e-3 && (
                      <p className="text-[10px] text-slate-500 font-mono">
                        ({(dilutionResult.diluentVolumeL * 1e6).toFixed(4)} µL / {dilutionResult.diluentVolumeL.toExponential(4)} L)
                      </p>
                    )}
                    <p className="text-[10px] text-slate-500">
                      Formula: Diluent = Final Volume (V₂) − Stock Volume (V₁)
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-slate-400 py-12 text-sm flex flex-col items-center gap-2 text-center">
                  <HelpCircle className="w-10 h-10 opacity-30 animate-pulse" />
                  <span>Enter stock concentration, desired volume, and desired concentration, then click "Calculate Dilution".</span>
                </div>
              )}
            </div>

            {dilutionResult && (
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h5 className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Pipetting Protocol</h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  To prepare <strong>{dilutionVol} {dilutionVolUnit}</strong> of diluted solution at <strong>{desiredConc} {desiredConcUnit}</strong>: Combine <strong>{dilutionResult.stockVolume.toFixed(4)} {dilutionVolUnit}</strong> of your <strong>{stockConc} {stockConcUnit}</strong> stock solution with <strong>{dilutionResult.diluentVolume.toFixed(4)} {dilutionVolUnit}</strong> of purified water or buffer.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 0: Molarity */}
      {activeTab === "molarity" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Beaker className="w-5 h-5 text-emerald-500" />
                Acid & Base Molarity Calculator
              </h3>
              <button
                onClick={handleResetMolarity}
                className="text-slate-400 hover:text-emerald-500 transition-colors cursor-pointer flex items-center gap-1 text-xs"
                title="Reset fields"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Specify a pre-defined acid or base to auto-fill its stock density, formula weight, and weight percentage, or enter custom chemical specifications to prepare desired dilutions.
            </p>

            <div className="space-y-4 pt-1">
              {/* Dropdown with chemicals */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  Select Acid or Base
                </label>
                <div className="relative">
                  <select
                    value={selectedChemId}
                    onChange={(e) => handleChemicalChange(e.target.value)}
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer appearance-none"
                  >
                    {CHEMICALS.map((chem) => (
                      <option key={chem.id} value={chem.id}>
                        {chem.name} ({chem.formula})
                      </option>
                    ))}
                    <option value="custom">Custom / Other Chemical</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Display selected chemical's formula in a bright red/emerald highlight if not custom */}
              {selectedChemId !== "custom" && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">Chemical Formula:</span>
                  <span className="font-mono text-sm tracking-wider font-extrabold text-red-500 dark:text-red-400">
                    {CHEMICALS.find((c) => c.id === selectedChemId)?.formula}
                  </span>
                </div>
              )}

              {/* Auto-filled inputs grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Density (g/mL)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={density}
                    onChange={(e) => {
                      setDensity(e.target.value);
                      setSelectedChemId("custom");
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Formula Weight (g/mol)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formulaWeight}
                    onChange={(e) => {
                      setFormulaWeight(e.target.value);
                      setSelectedChemId("custom");
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Weight % (% w/w)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={weightPercentage}
                    onChange={(e) => {
                      setWeightPercentage(e.target.value);
                      setSelectedChemId("custom");
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>
              </div>

              {/* Target Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Desired Final Volume (mL)
                  </label>
                  <input
                    type="number"
                    step="any"
                    placeholder="e.g. 100"
                    value={desiredVolume}
                    onChange={(e) => setDesiredVolume(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Desired Concentration
                  </label>
                  <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 1.0"
                      value={desiredConcentration}
                      onChange={(e) => setDesiredConcentration(e.target.value)}
                      className="w-full px-3 py-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-0 font-mono font-bold border-r border-slate-200 dark:border-slate-800"
                    />
                    <select
                      value={concentrationUnit}
                      onChange={(e) => setConcentrationUnit(e.target.value as "Molar" | "Normal")}
                      className="px-3 py-2 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                    >
                      <option value="Molar">Molar (M)</option>
                      <option value="Normal">Normal (N)</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                onClick={calculateMolarity}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl cursor-pointer transition-colors shadow-lg shadow-red-500/15 text-center flex items-center justify-center gap-2 mt-4"
              >
                <Beaker className="w-5 h-5" />
                Calculate
              </button>
            </div>
          </div>

          {/* Right column: results layout */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Calculation Outputs & Reference
              </h4>
              
              {molarityResult ? (
                molarityResult.requiredStockVolume === -1 ? (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl p-4 text-sm font-semibold mb-4">
                    Error: The desired concentration ({desiredConcentration} {concentrationUnit}) exceeds the available stock concentration ({molarityResult.stockMolarity} M). Please input a lower target value.
                  </div>
                ) : (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center shadow-xs">
                        <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">Stock Molarity</span>
                        <span className="text-base sm:text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">{molarityResult.stockMolarity} M</span>
                      </div>
                      <div className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center shadow-xs">
                        <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">Stock Normality</span>
                        <span className="text-base sm:text-lg font-black font-mono text-blue-600 dark:text-blue-400">{molarityResult.stockNormality} N</span>
                      </div>
                    </div>

                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-xl text-center space-y-1">
                      <span className="block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                        Required Stock Volume
                      </span>
                      <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                        {molarityResult.requiredStockVolume} <span className="text-base font-bold">mL</span>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        Volume of stock concentrate needed
                      </p>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-xl text-center space-y-1">
                      <span className="block text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest">
                        Water to Add
                      </span>
                      <div className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono">
                        {molarityResult.waterToAdd} <span className="text-base font-bold">mL</span>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        Deionized / purified water to dilute with
                      </p>
                    </div>
                  </div>
                )
              ) : (
                <div className="text-slate-400 py-12 text-sm flex flex-col items-center gap-2 text-center">
                  <HelpCircle className="w-10 h-10 opacity-30 animate-pulse" />
                  <span>Enter complete parameter values to calculate correct laboratory proportions.</span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
              <h5 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Dilution Formulas</h5>
              <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-100 dark:border-slate-800 space-y-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                <div>• M_stock = (Density × 10 × Weight %) / Formula Weight</div>
                <div>• N_stock = M_stock × Valence (H⁺/OH⁻ equivalents)</div>
                <div>• V_stock = (C_desired × V_desired) / C_stock</div>
                <div>• V_water = V_desired - V_stock</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: MACO */}
      {activeTab === "maco" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Maximum Allowable Carryover (MACO)
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Calculates the contamination safety limit for chemical residues on Shared Equipment surfaces when transitioning from Product A to Product B.
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Smallest Daily Dose of Product A (mg)
                </label>
                <input
                  type="number"
                  value={macoInput.activeA}
                  onChange={(e) => setMacoInput({ ...macoInput, activeA: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Minimum Batch Size of Product B (kg)
                </label>
                <input
                  type="number"
                  value={macoInput.batchB}
                  onChange={(e) => setMacoInput({ ...macoInput, batchB: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Safety Factor (SF)
                </label>
                <select
                  value={macoInput.safetyFactor}
                  onChange={(e) => setMacoInput({ ...macoInput, safetyFactor: parseInt(e.target.value) || 1000 })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value={1000}>1,000 (Standard Oral Dosage Form)</option>
                  <option value={10000}>10,000 (Aseptic Injectable / Pediatric)</option>
                  <option value={100}>100 (Research / Non-clinical)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Maximum Daily Dose of Product A (mg/day)
                </label>
                <input
                  type="number"
                  value={macoInput.maxDoseA}
                  onChange={(e) => setMacoInput({ ...macoInput, maxDoseA: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                onClick={calculateMaco}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg cursor-pointer transition-colors shadow-lg shadow-emerald-500/10"
              >
                Calculate MACO Limit
              </button>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Verification Formula
              </h4>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-center mb-4 font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">
                MACO (mg) = (ActiveA × BatchB) / (SF × MaxDoseA)
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                *BatchB in kg is automatically converted to mg for calculations. Safety Factor limits residue concentrations relative to therapeutic dosage windows.
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-center">
              {macoResult !== null ? (
                <div className="space-y-2">
                  <span className="block text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Carryover Limit
                  </span>
                  <div className="text-4xl font-extrabold text-emerald-500 font-mono tracking-tight">
                    {macoResult.toLocaleString()} <span className="text-lg">mg</span>
                  </div>
                  <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-full">
                    Max residue in next batch
                  </span>
                </div>
              ) : (
                <div className="text-slate-400 py-6 text-sm flex flex-col items-center gap-2">
                  <HelpCircle className="w-8 h-8 opacity-40 animate-pulse" />
                  <span>Enter parameter values to run compliance assessment.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Alerts */}
      {activeTab === "alerts" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Statistical Microbial Alert & Action Limits
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Computes microbiological limits from background counts in sterile environments according to USP &lt;1116&gt; and ISO 14644 guidelines.
            </p>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Historical Bioburden Readings (CFUs)
                </label>
                <textarea
                  rows={3}
                  value={alertInputs}
                  onChange={(e) => setAlertInputs(e.target.value)}
                  placeholder="2, 3, 1, 0, 4, 2, 5, 1, 3, 2"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
                <span className="text-xs text-slate-400">
                  Provide comma-separated values (minimum 2 values).
                </span>
              </div>

              <button
                onClick={calculateAlerts}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg cursor-pointer transition-colors shadow-lg shadow-emerald-500/10"
              >
                Determine Limits
              </button>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Statistical Thresholds
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                - **Alert Limit (Mean + 2 SD)**: Signifies drift. Requires trending and logging.
                <br />- **Action Limit (Mean + 3 SD)**: Indicates process out-of-control. Halts operations for investigations.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              {alertResult !== null ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-lg text-center">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Mean Count</span>
                    <span className="text-xl font-bold font-mono text-slate-800 dark:text-slate-200">{alertResult.mean} CFU</span>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-lg text-center">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Std Deviation (SD)</span>
                    <span className="text-xl font-bold font-mono text-slate-800 dark:text-slate-200">±{alertResult.sd}</span>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg text-center">
                    <span className="block text-[10px] font-bold text-yellow-600 dark:text-yellow-400 uppercase">Alert Limit</span>
                    <span className="text-2xl font-bold font-mono text-yellow-600 dark:text-yellow-400">{alertResult.alertLimit} CFU</span>
                  </div>
                  <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg text-center">
                    <span className="block text-[10px] font-bold text-red-600 dark:text-red-400 uppercase">Action Limit</span>
                    <span className="text-2xl font-bold font-mono text-red-600 dark:text-red-400">{alertResult.actionLimit} CFU</span>
                  </div>
                </div>
              ) : (
                <div className="text-slate-400 py-6 text-sm flex flex-col items-center gap-2 text-center">
                  <HelpCircle className="w-8 h-8 opacity-40 animate-pulse" />
                  <span>Run statistical calculation to establish baseline environmental parameters.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: PPM Converter */}
      {activeTab === "ppm" && (
        <div className="max-w-xl mx-auto space-y-6 py-4 animate-fadeIn">
          <div className="text-center space-y-2 mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center justify-center gap-2">
              <ArrowLeftRight className="w-5 h-5 text-emerald-500" />
              PPM to Percentage Concentration Converter
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Easily convert chemical trace impurities and limits between Parts-per-Million and Percentage values.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center bg-slate-50 dark:bg-slate-800/30 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Parts-per-Million (PPM)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={ppmInput}
                  onChange={(e) => convertPpmToPercent(e.target.value)}
                  placeholder="15"
                  className="w-full pl-4 pr-16 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-lg font-bold"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">
                  PPM
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Percentage (%)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={percentInput}
                  onChange={(e) => convertPercentToPpm(e.target.value)}
                  placeholder="0.0015"
                  className="w-full pl-4 pr-16 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-lg font-bold"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">
                  %
                </span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl text-xs text-slate-500 dark:text-slate-400 flex items-start gap-3">
            <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-200">Impurity conversion factor:</span>
              <ul className="list-disc pl-4 mt-1 space-y-1">
                <li>1 % = 10,000 PPM</li>
                <li>1 PPM = 0.0001 %</li>
                <li>Example: High-purity solvents are typically rated for residue impurities under &lt; 10 PPM (0.001%).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab: HPLC %RSD */}
      {activeTab === "hplc_rsd" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn animate-duration-300" id="hplc-rsd-container">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2" id="hplc-rsd-title">
                <Calculator className="w-5 h-5 text-red-500" />
                HPLC %RSD Calculator
              </h3>
              <button
                id="btn-reset-hplc"
                onClick={handleResetHplcRsd}
                className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs font-semibold"
                title="Reset fields to baseline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Calculate the Mean, Standard Deviation (SD), and Percent Relative Standard Deviation (%RSD) for replicate injections. Enter between 2 and 10 peak area readings.
            </p>

            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Peak Area Readings ({hplcReadings.length}/10)
                </span>
                {hplcReadings.length < 10 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (hplcReadings.length < 10) {
                        setHplcReadings([...hplcReadings, ""]);
                      }
                    }}
                    className="text-xs font-bold text-red-600 hover:text-red-700 transition-colors flex items-center gap-1 cursor-pointer bg-red-50 dark:bg-red-950/30 px-2.5 py-1 rounded-lg"
                    id="btn-add-reading"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Reading
                  </button>
                )}
              </div>

              <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                {hplcReadings.map((reading, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold font-mono h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700">
                      #{index + 1}
                    </div>
                    <input
                      type="text"
                      placeholder="Enter peak area (e.g. 1502431)"
                      value={reading}
                      onChange={(e) => {
                        const newReadings = [...hplcReadings];
                        newReadings[index] = e.target.value;
                        setHplcReadings(newReadings);
                      }}
                      className="w-full h-10 px-4 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl"
                      id={`hplc-reading-input-${index}`}
                    />
                    {hplcReadings.length > 2 && (
                      <button
                        type="button"
                        onClick={() => {
                          const newReadings = hplcReadings.filter((_, idx) => idx !== index);
                          setHplcReadings(newReadings);
                        }}
                        className="p-2.5 text-slate-400 hover:text-red-500 transition-colors cursor-pointer rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Delete this reading"
                        id={`btn-delete-reading-${index}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Calculate Button */}
              <button
                id="btn-calculate-hplc"
                onClick={calculateHplcRsd}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl cursor-pointer transition-colors shadow-lg shadow-red-500/15 text-center flex items-center justify-center gap-2 mt-4"
              >
                <Calculator className="w-5 h-5" />
                Calculate %RSD
              </button>
            </div>
          </div>

          {/* Right column: outputs layout */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50" id="hplc-rsd-results-panel">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Statistical Results
              </h4>

              {hplcError && (
                <div id="hplc-error" className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl p-4 text-sm font-semibold mb-4">
                  {hplcError}
                </div>
              )}

              {hplcResult ? (
                <div className="space-y-4 animate-fadeIn" id="hplc-results">
                  {/* RSD Result Display */}
                  <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-xl text-center space-y-1">
                    <span className="block text-xs font-extrabold text-red-700 dark:text-red-400 uppercase tracking-widest">
                      Percent Relative Standard Deviation (%RSD)
                    </span>
                    <div className="text-4xl font-black text-red-600 dark:text-red-400 font-mono" id="result-hplc-rsd">
                      {hplcResult.rsd.toFixed(4)}%
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Formula: %RSD = (SD ÷ Mean) × 100
                    </p>
                  </div>

                  {/* Other statistics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl text-center">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Readings</span>
                      <span className="text-xl font-extrabold font-mono text-slate-800 dark:text-slate-200" id="result-hplc-count">
                        {hplcResult.count}
                      </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl text-center">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Mean Area</span>
                      <span className="text-sm font-extrabold font-mono text-slate-800 dark:text-slate-200 block truncate" id="result-hplc-mean" title={hplcResult.mean.toString()}>
                        {hplcResult.mean.toFixed(4)}
                      </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl text-center">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Std Dev (SD)</span>
                      <span className="text-sm font-extrabold font-mono text-slate-800 dark:text-slate-200 block truncate" id="result-hplc-sd" title={hplcResult.sd.toString()}>
                        {hplcResult.sd.toFixed(4)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-slate-400 py-12 text-sm flex flex-col items-center gap-2 text-center">
                  <HelpCircle className="w-10 h-10 opacity-30 animate-pulse" />
                  <span>Enter 2 to 10 peak area readings on the left, then click "Calculate %RSD".</span>
                </div>
              )}
            </div>

            {hplcResult && (
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h5 className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">cGMP Acceptance Criteria Note</h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  Under standard pharmacopeial guidelines (e.g., USP &lt;621&gt;), replicate injection precision limits of <code className="font-bold bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">%RSD ≤ 2.0%</code> are generally required for HPLC assay methods (n ≥ 5), and <code className="font-bold bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">%RSD ≤ 1.0%</code> for highly precise validation setups.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Particle Size Conversion */}
      {activeTab === "particle_size" && (
        <div className="space-y-8 animate-fadeIn animate-duration-300" id="particle-size-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Input Column */}
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2" id="particle-size-title">
                  <Layers className="w-5 h-5 text-red-500" />
                  Particle Size Conversion
                </h3>
                <button
                  id="btn-reset-particle"
                  onClick={handleResetParticle}
                  className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs font-semibold"
                  title="Reset fields to baseline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Convert particle diameters between micrometers (microns, µm), millimeters (mm), inches, and standard ASTM E11 Sieve Mesh ratings.
              </p>

              <div className="space-y-4 pt-1">
                {/* Particle Size Input */}
                <div>
                  <label htmlFor="particle-size-input" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">
                    Particle Size Value
                  </label>
                  <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-red-500">
                    <input
                      id="particle-size-input"
                      type="text"
                      placeholder={particleUnit === "mesh" ? "e.g. 200, No. 40, or 1/2" : "e.g. 74"}
                      value={particleInput}
                      onChange={(e) => setParticleInput(e.target.value)}
                      className="w-full h-11 px-4 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none font-semibold border-r border-slate-200 dark:border-slate-800"
                    />
                    <select
                      id="particle-unit-select"
                      value={particleUnit}
                      onChange={(e) => {
                        const nextUnit = e.target.value as any;
                        setParticleUnit(nextUnit);
                        // Provide a sensible default value for the selected unit to ease transition
                        if (nextUnit === "µm") setParticleInput("74");
                        else if (nextUnit === "mm") setParticleInput("0.074");
                        else if (nextUnit === "inch") setParticleInput("0.0029");
                        else if (nextUnit === "mesh") setParticleInput("200");
                      }}
                      className="px-4 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold focus:outline-none cursor-pointer text-xs"
                    >
                      <option value="µm">µm (Microns)</option>
                      <option value="mm">mm</option>
                      <option value="inch">inch</option>
                      <option value="mesh">mesh (ASTM)</option>
                    </select>
                  </div>
                </div>

                {/* Convert Button */}
                <button
                  id="btn-calculate-particle"
                  onClick={handleParticleConvert}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl cursor-pointer transition-all shadow-lg shadow-red-500/15 text-center flex items-center justify-center gap-2 mt-4"
                >
                  <Calculator className="w-5 h-5" />
                  Convert
                </button>
              </div>

              {/* Useful quick-select shortcuts */}
              <div className="bg-slate-50 dark:bg-slate-800/20 rounded-xl p-4 border border-slate-100 dark:border-slate-800/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Standard Benchmarks</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => {
                      setParticleInput("74");
                      setParticleUnit("µm");
                      setTimeout(handleParticleConvert, 0);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-500/50 cursor-pointer"
                  >
                    74 µm (200 mesh)
                  </button>
                  <button
                    onClick={() => {
                      setParticleInput("149");
                      setParticleUnit("µm");
                      setTimeout(handleParticleConvert, 0);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-500/50 cursor-pointer"
                  >
                    149 µm (100 mesh)
                  </button>
                  <button
                    onClick={() => {
                      setParticleInput("420");
                      setParticleUnit("µm");
                      setTimeout(handleParticleConvert, 0);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-500/50 cursor-pointer"
                  >
                    420 µm (40 mesh)
                  </button>
                  <button
                    onClick={() => {
                      setParticleInput("1.0");
                      setParticleUnit("mm");
                      setTimeout(handleParticleConvert, 0);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-500/50 cursor-pointer"
                  >
                    1.00 mm (18 mesh)
                  </button>
                  <button
                    onClick={() => {
                      setParticleInput("400");
                      setParticleUnit("mesh");
                      setTimeout(handleParticleConvert, 0);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-500/50 cursor-pointer"
                  >
                    No. 400 Mesh
                  </button>
                </div>
              </div>
            </div>

            {/* Results Column */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/50" id="particle-results-panel">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Equivalent Dimensions & Sieve Reference
                </h4>

                {particleError && (
                  <div id="particle-error" className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl p-4 text-sm font-semibold mb-4">
                    {particleError}
                  </div>
                )}

                {particleResult ? (
                  <div className="space-y-4 animate-fadeIn" id="particle-results">
                    {/* Equivalent values grid */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* Microns card */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center space-y-0.5">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Microns (µm)</span>
                        <span className="text-lg font-black font-mono text-slate-900 dark:text-slate-100 block truncate" id="result-particle-um" title={particleResult.microns.toString()}>
                          {particleResult.microns % 1 === 0 ? particleResult.microns : particleResult.microns.toFixed(4)}
                        </span>
                      </div>

                      {/* Millimeters card */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center space-y-0.5">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Millimeters (mm)</span>
                        <span className="text-lg font-black font-mono text-slate-900 dark:text-slate-100 block truncate" id="result-particle-mm" title={particleResult.mm.toString()}>
                          {particleResult.mm.toFixed(5).replace(/\.?0+$/, "") || "0"}
                        </span>
                      </div>

                      {/* Inches card */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center space-y-0.5">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Inches (in)</span>
                        <span className="text-lg font-black font-mono text-slate-900 dark:text-slate-100 block truncate" id="result-particle-inch" title={particleResult.inch.toString()}>
                          {particleResult.inch.toFixed(6).replace(/\.?0+$/, "") || "0"}
                        </span>
                      </div>

                      {/* Input Mesh Match */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center space-y-0.5">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Sieve/Mesh Rating</span>
                        <span className="text-lg font-black font-mono text-red-600 dark:text-red-400 block truncate" id="result-particle-mesh">
                          {particleResult.mesh}
                        </span>
                      </div>
                    </div>

                    {/* Closest Sieve Panel */}
                    {particleResult.closestSieve && (
                      <div className="bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 p-4.5 rounded-xl space-y-2">
                        <div className="flex items-center justify-between border-b border-red-500/10 pb-2">
                          <span className="text-[11px] font-extrabold text-red-700 dark:text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Sliders className="w-3.5 h-3.5" />
                            ASTM E11 Standard Sieve Match
                          </span>
                          {particleResult.closestSieve.diffPercent === 0 ? (
                            <span className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              Exact Match
                            </span>
                          ) : (
                            <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              Nearest Match (±{particleResult.closestSieve.diffPercent.toFixed(1)}%)
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center pt-1">
                          <div>
                            <span className="block text-[9px] font-bold text-slate-400 uppercase">Sieve</span>
                            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                              {particleResult.closestSieve.mesh}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[9px] font-bold text-slate-400 uppercase">Opening (mm)</span>
                            <span className="text-sm font-extrabold font-mono text-slate-800 dark:text-slate-200">
                              {particleResult.closestSieve.mm} mm
                            </span>
                          </div>
                          <div>
                            <span className="block text-[9px] font-bold text-slate-400 uppercase">Opening (µm)</span>
                            <span className="text-sm font-extrabold font-mono text-slate-800 dark:text-slate-200">
                              {particleResult.closestSieve.microns} µm
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-slate-400 py-12 text-sm flex flex-col items-center gap-2 text-center">
                    <HelpCircle className="w-10 h-10 opacity-30 animate-pulse" />
                    <span>Enter a particle size on the left, then click "Convert".</span>
                  </div>
                )}
              </div>

              {/* Sieve Convention Note */}
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h5 className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Sieve & Mesh Convention</h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  Large sieve openings (1 in. to 1/4 in.) are designated by sieve size corresponding to the opening in inches. Smaller sieve "mesh" sizes are designated by the number of openings per linear inch. For example, a 200-mesh sieve has 200 openings per linear inch, allowing particles smaller than 74 µm to pass.
                </p>
              </div>
            </div>
          </div>

          {/* Sieve Table Reference */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-950 shadow-sm">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Table className="w-5 h-5 text-slate-500" />
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">ASTM Sieve Designation Reference</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Complete standard table of sieve designations and nominal openings.</p>
                </div>
              </div>
              
              {/* Table Search bar */}
              <div className="relative w-full sm:w-64">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-3.5 h-3.5 text-slate-400" />
                </span>
                <input
                  type="text"
                  placeholder="Search mesh, microns, etc..."
                  value={sieveSearchQuery}
                  onChange={(e) => sieveSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-4 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto max-h-[350px] overflow-y-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                <thead className="bg-slate-50 dark:bg-slate-900 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sieve Designation</th>
                    <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Inches</th>
                    <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Millimeters</th>
                    <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Microns (µm)</th>
                    <th className="px-6 py-3 text-right text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-950 divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {ASTM_SIEVE_TABLE.filter(item => {
                    if (!sieveSearchQuery.trim()) return true;
                    const query = sieveSearchQuery.trim().toLowerCase();
                    return (
                      item.mesh.toLowerCase().includes(query) ||
                      item.microns.toString().includes(query) ||
                      item.mm.toString().includes(query) ||
                      item.inches.toString().includes(query)
                    );
                  }).map((item, index) => {
                    const isCurrentMatch = particleResult?.closestSieve?.mesh === item.mesh;
                    return (
                      <tr 
                        key={index} 
                        className={`transition-colors ${
                          isCurrentMatch 
                            ? "bg-red-50 dark:bg-red-950/20 font-bold text-red-600 dark:text-red-400" 
                            : "hover:bg-slate-50/50 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <td className="px-6 py-2.5 font-semibold">{item.mesh}</td>
                        <td className="px-6 py-2.5 font-mono">{item.inches.toFixed(4)}</td>
                        <td className="px-6 py-2.5 font-mono">{item.mm.toFixed(3)} mm</td>
                        <td className="px-6 py-2.5 font-mono">{item.microns} µm</td>
                        <td className="px-6 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setParticleInput(item.mesh.replace(/No\.\s*/i, ""));
                              setParticleUnit("mesh");
                              // Trigger state-sync and calculate
                              setTimeout(() => {
                                handleParticleConvert();
                              }, 0);
                            }}
                            className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                              isCurrentMatch
                                ? "bg-red-500 text-white"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-red-500 hover:text-white"
                            }`}
                          >
                            Load
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
