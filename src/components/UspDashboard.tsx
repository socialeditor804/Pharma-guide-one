import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { 
  Search, 
  FileText, 
  Database, 
  BookOpen, 
  FlaskConical, 
  HelpCircle, 
  CheckCircle2, 
  Info, 
  List, 
  ChevronRight, 
  Filter, 
  Layers,
  ZoomIn,
  ZoomOut,
  Printer,
  ChevronLeft,
  Menu,
  Download,
  BookOpenText,
  FileDown,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { solutionsData } from "../data/uspSolutions";
import { generalChaptersList, GeneralChapter } from "../data/uspGeneralChapters";
import { SopDocument } from "../types";
import { sortChapters } from "../utils/sorting";
import PdfCanvasViewer from "./PdfCanvasViewer";
import UspFigure from "./UspFigures";

interface UspDashboardProps {
  darkMode: boolean;
  sops?: SopDocument[];
  onLoadChunkedPdf?: (sopId: string) => Promise<void>;
}

type UspSubTab = "monograph" | "general-chapter" | "column-db" | "reagents" | "usp-nf";

export default function UspDashboard({ darkMode, sops = [], onLoadChunkedPdf }: UspDashboardProps) {
  // Helper to remove unwanted prefixes from titles (USP:, USP , SOP-DOC:, etc.)
  const cleanTitle = (raw: string) => (raw || "").replace(/^(USP|SOP-DOC|Usp)[:\s]\s*/i, "").trim();

  // Strictly display only the official built-in integrated general chapters!
  const allGeneralChapters = sortChapters([...generalChaptersList], (c) => c.chapter);

  const [activeSubTab, setActiveSubTab] = useState<UspSubTab>("monograph");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSolCategory, setActiveSolCategory] = useState<"Volumetric solutions" | "Test Solutions" | "Buffers" | "Indicators">("Volumetric solutions");
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownSearch, setDropdownSearch] = useState("");

  // General Chapters PDF Reader States
  const [selectedChapterId, setSelectedChapterId] = useState<string>("usp-791");
  const [chapterDropdownOpen, setChapterDropdownOpen] = useState(false);
  const [chapterDropdownSearch, setChapterDropdownSearch] = useState("");
  const [pdfZoom, setPdfZoom] = useState<number>(100);
  const [pdfActivePage, setPdfActivePage] = useState<number>(1);
  const [pdfSearchQuery, setPdfSearchQuery] = useState<string>("");
  const [pdfSidebarOpen, setPdfSidebarOpen] = useState<boolean>(() => {
    return typeof window !== "undefined" ? window.innerWidth >= 1024 : false;
  });
  const [pdfReaderOpen, setPdfReaderOpen] = useState<boolean>(false);

  // PDF Blob URL for native iframe PDF viewing of dynamic chapters
  const [pdfFileUrl, setPdfFileUrl] = useState<string>("");
  const [isLoadingPdfChunks, setIsLoadingPdfChunks] = useState<boolean>(false);

  const activeChapter = allGeneralChapters.find(c => c.id === selectedChapterId) || allGeneralChapters[0];

  // Fetch chunks on demand when reader is open and selectedChapterId is a chunked document
  useEffect(() => {
    if (pdfReaderOpen && selectedChapterId) {
      const sop = sops.find((s) => s.id === selectedChapterId);
      if (sop && (sop as any).isChunkedPdf && !sop.pdfBase64 && onLoadChunkedPdf) {
        setIsLoadingPdfChunks(true);
        onLoadChunkedPdf(selectedChapterId).finally(() => {
          setIsLoadingPdfChunks(false);
        });
      }
    }
  }, [pdfReaderOpen, selectedChapterId, sops, onLoadChunkedPdf]);

  useEffect(() => {
    if (!pdfReaderOpen || !activeChapter || !(activeChapter as any).pdfBase64) {
      setPdfFileUrl("");
      return;
    }
    try {
      const base64Data = (activeChapter as any).pdfBase64;
      const sliceSize = 1024;
      const byteCharacters = atob(base64Data.split(',')[1] || base64Data);
      const byteArrays = [];

      for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
        const slice = byteCharacters.slice(offset, offset + sliceSize);
        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
          byteNumbers[i] = slice.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
      }

      const blob = new Blob(byteArrays, { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setPdfFileUrl(url);

      return () => {
        URL.revokeObjectURL(url);
      };
    } catch (err) {
      console.error("Error creating Object URL for chapter PDF:", err);
    }
  }, [pdfReaderOpen, selectedChapterId, (activeChapter as any)?.pdfBase64]);

  // Prevent background scrolling on mobile/desktop when PDF Reader is open
  useEffect(() => {
    if (pdfReaderOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [pdfReaderOpen]);

  // Sub-tabs list
  const subTabs = [
    { id: "monograph" as UspSubTab, label: "Monographs", icon: FileText, desc: "Compendial specs & assays" },
    { id: "general-chapter" as UspSubTab, label: "General Chapters", icon: BookOpen, desc: "Testing protocols & criteria" },
    { id: "column-db" as UspSubTab, label: "Column Database", icon: Database, desc: "USP L-code column listings" },
    { id: "reagents" as UspSubTab, label: "Solutions", icon: FlaskConical, desc: "Preparations & standards" },
    { id: "usp-nf" as UspSubTab, label: "USP-NF Guidelines", icon: Layers, desc: "Regulatory updates & notices" }
  ];

  // 1. Monographs Data
  const monographsData: {
    name: string;
    code: string;
    assay: string;
    mobilePhase: string;
    column: string;
    flowRate: string;
    injectionVol: string;
    pH: string;
    tolerance: string;
    impurities: string;
    diluent: string;
    detection: string;
    pdfBase64?: string;
    isChunkedPdf?: boolean;
    id?: string;
  }[] = [];

  // Map dynamically uploaded USP monographs from Firestore
  const dynamicMonographs = sops
    .filter((sop) => sop.departmentId === "usp" && (sop as any).uspType === "monograph")
    .map((sop) => {
      return {
        name: cleanTitle(sop.title),
        code: (sop as any).monographCode || "USP-MONO",
        assay: (sop as any).monographAssay || "N/A",
        mobilePhase: (sop as any).monographMobilePhase || "N/A",
        column: (sop as any).monographColumn || "N/A",
        flowRate: (sop as any).monographFlowRate || "N/A",
        injectionVol: (sop as any).monographInjectionVol || "N/A",
        pH: (sop as any).monographPh || "N/A",
        tolerance: (sop as any).monographTolerance || "N/A",
        impurities: (sop as any).monographImpurities || "N/A",
        diluent: (sop as any).monographDiluent || "N/A",
        detection: (sop as any).monographDetection || "N/A",
        isChunkedPdf: (sop as any).isChunkedPdf,
        pdfBase64: sop.pdfBase64,
        id: sop.id || `mono-${sop.title}`
      };
    });

  // Combine static monographs with dynamic ones with strict deduplication
  const uniqueMonographsMap = new Map<string, any>();
  for (const m of [...monographsData, ...dynamicMonographs]) {
    const key = m.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!uniqueMonographsMap.has(key) || (!uniqueMonographsMap.get(key)?.pdfBase64 && m.pdfBase64)) {
      uniqueMonographsMap.set(key, m);
    }
  }
  const allMonographs = sortChapters(Array.from(uniqueMonographsMap.values()), (m: any) => m.name);

  // 2. USP General Chapters
  const generalChaptersData: {
    chapter: string;
    scope: string;
    apparatuses: string;
    suitability: string;
    acceptance: string;
    procedures: string;
  }[] = [];

  // 3. Column Database (USP L-codes)
  const columnData: {
    code: string;
    description: string;
    commercialBrand: string;
    bestFor: string;
  }[] = [];

  // 5. USP NF General Notices
  const uspNfNotices: {
    section: string;
    title: string;
    summary: string;
    impact: string;
  }[] = [];

  // Highlights search term
  const highlightMatches = (text: string, search: string) => {
    if (!search.trim()) return text;
    const escaped = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => 
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={i} className="bg-amber-300 dark:bg-amber-500/80 text-black dark:text-white font-extrabold rounded px-0.5 shadow-xs select-all">
              {part}
            </mark>
          ) : part
        )}
      </>
    );
  };

  // Clean raw LaTeX markers so text renders beautifully without math syntax noise
  const cleanLatexText = (str: string) => {
    return str
      .replace(/\\le/g, "≤")
      .replace(/\\ge/g, "≥")
      .replace(/\\pm/g, "±")
      .replace(/\\times/g, "×")
      .replace(/\\mu/g, "μ")
      .replace(/\\alpha/g, "α")
      .replace(/\\beta/g, "β")
      .replace(/\\gamma/g, "γ")
      .replace(/\\delta/g, "δ")
      .replace(/\\pi/g, "π")
      .replace(/\\sigma/g, "σ")
      .replace(/\\rho/g, "ρ")
      .replace(/\\text\{\s*nm\s*\}/g, " nm")
      .replace(/\\text\{\s*v\/v\s*\}/g, " v/v")
      .replace(/\\text\{\s*h\s*\}/g, " h")
      .replace(/\\text\{\s*min\s*\}/g, " min")
      .replace(/\\text\{\s*([^\}]+)\s*\}/g, "$1")
      .replace(/\$([^\$]+)\$/g, "$1")
      .replace(/a_H\+/g, "a_H⁺")
      .replace(/H3O\+/g, "H₃O⁺")
      .replace(/H\+/g, "H⁺")
      .replace(/\^\{?\\circ\}?C/g, "°C");
  };

  // Format bold (**), italic (*), code (`), and search highlight
  const formatFormattedText = (text: string, search: string) => {
    const cleaned = cleanLatexText(text);
    const parts = cleaned.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return (
      <>
        {parts.map((part, idx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            const inner = part.slice(2, -2);
            return (
              <strong key={idx} className={`font-black ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
                {highlightMatches(inner, search)}
              </strong>
            );
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            const inner = part.slice(1, -1);
            return (
              <em key={idx} className="italic text-emerald-600 dark:text-emerald-400 font-semibold">
                {highlightMatches(inner, search)}
              </em>
            );
          }
          if (part.startsWith("`") && part.endsWith("`")) {
            const inner = part.slice(1, -1);
            return (
              <code key={idx} className="font-mono bg-slate-500/10 px-1 py-0.5 rounded text-[0.9em] text-emerald-500 font-bold">
                {highlightMatches(inner, search)}
              </code>
            );
          }
          return <React.Fragment key={idx}>{highlightMatches(part, search)}</React.Fragment>;
        })}
      </>
    );
  };

  // Parse page lines into readable layout nodes
  const renderPageContent = (rawText: string) => {
    const lines = rawText.split("\n");
    const renderedElements: React.ReactNode[] = [];
    let inTable = false;
    let tableRows: string[][] = [];

    const flushTable = (tableIdx: number) => {
      if (tableRows.length === 0) return;
      const headers = tableRows[0];
      const body = tableRows.slice(1).filter(row => !row.every(cell => cell.trim().startsWith("---") || cell.trim() === ""));

      renderedElements.push(
        <div key={`table-${tableIdx}`} className="my-4 overflow-x-auto border rounded-xl shadow-xs">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className={darkMode ? "bg-slate-800/80 text-emerald-400 border-b border-slate-700" : "bg-emerald-50 text-emerald-900 border-b border-emerald-200"}>
                {headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-black uppercase text-[11px] border-r last:border-r-0 border-slate-300 dark:border-slate-700">
                    {formatFormattedText(h.trim(), pdfSearchQuery)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? (darkMode ? "bg-slate-900/40" : "bg-white") : (darkMode ? "bg-slate-900/80" : "bg-slate-50/80")}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 border-r last:border-r-0 border-b border-slate-200 dark:border-slate-800 text-[11px] leading-relaxed">
                      {formatFormattedText(cell.trim(), pdfSearchQuery)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = [];
      inTable = false;
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      // Check for markdown table lines
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        inTable = true;
        const cells = trimmed.slice(1, -1).split("|");
        tableRows.push(cells);
        return;
      } else if (inTable) {
        flushTable(index);
      }

      if (trimmed === "") {
        renderedElements.push(<div key={`space-${index}`} className="h-2.5" />);
        return;
      }

      // Explicit figure tags or title lines
      if (trimmed === "[FIGURE_1A]" || trimmed.startsWith("Figure 1A.")) {
        renderedElements.push(<UspFigure key={`fig1a-${index}`} figureId="1a" darkMode={darkMode} />);
        if (trimmed === "[FIGURE_1A]") return;
      }

      if (trimmed === "[FIGURE_1B]" || trimmed.startsWith("Figure 1B.")) {
        renderedElements.push(<UspFigure key={`fig1b-${index}`} figureId="1b" darkMode={darkMode} />);
        if (trimmed === "[FIGURE_1B]") return;
      }

      if (trimmed === "[FIGURE_2]" || trimmed.startsWith("Figure 2.")) {
        renderedElements.push(<UspFigure key={`fig2-${index}`} figureId="2" darkMode={darkMode} />);
        if (trimmed === "[FIGURE_2]") return;
      }

      if (trimmed === "[FIGURE_3]" || trimmed.startsWith("Figure 3.")) {
        renderedElements.push(<UspFigure key={`fig3-${index}`} figureId="3" darkMode={darkMode} />);
        if (trimmed === "[FIGURE_3]") return;
      }

      // Formula / Green Highlighted Callout Box
      if (trimmed.startsWith("[GREEN_BOX]") && trimmed.endsWith("[/GREEN_BOX]")) {
        const innerText = trimmed.replace("[GREEN_BOX]", "").replace("[/GREEN_BOX]", "");
        renderedElements.push(
          <div key={`gbox-${index}`} className="my-4 p-4 rounded-xl border-2 border-emerald-500 bg-emerald-500/10 dark:bg-emerald-950/40 shadow-xs">
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-emerald-950 dark:text-emerald-200">
              {formatFormattedText(innerText, pdfSearchQuery)}
            </p>
          </div>
        );
        return;
      }

      // Header 2
      if (trimmed.startsWith("## ")) {
        renderedElements.push(
          <h2 key={`h2-${index}`} className={`font-black uppercase tracking-tight border-b-2 pb-1.5 mb-2 mt-5 ${
            darkMode ? "text-emerald-400 border-emerald-500/40" : "text-slate-900 border-emerald-600"
          }`} style={{ fontSize: "1.35em" }}>
            {formatFormattedText(trimmed.substring(3), pdfSearchQuery)}
          </h2>
        );
        return;
      }

      // Header 3
      if (trimmed.startsWith("### ")) {
        renderedElements.push(
          <h3 key={`h3-${index}`} className={`font-black uppercase tracking-tight border-b pb-1 mb-2 mt-4 ${
            darkMode ? "text-emerald-400 border-slate-800" : "text-black border-slate-200"
          }`} style={{ fontSize: "1.2em" }}>
            {formatFormattedText(trimmed.substring(4), pdfSearchQuery)}
          </h3>
        );
        return;
      }

      // Header 4
      if (trimmed.startsWith("#### ")) {
        renderedElements.push(
          <h4 key={`h4-${index}`} className={`font-black uppercase tracking-wider mt-3 mb-1.5 ${
            darkMode ? "text-slate-200" : "text-black"
          }`} style={{ fontSize: "1.05em" }}>
            {formatFormattedText(trimmed.substring(5), pdfSearchQuery)}
          </h4>
        );
        return;
      }

      // Callout box
      if (trimmed.startsWith("> ")) {
        renderedElements.push(
          <div key={`callout-${index}`} className="p-4 rounded-lg border-l-4 my-3 leading-relaxed space-y-1 bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300" style={{ fontSize: "0.85em" }}>
            <strong className="block font-black uppercase text-[10px] tracking-wider text-amber-600 dark:text-amber-400">USP COMPENDIAL DIRECTIVE / ALERT:</strong>
            <p className="italic">
              {formatFormattedText(trimmed.substring(2), pdfSearchQuery)}
            </p>
          </div>
        );
        return;
      }

      // Bullet list items
      if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        renderedElements.push(
          <div key={`li-${index}`} className="flex items-start gap-2.5 pl-3 leading-relaxed mt-1.5" style={{ fontSize: "0.85em" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
            <div className={`${darkMode ? "text-slate-300" : "text-slate-900 font-normal"}`}>
              {formatFormattedText(trimmed.substring(2), pdfSearchQuery)}
            </div>
          </div>
        );
        return;
      }

      // Numbered list items
      const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (numMatch) {
        renderedElements.push(
          <div key={`num-${index}`} className="flex items-start gap-2 pl-3 leading-relaxed mt-1.5" style={{ fontSize: "0.85em" }}>
            <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 shrink-0 text-[11px]">{numMatch[1]}.</span>
            <div className={`${darkMode ? "text-slate-300" : "text-slate-900 font-normal"}`}>
              {formatFormattedText(numMatch[2], pdfSearchQuery)}
            </div>
          </div>
        );
        return;
      }

      // Regular Paragraph
      renderedElements.push(
        <p key={`p-${index}`} className={`leading-relaxed text-justify mt-1.5 ${
          darkMode ? "text-slate-300" : "text-slate-900 font-normal"
        }`} style={{ fontSize: "0.85em" }}>
          {formatFormattedText(trimmed, pdfSearchQuery)}
        </p>
      );
    });

    if (inTable) {
      flushTable(lines.length);
    }

    return renderedElements;
  };

  // Filtering based on active sub tab and search query
  const getFilteredContent = () => {
    const q = searchQuery.toLowerCase().trim();
    if (activeSubTab === "monograph") {
      return allMonographs.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.code.toLowerCase().includes(q) || 
        item.assay.toLowerCase().includes(q) || 
        item.column.toLowerCase().includes(q)
      );
    } else if (activeSubTab === "general-chapter") {
      return allGeneralChapters.filter(item => 
        item.chapter.toLowerCase().includes(q) || 
        item.scope.toLowerCase().includes(q) ||
        item.pages.some(p => p.content.toLowerCase().includes(q) || p.title.toLowerCase().includes(q))
      );
    } else if (activeSubTab === "column-db") {
      return columnData.filter(item => 
        item.code.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q) || 
        item.commercialBrand.toLowerCase().includes(q)
      );
    } else if (activeSubTab === "reagents") {
      let list = solutionsData.filter(item => item.category === activeSolCategory);
      if (q !== "") {
        if (q.length === 1) {
          list = list.filter(item => {
            const cleanName = item.name.replace(/^[0-9\.\s]+N?\s+/, "").toLowerCase();
            return cleanName.startsWith(q) || item.name.toLowerCase().startsWith(q);
          });
        } else {
          list = list.filter(item => 
            item.name.toLowerCase().includes(q) || 
            item.purpose.toLowerCase().includes(q) || 
            item.preparation.toLowerCase().includes(q) ||
            item.formula.toLowerCase().includes(q)
          );
        }
      }
      return list;
    } else {
      return uspNfNotices.filter(item => 
        item.section.toLowerCase().includes(q) || 
        item.title.toLowerCase().includes(q) || 
        item.summary.toLowerCase().includes(q)
      );
    }
  };

  const filteredItems = getFilteredContent();

  return (
    <div className="space-y-6">
      
      {/* 5 Sub-Buttons Row (Strict user requirement) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-3">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSubTab(tab.id);
                setSearchQuery("");
              }}
              className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-20 md:h-24 ${
                isActive 
                  ? "bg-emerald-500/10 border-emerald-500 text-emerald-500 shadow-sm"
                  : darkMode 
                    ? "bg-[#091122]/50 hover:bg-[#0d1830] border-slate-800 text-slate-400 hover:text-slate-200" 
                    : "bg-white hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 shadow-2xs"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <Icon className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? "text-emerald-500 animate-pulse" : "text-slate-500"}`} />
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                )}
              </div>
              <div>
                <span className="block font-extrabold text-[11px] md:text-xs tracking-tight line-clamp-1">{tab.label}</span>
                <span className="block text-[8px] md:text-[10px] text-slate-500 font-medium line-clamp-1 mt-0.5">{tab.desc}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic Search Bar inside Sub Portal */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          placeholder={`Search ${subTabs.find(t => t.id === activeSubTab)?.label}...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-9 pr-8 py-2 rounded-lg border text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent transition-all ${
            darkMode ? "border-slate-800 bg-[#070e1b]/95 text-slate-200" : "border-slate-200 bg-white text-slate-800"
          }`}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white cursor-pointer"
          >
            <span className="text-[10px]">Clear</span>
          </button>
        )}
      </div>

      {/* Database Container */}
      <div className={`border rounded-2xl p-5 md:p-6 ${
        darkMode ? "bg-[#091122]/50 border-slate-800/80" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/20">
          <div className="flex items-center gap-2">
            <Filter className="w-4.5 h-4.5 text-emerald-500" />
            <h3 className={`text-sm font-bold ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
              {subTabs.find(t => t.id === activeSubTab)?.label} database
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-800/20 px-2 py-0.5 rounded">
            {filteredItems.length} record{filteredItems.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Dynamic renders based on Active Sub Tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* NO RECORDS FOUND */}
            {filteredItems.length === 0 && (
              <div className="py-12 text-center text-slate-500 space-y-2">
                <HelpCircle className="w-8 h-8 mx-auto opacity-30 animate-bounce" />
                <p className="text-xs font-bold">No results match your search term.</p>
                <p className="text-[10px] text-slate-600">Double check spelling or try other parameters.</p>
              </div>
            )}

            {/* TAB 1: MONOGRAPHS */}
            {activeSubTab === "monograph" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(filteredItems as typeof allMonographs).map((mono) => (
                  <div
                    key={mono.code}
                    className={`border rounded-xl p-4 md:p-5 flex flex-col justify-between transition-all ${
                      darkMode ? "bg-[#060c18] hover:bg-[#091122] border-slate-800/80" : "bg-slate-50/50 hover:bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[9px] font-mono font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
                          {mono.code}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold">
                          Assay: {mono.assay}
                        </span>
                      </div>
                      <h4 className={`text-sm font-extrabold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{mono.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                        <strong>Spec Limit:</strong> {mono.tolerance}
                      </p>

                      {/* Chromatography Settings Block */}
                      <div className="mt-3 p-3 rounded-lg bg-slate-500/5 space-y-1.5 text-[10px] font-medium text-slate-400">
                        {mono.column !== "N/A" && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-slate-500">HPLC Column:</span>
                              <span className="text-slate-300 text-right max-w-[70%] truncate font-mono" title={mono.column}>{mono.column}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Mobile Phase:</span>
                              <span className="text-slate-300 text-right max-w-[70%] truncate font-mono" title={mono.mobilePhase}>{mono.mobilePhase}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Flow Rate & Inj:</span>
                              <span className="text-slate-300 font-mono">{mono.flowRate} / {mono.injectionVol}</span>
                            </div>
                          </>
                        )}
                        {mono.pH !== "N/A" && (
                          <div className="flex justify-between">
                            <span className="text-slate-500">pH Limit:</span>
                            <span className="text-slate-300 font-mono">{mono.pH}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-slate-500">Detection Method:</span>
                          <span className="text-slate-300 font-mono truncate max-w-[65%]">{mono.detection}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Diluent:</span>
                          <span className="text-slate-300 font-mono">{mono.diluent}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-800/10 flex items-center justify-between text-[10px] text-slate-500">
                      <span className="flex items-center gap-1 text-emerald-500 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        Official USP-NF standard
                      </span>
                      {mono.pdfBase64 && (
                        <button
                          onClick={() => {
                            setSelectedChapterId(mono.id);
                            setPdfActivePage(1);
                            setPdfReaderOpen(true);
                            setPdfSidebarOpen(false);
                          }}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-sm shadow-emerald-500/10 font-mono"
                        >
                          <BookOpenText className="w-3 h-3" />
                          <span>Read PDF</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 2: GENERAL CHAPTERS & PDF COMPENDIAL READER */}
            {activeSubTab === "general-chapter" && (
              <div className="space-y-6 animate-fadeIn">
                <div className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  darkMode ? "bg-slate-950/40 border-slate-800/80" : "bg-slate-50 border-slate-200"
                }`}>
                  <div>
                    <h4 className={`text-sm font-black ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
                      USP-NF Compendial General Chapters Database
                    </h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Select any USP General Chapter to view its testing procedures, protocols, and regulatory requirements in our high-contrast document viewer.
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 text-xs font-black text-emerald-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Official Harmonized Copies
                  </div>
                </div>

                {/* Chapter Selector Dropdown */}
                <div className={`p-4 rounded-xl border space-y-4 ${
                  darkMode ? "bg-slate-950/40 border-slate-800/80" : "bg-slate-50 border-slate-200"
                }`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div 
                      className="w-full md:w-1/2 space-y-1.5 relative z-40"
                      onMouseLeave={() => setChapterDropdownOpen(false)}
                    >
                      <label className="block text-[10px] font-black uppercase text-slate-500 tracking-wider">
                        Quick Select General Chapter Dropdown
                      </label>
                      
                      {/* Searchable Dropdown Container */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setChapterDropdownOpen(!chapterDropdownOpen);
                            setChapterDropdownSearch("");
                          }}
                          className={`w-full text-left text-xs rounded-lg p-2.5 outline-none border focus:ring-1 focus:ring-emerald-500 cursor-pointer flex justify-between items-center transition-all ${
                            darkMode 
                              ? "bg-[#091122] border-slate-800 text-slate-300 hover:bg-[#0d1830]" 
                              : "bg-white border-slate-300 text-slate-800 hover:bg-slate-50"
                          }`}
                        >
                          <span className="truncate">
                            {selectedChapterId 
                              ? (allGeneralChapters.find(c => c.id === selectedChapterId)?.chapter || "-- Select Chapter --")
                              : "-- Select Chapter --"}
                          </span>
                          <span className="text-slate-500 text-[10px] ml-2">▼</span>
                        </button>

                        {chapterDropdownOpen && (
                          <div className={`absolute left-0 right-0 z-50 mt-1 rounded-xl border shadow-xl max-h-72 overflow-hidden flex flex-col ${
                            darkMode 
                              ? "bg-[#091122] border-slate-800 text-slate-300" 
                              : "bg-white border-slate-200 text-slate-800"
                          }`}>
                            {/* Search option */}
                            <div className={`p-2 border-b border-slate-800/20 sticky top-0 z-10 flex items-center ${
                              darkMode ? "bg-[#091122]" : "bg-slate-50"
                            }`}>
                              <div className="relative w-full">
                                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
                                <input
                                  type="text"
                                  placeholder="Type to search chapters..."
                                  value={chapterDropdownSearch}
                                  onChange={(e) => setChapterDropdownSearch(e.target.value)}
                                  onClick={(e) => e.stopPropagation()}
                                  className={`w-full text-xs pl-8 pr-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                                    darkMode 
                                      ? "bg-[#050a14] border-slate-800 text-slate-200 placeholder-slate-500" 
                                      : "bg-white border-slate-300 text-slate-800 placeholder-slate-400"
                                  }`}
                                  autoFocus
                                />
                              </div>
                            </div>

                            {/* Options List */}
                            <div className="overflow-y-auto max-h-56 divide-y divide-slate-800/10">
                              {allGeneralChapters
                                .filter(c => c.chapter.toLowerCase().includes(chapterDropdownSearch.toLowerCase()) || c.scope.toLowerCase().includes(chapterDropdownSearch.toLowerCase()))
                                .map((c) => (
                                  <button
                                    key={c.id}
                                    type="button"
                                    onClick={() => {
                                      setSelectedChapterId(c.id);
                                      setChapterDropdownOpen(false);
                                      setPdfActivePage(1);
                                      setPdfReaderOpen(true);
                                      setPdfSidebarOpen(window.innerWidth >= 1024);
                                    }}
                                    className={`w-full text-left px-3 py-2.5 text-xs hover:bg-emerald-500 hover:text-white transition-colors flex items-center justify-between ${
                                      selectedChapterId === c.id 
                                        ? "bg-emerald-500/15 text-emerald-500 font-extrabold" 
                                        : ""
                                    }`}
                                  >
                                    <div className="min-w-0 flex-1 pr-4">
                                      <span className="block font-bold truncate">{c.chapter}</span>
                                      <span className="block text-[10px] text-slate-500 truncate">{c.scope}</span>
                                    </div>
                                    {selectedChapterId === c.id && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                    )}
                                  </button>
                                ))}

                              {allGeneralChapters
                                .filter(c => {
                                  const dynamicSop = sops.find(s => s.id === c.id);
                                  return !dynamicSop || (dynamicSop as any).uspType !== "monograph";
                                })
                                .filter(c => c.chapter.toLowerCase().includes(chapterDropdownSearch.toLowerCase()) || c.scope.toLowerCase().includes(chapterDropdownSearch.toLowerCase())).length === 0 && (
                                <div className="px-4 py-3 text-xs text-slate-500 text-center">
                                  No general chapters match your search.
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-500 block">
                        Quick Document Reader Link
                      </span>
                      <button
                        onClick={() => {
                          setPdfActivePage(1);
                          setPdfReaderOpen(true);
                          setPdfSidebarOpen(window.innerWidth >= 1024);
                        }}
                        className="text-xs font-black text-emerald-500 hover:underline flex items-center gap-1.5 cursor-pointer mt-1 md:justify-end"
                      >
                        <BookOpenText className="w-4 h-4" />
                        <span>Launch Reader for {allGeneralChapters.find(c => c.id === selectedChapterId)?.chapter.split(" ")[0] || "Selected"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(filteredItems as typeof allGeneralChapters).map((chapter) => {
                    // Extract a short preview from the briefing of the first page
                    const previewText = chapter.pages[0]?.content
                      ? chapter.pages[0].content
                          .replace(/[#*>]/g, "") // remove markdown syntax characters
                          .substring(0, 150)
                          .trim() + "..."
                      : "USP general compendial testing guidelines and specifications.";

                    return (
                      <div
                        key={chapter.id}
                        className={`border rounded-xl p-5 flex flex-col justify-between transition-all group ${
                          darkMode 
                            ? "bg-[#060c18] hover:bg-[#091122] border-slate-800/80" 
                            : "bg-slate-50/50 hover:bg-slate-55 border-slate-200 shadow-2xs"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[9px] font-black uppercase text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded">
                              USP Chapter
                            </span>
                            <span className="text-[10px] text-slate-500 font-bold">
                              {chapter.totalPages} Pages
                            </span>
                          </div>

                          <h4 className={`text-base font-black group-hover:text-emerald-500 transition-colors ${
                            darkMode ? "text-slate-100" : "text-slate-900"
                          }`}>
                            {chapter.chapter}
                          </h4>

                          <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tight">
                            {chapter.scope}
                          </p>

                          <div className={`mt-3 p-3 rounded-lg border text-xs leading-relaxed ${
                            darkMode ? "bg-[#0a1122]/60 border-slate-800/20 text-slate-400" : "bg-white border-slate-200 text-slate-600"
                          }`}>
                            <span className="text-[9px] font-black uppercase text-slate-500 block mb-0.5">Briefing / Scope Outline</span>
                            <p className="line-clamp-2 italic font-sans">{previewText}</p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-800/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-[10px] text-slate-500 font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            {chapter.officialDate}
                          </span>

                          <button
                            onClick={() => {
                              setSelectedChapterId(chapter.id);
                              setPdfActivePage(1);
                              setPdfReaderOpen(true);
                              setPdfSidebarOpen(window.innerWidth >= 1024);
                            }}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10"
                          >
                            <BookOpenText className="w-4 h-4" />
                            <span>Read Document</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: COLUMN DATABASE */}
            {activeSubTab === "column-db" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(filteredItems as typeof columnData).map((col) => (
                  <div
                    key={col.code}
                    className={`border rounded-xl p-4 md:p-5 flex flex-col justify-between transition-all ${
                      darkMode ? "bg-[#060c18] hover:bg-[#091122] border-slate-800/80" : "bg-slate-50/50 hover:bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-black text-rose-500 bg-rose-500/10 px-2.5 py-0.5 rounded font-mono">
                          {col.code}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          USP Stationary Phase
                        </span>
                      </div>
                      <h4 className={`text-sm font-extrabold mb-1.5 ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
                        Phase Class: {col.code} Column specifications
                      </h4>
                      <p className={`text-[11px] leading-relaxed mb-3 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                        {col.description}
                      </p>

                      <div className="p-3 bg-[#0a1122]/60 rounded-lg border border-slate-800/20 space-y-1.5">
                        <div>
                          <span className="block text-[9px] font-black uppercase text-slate-500">Commercial Column Matches</span>
                          <span className="text-[11px] text-emerald-400 font-mono block mt-0.5">{col.commercialBrand}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] font-black uppercase text-slate-500">Recommended Analytical Applications</span>
                          <span className="text-[11px] text-slate-300 block mt-0.5 leading-relaxed">{col.bestFor}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-slate-800/10 flex items-center justify-between text-[10px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Info className="w-3.5 h-3.5 text-rose-500" />
                        USP Chapter &lt;621&gt; verified phase
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: REAGENTS & VOLUMETRIC SOLUTIONS */}
            {activeSubTab === "reagents" && (
              <div className="space-y-6 animate-fadeIn">
                {/* 1. Sub-menu for Solutions categories */}
                <div className="flex flex-wrap gap-1.5 md:gap-2 pb-2 border-b border-slate-200 dark:border-slate-800/80">
                  {(["Volumetric solutions", "Test Solutions", "Buffers", "Indicators"] as const).map((cat) => {
                    const isSelected = activeSolCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          setActiveSolCategory(cat);
                          setSelectedSolutionId("");
                          setSearchQuery("");
                          setDropdownSearch("");
                          setDropdownOpen(false);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/20"
                            : darkMode
                              ? "bg-[#091122]/50 hover:bg-[#0d1830] border border-slate-800 text-slate-400 hover:text-slate-200"
                              : "bg-[#e2e8f0]/60 hover:bg-[#cbd5e1] border border-slate-200 text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* 2. Controls Grid: Alphabet Row & Dropdown Selector */}
                <div className={`p-4 rounded-xl border space-y-4 ${
                  darkMode ? "bg-slate-950/40 border-slate-800/80" : "bg-slate-50 border-slate-200"
                }`}>
                  {/* Dropdown list of solutions */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div 
                      className="w-full md:w-1/2 space-y-1.5 relative z-40"
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <label className="block text-[10px] font-black uppercase text-slate-500 tracking-wider">
                        Quick Select Solution Dropdown
                      </label>
                      
                      {/* Searchable Dropdown Container */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setDropdownOpen(!dropdownOpen);
                            setDropdownSearch("");
                          }}
                          className={`w-full text-left text-xs rounded-lg p-2.5 outline-none border focus:ring-1 focus:ring-emerald-500 cursor-pointer flex justify-between items-center transition-all ${
                            darkMode 
                              ? "bg-[#091122] border-slate-800 text-slate-300 hover:bg-[#0d1830]" 
                              : "bg-white border-slate-300 text-slate-800 hover:bg-slate-50"
                          }`}
                        >
                          <span className="truncate">
                            {selectedSolutionId 
                              ? (solutionsData.find(s => s.id === selectedSolutionId)?.name || "-- Select Solution --")
                              : "-- Dropdown List of Solutions --"}
                          </span>
                          <span className="text-slate-500 text-[10px] ml-2">▼</span>
                        </button>

                        {dropdownOpen && (
                          <div className={`absolute left-0 right-0 z-50 mt-1 rounded-xl border shadow-xl max-h-72 overflow-hidden flex flex-col ${
                            darkMode 
                              ? "bg-[#091122] border-slate-800 text-slate-300" 
                              : "bg-white border-slate-200 text-slate-800"
                          }`}>
                            {/* Search Option at the top of the dropdown */}
                            <div className={`p-2 border-b border-slate-800/20 sticky top-0 z-10 flex items-center ${
                              darkMode ? "bg-[#091122]" : "bg-slate-50"
                            }`}>
                              <div className="relative w-full">
                                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
                                <input
                                  type="text"
                                  placeholder="Type to search solutions..."
                                  value={dropdownSearch}
                                  onChange={(e) => setDropdownSearch(e.target.value)}
                                  onClick={(e) => e.stopPropagation()} // Prevent dropdown close
                                  className={`w-full text-xs pl-8 pr-3 py-2 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                                    darkMode 
                                      ? "bg-[#050a14] border-slate-800 text-slate-200 placeholder-slate-500" 
                                      : "bg-white border-slate-300 text-slate-800 placeholder-slate-400"
                                  }`}
                                  autoFocus
                                />
                              </div>
                            </div>

                            {/* Options list container */}
                            <div className="overflow-y-auto max-h-56 divide-y divide-slate-800/10">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedSolutionId("");
                                  setSearchQuery("");
                                  setDropdownOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 text-xs font-semibold hover:bg-slate-500/10 ${
                                  !selectedSolutionId ? "text-emerald-500" : "text-slate-500"
                                }`}
                              >
                                -- Clear Selection / Show All --
                              </button>
                              
                              {solutionsData
                                .filter(s => s.category === activeSolCategory)
                                .filter(s => s.name.toLowerCase().includes(dropdownSearch.toLowerCase()))
                                .map((s) => (
                                  <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => {
                                      setSelectedSolutionId(s.id);
                                      setSearchQuery(s.name);
                                      setDropdownOpen(false);
                                    }}
                                    className={`w-full text-left px-3 py-2.5 text-xs hover:bg-emerald-500 hover:text-white transition-colors flex items-center justify-between ${
                                      selectedSolutionId === s.id 
                                        ? "bg-emerald-500/15 text-emerald-500 font-extrabold" 
                                        : ""
                                    }`}
                                  >
                                    <span className="truncate pr-4">{s.name}</span>
                                    {selectedSolutionId === s.id && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                    )}
                                  </button>
                                ))}

                              {solutionsData
                                .filter(s => s.category === activeSolCategory)
                                .filter(s => s.name.toLowerCase().includes(dropdownSearch.toLowerCase())).length === 0 && (
                                  <div className="px-4 py-3 text-xs text-slate-500 text-center">
                                    No solutions match your search.
                                  </div>
                                )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-500 block">
                        Active Sub-category
                      </span>
                      <span className="text-xs font-black text-emerald-500">
                        {activeSolCategory} ({solutionsData.filter(s => s.category === activeSolCategory).length} items)
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Render list of filtered solutions */}
                <div className="space-y-4">
                  {(filteredItems as typeof solutionsData).map((reag) => (
                    <div
                      key={reag.id}
                      className={`border rounded-xl p-4 md:p-5 space-y-3 transition-all ${
                        darkMode ? "bg-[#060c18] hover:bg-[#091122] border-slate-800/80" : "bg-slate-50/50 hover:bg-slate-55 border-slate-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className={`text-base font-extrabold ${darkMode ? "text-amber-400" : "text-amber-600"}`}>
                            {reag.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mt-0.5">
                            Standard Purpose: {reag.purpose}
                          </span>
                        </div>
                        <div className={`text-[9px] px-2 py-0.5 rounded font-black capitalize ${
                          reag.category === "Volumetric solutions" 
                            ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                            : reag.category === "Test Solutions"
                              ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                              : reag.category === "Reagents"
                                ? "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                                : reag.category === "Buffers"
                                  ? "bg-teal-500/10 text-teal-500 border border-teal-500/20"
                                  : "bg-pink-500/10 text-pink-500 border border-pink-500/20"
                        }`}>
                          {reag.category}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className={`space-y-1 p-3 rounded-lg border ${
                          darkMode ? "bg-[#0a1122]/40 border-slate-800/20" : "bg-white border-slate-200"
                        }`}>
                          <span className="block font-black text-slate-400 text-[10px] uppercase">1. Method of Preparation</span>
                          <p className={`text-[11px] leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{reag.preparation}</p>
                        </div>
                        <div className={`space-y-1 p-3 rounded-lg border ${
                          darkMode ? "bg-[#0a1122]/40 border-slate-800/20" : "bg-white border-slate-200"
                        }`}>
                          <span className="block font-black text-slate-400 text-[10px] uppercase">2. Method of Standardization</span>
                          <p className={`text-[11px] leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{reag.standardization}</p>
                        </div>
                      </div>

                      {reag.additionalInfo && (
                        <div className={`text-[11px] p-2.5 rounded-lg border ${
                          darkMode ? "bg-[#080f1e] border-slate-800/50 text-slate-400" : "bg-slate-100/50 border-slate-200 text-slate-600"
                        }`}>
                          <strong className="text-slate-500">Storage & Compendial Note:</strong> {reag.additionalInfo}
                        </div>
                      )}

                      <div className="bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-xl flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-[10px] text-emerald-500 uppercase tracking-widest bg-emerald-500/15 px-2 py-0.5 rounded">Formula / Limit</span>
                          <span className="font-mono text-[11px] text-slate-300">{reag.formula}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 italic hidden sm:inline">USP-NF compendial reference standard</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: USP NF GENERAL NOTICES */}
            {activeSubTab === "usp-nf" && (
              <div className="space-y-4">
                {(filteredItems as typeof uspNfNotices).map((notice) => (
                  <div
                    key={notice.section}
                    className={`border rounded-xl p-4 md:p-5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between transition-all ${
                      darkMode ? "bg-[#060c18] hover:bg-[#091122] border-slate-800/80" : "bg-slate-50/50 hover:bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="space-y-1 max-w-2xl">
                      <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest block font-mono">
                        {notice.section}
                      </span>
                      <h4 className={`text-base font-extrabold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
                        {notice.title}
                      </h4>
                      <p className={`text-xs leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                        {notice.summary}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-500/5 rounded-xl border border-slate-800/10 min-w-[180px] text-center shrink-0">
                      <span className="block text-[9px] font-black uppercase text-slate-500">Quality Impact</span>
                      <span className="text-xs text-slate-300 font-bold block mt-1 leading-normal">{notice.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Immersive Full-Screen PDF reader overlay via React Portal */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {pdfReaderOpen && (() => {
            const currentChapter = allGeneralChapters.find(c => c.id === selectedChapterId) || allGeneralChapters[0];
            const currentPageData = currentChapter.pages.find(p => p.pageNum === pdfActivePage) || currentChapter.pages[0];

            return (
              <motion.div
                key="pdf-reader-portal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex flex-col p-0 md:p-4 overflow-hidden"
              >
                <motion.div
                  initial={{ scale: 0.95, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 15 }}
                  transition={{ type: "spring", damping: 25, stiffness: 350 }}
                  className={`w-full h-full max-w-7xl mx-auto flex flex-col md:rounded-2xl shadow-2xl border overflow-hidden ${
                    darkMode ? "bg-[#060c18] border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
                  }`}
                >
                  {/* Immersive Header */}
                  <header className={`px-4 py-3 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-3 shrink-0 ${
                    darkMode ? "bg-[#0b1329] border-slate-800" : "bg-slate-50 border-slate-200"
                  }`}>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setPdfReaderOpen(false)}
                        className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer transition-all flex items-center gap-1.5 text-xs font-bold"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Exit Reader</span>
                      </button>
                      <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1" />
                      <div className="flex items-center gap-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full text-xs font-bold">
                        <BookOpenText className="w-3.5 h-3.5" />
                        <span>Compendial PDF Reader</span>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="hidden lg:block max-w-md truncate font-sans font-black text-xs text-slate-800 dark:text-slate-200">
                      {currentChapter.chapter} — {currentChapter.scope}
                    </div>

                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center gap-2">
                      {!currentChapter.pdfBase64 && (
                        <>
                          {/* Sidebar Toggle */}
                          <button
                            type="button"
                            onClick={() => setPdfSidebarOpen(!pdfSidebarOpen)}
                            className={`p-2 rounded-lg transition-colors cursor-pointer ${
                              pdfSidebarOpen 
                                ? "bg-emerald-500/10 text-emerald-500" 
                                : "hover:bg-slate-500/10 text-slate-400"
                            }`}
                            title="Toggle Document Outline Sidebar"
                          >
                            <Menu className="w-4 h-4" />
                          </button>

                          <div className="h-4 w-px bg-slate-800/30" />

                          {/* Page Navigator */}
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={pdfActivePage <= 1}
                              onClick={() => setPdfActivePage(p => Math.max(1, p - 1))}
                              className="p-1.5 rounded-lg hover:bg-slate-500/10 text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <span className="text-xs font-bold font-mono text-slate-400 min-w-[70px] text-center">
                              Page {pdfActivePage} / {currentChapter.totalPages}
                            </span>
                            <button
                              type="button"
                              disabled={pdfActivePage >= currentChapter.totalPages}
                              onClick={() => setPdfActivePage(p => Math.min(currentChapter.totalPages, p + 1))}
                              className="p-1.5 rounded-lg hover:bg-slate-500/10 text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="h-4 w-px bg-slate-800/30" />

                          {/* Zoom */}
                          <div className="flex items-center gap-1.5 bg-slate-500/5 px-2 py-0.5 rounded-lg">
                            <button
                              type="button"
                              onClick={() => setPdfZoom(z => Math.max(80, z - 10))}
                              className="p-1 rounded-lg hover:bg-slate-500/10 text-slate-400 cursor-pointer"
                              title="Zoom Out"
                            >
                              <ZoomOut className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[10px] font-mono font-black text-slate-400 min-w-[34px] text-center">
                              {pdfZoom}%
                            </span>
                            <button
                              type="button"
                              onClick={() => setPdfZoom(z => Math.min(150, z + 10))}
                              className="p-1 rounded-lg hover:bg-slate-500/10 text-slate-400 cursor-pointer"
                              title="Zoom In"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="h-4 w-px bg-slate-800/30" />

                          {/* Search page */}
                          <div className="relative">
                            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
                            <input
                              type="text"
                              placeholder="Search page..."
                              value={pdfSearchQuery}
                              onChange={(e) => setPdfSearchQuery(e.target.value)}
                              className={`text-[10px] pl-8 pr-7 py-1.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-emerald-500 w-[120px] sm:w-[150px] ${
                                darkMode 
                                  ? "bg-[#050a14] border-slate-800 text-slate-200 placeholder-slate-500" 
                                  : "bg-white border-slate-300 text-slate-800 placeholder-slate-400"
                              }`}
                            />
                            {pdfSearchQuery && (
                              <button
                                onClick={() => setPdfSearchQuery("")}
                                className="absolute right-2 top-2 text-slate-500 hover:text-white text-[9px] font-black"
                              >
                                ✕
                              </button>
                            )}
                          </div>

                          <div className="h-4 w-px bg-slate-800/30" />

                          {/* Print & Download */}
                          <button
                            type="button"
                            onClick={() => {
                              const printWindow = window.open("", "_blank");
                              if (!printWindow) return;
                              printWindow.document.write(`
                                <html>
                                  <head>
                                    <title>${currentChapter.chapter} - Page ${pdfActivePage}</title>
                                    <style>
                                      body { font-family: sans-serif; line-height: 1.6; padding: 40px; color: #111827; }
                                      h1 { font-size: 24px; border-bottom: 2px solid #10B981; padding-bottom: 10px; margin-bottom: 20px; }
                                      h2 { font-size: 18px; margin-top: 30px; margin-bottom: 10px; color: #10B981; }
                                      h3 { font-size: 16px; font-weight: bold; margin-top: 25px; border-bottom: 1px solid #E5E7EB; padding-bottom: 5px; text-transform: uppercase; }
                                      p { margin-bottom: 15px; text-align: justify; font-size: 14px; }
                                      .meta { font-size: 12px; color: #6B7280; margin-bottom: 30px; }
                                      .header-tag { display: inline-block; background: #ECFDF5; color: #047857; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 11px; margin-bottom: 10px; }
                                    </style>
                                  </head>
                                  <body>
                                    <span class="header-tag">USP COMPENDIAL STANDARDS</span>
                                    <h1>${currentChapter.chapter}</h1>
                                    <div class="meta">
                                      <strong>Scope / Field:</strong> ${currentChapter.scope} | 
                                      <strong>Implementation:</strong> ${currentChapter.officialDate} | 
                                      <strong>Document Page:</strong> Page ${pdfActivePage} of ${currentChapter.totalPages}
                                    </div>
                                    <div style="white-space: pre-line;">${currentPageData.content}</div>
                                  </body>
                                </html>
                              `);
                              printWindow.document.close();
                              printWindow.print();
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-500/10 text-slate-400 cursor-pointer"
                            title="Print Page"
                          >
                            <Printer className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const element = document.createElement("a");
                              const file = new Blob([currentPageData.content], { type: 'text/plain' });
                              element.href = URL.createObjectURL(file);
                              element.download = `${currentChapter.chapter.replace(/[<>]/g, "")}_Page_${pdfActivePage}.txt`;
                              document.body.appendChild(element);
                              element.click();
                              document.body.removeChild(element);
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-500/10 text-slate-400 cursor-pointer"
                            title="Download Page as TXT"
                          >
                            <Download className="w-4 h-4" />
                          </button>

                          <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1" />
                        </>
                      )}

                      <button
                        onClick={() => setPdfReaderOpen(false)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 hover:text-red-500 text-slate-400 cursor-pointer transition-colors"
                        title="Close Reader"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </header>

                  {/* Workspace: Sidebar + Canvas */}
                  <div className="flex-1 flex overflow-hidden relative">
                    
                    {/* Left Sidebar Page Navigation (Drawer on Mobile, Side Pane on Desktop) */}
                    <AnimatePresence initial={false}>
                      {pdfSidebarOpen && (
                        <>
                          {/* Backdrop overlay for small screens to prevent lockups */}
                          <div 
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs z-30 lg:hidden cursor-pointer"
                            onClick={() => setPdfSidebarOpen(false)}
                          />
                          <motion.div
                            initial={{ x: -240, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -240, opacity: 0 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className={`absolute lg:relative left-0 top-0 bottom-0 z-40 w-[240px] h-full shrink-0 border-r overflow-y-auto flex flex-col divide-y divide-slate-800/10 shadow-2xl lg:shadow-none ${
                              darkMode ? "bg-[#080f21] border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-800"
                            }`}
                          >
                            <div className="p-3 bg-slate-500/5 sticky top-0 z-10 flex items-center justify-between">
                              <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                                <BookOpenText className="w-3.5 h-3.5 text-emerald-500" />
                                CHAPTER PAGES
                              </span>
                              <button
                                onClick={() => setPdfSidebarOpen(false)}
                                className="lg:hidden p-1 hover:bg-slate-500/10 rounded"
                              >
                                ✕
                              </button>
                            </div>
                            
                            <div className="p-1.5 space-y-1 overflow-y-auto flex-1">
                              {currentChapter.pages.map((p) => {
                                const isActivePage = p.pageNum === pdfActivePage;
                                return (
                                  <button
                                    key={p.pageNum}
                                    onClick={() => {
                                      setPdfActivePage(p.pageNum);
                                      if (window.innerWidth < 1024) {
                                        setPdfSidebarOpen(false);
                                      }
                                    }}
                                    className={`w-full text-left p-2 rounded-xl transition-all flex items-start gap-2.5 cursor-pointer ${
                                      isActivePage 
                                        ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-500" 
                                        : "hover:bg-slate-500/5 text-slate-400 border border-transparent"
                                    }`}
                                  >
                                    <div className={`w-8 h-10 border rounded shadow-2xs shrink-0 flex items-center justify-center font-mono text-[10px] font-black select-none ${
                                      isActivePage 
                                        ? "bg-emerald-500 text-white border-emerald-500" 
                                        : darkMode 
                                          ? "bg-[#091122] border-slate-800" 
                                          : "bg-white border-slate-200 text-slate-600"
                                    }`}>
                                      {p.pageNum}
                                    </div>
                                    <div className="min-w-0">
                                      <span className="block text-[9px] font-black uppercase text-slate-500">Page {p.pageNum}</span>
                                      <span className="block text-[10px] font-bold truncate tracking-tight">{p.title}</span>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>

                    {/* PDF Page Canvas */}
                    <div className={`flex-1 p-0 sm:p-4 md:p-8 overflow-y-auto flex justify-center scroll-smooth overscroll-contain ${
                      darkMode ? "bg-[#040812]" : "bg-white"
                    }`}>
                      {isLoadingPdfChunks ? (
                        <div className="flex flex-col items-center justify-center space-y-4 py-20 text-center">
                          <div className="relative w-12 h-12">
                            <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-t-emerald-500 rounded-full animate-spin"></div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-200">Retrieving Document Chunks...</p>
                            <p className="text-xs text-slate-500 mt-1 font-sans">Compendial regulatory document is being compiled securely.</p>
                          </div>
                        </div>
                      ) : currentChapter.pdfBase64 ? (
                        <div className="w-full max-w-4xl">
                          <PdfCanvasViewer 
                            pdfBase64={currentChapter.pdfBase64} 
                            title={currentChapter.chapter} 
                            darkMode={darkMode} 
                          />
                        </div>
                      ) : (
                        <motion.div
                          key={`${selectedChapterId}-${pdfActivePage}`}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.15 }}
                          style={{ fontSize: `${pdfZoom}%` }}
                          className={`w-full max-w-3xl border min-h-[75vh] sm:min-h-[580px] rounded-none sm:rounded-2xl shadow-none p-4 sm:p-8 md:p-12 flex flex-col justify-between select-text transition-all origin-top relative ${
                            darkMode 
                              ? "bg-[#0b1329] border-slate-800 text-slate-200 shadow-slate-950/50" 
                              : "bg-white border-transparent text-black"
                          }`}
                        >
                        {/* Page Header */}
                        <div className={`flex items-center justify-between border-b pb-1.5 font-bold uppercase tracking-wider select-none ${
                          darkMode ? "border-slate-500/10 text-slate-500" : "border-slate-200 text-slate-500"
                        }`} style={{ fontSize: "0.75em" }}>
                          <span className="truncate">{currentPageData.header}</span>
                          <span className="shrink-0 font-mono">USP-NF Compendial Standard</span>
                        </div>

                        {/* Content Box */}
                        <div className="flex-1 py-4 md:py-6 space-y-3.5 select-text">
                          {/* Background watermark */}
                          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.012] dark:opacity-[0.008] select-none">
                            <BookOpen className="w-96 h-96" />
                          </div>

                          {pdfActivePage === 1 && (
                            <div className="space-y-1 select-text">
                              <span className="text-[10px] font-mono font-black uppercase text-emerald-500 tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded inline-block">
                                USP General Chapters Hub
                              </span>
                              <h2 className={`text-xl font-black tracking-tight ${darkMode ? "text-slate-100" : "text-black"}`}>
                                {currentChapter.chapter}
                              </h2>
                              <p className={`text-[10px] font-extrabold uppercase tracking-widest block border-b pb-2 ${
                                darkMode ? "text-slate-500 border-slate-500/10" : "text-slate-600 border-slate-200"
                              }`}>
                                Official Implementation: {currentChapter.officialDate}
                              </p>
                            </div>
                          )}

                          {renderPageContent(currentPageData.content)}
                        </div>

                        {/* Footer */}
                        <div className={`flex items-center justify-between border-t pt-1.5 font-bold uppercase tracking-wider select-none ${
                          darkMode ? "border-slate-500/10 text-slate-500" : "border-slate-200 text-slate-500"
                        }`} style={{ fontSize: "0.75em" }}>
                          <span>http://www.usppf.com/pf/pub/index.html</span>
                          <span className="font-mono">Page {pdfActivePage} of {currentChapter.totalPages}</span>
                        </div>
                      </motion.div>
                    )}
                    </div>

                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>,
        document.body
      )}

    </div>
  );
}
