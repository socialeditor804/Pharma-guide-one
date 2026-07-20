import { Department } from "../types";

export const DEPARTMENTS: Department[] = [
  {
    id: "quality-control",
    name: "Quality Control",
    shortName: "QC",
    iconName: "FlaskConical",
    color: "emerald",
    bgClass: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    description: "Chemical testing, raw material analysis, API assays, and instrumental analysis (HPLC, GC, UV)."
  },
  {
    id: "quality-assurance",
    name: "Quality Assurance",
    shortName: "QA",
    iconName: "ShieldCheck",
    color: "blue",
    bgClass: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400 border-blue-500/30",
    description: "Documentation control, deviations, CAPA, change controls, validation review, and annual product reviews."
  },
  {
    id: "microbiology",
    name: "Microbiology",
    shortName: "Micro",
    iconName: "Microscope",
    color: "fuchsia",
    bgClass: "bg-fuchsia-500/10 dark:bg-fuchsia-500/20",
    iconColor: "text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/30",
    description: "Sterility testing, bioburden monitoring, environmental monitoring, endotoxin analysis, and media fills."
  },
  {
    id: "production",
    name: "Production",
    shortName: "Prod",
    iconName: "Pill",
    color: "amber",
    bgClass: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400 border-amber-500/30",
    description: "Tablet, capsule, syrup, & injection formulation lines, granulation, compression, encapsulation, and line clearance."
  },
  {
    id: "warehouse",
    name: "Warehouse",
    shortName: "WH",
    iconName: "Warehouse",
    color: "orange",
    bgClass: "bg-orange-500/10 dark:bg-orange-500/20",
    iconColor: "text-orange-600 dark:text-orange-400 border-orange-500/30",
    description: "Good Storage Practices (GSP), inventory management, material dispensing control, dispensing logs, cold storage records, and dispatch controls."
  },
  {
    id: "sops-list",
    name: "SOPs List",
    shortName: "Manuals",
    iconName: "FileSpreadsheet",
    color: "teal",
    bgClass: "bg-teal-500/10 dark:bg-teal-500/20",
    iconColor: "text-teal-600 dark:text-teal-400 border-teal-500/30",
    description: "Comprehensive registry of Standard Operating Procedures, manuals, work instructions, and logs."
  },
  {
    id: "validation",
    name: "Validation",
    shortName: "Val",
    iconName: "CheckSquare",
    color: "sky",
    bgClass: "bg-sky-500/10 dark:bg-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400 border-sky-500/30",
    description: "Equipment qualification (DQ, IQ, OQ, PQ), process validation, cleaning validation, and software systems validation."
  },
  {
    id: "gmp-guide",
    name: "GMP Guide",
    shortName: "GMP",
    iconName: "Lock",
    color: "indigo",
    bgClass: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
    description: "Good Manufacturing Practices guidelines, regulatory alignments (WHO, US-FDA, MHRA, ICH)."
  },
  {
    id: "glp-guide",
    name: "GLP Guide",
    shortName: "GLP",
    iconName: "BookOpen",
    color: "purple",
    bgClass: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400 border-purple-500/30",
    description: "Good Laboratory Practice guidelines, non-clinical study integrity, raw data logging, and lab safety."
  },
  {
    id: "gdp-guide",
    name: "GDP Guide",
    shortName: "GDP",
    iconName: "FileCheck",
    color: "emerald",
    bgClass: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    description: "Good Documentation Practices, data integrity (ALCOA+), signature logs, and audit trail retention."
  },
  {
    id: "audits",
    name: "Audits",
    shortName: "Audits",
    iconName: "FileCheck",
    color: "violet",
    bgClass: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400 border-violet-500/30",
    description: "Internal self-inspections, vendor qualification audits, regulatory audit readiness checklists, and responses."
  },
  {
    id: "usp",
    name: "USP",
    shortName: "USP",
    iconName: "Database",
    color: "rose",
    bgClass: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400 border-rose-500/30",
    description: "United States Pharmacopeia standards, monographs, physical testing criteria, and reagents database."
  },
  {
    id: "sop-videos",
    name: "SOP Videos",
    shortName: "Videos",
    iconName: "Play",
    color: "pink",
    bgClass: "bg-pink-500/10 dark:bg-pink-500/20",
    iconColor: "text-pink-600 dark:text-pink-400 border-pink-500/30",
    description: "Visual walkthroughs of aseptic gowning, equipment operation, tablet presses, and cleanroom sanitization."
  },
  {
    id: "calculators",
    name: "Calculators",
    shortName: "Calcs",
    iconName: "Calculator",
    color: "orange",
    bgClass: "bg-orange-500/10 dark:bg-orange-500/20",
    iconColor: "text-orange-600 dark:text-orange-400 border-orange-500/30",
    description: "cGMP calculators for limits calculation, recovery rates, dilution factors, and water flow calculations."
  },
  {
    id: "ich",
    name: "ICH Guidelines",
    shortName: "ICH",
    iconName: "Globe",
    color: "blue",
    bgClass: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400 border-blue-500/30",
    description: "International Council for Harmonisation (ICH) guidelines for quality, safety, efficacy, and multidisciplinary standards."
  },
  {
    id: "who",
    name: "WHO Guidelines",
    shortName: "WHO",
    iconName: "Award",
    color: "emerald",
    bgClass: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    description: "World Health Organization standards for Good Manufacturing Practices (GMP) and global medical product regulations."
  },
  {
    id: "fda",
    name: "FDA Regulations",
    shortName: "FDA",
    iconName: "FileText",
    color: "rose",
    bgClass: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400 border-rose-500/30",
    description: "US Food and Drug Administration compliance rules, 21 CFR Part 11, Part 210, and Part 211 guidelines."
  },
  {
    id: "contact-us",
    name: "Contact Us",
    shortName: "Contact",
    iconName: "Phone",
    color: "cyan",
    bgClass: "bg-cyan-500/10 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
    description: "Regulatory liaison contact info, corporate compliance hotline, and site QA administrator directory."
  }
];
