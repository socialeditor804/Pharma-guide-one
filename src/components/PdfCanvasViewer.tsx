import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Loader2, Download, ExternalLink } from "lucide-react";

interface PdfCanvasViewerProps {
  pdfBase64?: string;
  pdfUrl?: string;
  title?: string;
  darkMode?: boolean;
}

export default function PdfCanvasViewer({ pdfBase64, pdfUrl, title = "PDF Document", darkMode = false }: PdfCanvasViewerProps) {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1.2);
  const [rotation, setRotation] = useState<number>(0);
  const [rendering, setRendering] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<any>(null);

  // Convert Base64 to Uint8Array safely
  const getPdfData = (base64Str: string): Uint8Array => {
    try {
      const base64WithoutHeader = base64Str.includes(",") ? base64Str.split(",")[1] : base64Str;
      const binaryString = atob(base64WithoutHeader);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      return bytes;
    } catch (err: any) {
      throw new Error("PDF Decode Error: " + err.message);
    }
  };

  // Dynamically load PDF.js from Cloudflare CDN
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const initPdf = async () => {
      try {
        // Load PDF.js script dynamically if not present
        if (!(window as any).pdfjsLib) {
          await new Promise<void>((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error("Failed to load PDF engine library from CDN"));
            document.head.appendChild(script);
          });
        }

        const pdfjsLib = (window as any).pdfjsLib;
        // Configure worker
        pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

        if (!active) return;

        let loadingTask: any;
        if (pdfUrl) {
          loadingTask = pdfjsLib.getDocument(pdfUrl);
        } else if (pdfBase64) {
          const pdfData = getPdfData(pdfBase64);
          loadingTask = pdfjsLib.getDocument({ data: pdfData });
        } else {
          throw new Error("No PDF source provided (pdfUrl or pdfBase64 required).");
        }
        
        const doc = await loadingTask.promise;
        if (!active) return;

        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        setCurrentPage(1);
        setLoading(false);
      } catch (err: any) {
        console.error("PDF.js loading error: ", err);
        if (active) {
          setError(err.message || "Failed to parse PDF document.");
          setLoading(false);
        }
      }
    };

    initPdf();

    return () => {
      active = false;
    };
  }, [pdfBase64, pdfUrl]);

  // Render the current page onto the canvas
  const renderPage = async () => {
    if (!pdfDoc || !canvasRef.current || rendering) return;

    try {
      setRendering(true);

      // Cancel any ongoing render task to prevent flickering/overlapping
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
      }

      const page = await pdfDoc.getPage(currentPage);
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      if (!context) return;

      // Calculate viewport scale based on rotation
      const viewport = page.getViewport({ scale: zoom, rotation });

      // Handle high DPI screens for crisp typography
      const dpr = window.devicePixelRatio || 1;
      canvas.width = viewport.width * dpr;
      canvas.height = viewport.height * dpr;
      
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;

      context.scale(dpr, dpr);

      const renderContext = {
        canvasContext: context,
        viewport: viewport
      };

      const renderTask = page.render(renderContext);
      renderTaskRef.current = renderTask;

      await renderTask.promise;
      setRendering(false);
      renderTaskRef.current = null;
    } catch (err: any) {
      if (err.name !== "RenderingCancelledException") {
        console.error("PDF page rendering error: ", err);
        setRendering(false);
      }
    }
  };

  useEffect(() => {
    renderPage();
    return () => {
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
      }
    };
  }, [pdfDoc, currentPage, zoom, rotation]);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 0.6));
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleDownload = () => {
    try {
      const linkSource = pdfBase64.includes(",") ? pdfBase64 : `data:application/pdf;base64,${pdfBase64}`;
      const downloadLink = document.createElement("a");
      const fileName = `${title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`;
      downloadLink.href = linkSource;
      downloadLink.download = fileName;
      downloadLink.click();
    } catch (err) {
      console.error("Failed to download PDF", err);
    }
  };

  return (
    <div className={`w-full flex flex-col rounded-xl overflow-hidden shadow-xl border ${
      darkMode ? "bg-[#0b1329] border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
    }`}>
      {/* Top Controls Toolbar */}
      <div className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b ${
        darkMode ? "bg-[#0e1b38] border-slate-800" : "bg-slate-50 border-slate-200"
      }`}>
        {/* Document Title */}
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold font-mono tracking-wide ${
            darkMode ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"
          }`}>
            PDF
          </span>
          <h4 className="text-sm font-bold truncate max-w-[200px] sm:max-w-xs">{title}</h4>
        </div>

        {/* Navigation & Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Zoom Controls */}
          <div className="flex items-center rounded-lg border border-slate-800/10 dark:border-slate-500/10 overflow-hidden bg-white/5">
            <button
              onClick={handleZoomOut}
              className={`p-1.5 transition-colors ${
                darkMode ? "hover:bg-slate-800 text-slate-400 hover:text-white" : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono px-2 min-w-[50px] text-center select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className={`p-1.5 transition-colors ${
                darkMode ? "hover:bg-slate-800 text-slate-400 hover:text-white" : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Rotate Button */}
          <button
            onClick={handleRotate}
            className={`p-1.5 rounded-lg border border-slate-800/10 dark:border-slate-500/10 bg-white/5 transition-colors ${
              darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-600"
            }`}
            title="Rotate Page"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className={`p-1.5 rounded-lg border border-slate-800/10 dark:border-slate-500/10 bg-white/5 transition-colors ${
              darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-600"
            }`}
            title="Download PDF"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>

        {/* Page Navigators */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevPage}
            disabled={currentPage <= 1 || loading}
            className={`p-1.5 rounded-lg border border-slate-800/10 dark:border-slate-500/10 bg-white/5 transition-all disabled:opacity-30 ${
              darkMode ? "hover:bg-slate-800 text-slate-400 disabled:hover:bg-transparent" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono select-none">
            Page <span className="font-bold text-emerald-500">{currentPage}</span> of {totalPages || "--"}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages || loading}
            className={`p-1.5 rounded-lg border border-slate-800/10 dark:border-slate-500/10 bg-white/5 transition-all disabled:opacity-30 ${
              darkMode ? "hover:bg-slate-800 text-slate-400 disabled:hover:bg-transparent" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas Viewer Body */}
      <div className={`relative flex-1 flex justify-center p-4 sm:p-6 md:p-8 overflow-auto min-h-[500px] max-h-[70vh] bg-slate-100 dark:bg-[#040812] scroll-smooth`}>
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100/80 dark:bg-[#040812]/80 z-10">
            <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-3" />
            <p className="text-sm font-semibold tracking-wide text-slate-500">Initializing High-Fidelity PDF Engine...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-rose-50/95 dark:bg-rose-950/20 text-center z-10">
            <p className="text-sm font-bold text-rose-500 mb-2">Error Displaying PDF</p>
            <p className="text-xs text-slate-500 max-w-sm mb-4">{error}</p>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF directly to view</span>
            </button>
          </div>
        )}

        {/* Styled shadow container for PDF paper presentation */}
        {!loading && !error && (
          <div className={`relative transition-all shadow-2xl rounded-sm border ${
            darkMode ? "border-slate-850 bg-slate-900" : "border-slate-200 bg-white"
          }`}>
            <canvas ref={canvasRef} className="block select-text" />
            
            {rendering && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-500/10 backdrop-blur-[1px] transition-all">
                <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Helpful Hint bar */}
      <div className={`px-4 py-2 border-t text-[10px] font-medium flex items-center justify-between select-none ${
        darkMode ? "bg-[#0a1122] border-slate-800 text-slate-500" : "bg-slate-50 border-slate-200 text-slate-500"
      }`}>
        <span>Renderer: HTML5 Canvas (Crisp Vector Fonts)</span>
        <button 
          onClick={handleDownload}
          className="hover:text-emerald-500 transition-colors flex items-center gap-1"
        >
          <span>Offline Copy</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
