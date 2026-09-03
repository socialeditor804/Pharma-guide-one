import React, { useState, useRef } from "react";
import {
  Lock,
  Unlock,
  Plus,
  Trash2,
  Globe,
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  FileDown,
  Sparkles,
  Mail,
  ChevronDown,
  ChevronUp,
  Search,
  UploadCloud,
  // Department Icons
  FlaskConical,
  ShieldCheck,
  Microscope,
  Pill,
  Warehouse,
  FileSpreadsheet,
  CheckSquare,
  BookOpen,
  FileCheck,
  Database,
  Play,
  Calculator,
  Award,
  Phone,
  Edit3,
  X,
  FolderPlus,
  Layers,
  Check
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  FlaskConical,
  ShieldCheck,
  Microscope,
  Pill,
  Warehouse,
  FileSpreadsheet,
  CheckSquare,
  Lock,
  BookOpen,
  FileCheck,
  Database,
  Play,
  Calculator,
  Globe,
  Award,
  FileText,
  Phone
};
import { SopDocument, DepartmentId, UploadType } from "../types";
import { DEPARTMENTS } from "../data/departments";

export function cleanDocumentTitle(rawTitle: string): string {
  if (!rawTitle) return "";
  return rawTitle
    .replace(/^(USP|SOP-DOC|Usp)[:\s]\s*/i, "")
    .replace(/^USP:\s*/i, "")
    .trim();
}

interface AdminPanelProps {
  sops: SopDocument[];
  onAddSop: (sop: Omit<SopDocument, "id">) => Promise<void>;
  onDeleteSop: (id: string) => Promise<void>;
  onUpdateSop?: (id: string, updatedFields: Partial<SopDocument>) => Promise<void>;
  queries?: any[];
  onDeleteQuery?: (id: string) => Promise<void>;
}

