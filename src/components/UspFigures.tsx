import React from "react";
import { ArrowDown, ArrowRight, ShieldCheck, Beaker, Filter, Layers, Clock, AlertCircle, CheckCircle2 } from "lucide-react";

interface FigureProps {
  key?: React.Key;
  figureId: "1a" | "1b" | "2" | "3";
  darkMode?: boolean;
}

export default function UspFigure({ figureId, darkMode = false }: FigureProps) {
  if (figureId === "1a") {
    return (
      <div className={`my-6 p-5 rounded-2xl border ${darkMode ? "bg-slate-900/90 border-slate-700/60" : "bg-slate-50 border-slate-200"} shadow-md select-text`}>
        <div className="flex items-center gap-2 mb-4 border-b pb-3 border-emerald-500/30">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider bg-emerald-500 text-white shadow-xs">
            Figure 1A
          </span>
          <h4 className={`text-sm sm:text-base font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
            Virus Inactivation (Inactivating Agent Added After Virus Spiking)
          </h4>
        </div>

        <p className={`text-xs mb-5 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
          Protocol when load material does not naturally contain an inactivating agent. Inactivation is initiated after virus spiking by adding the inactivating agent (e.g., S/D, low pH, pasteurization).
        </p>

        {/* Flowchart Grid */}
        <div className="flex flex-col items-center space-y-4 max-w-2xl mx-auto">
          {/* Step 1 */}
          <div className={`w-full p-3 rounded-xl border text-center font-bold text-xs flex items-center justify-between ${
            darkMode ? "bg-slate-800 border-slate-700 text-emerald-400" : "bg-white border-slate-300 text-emerald-900"
          }`}>
            <span className="flex items-center gap-2">
              <Beaker className="w-4 h-4 text-emerald-500" /> Process Intermediate (Load Material)
            </span>
            <span className="text-[10px] font-mono opacity-70">Starting Matrix</span>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Step 2: Virus Spike */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className={`p-3 rounded-xl border font-bold text-xs flex flex-col justify-between ${
              darkMode ? "bg-amber-950/40 border-amber-800/60 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-900"
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Spike with Model Virus</span>
              </div>
              <p className="text-[10px] font-normal opacity-80">e.g., MuLV, MVM, BVDV, PRV</p>
            </div>

            <div className={`p-3 rounded-xl border font-bold text-xs flex flex-col justify-between ${
              darkMode ? "bg-sky-950/40 border-sky-800/60 text-sky-300" : "bg-sky-50 border-sky-200 text-sky-900"
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Pull Spiked Load & Hold Control</span>
              </div>
              <p className="text-[10px] font-normal opacity-80">Assay starting titer & background inactivation</p>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Step 3: Add Inactivant */}
          <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-indigo-950/50 border-indigo-700/60 text-indigo-300" : "bg-indigo-50 border-indigo-200 text-indigo-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span>Initiate Inactivation: Add Inactivating Agent</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Rapid mixing of Acid, Solvent/Detergent, or Heat treatment</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Step 4: Time Course Sampling */}
          <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-purple-950/50 border-purple-700/60 text-purple-300" : "bg-purple-50 border-purple-200 text-purple-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-purple-500" />
              <span>Time-Course Sampling (t₀, t₁, t₂, ..., t_final)</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Immediately quench / neutralize each timepoint sample</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500" />

          {/* Step 5: Infectivity / qPCR Quantitation */}
          <div className={`w-full p-4 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-emerald-950/60 border-emerald-600/70 text-emerald-200" : "bg-emerald-100 border-emerald-300 text-emerald-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Titrate Samples & Construct Inactivation Kinetics Curve</span>
            </div>
            <p className="text-[11px] font-mono mt-1 text-emerald-600 dark:text-emerald-400">
              Calculate Log Reduction Factor (LRF) = Log₁₀(Initial Load Titer) - Log₁₀(Final Titer)
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (figureId === "1b") {
    return (
      <div className={`my-6 p-5 rounded-2xl border ${darkMode ? "bg-slate-900/90 border-slate-700/60" : "bg-slate-50 border-slate-200"} shadow-md select-text`}>
        <div className="flex items-center gap-2 mb-4 border-b pb-3 border-emerald-500/30">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider bg-emerald-500 text-white shadow-xs">
            Figure 1B
          </span>
          <h4 className={`text-sm sm:text-base font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
            Virus Inactivation (Load Contains Inactivating Agent Before Virus Spike)
          </h4>
        </div>

        <p className={`text-xs mb-5 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
          Protocol when process intermediate already contains inactivating conditions (e.g. Protein A column eluate at low pH). Virus addition initiates inactivation immediately.
        </p>

        <div className="flex flex-col items-center space-y-4 max-w-2xl mx-auto">
          {/* Parallel Inputs */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className={`p-3 rounded-xl border text-center font-bold text-xs ${
              darkMode ? "bg-indigo-950/50 border-indigo-800/60 text-indigo-300" : "bg-indigo-50 border-indigo-200 text-indigo-900"
            }`}>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Beaker className="w-4 h-4 text-indigo-500" />
                <span>Process Intermediate</span>
              </div>
              <p className="text-[10px] font-normal opacity-80">Already contains inactivating agent (e.g., pH 3.5)</p>
            </div>

            <div className={`p-3 rounded-xl border text-center font-bold text-xs ${
              darkMode ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-white border-slate-300 text-slate-700"
            }`}>
              <div className="flex items-center justify-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-sky-500" />
                <span>Media / Buffer Control</span>
              </div>
              <p className="text-[10px] font-normal opacity-80">Neutral diluent for Hold Control starting titer</p>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Virus Spike */}
          <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-amber-950/50 border-amber-800/60 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <span>Add Virus Spike (Starts Inactivation)</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Calculate starting load titer from certified stock & spike ratio</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Timepoints */}
          <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-purple-950/50 border-purple-700/60 text-purple-300" : "bg-purple-50 border-purple-200 text-purple-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-purple-500" />
              <span>Pull Kinetic Samples (t₀, t₁, t₂, ..., t_final)</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Quench/neutralize immediately to prevent over-inactivation</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500" />

          {/* Final Assay */}
          <div className={`w-full p-4 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-emerald-950/60 border-emerald-600/70 text-emerald-200" : "bg-emerald-100 border-emerald-300 text-emerald-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Infectivity Assay & Rapid Inactivation Analysis</span>
            </div>
            <p className="text-[11px] font-mono mt-1 text-emerald-600 dark:text-emerald-400">
              Demonstrates rapid kinetic loss of infectious viral particles
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (figureId === "2") {
    return (
      <div className={`my-6 p-5 rounded-2xl border ${darkMode ? "bg-slate-900/90 border-slate-700/60" : "bg-slate-50 border-slate-200"} shadow-md select-text`}>
        <div className="flex items-center gap-2 mb-4 border-b pb-3 border-emerald-500/30">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider bg-emerald-500 text-white shadow-xs">
            Figure 2
          </span>
          <h4 className={`text-sm sm:text-base font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
            Clearance of Virus by Filtration Methods (Nanofiltration)
          </h4>
        </div>

        <p className={`text-xs mb-5 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
          Protocol for size-exclusion virus removal filtration. Demonstrates physical retention of enveloped and non-enveloped viruses across 15nm–35nm membranes.
        </p>

        <div className="flex flex-col items-center space-y-4 max-w-2xl mx-auto">
          {/* Step 1 */}
          <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-slate-800 border-slate-700 text-emerald-400" : "bg-white border-slate-300 text-emerald-900"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Beaker className="w-4 h-4 text-emerald-500" />
              <span>Process Intermediate & Prefiltration (0.22 µm / 0.45 µm)</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Removes large trace precipitates before viral spiking</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Step 2: Virus Spike & Controls */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className={`p-3 rounded-xl border font-bold text-xs ${
              darkMode ? "bg-amber-950/40 border-amber-800/60 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-900"
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Spike with Virus (e.g., MVM, MuLV)</span>
              </div>
              <p className="text-[10px] font-normal opacity-80">Sample spiked load immediately for starting titer</p>
            </div>

            <div className={`p-3 rounded-xl border font-bold text-xs ${
              darkMode ? "bg-sky-950/40 border-sky-800/60 text-sky-300" : "bg-sky-50 border-sky-200 text-sky-900"
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Hold Control & Freeze/Thaw Control</span>
              </div>
              <p className="text-[10px] font-normal opacity-80">Assay background loss during processing</p>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Step 3: Virus Filter */}
          <div className={`w-full p-4 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-cyan-950/60 border-cyan-700/60 text-cyan-200" : "bg-cyan-50 border-cyan-300 text-cyan-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Filter className="w-5 h-5 text-cyan-500" />
              <span className="text-sm">Virus-Removal Filtration Step (Nanofilter)</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Size-exclusion retention across virus membrane (e.g. Planova 20N/35N)</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

          {/* Step 4: Permeate Pool */}
          <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-purple-950/50 border-purple-700/60 text-purple-300" : "bg-purple-50 border-purple-200 text-purple-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Beaker className="w-4 h-4 text-purple-500" />
              <span>Collect Filtered Product Pool (Filtrate Permeate)</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Optional intermediate volume sampling throughout run</p>
          </div>

          <ArrowDown className="w-5 h-5 text-emerald-500" />

          {/* Step 5: VRF Result */}
          <div className={`w-full p-4 rounded-xl border text-center font-bold text-xs ${
            darkMode ? "bg-emerald-950/60 border-emerald-600/70 text-emerald-200" : "bg-emerald-100 border-emerald-300 text-emerald-950"
          }`}>
            <div className="flex items-center justify-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Assay Load vs Filtrate & Calculate Reduction Factor</span>
            </div>
            <p className="text-[11px] font-mono mt-1 text-emerald-600 dark:text-emerald-400">
              Target Effective Clearance: LRF ≥ 4.0 Log₁₀ Virus Removal
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Figure 3
  return (
    <div className={`my-6 p-5 rounded-2xl border ${darkMode ? "bg-slate-900/90 border-slate-700/60" : "bg-slate-50 border-slate-200"} shadow-md select-text`}>
      <div className="flex items-center gap-2 mb-4 border-b pb-3 border-emerald-500/30">
        <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider bg-emerald-500 text-white shadow-xs">
          Figure 3
        </span>
        <h4 className={`text-sm sm:text-base font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
          Clearance of Virus by Column Chromatography System
        </h4>
      </div>

      <p className={`text-xs mb-5 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
        Protocol for column chromatography separation (Protein A, AEX, CEX, HIC). Evaluates virus partitioning into flow-through, product pool, and column strip/carryover.
      </p>

      <div className="flex flex-col items-center space-y-4 max-w-2xl mx-auto">
        {/* Step 1 */}
        <div className={`w-full p-3.5 rounded-xl border text-center font-bold text-xs ${
          darkMode ? "bg-slate-800 border-slate-700 text-emerald-400" : "bg-white border-slate-300 text-emerald-900"
        }`}>
          <div className="flex items-center justify-center gap-2 mb-1">
            <Beaker className="w-4 h-4 text-emerald-500" />
            <span>Equilibrated Column Load Intermediate</span>
          </div>
          <p className="text-[10px] font-normal opacity-80">Representative protein solution under target bed height & flow rate</p>
        </div>

        <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

        {/* Step 2: Virus Spike & Controls */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`p-3 rounded-xl border font-bold text-xs ${
            darkMode ? "bg-amber-950/40 border-amber-800/60 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-900"
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Spike with Virus Preparation</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Sample spiked load (Optional 0.22/0.45 µm prefiltration)</p>
          </div>

          <div className={`p-3 rounded-xl border font-bold text-xs ${
            darkMode ? "bg-sky-950/40 border-sky-800/60 text-sky-300" : "bg-sky-50 border-sky-200 text-sky-900"
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0" />
              <span>Hold & Freeze-Thaw Controls</span>
            </div>
            <p className="text-[10px] font-normal opacity-80">Assess matrix stability & F/T sample integrity</p>
          </div>
        </div>

        <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

        {/* Step 3: Column Unit */}
        <div className={`w-full p-4 rounded-xl border text-center font-bold text-xs ${
          darkMode ? "bg-indigo-950/60 border-indigo-700/60 text-indigo-200" : "bg-indigo-50 border-indigo-300 text-indigo-950"
        }`}>
          <div className="flex items-center justify-center gap-2 mb-1">
            <Layers className="w-5 h-5 text-indigo-500" />
            <span className="text-sm">Chromatography Column Processing</span>
          </div>
          <p className="text-[10px] font-normal opacity-80">Scalable resin operation (Protein A, AEX, CEX, or HIC)</p>
        </div>

        <ArrowDown className="w-5 h-5 text-emerald-500 animate-pulse" />

        {/* Step 4: Fraction Collection */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10px] font-bold">
          <div className={`p-2.5 rounded-lg border ${darkMode ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-white border-slate-200 text-slate-800"}`}>
            <span>Flow-Through & Wash</span>
          </div>
          <div className={`p-2.5 rounded-lg border ${darkMode ? "bg-emerald-950/60 border-emerald-700 text-emerald-300" : "bg-emerald-50 border-emerald-300 text-emerald-900"}`}>
            <span>Main Product Peak</span>
          </div>
          <div className={`p-2.5 rounded-lg border ${darkMode ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-white border-slate-200 text-slate-800"}`}>
            <span>Pre- & Post-Peaks</span>
          </div>
          <div className={`p-2.5 rounded-lg border ${darkMode ? "bg-rose-950/40 border-rose-800 text-rose-300" : "bg-rose-50 border-rose-200 text-rose-900"}`}>
            <span>Column Strip / Carryover</span>
          </div>
        </div>

        <ArrowDown className="w-5 h-5 text-emerald-500" />

        {/* Step 5: Final VRF */}
        <div className={`w-full p-4 rounded-xl border text-center font-bold text-xs ${
          darkMode ? "bg-emerald-950/60 border-emerald-600/70 text-emerald-200" : "bg-emerald-100 border-emerald-300 text-emerald-950"
        }`}>
          <div className="flex items-center justify-center gap-2 mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Assay All Fractions & Determine Partitioning & VRF</span>
          </div>
          <p className="text-[11px] font-mono mt-1 text-emerald-600 dark:text-emerald-400">
            Assesses resin lifetime carryover & step reduction capability
          </p>
        </div>
      </div>
    </div>
  );
}
