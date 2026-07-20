import React, { useState, useEffect } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  Printer,
  Download,
  Clock,
  User,
  Tag,
  BookOpen,
  Share2,
  Bookmark,
  Sparkles,
  ChevronLeft
} from "lucide-react";
import { SopDocument } from "../types";
import { DEPARTMENTS } from "../data/departments";
import PdfCanvasViewer from "./PdfCanvasViewer";

interface SopReaderProps {
  sop: SopDocument;
  onClose: () => void;
}

export default function SopReader({ sop, onClose }: SopReaderProps) {
  const [fontSize, setFontSize] = useState<number>(16); // base font size in px
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [bookmarked, setBookmarked] = useState<boolean>(false);

  // Find department details
  const dept = DEPARTMENTS.find((d) => d.id === sop.departmentId);

  // Monitor scroll for progress bar
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("sop-reader-content");
      if (!element) return;
      const totalHeight = element.scrollHeight - element.clientHeight;
      if (totalHeight === 0) return;
      const progress = (element.scrollTop / totalHeight) * 100;
      setReadingProgress(progress);
    };

    const element = document.getElementById("sop-reader-content");
    if (element) {
      element.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (element) {
        element.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  // Print document
  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${sop.title}</title>
          <style>
            body { font-family: sans-serif; line-height: 1.6; padding: 40px; color: #111827; }
            h1 { font-size: 24px; border-bottom: 2px solid #E5E7EB; padding-bottom: 10px; margin-bottom: 20px; }
            h2 { font-size: 18px; margin-top: 30px; margin-bottom: 10px; }
            p { margin-bottom: 15px; text-align: justify; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #D1D5DB; padding: 10px; text-align: left; }
            th { background-color: #F3F4F6; }
            .meta { font-size: 12px; color: #6B7280; margin-bottom: 30px; }
          </style>
        </head>
        <body>
          <h1>${sop.title}</h1>
          <div class="meta">
            <strong>Department / Division:</strong> ${dept?.name || sop.departmentId} | 
            <strong>Created:</strong> ${new Date(sop.createdAt).toLocaleDateString()}
          </div>
          <div>${sop.content.replace(/\n/g, "<br/>")}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // Download raw document
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([sop.content], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${sop.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Render markdown lines as TSX
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    let isTable = false;
    let tableRows: string[][] = [];

    return lines.map((line, idx) => {
      const trimmed = line.trim();

      // Check table end
      if (isTable && !trimmed.startsWith("|")) {
        isTable = false;
        const currentRows = [...tableRows];
        tableRows = [];
        return (
          <div key={`table-${idx}`} className="overflow-x-auto my-6 border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                  {currentRows[0]?.map((cell, cidx) => (
                    <th key={cidx} className="p-3 text-sm font-bold border-r border-slate-200 dark:border-slate-800 last:border-0">
                      {cell.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {currentRows.slice(2).map((row, ridx) => (
                  <tr key={ridx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    {row.map((cell, cidx) => (
                      <td key={cidx} className="p-3 text-sm text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800 last:border-0 font-mono">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      // Handle table rows
      if (trimmed.startsWith("|")) {
        isTable = true;
        const cells = trimmed.split("|").slice(1, -1);
        tableRows.push(cells);
        return null;
      }

      // H1 Header
      if (trimmed.startsWith("# ")) {
        return (
          <h1 key={idx} className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-sans mt-8 mb-4 border-b border-slate-200 dark:border-slate-800 pb-3">
            {trimmed.substring(2)}
          </h1>
        );
      }

      // H2 Header
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={idx} className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-sans mt-8 mb-3">
            {trimmed.substring(3)}
          </h2>
        );
      }

      // H3 Header
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={idx} className="text-xl font-bold text-slate-900 dark:text-slate-200 font-sans mt-6 mb-2">
            {trimmed.substring(4)}
          </h3>
        );
      }

      // Bullet items
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return (
          <li key={idx} className="text-slate-700 dark:text-slate-300 ml-6 mb-2 list-disc leading-relaxed">
            {trimmed.substring(2)}
          </li>
        );
      }

      // Ordered list items
      if (/^\d+\.\s/.test(trimmed)) {
        const dotIndex = trimmed.indexOf(".");
        return (
          <li key={idx} className="text-slate-700 dark:text-slate-300 ml-6 mb-2 list-decimal leading-relaxed">
            {trimmed.substring(dotIndex + 1).trim()}
          </li>
        );
      }

      // Dividers
      if (trimmed === "---") {
        return <hr key={idx} className="my-8 border-t border-slate-200 dark:border-slate-800" />;
      }

      // Image or diagrams (represented visually)
      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        return (
          <div key={idx} className="my-6 p-4 bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-xl text-center">
            <span className="text-xs font-mono font-bold text-emerald-500 uppercase tracking-widest block mb-1">
              Process Diagram
            </span>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 font-mono">
              {trimmed}
            </span>
          </div>
        );
      }

      // Empty space
      if (!trimmed) {
        return <div key={idx} className="h-4" />;
      }

      // Standard text block
      return (
        <p key={idx} className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4 text-justify font-sans">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col md:p-4">
      {/* Immersive Window Container */}
      <div className="w-full h-full max-w-6xl mx-auto bg-white dark:bg-slate-950 md:rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800">
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-900 h-1">
          <div
            className="bg-emerald-500 h-full transition-all duration-150"
            style={{ width: `${readingProgress}%` }}
          />
        </div>

        {/* Reader Top Action Bar */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer transition-all flex items-center gap-1 text-sm font-bold"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Exit Reader</span>
            </button>
            <div className="hidden sm:flex h-5 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2" />
            <div className="hidden sm:flex items-center gap-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Secure Reader View</span>
            </div>
          </div>

          {/* Center Title (Truncated if needed) */}
          <div className="hidden md:block max-w-md truncate font-sans font-bold text-sm text-slate-800 dark:text-slate-200">
            {sop.title}
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFontSize(Math.max(12, fontSize - 2))}
              title="Decrease Text Size"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-400 select-none w-8 text-center">
              {fontSize}px
            </span>
            <button
              onClick={() => setFontSize(Math.min(26, fontSize + 2))}
              title="Increase Text Size"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1" />

            <button
              onClick={() => setBookmarked(!bookmarked)}
              title="Bookmark Document"
              className={`p-2 rounded-lg cursor-pointer transition-colors ${
                bookmarked
                  ? "bg-amber-500/10 text-amber-500"
                  : "hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              <Bookmark className="w-4 h-4" fill={bookmarked ? "currentColor" : "none"} />
            </button>

            <button
              onClick={handlePrint}
              title="Print Compliance Copy"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={handleDownload}
              title="Download TXT"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              title="Close Reader"
              className="p-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-600 hover:text-white rounded-lg cursor-pointer transition-all ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Reader Meta Details bar */}
        <div className="bg-slate-100/50 dark:bg-slate-900/50 px-6 py-4 border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${dept?.bgClass || "bg-slate-100"}`}>
              <Tag className={`w-4 h-4 ${dept?.iconColor.split(" ")[0] || "text-slate-500"}`} />
            </div>
            <div>
              <span className="block text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Division</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{dept?.name || "Regulatory"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
              <User className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Department / abc</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{dept?.name || "General Division"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Effective Date</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {new Date(sop.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Document Content Canvas */}
        <div
          id="sop-reader-content"
          className="flex-1 overflow-y-auto px-6 md:px-12 py-8 bg-slate-50/50 dark:bg-slate-950/20"
        >
          {/* Paper sheet container */}
          <div
            className="mx-auto bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-12 max-w-4xl transition-all font-sans"
            style={{ fontSize: `${fontSize}px` }}
          >
            {/* Header Badge */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">
                  cGMP Verified Standard Document
                </span>
              </div>
              <span className="text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-1 rounded">
                Type: {sop.type.toUpperCase()}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-950 dark:text-slate-50 leading-tight mb-4 font-sans">
              {sop.title}
            </h1>

            {/* Description Card */}
            <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border-l-4 border-emerald-500 italic text-slate-600 dark:text-slate-300 text-sm">
              {sop.description}
            </div>

            {/* Main content body formatted in standard JSX markdown elements or real PDF Canvas Viewer */}
            {sop.pdfBase64 ? (
              <div className="w-full">
                <PdfCanvasViewer 
                  pdfBase64={sop.pdfBase64} 
                  title={sop.title} 
                  darkMode={document.documentElement.classList.contains("dark")} 
                />
              </div>
            ) : (
              <div className="prose dark:prose-invert max-w-none">
                {renderContent(sop.content)}
              </div>
            )}

            {/* Signatures Panel */}
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase mb-4">
                  Prepared By (Department / abc)
                </span>
                <div className="h-10 border-b border-dashed border-slate-300 dark:border-slate-700 flex items-end pb-1 text-xs font-mono italic text-slate-500">
                  {dept?.name || "General Division"}
                </div>
                <span className="text-[10px] text-slate-400 font-mono">Date: {new Date(sop.createdAt).toLocaleDateString()}</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase mb-4">
                  Approved By (Quality Assurance)
                </span>
                <div className="h-10 border-b border-dashed border-slate-300 dark:border-slate-700 flex items-end pb-1 text-xs font-mono italic text-emerald-500 font-bold">
                  ✓ SECURE ELECTRONIC SIGNATURE
                </div>
                <span className="text-[10px] text-slate-400 font-mono">Date: {new Date(sop.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