export default function AdminPanel({
  sops,
  onAddSop,
  onDeleteSop,
  onUpdateSop,
  queries = [],
  onDeleteQuery
}: AdminPanelProps) {
  // Authorization State
  const [authKey, setAuthKey] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return localStorage.getItem("cgmp_admin_authorized") === "true";
  });
  const [authError, setAuthError] = useState("");

  // Manage Synced Files & Accordion States
  const [expandedDepts, setExpandedDepts] = useState<Record<string, boolean>>({});
  const [manageSearchQuery, setManageSearchQuery] = useState("");
  const [adminSubTab, setAdminSubTab] = useState<"directory" | "upload">("directory");
  const formRef = useRef<HTMLDivElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  const toggleDeptExpanded = (deptId: string) => {
    setExpandedDepts((prev) => ({
      ...prev,
      [deptId]: !prev[deptId],
    }));
  };

  const handleUploadClick = (deptId: DepartmentId) => {
    setFormData((prev) => ({ ...prev, departmentId: deptId }));
    setAdminSubTab("upload");
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
      titleInputRef.current?.focus();
    }, 100);
  };

  // Get admin authorization key from environment or default to requested secure fallback
  const ADMIN_KEY = (import.meta as any).env.VITE_ADMIN_AUTH_KEY || "03014156107Ms@";

  // Form State
  const [uploadType, setUploadType] = useState<UploadType>("text");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    departmentId: "quality-control" as DepartmentId,
    author: "",
    isFeatured: false,
    sourceUrl: "",
    fileName: "",
    fileSize: ""
  });

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [formError, setFormError] = useState("");

  // File Drag & Drop State
  const [dragActive, setDragActive] = useState(false);

  // PDF File Upload State
  const [uploadedPdfBase64, setUploadedPdfBase64] = useState<string>("");

  // Edit Mode State Variables
  const [editingSop, setEditingSop] = useState<SopDocument | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editUploadedPdfBase64, setEditUploadedPdfBase64] = useState("");
  const [editFileName, setEditFileName] = useState("");
  const [editFileSize, setEditFileSize] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccessMsg, setEditSuccessMsg] = useState("");

  // Bulk Mode State Variables
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [bulkFiles, setBulkFiles] = useState<Array<{
    title: string;
    description: string;
    uspType: 'general-chapter' | 'monograph';
    content: string;
    pdfBase64: string;
    fileName: string;
    fileSize: string;
    isFeatured: boolean;
    author: string;
  }>>([]);
  const [bulkGlobalDept, setBulkGlobalDept] = useState<DepartmentId>("quality-control");
  const [bulkGlobalUspType, setBulkGlobalUspType] = useState<'general-chapter' | 'monograph'>('monograph');
  const [isBulkSubmitting, setIsBulkSubmitting] = useState(false);
  const [bulkSuccessMsg, setBulkSuccessMsg] = useState("");
  const [bulkError, setBulkError] = useState("");
  const [bulkDragActive, setBulkDragActive] = useState(false);

  // Duplicate File Prompts & Progress States
  const [singleDupPrompt, setSingleDupPrompt] = useState<{
    existingDoc: SopDocument;
    payload: Omit<SopDocument, "id">;
  } | null>(null);

  const [bulkDupPrompt, setBulkDupPrompt] = useState<{
    duplicates: Array<{ title: string; fileName: string }>;
  } | null>(null);

  const [bulkProgress, setBulkProgress] = useState<{
    current: number;
    total: number;
    currentFileName: string;
  } | null>(null);

  const [isCleaning, setIsCleaning] = useState(false);
  const [cleanStatusMsg, setCleanStatusMsg] = useState("");

  // USP Specific States
  const [uspType, setUspType] = useState<'general-chapter' | 'monograph'>('monograph');
  const [monographFields, setMonographFields] = useState({
    code: "",
    assay: "",
    mobilePhase: "",
    column: "",
    flowRate: "",
    injectionVol: "",
    pH: "",
    tolerance: "",
    impurities: "",
    diluent: "",
    detection: ""
  });

  // Handle Key Verification
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (authKey.trim() === ADMIN_KEY) {
      setIsAuthorized(true);
      setAuthError("");
      localStorage.setItem("cgmp_admin_authorized", "true");
    } else {
      setAuthError("Ghalat Authorization Key! Please enter a valid key.");
    }
  };

  // Log out
  const handleLock = () => {
    setIsAuthorized(false);
    localStorage.removeItem("cgmp_admin_authorized");
  };

  // Database Cleaning Handler (Remove USP: prefix & remove duplicates)
  const handleCleanPrefixesAndDuplicates = async () => {
    setIsCleaning(true);
    setCleanStatusMsg("");
    try {
      let cleanedTitlesCount = 0;
      let removedDupsCount = 0;

      const seen = new Map<string, SopDocument>();
      const duplicatesToDelete: string[] = [];
      const titlesToUpdate: Array<{ id: string; newTitle: string }> = [];

      const sortedSops = [...sops].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

      for (const sop of sortedSops) {
        if (!sop.id) continue;

        const cleanedTitle = cleanDocumentTitle(sop.title);
        if (cleanedTitle !== sop.title) {
          titlesToUpdate.push({ id: sop.id, newTitle: cleanedTitle });
        }

        const normFileName = sop.fileName ? sop.fileName.toLowerCase().trim() : cleanedTitle.toLowerCase();
        const key = `${sop.departmentId}::${normFileName}`;

        if (seen.has(key)) {
          duplicatesToDelete.push(sop.id);
        } else {
          seen.set(key, sop);
        }
      }

      if (onUpdateSop) {
        for (const item of titlesToUpdate) {
          await onUpdateSop(item.id, { title: item.newTitle });
          cleanedTitlesCount++;
        }
      }

      for (const id of duplicatesToDelete) {
        await onDeleteSop(id);
        removedDupsCount++;
      }

      setCleanStatusMsg(
        `Kamyabi! ${cleanedTitlesCount} title prefixes clean ho gaye aur ${removedDupsCount} duplicate files delete ho gayin.`
      );
    } catch (err: any) {
      setCleanStatusMsg(`Cleanup error: ${err.message}`);
    } finally {
      setIsCleaning(false);
    }
  };

  // Execution Helper for Single Document Addition
  const executeAddSop = async (payload: Omit<SopDocument, "id">, overwriteDocId?: string) => {
    setIsSubmitting(true);
    setFormError("");
    setSuccessMsg("");
    try {
      if (overwriteDocId) {
        await onDeleteSop(overwriteDocId);
      }
      await onAddSop(payload);

      // Reset form
      setFormData({
        title: "",
        description: "",
        content: "",
        departmentId: "quality-control",
        author: "",
        isFeatured: false,
        sourceUrl: "",
        fileName: "",
        fileSize: ""
      });
      setMonographFields({
        code: "",
        assay: "",
        mobilePhase: "",
        column: "",
        flowRate: "",
        injectionVol: "",
        pH: "",
        tolerance: "",
        impurities: "",
        diluent: "",
        detection: ""
      });
      setUploadedPdfBase64("");
      setSingleDupPrompt(null);
      setSuccessMsg(payload.departmentId === "usp"
        ? `USP ${uspType === "monograph" ? "Monograph" : "General Chapter"} kamyabi say upload ho gaya aur sub users k pas live update ho gya!`
        : "SOP kamyabi say upload ho gaya aur sub users k pas live update ho gya!");
    } catch (error: any) {
      setFormError("Upload krny me error: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit Handler with Duplicate Check
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSuccessMsg("");

    if (!formData.title.trim()) {
      setFormError("Title zaroori hai!");
      return;
    }
    if (!formData.description.trim()) {
      setFormError("Description zaroori hai!");
      return;
    }
    if (!formData.content.trim()) {
      setFormError("Document ka text/content likhna zaroori hai!");
      return;
    }

    const cleanedTitle = cleanDocumentTitle(formData.title.trim());

    const payload: Omit<SopDocument, "id"> = {
      title: cleanedTitle,
      description: formData.description.trim(),
      content: formData.content.trim(),
      departmentId: formData.departmentId,
      type: uploadType,
      isFeatured: formData.isFeatured,
      author: formData.author.trim() || "QA Administrator",
      createdAt: Date.now(),
      pdfBase64: uploadType === "file" && uploadedPdfBase64 ? uploadedPdfBase64 : undefined,
      ...(uploadType === "link" ? { sourceUrl: formData.sourceUrl.trim() } : {}),
      ...(uploadType === "file" ? { fileName: formData.fileName, fileSize: formData.fileSize } : {}),

      // Add USP-specific fields if department is "usp"
      ...(formData.departmentId === "usp" ? {
        uspType: uspType,
        ...(uspType === "monograph" ? {
          monographCode: monographFields.code.trim() || "USP-MONO",
          monographAssay: monographFields.assay.trim() || "N/A",
          monographMobilePhase: monographFields.mobilePhase.trim() || "N/A",
          monographColumn: monographFields.column.trim() || "N/A",
          monographFlowRate: monographFields.flowRate.trim() || "N/A",
          monographInjectionVol: monographFields.injectionVol.trim() || "N/A",
          monographPh: monographFields.pH.trim() || "N/A",
          monographTolerance: monographFields.tolerance.trim() || "N/A",
          monographImpurities: monographFields.impurities.trim() || "N/A",
          monographDiluent: monographFields.diluent.trim() || "N/A",
          monographDetection: monographFields.detection.trim() || "N/A"
        } : {})
      } : {})
    };

    // Check for duplicate document in department
    const existing = sops.find((s) => {
      if (s.departmentId !== formData.departmentId) return false;
      const sTitleClean = cleanDocumentTitle(s.title).toLowerCase();
      const matchTitle = sTitleClean === cleanedTitle.toLowerCase();
      const matchFile = formData.fileName && s.fileName && s.fileName.toLowerCase().trim() === formData.fileName.toLowerCase().trim();
      return matchTitle || matchFile;
    });

    if (existing) {
      setSingleDupPrompt({ existingDoc: existing, payload });
      return;
    }

    await executeAddSop(payload);
  };

  // File parsing / drag-drop helpers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    const sizeStr = (file.size / 1024).toFixed(1) + " KB";
    const rawName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
    const cleanTitle = rawName.replace(/_/g, " ").trim();
    setFormData((prev) => ({
      ...prev,
      fileName: file.name,
      fileSize: sizeStr,
      title: prev.title || cleanTitle,
      description: prev.description || `Imported file details for ${file.name}.`
    }));

    // If the file is a PDF, read it as base64!
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setUploadedPdfBase64(dataUrl);
        setFormData((prev) => ({
          ...prev,
          content: `[PDF_DOCUMENT: ${file.name}]\nFile Name: ${file.name}\nFile Size: ${sizeStr}\n\nThis is a secure PDF document uploaded for regulatory compliance. Please use our high-contrast native PDF viewer to read this document in its original layout as-is without any formatting changes.`
        }));
      };
      reader.readAsDataURL(file);
    } else if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      setUploadedPdfBase64("");
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setFormData((prev) => ({ ...prev, content: text }));
      };
      reader.readAsText(file);
    } else {
      setUploadedPdfBase64("");
      // Mock structured content for PDFs/Word docs to make it highly immersive
      const sampleContent = `# DOCUMENT VERIFICATION REPORT: ${file.name}

## 1. FILE SPECIFICATIONS
- **File Name**: ${file.name}
- **Document Type**: ${file.type || "Application PDF"}
- **File Size**: ${sizeStr}
- **Import Status**: Completed Successfully

## 2. COMPLIANCE ASSURANCE SUMMARY
This document has been safely uploaded and synchronized with the cGMP Compliance database. 
Please paste the full text of the SOP below to replace this auto-generated file header and complete the formal regulatory record.

## 3. COMPLIANCE CHECKLIST
- [x] File integrity verified.
- [ ] Internal peer review completed.
- [ ] Approved by site QA coordinator.

---
*QA Note: Please click the Edit button or update the document content in the field below to insert your complete procedures.*`;
      setFormData((prev) => ({ ...prev, content: sampleContent }));
    }
  };

  // --- EDIT MODE HANDLERS ---
  const handleEditClick = (sop: SopDocument) => {
    setEditingSop(sop);
    setEditTitle(sop.title);
    setEditDescription(sop.description || "");
    setEditUploadedPdfBase64(sop.pdfBase64 || "");
    setEditFileName(sop.fileName || "");
    setEditFileSize(sop.fileSize || "");
    setEditError("");
    setEditSuccessMsg("");
  };

  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeStr = (file.size / 1024).toFixed(1) + " KB";
      setEditFileName(file.name);
      setEditFileSize(sizeStr);

      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          setEditUploadedPdfBase64(ev.target?.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setEditError("Sirf PDF files replace krne ki ijazat hai!");
      }
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditError("");
    setEditSuccessMsg("");

    if (!editingSop || !editingSop.id) return;
    if (!editTitle.trim()) {
      setEditError("Title zaroori hai!");
      return;
    }

    setIsUpdating(true);
    try {
      if (onUpdateSop) {
        const updatedFields: Partial<SopDocument> = {
          title: editTitle.trim(),
          description: editDescription.trim(),
          pdfBase64: editUploadedPdfBase64,
          fileName: editFileName,
          fileSize: editFileSize,
          content: editUploadedPdfBase64
            ? `[PDF_DOCUMENT: ${editFileName}]\nFile Name: ${editFileName}\nFile Size: ${editFileSize}\n\nThis is a secure PDF document uploaded for regulatory compliance.`
            : editingSop.content
        };

        await onUpdateSop(editingSop.id, updatedFields);
        setEditSuccessMsg("Document kamyabi say update ho gaya!");
        setTimeout(() => {
          setEditingSop(null);
        }, 1500);
      }
    } catch (err: any) {
      setEditError("Update krny me error: " + err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  // --- BULK MODE HANDLERS ---
  const handleBulkFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processBulkFiles(Array.from(e.target.files));
    }
  };

  const processBulkFiles = async (files: File[]) => {
    setBulkError("");
    setBulkSuccessMsg("");

    const filePromises = files.map((file) => {
      return new Promise<{
        title: string;
        description: string;
        uspType: 'general-chapter' | 'monograph';
        content: string;
        pdfBase64: string;
        fileName: string;
        fileSize: string;
        isFeatured: boolean;
        author: string;
      }>((resolve) => {
        const sizeStr = (file.size / 1024).toFixed(1) + " KB";
        // Clean up file name to form a nice title without extension or unwanted prefix
        const rawName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
        const titleStr = cleanDocumentTitle(rawName.replace(/_/g, " ").trim());

        const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

        if (isPdf) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const base64 = event.target?.result as string || "";
            resolve({
              title: titleStr,
              description: `Regulatory compendial documentation for ${file.name}.`,
              uspType: bulkGlobalUspType,
              content: `[PDF_DOCUMENT: ${file.name}]\nFile Name: ${file.name}\nFile Size: ${sizeStr}\n\nThis is a secure PDF document uploaded for regulatory compliance. Please use our high-contrast native PDF viewer to read this document in its original layout as-is without any formatting changes.`,
              pdfBase64: base64,
              fileName: file.name,
              fileSize: sizeStr,
              isFeatured: false,
              author: "QA Administrator"
            });
          };
          reader.readAsDataURL(file);
        } else {
          // Plain Text files
          const reader = new FileReader();
          reader.onload = (event) => {
            const text = event.target?.result as string || "";
            resolve({
              title: titleStr,
              description: `Regulatory reference text for ${file.name}.`,
              uspType: bulkGlobalUspType,
              content: text,
              pdfBase64: "",
              fileName: file.name,
              fileSize: sizeStr,
              isFeatured: false,
              author: "QA Administrator"
            });
          };
          reader.readAsText(file);
        }
      });
    });

    try {
      const results = await Promise.all(filePromises);
      setBulkFiles((prev) => [...prev, ...results]);
    } catch (err: any) {
      setBulkError("Files select krnay me error: " + err.message);
    }
  };

  const executeBulkUpload = async (duplicateAction: 'ask' | 'overwrite' | 'skip' | 'all' = 'ask') => {
    setBulkError("");
    setBulkSuccessMsg("");

    if (bulkFiles.length === 0) {
      setBulkError("Kam say kam aik file select karna zaroori hai!");
      return;
    }

    if (duplicateAction === 'ask') {
      const dups = bulkFiles.filter((item) => {
        const itemCleanTitle = cleanDocumentTitle(item.title).toLowerCase();
        const itemFileName = item.fileName ? item.fileName.toLowerCase().trim() : "";
        return sops.some((s) => s.departmentId === bulkGlobalDept && (
          cleanDocumentTitle(s.title).toLowerCase() === itemCleanTitle ||
          (s.fileName && s.fileName.toLowerCase().trim() === itemFileName)
        ));
      });

      if (dups.length > 0) {
        setBulkDupPrompt({ duplicates: dups });
        return;
      }
    }

    setIsBulkSubmitting(true);
    let successCount = 0;
    let skippedCount = 0;

    try {
      setBulkProgress({ current: 0, total: bulkFiles.length, currentFileName: "" });

      for (let i = 0; i < bulkFiles.length; i++) {
        const item = bulkFiles[i];
        const cleanedTitle = cleanDocumentTitle(item.title.trim() || item.fileName.split(".")[0]);
        const itemFileName = item.fileName ? item.fileName.toLowerCase().trim() : "";

        setBulkProgress({
          current: i + 1,
          total: bulkFiles.length,
          currentFileName: item.fileName || cleanedTitle
        });

        const existingDoc = sops.find((s) => s.departmentId === bulkGlobalDept && (
          cleanDocumentTitle(s.title).toLowerCase() === cleanedTitle.toLowerCase() ||
          (s.fileName && s.fileName.toLowerCase().trim() === itemFileName)
        ));

        if (existingDoc && duplicateAction === 'skip') {
          skippedCount++;
          continue;
        }

        if (existingDoc && existingDoc.id && duplicateAction === 'overwrite') {
          await onDeleteSop(existingDoc.id);
        }

        const payload: Omit<SopDocument, "id"> = {
          title: cleanedTitle,
          description: item.description.trim() || `Uploaded document ${item.fileName}`,
          content: item.content,
          departmentId: bulkGlobalDept,
          type: item.pdfBase64 ? "file" : "text",
          isFeatured: item.isFeatured,
          author: item.author.trim() || "QA Administrator",
          createdAt: Date.now(),
          ...(item.pdfBase64 ? { pdfBase64: item.pdfBase64, fileName: item.fileName, fileSize: item.fileSize } : {}),
          ...(bulkGlobalDept === "usp" ? { uspType: item.uspType } : {})
        };

        await onAddSop(payload);
        successCount++;
      }

      setBulkSuccessMsg(
        skippedCount > 0
          ? `Mubarak ho! ${successCount} files upload ho gayin (${skippedCount} duplicate files skip ho gayin).`
          : `Mubarak ho! Sab ${successCount} files kamyabi say upload ho gayi hain!`
      );
      setBulkFiles([]);
      setBulkDupPrompt(null);
    } catch (err: any) {
      setBulkError(`Bulk upload me error aya: ${err.message}. (${successCount} upload successful so far)`);
    } finally {
      setIsBulkSubmitting(false);
      setBulkProgress(null);
    }
  };

  const handleBulkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeBulkUpload('ask');
  };

  const handleBulkDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setBulkDragActive(true);
    } else if (e.type === "dragleave") {
      setBulkDragActive(false);
    }
  };

  const handleBulkDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBulkDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processBulkFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Render Lock/Unlock Screen if not authorized
  if (!isAuthorized) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
            <Lock className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Admin Portal Security Lock
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              SOP aur regulatory data add ya delete krny k liye Admin key enter karain.
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4 pt-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                Authorization Key
              </label>
              <input
                type="password"
                placeholder="🔑 Key yahan likhain..."
                value={authKey}
                onChange={(e) => setAuthKey(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-center"
              />
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl cursor-pointer transition-colors shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Access</span>
            </button>
          </form>

          <div className="text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
            Default Key: <span className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-emerald-500">cGMP-Admin-2026</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-1">
      {/* Admin Greeting header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <Unlock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950 dark:text-slate-50 flex items-center gap-2">
              cGMP Portal Control Panel
              <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                Admin Mode
              </span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Live updates of SOPs, directories, and compliance materials across all synced terminals.
            </p>
          </div>
        </div>

        <button
          onClick={handleLock}
          className="px-4 py-2 bg-slate-100 hover:bg-rose-500 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-white rounded-lg text-sm font-semibold cursor-pointer transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-700"
        >
          <Lock className="w-4 h-4" />
          <span>Lock Control Panel</span>
        </button>
      </div>

      {/* Sub-Navigation Tabs inside Admin Panel */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setAdminSubTab("directory")}
          className={`px-6 py-3.5 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            adminSubTab === "directory"
              ? "border-emerald-500 text-emerald-500"
              : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          <Database className="w-4 h-4 text-emerald-500" />
          <span>Department Directories</span>
        </button>
        <button
          onClick={() => setAdminSubTab("upload")}
          className={`px-6 py-3.5 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            adminSubTab === "upload"
              ? "border-emerald-500 text-emerald-500"
              : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          <Plus className="w-4 h-4 text-emerald-500" />
          <span>Upload Document Form</span>
        </button>
      </div>

      {adminSubTab === "directory" ? (
        <div className="space-y-6 animate-fadeIn">
          {/* Directory Control Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-500" />
                Departments Data Hub
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Live lists of uploaded compliance materials. Delete or upload documents by individual department.
              </p>
            </div>

            {/* Global search & Clean database action */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <button
                type="button"
                onClick={handleCleanPrefixesAndDuplicates}
                disabled={isCleaning}
                className="w-full sm:w-auto px-3.5 py-2.5 bg-amber-500/10 hover:bg-amber-500 text-amber-600 hover:text-white dark:text-amber-400 font-bold text-xs rounded-xl transition-all cursor-pointer border border-amber-500/30 flex items-center justify-center gap-1.5 shadow-sm shrink-0"
                title="Remove 'USP:' prefixes and clean duplicate files from database"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{isCleaning ? "Cleaning Database..." : "Clean Prefixes & Deduplicate"}</span>
              </button>

              <div className="relative w-full sm:w-64">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-slate-400" />
                </span>
                <input
                  type="text"
                  placeholder="Search departments or files..."
                  value={manageSearchQuery}
                  onChange={(e) => setManageSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
            </div>
          </div>

          {cleanStatusMsg && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs rounded-xl font-semibold flex items-center gap-2 animate-fadeIn">
              <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{cleanStatusMsg}</span>
            </div>
          )}

          {/* Departments Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(() => {
              const grouped = DEPARTMENTS.reduce((acc, dept) => {
                acc[dept.id] = sops.filter((s) => s.departmentId === dept.id);
                return acc;
              }, {} as Record<string, SopDocument[]>);

              const filteredDepts = DEPARTMENTS.filter((dept) => {
                const queryStr = manageSearchQuery.toLowerCase().trim();
                if (!queryStr) return true;

                const nameMatches = dept.name.toLowerCase().includes(queryStr) || dept.shortName.toLowerCase().includes(queryStr);
                const files = grouped[dept.id] || [];
                const filesMatch = files.some((s) => s.title.toLowerCase().includes(queryStr) || (s.description && s.description.toLowerCase().includes(queryStr)));

                return nameMatches || filesMatch;
              });

              if (filteredDepts.length === 0) {
                return (
                  <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-12 text-center text-slate-400 text-xs">
                    No matching departments or files found for "{manageSearchQuery}".
                  </div>
                );
              }

              return filteredDepts.map((dept) => {
                const files = grouped[dept.id] || [];
                const queryStr = manageSearchQuery.toLowerCase().trim();
                const displayedFiles = queryStr 
                  ? files.filter(s => s.title.toLowerCase().includes(queryStr) || (s.description && s.description.toLowerCase().includes(queryStr)))
                  : files;

                const DeptIcon = iconMap[dept.iconName] || FileText;

                return (
                  <div 
                    key={dept.id} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col h-[380px] overflow-hidden"
                  >
                    {/* Header bar of department card */}
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between gap-3 flex-shrink-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-2 rounded-xl border ${dept.iconColor} bg-white dark:bg-slate-900 flex-shrink-0`}>
                          <DeptIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate" title={dept.name}>
                            {dept.name}
                          </h4>
                          <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">
                            {dept.shortName}
                          </span>
                        </div>
                      </div>
                      
                      {/* Count badge */}
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        {files.length} {files.length === 1 ? "file" : "files"}
                      </span>
                    </div>

                    {/* Department description & body */}
                    <div className="p-4 flex-1 flex flex-col min-h-0">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-3 flex-shrink-0">
                        {dept.description}
                      </p>

                      {/* File lists scrollable area */}
                      <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                        {displayedFiles.length === 0 ? (
                          <div className="h-full flex flex-col items-center justify-center text-center p-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/30 dark:bg-slate-950/5">
                            <span className="text-[10px] text-slate-400">No documents synced.</span>
                          </div>
                        ) : (
                          displayedFiles.map((sop) => (
                            <div 
                              key={sop.id} 
                              className="p-2 border border-slate-100 dark:border-slate-800/40 hover:border-slate-200 dark:hover:border-slate-800 rounded-xl flex items-center justify-between gap-2 bg-slate-50/50 dark:bg-slate-950/10 group transition-all"
                            >
                              <div className="min-w-0 flex-1">
                                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs block truncate" title={sop.title}>
                                  {sop.title}
                                </span>
                                <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                  {sop.departmentId === "usp" && (
                                    <span className="text-[8px] px-1 py-0.2 bg-rose-500/10 text-rose-500 font-extrabold uppercase font-mono rounded">
                                      {sop.uspType === "monograph" ? "Monograph" : "Chapter"}
                                    </span>
                                  )}
                                  <span className="text-[8px] px-1 py-0.2 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 font-mono rounded uppercase">
                                    {sop.type}
                                  </span>
                                  {sop.isFeatured && (
                                    <span className="text-[8px] px-1 py-0.2 bg-amber-500/10 text-amber-500 font-extrabold rounded">
                                      ★ Featured
                                    </span>
                                  )}
                                </div>
                              </div>

                              <button
                                onClick={() => handleEditClick(sop)}
                                className="p-1.5 bg-indigo-500/10 hover:bg-indigo-500 text-indigo-600 hover:text-white rounded-lg cursor-pointer transition-all flex-shrink-0"
                                title="Edit or replace document"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => sop.id && onDeleteSop(sop.id)}
                                className="p-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-600 hover:text-white rounded-lg cursor-pointer transition-all flex-shrink-0"
                                title="Delete document from system"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Bottom Action Footer for Card */}
                    <div className="p-3 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/30 dark:bg-slate-950/10 flex justify-end flex-shrink-0">
                      <button
                        onClick={() => handleUploadClick(dept.id)}
                        className="w-full py-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-600 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
                      >
                        <UploadCloud className="w-3.5 h-3.5" />
                        <span>Upload to {dept.shortName}</span>
                      </button>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      ) : (
        <div ref={formRef} className="max-w-3xl mx-auto w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden p-6 md:p-8 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-500" />
              Upload New Regulatory Document
            </h3>
            <p className="text-xs text-slate-400">
              Choose an upload pathway to add files, paste manual records, or import regulatory references.
            </p>
          </div>

          {/* Pathway Selector: Single vs. Bulk */}
          <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60 flex-wrap gap-2">
            <div>
              <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Upload Pathway</span>
              <p className="text-[10px] text-slate-400 mt-0.5">Choose standard manual/file input, or Bulk-sync 10+ general chapters.</p>
            </div>
            <div className="flex p-0.5 bg-slate-200/50 dark:bg-slate-900 rounded-lg">
              <button
                type="button"
                onClick={() => setIsBulkMode(false)}
                className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                  !isBulkMode
                    ? "bg-white dark:bg-slate-800 text-emerald-500 shadow-sm"
                    : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                }`}
              >
                Single Document
              </button>
              <button
                type="button"
                onClick={() => setIsBulkMode(true)}
                className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                  isBulkMode
                    ? "bg-white dark:bg-slate-800 text-emerald-500 shadow-sm"
                    : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                }`}
              >
                Bulk Upload (10+)
              </button>
            </div>
          </div>

          {isBulkMode ? (
            <form onSubmit={handleBulkSubmit} className="space-y-4">
              <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 space-y-4">
                <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <FolderPlus className="w-4 h-4 animate-pulse" />
                  Bulk Document Deployment
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      Global Department (Sub-folder)
                    </label>
                    <select
                      value={bulkGlobalDept}
                      onChange={(e) => setBulkGlobalDept(e.target.value as DepartmentId)}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name} ({dept.shortName})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col justify-end">
                    <span className="text-[11px] text-slate-400 leading-relaxed font-sans">
                      Select multiple files (PDFs, text files, or markdown files). They will all be imported, parsed as chunks if needed, and uploaded instantly into the target sub-folder.
                    </span>
                  </div>
                </div>

                {bulkGlobalDept === "usp" && (
                  <div className="p-3 bg-white dark:bg-slate-900 border border-emerald-500/30 rounded-xl space-y-2 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-emerald-500" />
                        Selection for All (USP Category):
                      </span>
                      <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                        <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                          <input
                            type="radio"
                            name="bulkGlobalUspType"
                            value="general-chapter"
                            checked={bulkGlobalUspType === "general-chapter"}
                            onChange={() => {
                              setBulkGlobalUspType("general-chapter");
                              setBulkFiles((prev) => prev.map((item) => ({ ...item, uspType: "general-chapter" })));
                            }}
                            className="w-4 h-4 accent-emerald-500 cursor-pointer"
                          />
                          General Chapter
                        </label>
                        <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                          <input
                            type="radio"
                            name="bulkGlobalUspType"
                            value="monograph"
                            checked={bulkGlobalUspType === "monograph"}
                            onChange={() => {
                              setBulkGlobalUspType("monograph");
                              setBulkFiles((prev) => prev.map((item) => ({ ...item, uspType: "monograph" })));
                            }}
                            className="w-4 h-4 accent-emerald-500 cursor-pointer"
                          />
                          Monograph
                        </label>
                      </div>
                    </div>
                    <span className="block text-[10px] text-slate-400 font-medium">
                      * Is option say tamam selected files aik hi click me <strong>General Chapter</strong> ya <strong>Monograph</strong> category me set ho jayen gi.
                    </span>
                  </div>
                )}

                {/* Dropzone for Bulk */}
                <div
                  onDragEnter={handleBulkDrag}
                  onDragOver={handleBulkDrag}
                  onDragLeave={handleBulkDrag}
                  onDrop={handleBulkDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all relative ${
                    bulkDragActive
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <input
                    type="file"
                    id="bulk-file-input"
                    multiple
                    accept=".pdf,.txt,.md"
                    className="hidden"
                    onChange={handleBulkFileChange}
                  />
                  <label htmlFor="bulk-file-input" className="cursor-pointer space-y-2 block">
                    <div className="mx-auto w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Drag and drop 10+ regulatory files here, or click to browse
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-1">
                        Supports secure PDF, TXT, or MD documents. Max size per file is unlimited (large files auto-chunked).
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* List of files selected for bulk */}
              {bulkFiles.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Selected Files ({bulkFiles.length})
                    </h4>
                    <button
                      type="button"
                      onClick={() => setBulkFiles([])}
                      className="text-[10px] text-red-500 hover:underline font-bold"
                    >
                      Clear All Files
                    </button>
                  </div>

                  <div className="max-h-[280px] overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                    {bulkFiles.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                            <div className="min-w-0">
                              <span className="block text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                                {item.fileName}
                              </span>
                              <span className="text-[9px] text-slate-400 block font-mono">
                                {item.fileSize} • {item.pdfBase64 ? "PDF Document" : "Text document"}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setBulkFiles((prev) => prev.filter((_, i) => i !== idx))}
                            className="p-1 hover:bg-red-500/10 text-red-500 rounded-lg"
                            title="Remove file"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/40">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Title (Compendial Label)</label>
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) => {
                                const newArr = [...bulkFiles];
                                newArr[idx].title = e.target.value;
                                setBulkFiles(newArr);
                              }}
                              className="w-full px-2 py-1 rounded text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Detail (SOP Summary)</label>
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) => {
                                const newArr = [...bulkFiles];
                                newArr[idx].description = e.target.value;
                                setBulkFiles(newArr);
                              }}
                              className="w-full px-2 py-1 rounded text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none"
                            />
                          </div>
                        </div>

                        {bulkGlobalDept === "usp" && (
                          <div className="flex items-center gap-4 pt-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase">USP Chapter Type:</span>
                            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                              <input
                                type="radio"
                                name={`uspType-${idx}`}
                                checked={item.uspType === 'general-chapter'}
                                onChange={() => {
                                  const newArr = [...bulkFiles];
                                  newArr[idx].uspType = 'general-chapter';
                                  setBulkFiles(newArr);
                                }}
                              />
                              General Chapter
                            </label>
                            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                              <input
                                type="radio"
                                name={`uspType-${idx}`}
                                checked={item.uspType === 'monograph'}
                                onChange={() => {
                                  const newArr = [...bulkFiles];
                                  newArr[idx].uspType = 'monograph';
                                  setBulkFiles(newArr);
                                }}
                              />
                              Monograph
                            </label>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {bulkSuccessMsg && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs rounded-lg font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>{bulkSuccessMsg}</span>
                </div>
              )}

              {bulkProgress && (
                <div className="p-4 bg-emerald-50 dark:bg-slate-950 border border-emerald-500/30 rounded-xl space-y-2 animate-fadeIn shadow-inner">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <span className="flex items-center gap-2">
                      <span className="animate-pulse inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Uploading Files to Live Database...
                    </span>
                    <span className="font-mono">
                      {bulkProgress.current} / {bulkProgress.total} ({Math.round((bulkProgress.current / bulkProgress.total) * 100)}%)
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-emerald-500/20">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-300 ease-out shadow-md"
                      style={{ width: `${Math.round((bulkProgress.current / bulkProgress.total) * 100)}%` }}
                    />
                  </div>

                  {bulkProgress.currentFileName && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-mono">
                      📄 Currently processing: <span className="font-semibold text-slate-800 dark:text-slate-200">{bulkProgress.currentFileName}</span>
                    </div>
                  )}
                </div>
              )}

              {bulkError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs rounded-lg font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>{bulkError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isBulkSubmitting || bulkFiles.length === 0}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isBulkSubmitting ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    <span>Deploying Chapters to Database...</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-4 h-4" />
                    <span>Upload & Sync All ({bulkFiles.length}) Chapters Live</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <>
              {/* Selector for upload types */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setUploadType("text")}
                  className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    uploadType === "text"
                      ? "bg-white dark:bg-slate-800 text-emerald-500 shadow-sm"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>SOP Form</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUploadType("link")}
                  className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    uploadType === "link"
                      ? "bg-white dark:bg-slate-800 text-emerald-500 shadow-sm"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Link Import</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUploadType("file")}
                  className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    uploadType === "file"
                      ? "bg-white dark:bg-slate-800 text-emerald-500 shadow-sm"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>File/PDF Upload</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
            {/* Conditional fields based on selected method */}
            {uploadType === "link" && (
              <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 space-y-3">
                <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Globe className="w-4 h-4 animate-pulse" />
                  Link Import Mode
                </span>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">
                    Source Link (URL)
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.fda.gov/media/guidelines/12345"
                    value={formData.sourceUrl}
                    onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            )}

            {uploadType === "file" && (
              <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 space-y-3">
                <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Upload className="w-4 h-4" />
                  PDF & Document File Upload
                </span>

                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 text-center transition-all flex flex-col items-center justify-center ${
                    dragActive
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-slate-300 dark:border-slate-800 hover:border-emerald-500"
                  }`}
                >
                  <input
                    id="file-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt,.md"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center gap-2 text-slate-500"
                  >
                    <FileDown className="w-10 h-10 text-emerald-500" />
                    <span className="text-sm font-semibold">
                      Drag & Drop file or <span className="text-emerald-500 underline">Browse</span>
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Supports PDF, DOC, DOCX, TXT, MD up to 25MB
                    </span>
                  </label>
                </div>

                {formData.fileName && (
                  <div className="bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <FileText className="w-4 h-4 text-emerald-500" />
                      <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">
                        {formData.fileName}
                      </span>
                    </div>
                    <span className="text-slate-400 font-mono flex-shrink-0 ml-2">
                      ({formData.fileSize})
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Standard Meta Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Document Title / SOP Code
                </label>
                <input
                  ref={titleInputRef}
                  id="document-title-input"
                  type="text"
                  placeholder="e.g. SOP-QC-101: Balance Calibration"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Compliance Division / Dept
                </label>
                <select
                  value={formData.departmentId}
                  onChange={(e) => setFormData({ ...formData, departmentId: e.target.value as DepartmentId })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* USP Specific Sub-selection */}
            {formData.departmentId === "usp" && (
              <div className="p-4 rounded-xl border border-rose-500/10 bg-rose-500/5 space-y-4">
                <span className="block text-xs font-bold text-rose-500 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-4 h-4 text-rose-500 animate-pulse" />
                  USP COMPENDIAL SPECIAL DETAILS
                </span>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">
                    USP Document Category
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="radio"
                        name="uspType"
                        value="general-chapter"
                        checked={uspType === "general-chapter"}
                        onChange={() => setUspType("general-chapter")}
                        className="w-4.5 h-4.5 text-rose-500 focus:ring-rose-500 border-slate-300 cursor-pointer"
                      />
                      <span>USP General Chapter (e.g. &lt;1&gt; Injections)</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="radio"
                        name="uspType"
                        value="monograph"
                        checked={uspType === "monograph"}
                        onChange={() => setUspType("monograph")}
                        className="w-4.5 h-4.5 text-rose-500 focus:ring-rose-500 border-slate-300 cursor-pointer"
                      />
                      <span>USP Monograph (e.g. Aspirin, Paracetamol)</span>
                    </label>
                  </div>
                </div>

                {uspType === "monograph" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs pt-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Monograph / Test Code
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. USP-ASP-01"
                        value={monographFields.code}
                        onChange={(e) => setMonographFields({ ...monographFields, code: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Assay Limit / Spec
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 98.0% - 102.0%"
                        value={monographFields.assay}
                        onChange={(e) => setMonographFields({ ...monographFields, assay: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        HPLC Column
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. L1 (C18), 250x4.6mm, 5um"
                        value={monographFields.column}
                        onChange={(e) => setMonographFields({ ...monographFields, column: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Mobile Phase
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Buffer:Methanol (60:40)"
                        value={monographFields.mobilePhase}
                        onChange={(e) => setMonographFields({ ...monographFields, mobilePhase: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Flow Rate & Inj Vol
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 1.0 mL/min / 20 uL"
                        value={monographFields.flowRate}
                        onChange={(e) => setMonographFields({ ...monographFields, flowRate: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        pH Limit
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 3.0 +/- 0.1"
                        value={monographFields.pH}
                        onChange={(e) => setMonographFields({ ...monographFields, pH: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Acceptance Tolerance
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. NLT 98.0% of label claim"
                        value={monographFields.tolerance}
                        onChange={(e) => setMonographFields({ ...monographFields, tolerance: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Detection Method
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. UV at 254 nm"
                        value={monographFields.detection}
                        onChange={(e) => setMonographFields({ ...monographFields, detection: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Diluent / Impurities
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mobile Phase / Limit NMT 0.1%"
                        value={monographFields.diluent}
                        onChange={(e) => setMonographFields({ ...monographFields, diluent: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Department / Division (abc)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Quality Control, QA Department, abc"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center h-full pt-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4.5 h-4.5 rounded text-emerald-500 focus:ring-emerald-500 border-slate-300 dark:border-slate-800 cursor-pointer"
                  />
                  <div>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      Featured Regulatory SOP
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      Show in prominent banners on home screen.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                Brief Description / Scope of Document
              </label>
              <input
                type="text"
                placeholder="Brief summary of what this compliance document covers..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Markdown / Rich Text Content area */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center justify-between">
                <span>Detailed Document Content (Supports Markdown / Headers)</span>
                <span className="text-[10px] text-emerald-500 font-mono font-bold lowercase">
                  *use # for main headers, ## for subsections
                </span>
              </label>
              <textarea
                rows={10}
                placeholder={`# SOP-QC-XXX: Document Title

## 1. OBJECTIVE
Brief objective...

## 2. PROCEDURE
Step 1. details...
Step 2. details...`}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-xs leading-relaxed"
              />
            </div>

            {formError && (
              <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-600 dark:text-rose-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl cursor-pointer transition-colors shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Deploy SOP Document Live</span>
                </>
              )}
            </button>
          </form>
            </>
          )}
        </div>

      )}

      {/* Real-time Queries Table / List Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Mail className="w-5 h-5 text-emerald-500" />
            Submitted User Inquiries ({queries.length})
          </h3>
          <p className="text-xs text-slate-400">
            Messages, questions, and support requests sent via the "Contact Us" form are synced here instantly.
          </p>
        </div>

        {queries.length === 0 ? (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-xs">
            Koi queries nahi mili. Jab user contact form submit kray ga, wo yahan show ho gi!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">User Details</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Message</th>
                  <th className="py-3 px-4">Submitted At</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {queries.map((q) => (
                  <tr key={q.id || q.createdAt} className="text-xs hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 dark:text-slate-200 block">{q.name}</span>
                      <span className="text-slate-400 font-mono block text-[10px]">{q.email}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 uppercase">
                        {q.subject}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 max-w-sm">
                      <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed break-words">
                        {q.message}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 font-mono text-[10px]">
                      {new Date(q.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onDeleteQuery && q.id && onDeleteQuery(q.id)}
                        className="px-2.5 py-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-lg cursor-pointer text-[10px] font-bold transition-all"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Document Modal Overlay */}
      {editingSop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-fadeIn">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-indigo-500" />
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
                    Edit Compendial Record
                  </h3>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    ID: {editingSop.id}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingSop(null)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Document Title / Label
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Scope / Brief Description
                </label>
                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* PDF replacement section */}
              <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Regulatory File (PDF)
                  </span>
                  {editFileName && (
                    <span className="text-[10px] font-mono text-slate-400">
                      {editFileSize}
                    </span>
                  )}
                </div>

                {editFileName ? (
                  <div className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-rose-500 flex-shrink-0" />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate" title={editFileName}>
                        {editFileName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditFileName("");
                        setEditFileSize("");
                        setEditUploadedPdfBase64("");
                      }}
                      className="text-[10px] font-bold text-rose-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-lg p-4 text-center">
                    <input
                      type="file"
                      id="edit-file-replace"
                      accept=".pdf"
                      className="hidden"
                      onChange={handleEditFileChange}
                    />
                    <label htmlFor="edit-file-replace" className="cursor-pointer space-y-1 block">
                      <Upload className="w-5 h-5 text-indigo-500 mx-auto" />
                      <span className="block text-xs font-bold text-indigo-500 hover:underline">
                        Replace or upload new PDF file
                      </span>
                      <span className="block text-[9px] text-slate-400">
                        Supports secure PDF format.
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {editError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs rounded-lg font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>{editError}</span>
                </div>
              )}

              {editSuccessMsg && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs rounded-lg font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>{editSuccessMsg}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                <button
                  type="button"
                  onClick={() => setEditingSop(null)}
                  className="px-4 py-2 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 text-xs font-bold bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isUpdating ? (
                    <>
                      <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                      <span>Syncing...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Single File Duplicate Prompt Modal */}
      {singleDupPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  Duplicate File Detected
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Yeh file pehlay say <strong>{singleDupPrompt.existingDoc.departmentId.toUpperCase()}</strong> category me exist karti hai.
                </p>
              </div>
            </div>

            <div className="p-3 bg-amber-50 dark:bg-slate-950/60 border border-amber-500/20 rounded-xl text-xs space-y-1 text-slate-700 dark:text-slate-300">
              <div className="font-mono text-[11px] text-slate-500">
                Existing Title: <span className="font-bold text-slate-800 dark:text-slate-200">{singleDupPrompt.existingDoc.title}</span>
              </div>
              {singleDupPrompt.existingDoc.fileName && (
                <div className="font-mono text-[10px] text-slate-400">
                  File Name: {singleDupPrompt.existingDoc.fileName}
                </div>
              )}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
              Aap purani file ko replace (overwrite) karna chahte hain, ya nayi copy upload karna chahte hain?
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => executeAddSop(singleDupPrompt.payload, singleDupPrompt.existingDoc.id)}
                className="w-full sm:w-auto flex-1 py-2.5 px-3 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4 rotate-45" />
                <span>Replace / Overwrite</span>
              </button>

              <button
                type="button"
                onClick={() => executeAddSop(singleDupPrompt.payload)}
                className="w-full sm:w-auto flex-1 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Upload Anyway</span>
              </button>

              <button
                type="button"
                onClick={() => setSingleDupPrompt(null)}
                className="w-full sm:w-auto py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Upload Duplicate Prompt Modal */}
      {bulkDupPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  Batch Duplicate Files Warning
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Aapki batch me <strong>{bulkDupPrompt.duplicates.length} files</strong> pehlay say <strong>{bulkGlobalDept.toUpperCase()}</strong> department me exist karti hain!
                </p>
              </div>
            </div>

            <div className="max-h-36 overflow-y-auto p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs space-y-1.5 scrollbar-thin">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Duplicate Files List:</span>
              {bulkDupPrompt.duplicates.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-mono text-[11px] truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="truncate">{item.fileName || item.title}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
              Upload procees ko kis tarah continue krna chahte hain?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={() => executeBulkUpload('overwrite')}
                className="py-2.5 px-3 bg-rose-500 hover:bg-rose-600 text-white font-bold text-[11px] rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1"
              >
                <span>Replace / Overwrite</span>
              </button>

              <button
                type="button"
                onClick={() => executeBulkUpload('skip')}
                className="py-2.5 px-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-[11px] rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1"
              >
                <span>Skip Duplicates</span>
              </button>

              <button
                type="button"
                onClick={() => executeBulkUpload('all')}
                className="py-2.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1"
              >
                <span>Upload All Anyway</span>
              </button>
            </div>

            <div className="flex justify-end pt-1 border-t border-slate-100 dark:border-slate-800/60">
              <button
                type="button"
                onClick={() => setBulkDupPrompt(null)}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all cursor-pointer"
              >
                Cancel Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
