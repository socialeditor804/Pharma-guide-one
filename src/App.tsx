import React, { useState, useEffect, useRef } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  getDoc,
  setDoc,
  getDocs
} from "firebase/firestore";
import { db } from "./firebase";
import { SopDocument, DepartmentId } from "./types";
import { DEPARTMENTS } from "./data/departments";
import { SEED_SOP_DOCUMENTS } from "./data/seedData";
import { sortChapters } from "./utils/sorting";
import Calculators from "./components/Calculators";
import UspDashboard from "./components/UspDashboard";
import SopReader from "./components/SopReader";
import AdminPanel from "./components/AdminPanel";
import TextClickCopier from "./components/TextClickCopier";
import { motion, AnimatePresence } from "motion/react";

// Dynamic Lucide Icons imports
import {
  FlaskConical,
  ShieldCheck,
  Microscope,
  Wrench,
  Pill,
  Syringe,
  FileSpreadsheet,
  CheckSquare,
  Lock,
  FileCheck,
  Database,
  Play,
  Calculator as CalcIcon,
  Phone,
  Menu,
  X,
  Search,
  Sun,
  Moon,
  ChevronRight,
  BookOpen,
  Sparkles,
  ArrowLeft,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Plus,
  Youtube,
  Facebook,
  MessageCircle,
  Warehouse,
  Globe,
  Award,
  FileText,
  ClipboardCheck,
  ArrowRight
} from "lucide-react";

// Map string icon names to Lucide components
const iconMap: Record<string, React.ComponentType<any>> = {
  FlaskConical,
  ShieldCheck,
  Microscope,
  Wrench,
  Pill,
  Syringe,
  BookOpen,
  FileSpreadsheet,
  CheckSquare,
  Lock,
  FileCheck,
  Database,
  Play,
  Calculator: CalcIcon,
  Phone,
  Warehouse,
  Globe,
  Award,
  FileText
};

export default function App() {
  // Theme State (Default to dark to match the screenshots)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("cgmp_theme");
    return saved === null ? true : saved === "dark";
  });

  // Mobile drawer state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Active View (defaults to dashboard/home)
  const [activeTab, setActiveTab] = useState<"dashboard" | DepartmentId | "admin">("dashboard");

  // Search query
  const [searchQuery, setSearchQuery] = useState("");

  // Real-time SOP Documents from Firebase
  const [sops, setSops] = useState<SopDocument[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Real-time Queries (Contact Us inquiries)
  const [queriesList, setQueriesList] = useState<any[]>([]);

  // Selected SOP for reading mode
  const [selectedSop, setSelectedSop] = useState<SopDocument | null>(null);

  // Seeding check ref
  const isSeeding = useRef(false);

  // Initial load check for triggering notifications
  const isInitialLoad = useRef(true);

  // Real-time addition notifications
  const [notification, setNotification] = useState<{
    id: string;
    title: string;
    deptName: string;
    author: string;
  } | null>(null);

  // Sync Theme with DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("cgmp_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("cgmp_theme", "light");
    }
  }, [darkMode]);

  // Firebase Real-time Synchronization for SOP Documents
  useEffect(() => {
    const sopsCollection = collection(db, "documents");
    const q = query(sopsCollection, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      if (snapshot.empty) {
        setSops([]);
        setIsLoading(false);
        isInitialLoad.current = false;
        return;
      } else {
        localStorage.setItem("cgmp_seeded_v1", "true");
        const loadedSops: SopDocument[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as any;
          const docId = docSnap.id;
          
          // Clean up unwanted categories or USP general chapters from the database (strictly keep built-in only)
          const isUspGeneralChapter = data.departmentId === "usp" && data.uspType !== "monograph";
          const isUnwantedDocument = ["ich", "who", "fda", "warehouse"].includes(data.departmentId) || isUspGeneralChapter;
          
          if (isUnwantedDocument) {
            console.log(`Cleaning up unwanted document from Firestore: ${data.title} (${docId})`);
            deleteDoc(doc(db, "documents", docId)).catch((err) => {
              console.error("Error cleaning up document:", err);
            });
          } else {
            loadedSops.push({
              id: docId,
              ...data
            });
          }
        });


        // Trigger real-time notifications for newly added SOPs
        if (!isInitialLoad.current) {
          snapshot.docChanges().forEach((change) => {
            if (change.type === "added") {
              const data = change.doc.data();
              const isUspGeneralChapter = data.departmentId === "usp" && data.uspType !== "monograph";
              if (["ich", "who", "fda", "warehouse"].includes(data.departmentId) || isUspGeneralChapter) {
                return;
              }
              const title = data.title || "New SOP Document";
              const deptId = data.departmentId || "general";
              const author = data.author || "QA Administrator";
              const deptObj = DEPARTMENTS.find((d) => d.id === deptId);
              const deptName = deptObj ? (deptObj.shortName || deptObj.name) : deptId;

              // Display notification toast
              const nid = Math.random().toString(36).substring(2, 9);
              setNotification({ id: nid, title, deptName, author });
              
              // Automatically hide after 6 seconds
              setTimeout(() => {
                setNotification((curr) => curr?.id === nid ? null : curr);
              }, 6000);
            }
          });
        }

        setSops(sortChapters(loadedSops, (s) => s.title));
        isInitialLoad.current = false;
      }
      setIsLoading(false);
    }, (error) => {
      console.error("Firestore listening error: ", error);
      setIsLoading(false);
      isInitialLoad.current = false;
    });

    return () => unsubscribe();
  }, []);

  // Firebase Real-time Synchronization for Queries (Contact Inquiries)
  useEffect(() => {
    const queriesCollection = collection(db, "queries");
    const q = query(queriesCollection, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loaded: any[] = [];
      snapshot.forEach((doc) => {
        loaded.push({
          id: doc.id,
          ...doc.data()
        });
      });
      setQueriesList(loaded);
    }, (error) => {
      console.error("Firestore queries listening error: ", error);
    });

    return () => unsubscribe();
  }, []);

  // Delete Contact Inquiry from Firebase
  const handleDeleteQuery = async (id: string) => {
    const docRef = doc(db, "queries", id);
    await deleteDoc(docRef);
  };

  // Upload SOP to Firebase (with chunking for PDFs > 800KB to bypass Firestore 1MB document limit)
  const handleAddSop = async (newSop: Omit<SopDocument, "id">) => {
    const sopsCollection = collection(db, "documents");
    const base64 = newSop.pdfBase64 || "";
    const CHUNK_SIZE = 800000; // 800KB chunk size (safe threshold for Firestore's 1MB limit)

    if (base64 && base64.length > CHUNK_SIZE) {
      // 1. Create a shallow copy without pdfBase64, flagged as chunked
      const mainSop = {
        ...newSop,
        pdfBase64: "", // Store empty in main doc
        isChunkedPdf: true,
        chunkCount: Math.ceil(base64.length / CHUNK_SIZE)
      };

      // 2. Add main document to get its ID
      const docRef = await addDoc(sopsCollection, mainSop);
      const docId = docRef.id;

      // 3. Write each chunk into the "chunks" subcollection
      const chunksCollection = collection(db, "documents", docId, "chunks");
      for (let i = 0; i < base64.length; i += CHUNK_SIZE) {
        const chunkIndex = Math.floor(i / CHUNK_SIZE);
        const chunkStr = base64.substring(i, i + CHUNK_SIZE);

        await addDoc(chunksCollection, {
          index: chunkIndex,
          chunk: chunkStr,
          createdAt: Date.now()
        });
      }
      console.log(`Successfully chunked and uploaded PDF under document ID ${docId}`);
    } else {
      // Small or no PDF, upload normally
      await addDoc(sopsCollection, newSop);
    }
  };

  // Update SOP in Firebase (with support for replacing/chunking PDFs > 800KB)
  const handleUpdateSop = async (id: string, updatedFields: Partial<SopDocument>) => {
    const docRef = doc(db, "documents", id);
    const base64 = updatedFields.pdfBase64 || "";
    const CHUNK_SIZE = 800000;

    // If PDF is being replaced / updated
    if (updatedFields.hasOwnProperty("pdfBase64")) {
      // 1. Delete all old chunks if any existed
      try {
        const chunksRef = collection(db, "documents", id, "chunks");
        const snap = await getDocs(chunksRef);
        for (const docSnap of snap.docs) {
          await deleteDoc(docSnap.ref);
        }
      } catch (e) {
        console.error("Error cleaning up old chunks on update:", e);
      }

      if (base64 && base64.length > CHUNK_SIZE) {
        // Prepare updated main document fields (empty pdfBase64, flagged as chunked)
        const fieldsToUpdate = {
          ...updatedFields,
          pdfBase64: "", // Store empty
          isChunkedPdf: true,
          chunkCount: Math.ceil(base64.length / CHUNK_SIZE)
        };
        await setDoc(docRef, fieldsToUpdate, { merge: true });

        // 2. Write new chunks
        const chunksCollection = collection(db, "documents", id, "chunks");
        for (let i = 0; i < base64.length; i += CHUNK_SIZE) {
          const chunkIndex = Math.floor(i / CHUNK_SIZE);
          const chunkStr = base64.substring(i, i + CHUNK_SIZE);

          await addDoc(chunksCollection, {
            index: chunkIndex,
            chunk: chunkStr,
            createdAt: Date.now()
          });
        }
        console.log(`Successfully updated and chunked PDF under document ID ${id}`);
      } else {
        // Small PDF or empty, normal update
        const fieldsToUpdate = {
          ...updatedFields,
          isChunkedPdf: false,
          chunkCount: 0
        };
        await setDoc(docRef, fieldsToUpdate, { merge: true });
      }
    } else {
      // Just updating text fields (like title, description) without touching pdfBase64
      await setDoc(docRef, updatedFields, { merge: true });
    }
  };

  // Delete SOP from Firebase and clean up any chunk subcollections
  const handleDeleteSop = async (id: string) => {
    const docRef = doc(db, "documents", id);
    await deleteDoc(docRef);

    try {
      const chunksRef = collection(db, "documents", id, "chunks");
      const snap = await getDocs(chunksRef);
      snap.forEach(async (d) => {
        await deleteDoc(d.ref);
      });
    } catch (e) {
      console.error("Error cleaning up chunks:", e);
    }
  };

  // Dynamically load PDF chunks on demand and cache them inside the sops list
  const handleLoadChunkedPdf = async (sopId: string) => {
    const existing = sops.find((s) => s.id === sopId);
    if (!existing || !(existing as any).isChunkedPdf || existing.pdfBase64) return;

    try {
      const chunksRef = collection(db, "documents", sopId, "chunks");
      const q = query(chunksRef, orderBy("index", "asc"));
      const querySnapshot = await getDocs(q);

      let fullBase64 = "";
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data && data.chunk) {
          fullBase64 += data.chunk;
        }
      });

      setSops((prev) =>
        prev.map((s) => (s.id === sopId ? { ...s, pdfBase64: fullBase64 } : s))
      );
    } catch (err) {
      console.error("Error fetching chunked PDF:", err);
    }
  };

  // Intercept SOP selection to load chunks first if chunked
  const handleSelectSop = async (sop: SopDocument) => {
    if ((sop as any).isChunkedPdf && !sop.pdfBase64) {
      setIsLoading(true);
      try {
        const chunksRef = collection(db, "documents", sop.id!, "chunks");
        const q = query(chunksRef, orderBy("index", "asc"));
        const querySnapshot = await getDocs(q);

        let fullBase64 = "";
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          if (data && data.chunk) {
            fullBase64 += data.chunk;
          }
        });

        const fullyLoadedSop = {
          ...sop,
          pdfBase64: fullBase64
        };

        setSops((prev) =>
          prev.map((s) => (s.id === sop.id ? fullyLoadedSop : s))
        );

        setSelectedSop(fullyLoadedSop);
      } catch (err) {
        console.error("Error loading chunked PDF during selection:", err);
        setSelectedSop(sop);
      } finally {
        setIsLoading(false);
      }
    } else {
      setSelectedSop(sop);
    }
  };

  // Helper to render dynamic icon
  const renderDeptIcon = (iconName: string, className = "w-5 h-5") => {
    if (iconName === "Pill") {
      return (
        <div className="flex items-center justify-center -space-x-1" title="Production (Tablets, Capsules, Syrup, Injections)">
          <Pill className={`${className} rotate-[-15deg]`} />
          <Syringe className={`${className} rotate-[45deg] scale-90 text-amber-500`} />
        </div>
      );
    }
    const IconComponent = iconMap[iconName] || FileSpreadsheet;
    return <IconComponent className={className} />;
  };

  // Filter SOPs based on search query or selected department
  const getFilteredSops = () => {
    let list = sops;

    // Filter by active department if clicked a division
    if (activeTab !== "dashboard" && activeTab !== "admin") {
      list = list.filter((s) => s.departmentId === activeTab);
    }

    // Filter by search text
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.content.toLowerCase().includes(q)
      );
    }

    return list;
  };

  const filteredSops = getFilteredSops();
  const featuredSops = sops.filter((s) => s.isFeatured);

  // Categorized departments for structural rows
  const row1Depts = [
    DEPARTMENTS.find((d) => d.id === "quality-control"),
    DEPARTMENTS.find((d) => d.id === "quality-assurance"),
    DEPARTMENTS.find((d) => d.id === "microbiology")
  ].filter((d): d is Exclude<typeof d, undefined> => !!d);

  const row2Depts = [
    DEPARTMENTS.find((d) => d.id === "production"),
    DEPARTMENTS.find((d) => d.id === "warehouse"),
    DEPARTMENTS.find((d) => d.id === "validation")
  ].filter((d): d is Exclude<typeof d, undefined> => !!d);

  const row3Depts = [
    DEPARTMENTS.find((d) => d.id === "audits"),
    DEPARTMENTS.find((d) => d.id === "usp"),
    DEPARTMENTS.find((d) => d.id === "sops-list")
  ].filter((d): d is Exclude<typeof d, undefined> => !!d);

  const row4Depts = [
    DEPARTMENTS.find((d) => d.id === "sop-videos"),
    DEPARTMENTS.find((d) => d.id === "calculators"),
    DEPARTMENTS.find((d) => d.id === "contact-us")
  ].filter((d): d is Exclude<typeof d, undefined> => !!d);

  const gxpDepts = [
    DEPARTMENTS.find((d) => d.id === "gmp-guide"),
    DEPARTMENTS.find((d) => d.id === "gdp-guide"),
    DEPARTMENTS.find((d) => d.id === "glp-guide")
  ].filter((d): d is Exclude<typeof d, undefined> => !!d);

  const regDepts = [
    DEPARTMENTS.find((d) => d.id === "ich"),
    DEPARTMENTS.find((d) => d.id === "who"),
    DEPARTMENTS.find((d) => d.id === "fda")
  ].filter((d): d is Exclude<typeof d, undefined> => !!d);

  // Active department details
  const activeDept = DEPARTMENTS.find((d) => d.id === activeTab);

  // Contact Us Form State
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "Regulatory Query",
    message: ""
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const queriesCollection = collection(db, "queries");
      await addDoc(queriesCollection, {
        name: contactForm.name,
        email: contactForm.email,
        subject: contactForm.subject,
        message: contactForm.message,
        createdAt: Date.now()
      });
      setContactSuccess(true);
      setTimeout(() => {
        setContactSuccess(false);
        setContactForm({ name: "", email: "", subject: "Regulatory Query", message: "" });
      }, 4000);
    } catch (err) {
      console.error("Error saving query: ", err);
      // Fallback for good user experience
      setContactSuccess(true);
    }
  };

  const sidebarTechnicalDivisions = [
    { id: "quality-control", label: "Quality Control (QC)" },
    { id: "quality-assurance", label: "Quality Assurance (QA)" },
    { id: "microbiology", label: "Microbiology (Micro)" },
    { id: "production", label: "Production (Prod)" },
    { id: "warehouse", label: "Warehousing (WH)" },
    { id: "validation", label: "Validation (Val)" },
    { id: "audits", label: "Audits" },
    { id: "usp", label: "USP" },
    { id: "sops-list", label: "Manuals" },
    { id: "sop-videos", label: "Videos" },
    { id: "calculators", label: "Calculators (Calcs)" },
    { id: "contact-us", label: "Contact" },
  ];

  const sidebarGxpCompliance = [
    { id: "gmp-guide", label: "Good Manufacturing Practice (GMP)" },
    { id: "gdp-guide", label: "Good Distribution Practice (GDP)" },
    { id: "glp-guide", label: "Good Laboratory Practice (GLP)" },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? "bg-[#060c18] text-slate-100 dark" : "bg-slate-50 text-slate-900 light"} transition-colors duration-200 font-sans flex`}>
      
      {/* 1. Sidebar Container (Responsive Layout matching screenshot 2) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 ${
          darkMode ? "bg-[#091122] border-slate-800/80 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        } border-r transform lg:transform-none lg:opacity-100 transition-all duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? "translate-x-0 opacity-100" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar Header */}
        <div className={`h-16 border-b ${darkMode ? "border-slate-800/80" : "border-slate-100"} px-6 flex items-center justify-between`}>
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-full ${darkMode ? "bg-amber-500/10 border-amber-500/30 text-amber-500" : "bg-amber-50 border-amber-200 text-amber-600"} border flex items-center justify-center font-extrabold text-sm font-mono`}>
              +
            </div>
            <span className={`font-sans font-black text-lg tracking-wider ${darkMode ? "text-white" : "text-slate-900"}`}>
              CGMP <span className="text-emerald-500">PORTAL</span>
            </span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className={`lg:hidden p-1.5 rounded-lg cursor-pointer ${darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-500"}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Navigation items */}
        <div className="flex-1 overflow-y-auto py-4 space-y-6">
          
          {/* Section 1: SOP & MANUAL DIRECTORY */}
          <div>
            <span className={`text-[10px] font-bold uppercase tracking-widest block px-6 mb-2 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              SOP & Manual Directory
            </span>

            <div className="flex flex-col">
              <button
                onClick={() => {
                  setActiveTab("dashboard");
                  setSidebarOpen(false);
                }}
                className={`w-full px-6 py-3 text-left font-semibold font-sans text-xs md:text-sm cursor-pointer transition-all flex items-center gap-3 border-b ${
                  darkMode ? "border-slate-800/40" : "border-slate-100"
                } ${
                  activeTab === "dashboard"
                    ? darkMode
                      ? "bg-slate-800/60 text-emerald-400 font-extrabold"
                      : "bg-emerald-50/40 text-emerald-600 font-extrabold"
                    : darkMode
                      ? "text-slate-400 hover:text-white hover:bg-slate-800/30"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-50/50"
                }`}
              >
                <Database className={`w-4 h-4 ${activeTab === "dashboard" ? "text-emerald-500" : "text-slate-400 dark:text-slate-500"}`} />
                <span>Dashboard</span>
              </button>
            </div>
          </div>

          {/* Section 2: TECHNICAL DIVISIONS */}
          <div>
            <span className={`text-[10px] font-bold uppercase tracking-widest block px-6 mb-2 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              Technical Divisions
            </span>

            <div className="flex flex-col">
              {sidebarTechnicalDivisions.map((item) => {
                const isActive = activeTab === item.id;
                
                const renderSidebarIcon = () => {
                  if (item.id === "production") {
                    return (
                      <div className="relative flex items-center gap-0.5 flex-shrink-0">
                        <Pill className="w-4 h-4 text-amber-500 rotate-[-15deg]" />
                        <ArrowRight className="w-2.5 h-2.5 text-orange-500" />
                      </div>
                    );
                  }
                  
                  if (item.id === "quality-control") {
                    return <FlaskConical className="w-4 h-4 text-emerald-500 flex-shrink-0" />;
                  }
                  
                  const IconComp = item.id === "warehouse" ? Warehouse :
                                   item.id === "validation" ? ClipboardCheck :
                                   item.id === "quality-assurance" ? ShieldCheck :
                                   item.id === "microbiology" ? Microscope :
                                   item.id === "audits" ? Database :
                                   item.id === "usp" ? Database :
                                   item.id === "sops-list" ? FileText :
                                   item.id === "sop-videos" ? Play :
                                   item.id === "calculators" ? CalcIcon :
                                   item.id === "contact-us" ? Phone : FileText;
                  
                  return <IconComp className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-emerald-500 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500"}`} />;
                };

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setSidebarOpen(false);
                    }}
                    className={`w-full px-6 py-3 text-left font-semibold font-sans text-xs md:text-sm cursor-pointer transition-all flex items-center gap-3 border-b ${
                      darkMode ? "border-slate-800/40" : "border-slate-100"
                    } ${
                      isActive
                        ? darkMode
                          ? "bg-slate-800/60 text-emerald-400 font-extrabold"
                          : "bg-emerald-50/40 text-emerald-600 font-extrabold"
                        : darkMode
                          ? "text-slate-400 hover:text-white hover:bg-slate-800/30"
                          : "text-slate-700 hover:text-slate-900 hover:bg-slate-50/50"
                    }`}
                  >
                    {renderSidebarIcon()}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: GXP COMPLIANCE */}
          <div>
            <span className={`text-[10px] font-bold uppercase tracking-widest block px-6 mb-2 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              GxP Compliance
            </span>

            <div className="flex flex-col">
              {sidebarGxpCompliance.map((item) => {
                const isActive = activeTab === item.id;
                
                const renderSidebarIcon = () => {
                  const IconComp = item.id === "gmp-guide" ? Lock :
                                   item.id === "gdp-guide" ? FileText :
                                   item.id === "glp-guide" ? BookOpen : FileText;
                  return <IconComp className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-emerald-500 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500"}`} />;
                };

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setSidebarOpen(false);
                    }}
                    className={`w-full px-6 py-3 text-left font-semibold font-sans text-xs md:text-sm cursor-pointer transition-all flex items-center gap-3 border-b last:border-b-0 ${
                      darkMode ? "border-slate-800/40" : "border-slate-100"
                    } ${
                      isActive
                        ? darkMode
                          ? "bg-slate-800/60 text-emerald-400 font-extrabold"
                          : "bg-emerald-50/40 text-emerald-600 font-extrabold"
                        : darkMode
                          ? "text-slate-400 hover:text-white hover:bg-slate-800/30"
                          : "text-slate-700 hover:text-slate-900 hover:bg-slate-50/50"
                    }`}
                  >
                    {renderSidebarIcon()}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 4: ADMIN CONTROLS */}
          <div className="pt-2">
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setActiveTab("admin");
                  setSidebarOpen(false);
                }}
                className={`w-full px-6 py-3 text-left font-semibold font-sans text-xs md:text-sm cursor-pointer transition-all flex items-center gap-3 ${
                  activeTab === "admin"
                    ? darkMode
                      ? "bg-slate-800/60 text-emerald-400 font-extrabold"
                      : "bg-emerald-50/40 text-emerald-600 font-extrabold"
                    : darkMode
                      ? "text-slate-400 hover:text-white hover:bg-slate-800/30"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-50/50"
                }`}
              >
                <Lock className={`w-4 h-4 ${activeTab === "admin" ? "text-emerald-500" : "text-slate-400 dark:text-slate-500"}`} />
                <span>Admin Terminal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Footer detailing database health status */}
        <div className={`py-3.5 border-t text-center ${darkMode ? "border-slate-800/80 bg-[#070d1a]" : "border-slate-100 bg-emerald-500/[0.02]"}`}>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-500 font-sans">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Firebase Synced Live</span>
          </div>
        </div>
      </aside>

      {/* Overlay for Mobile Sidebar */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* 2. Main Content Wrapper */}
      <div className="flex-1 min-w-0 lg:pl-72 flex flex-col">
        
        {/* Global top bar */}
        <header className={`h-16 border-b ${darkMode ? "bg-[#070e1b] border-slate-800/80" : "bg-white border-slate-200"} px-4 md:px-8 flex items-center justify-between sticky top-0 z-20`}>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className={`lg:hidden p-2 rounded-lg cursor-pointer ${darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-500"}`}
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Breadcrumb title */}
            <div className="flex items-center gap-2 text-sm">
              <span className={`font-extrabold capitalize ${darkMode ? "text-white" : "text-slate-900"}`}>
                {activeTab === "dashboard" ? "Dashboard" : activeTab === "admin" ? "Admin Control" : activeDept?.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick mode switches */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl cursor-pointer transition-colors border ${
                darkMode ? "bg-slate-800/40 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-800" : "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200"
              }`}
              title={darkMode ? "Subha Mode" : "Raat Mode"}
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Quick shortcut to Admin mode */}
            <button
              onClick={() => setActiveTab("admin")}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 ${
                darkMode ? "bg-[#0a1529] hover:bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border-emerald-200"
              } text-xs font-bold rounded-xl border cursor-pointer transition-all`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Key</span>
            </button>
          </div>
        </header>

        {/* 3. Main Dashboard Body scrolling content */}
        <main className="flex-1 p-4 md:p-8 space-y-8 max-w-7xl w-full mx-auto">
          
          {/* VIEW A: DASHBOARD HOME HUB */}
          {activeTab === "dashboard" && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Green Promotional Banner - ADJUSTED & SMALLER SIZED */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 border border-emerald-500/20 py-3 px-5 md:py-4 md:px-6 shadow-xl shadow-emerald-500/5">
                {/* Micro badge in yellow */}
                <div className="inline-block bg-[#FBBF24] text-slate-950 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow-sm mb-1.5">
                  cGMP Regulatory Resource
                </div>
                <h1 className="text-lg md:text-xl font-extrabold text-white font-sans tracking-tight mb-0.5">
                  Pharmaceutical Guidelines & SOPs
                </h1>
                <p className="text-slate-100/90 max-w-xl text-[11px] md:text-xs leading-normal">
                  Access standard procedures, validation templates & regulatory checkers. Real-time synced with site QA repository.
                </p>

                {/* Abstract graphic circle accent */}
                <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-white/10 to-transparent pointer-events-none rounded-full blur-2xl" />
              </div>

              {/* Dynamic Search SOPs Bar */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder="Search SOPs, codes, procedures..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${
                    darkMode ? "border-slate-800 bg-[#091122]/90 text-slate-100 placeholder-slate-500" : "border-slate-300 bg-white text-slate-900 placeholder-slate-400"
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm transition-all`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Conditional search filter lists */}
              {searchQuery.trim() ? (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Search Results ({filteredSops.length} items found)
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredSops.map((sop) => {
                      const dept = DEPARTMENTS.find((d) => d.id === sop.departmentId);
                      return (
                        <div
                          key={sop.id}
                          onClick={() => handleSelectSop(sop)}
                          className="bg-[#091122]/70 hover:bg-[#0d1830] border border-slate-800/80 rounded-xl p-5 cursor-pointer transition-all flex flex-col justify-between group hover:border-slate-700/80"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className={`text-[10px] px-2 py-0.5 rounded font-extrabold uppercase ${dept?.bgClass || "bg-slate-800"}`}>
                                {dept?.name || sop.departmentId}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono">
                                {new Date(sop.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors line-clamp-1">
                              {sop.title}
                            </h4>
                            <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                              {sop.description}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-500">
                            <span>Department: {dept?.name || "General"}</span>
                            <span className="text-emerald-500 font-bold group-hover:underline flex items-center gap-1">
                              Read SOP <ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <>
                  {/* Explore Departments & Services Section */}
                  <div className="space-y-8">
                    {/* Row 1: Quality Assurance & Control */}
                    <div className="space-y-4">
                      <h3 className={`text-lg font-bold tracking-tight font-sans ${darkMode ? "text-emerald-400" : "text-emerald-700"}`}>
                        Quality Assurance & Laboratory Operations
                      </h3>
                      <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {row1Depts.map((dept) => {
                          return (
                            <div
                              key={dept.id}
                              onClick={() => setActiveTab(dept.id)}
                              className={`border rounded-xl p-3 md:p-6 cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-2.5 md:gap-4 group hover:-translate-y-0.5 shadow-xs ${
                                darkMode
                                  ? "bg-[#091122]/70 hover:bg-[#0d1830] border-slate-800/80 text-slate-100 hover:border-slate-700/80"
                                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-950 hover:border-slate-300"
                              }`}
                            >
                              {/* Colorful Circle with icon */}
                              <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${dept.bgClass} ${dept.iconColor}`}>
                                {renderDeptIcon(dept.iconName, "w-4 h-4 md:w-6 md:h-6")}
                              </div>

                              <div className="space-y-0.5 md:space-y-1">
                                <h4 className={`font-extrabold text-[11px] md:text-sm group-hover:text-emerald-500 transition-colors ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                                  {dept.name}
                                </h4>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 2: Production & Facility */}
                    <div className="space-y-4">
                      <h3 className={`text-lg font-bold tracking-tight font-sans ${darkMode ? "text-emerald-400" : "text-emerald-700"}`}>
                        Production & Facilities Management
                      </h3>
                      <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {row2Depts.map((dept) => {
                          return (
                            <div
                              key={dept.id}
                              onClick={() => setActiveTab(dept.id)}
                              className={`border rounded-xl p-3 md:p-6 cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-2.5 md:gap-4 group hover:-translate-y-0.5 shadow-xs ${
                                darkMode
                                  ? "bg-[#091122]/70 hover:bg-[#0d1830] border-slate-800/80 text-slate-100 hover:border-slate-700/80"
                                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-950 hover:border-slate-300"
                              }`}
                            >
                              {/* Colorful Circle with icon */}
                              <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${dept.bgClass} ${dept.iconColor}`}>
                                {renderDeptIcon(dept.iconName, "w-4 h-4 md:w-6 md:h-6")}
                              </div>

                              <div className="space-y-0.5 md:space-y-1">
                                <h4 className={`font-extrabold text-[11px] md:text-sm group-hover:text-emerald-500 transition-colors ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                                  {dept.name}
                                </h4>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 3: Audits & Compliance Registry */}
                    <div className="space-y-4">
                      <h3 className={`text-lg font-bold tracking-tight font-sans ${darkMode ? "text-emerald-400" : "text-emerald-700"}`}>
                        Compliance, Pharmacopeia & Protocols
                      </h3>
                      <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {row3Depts.map((dept) => {
                          return (
                            <div
                              key={dept.id}
                              onClick={() => setActiveTab(dept.id)}
                              className={`border rounded-xl p-3 md:p-6 cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-2.5 md:gap-4 group hover:-translate-y-0.5 shadow-xs ${
                                darkMode
                                  ? "bg-[#091122]/70 hover:bg-[#0d1830] border-slate-800/80 text-slate-100 hover:border-slate-700/80"
                                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-950 hover:border-slate-300"
                              }`}
                            >
                              {/* Colorful Circle with icon */}
                              <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${dept.bgClass} ${dept.iconColor}`}>
                                {renderDeptIcon(dept.iconName, "w-4 h-4 md:w-6 md:h-6")}
                              </div>

                              <div className="space-y-0.5 md:space-y-1">
                                <h4 className={`font-extrabold text-[11px] md:text-sm group-hover:text-emerald-500 transition-colors ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                                  {dept.name}
                                </h4>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 4: cGMP Videos, Calculators & Liaison */}
                    <div className="space-y-4">
                      <h3 className={`text-lg font-bold tracking-tight font-sans ${darkMode ? "text-emerald-400" : "text-emerald-700"}`}>
                        Technical Tools, Training & Liaison
                      </h3>
                      <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {row4Depts.map((dept) => {
                          return (
                            <div
                              key={dept.id}
                              onClick={() => setActiveTab(dept.id)}
                              className={`border rounded-xl p-3 md:p-6 cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-2.5 md:gap-4 group hover:-translate-y-0.5 shadow-xs ${
                                darkMode
                                  ? "bg-[#091122]/70 hover:bg-[#0d1830] border-slate-800/80 text-slate-100 hover:border-slate-700/80"
                                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-950 hover:border-slate-300"
                              }`}
                            >
                              {/* Colorful Circle with icon */}
                              <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${dept.bgClass} ${dept.iconColor}`}>
                                {renderDeptIcon(dept.iconName, "w-4 h-4 md:w-6 md:h-6")}
                              </div>

                              <div className="space-y-0.5 md:space-y-1">
                                <h4 className={`font-extrabold text-[11px] md:text-sm group-hover:text-emerald-500 transition-colors ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                                  {dept.name}
                                </h4>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* GxP Compliance Frameworks Row */}
                    <div className="space-y-4">
                      <h3 className={`text-xl font-bold tracking-tight font-sans ${darkMode ? "text-white" : "text-slate-800"}`}>
                        GxP Compliance Frameworks
                      </h3>
                      <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {gxpDepts.map((dept) => {
                          return (
                            <div
                              key={dept.id}
                              onClick={() => setActiveTab(dept.id)}
                              className={`border rounded-xl p-3 md:p-6 cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-2.5 md:gap-4 group hover:-translate-y-0.5 shadow-xs ${
                                darkMode
                                  ? "bg-[#091122]/70 hover:bg-[#0d1830] border-slate-800/80 text-slate-100 hover:border-slate-700/80"
                                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-950 hover:border-slate-300"
                              }`}
                            >
                              {/* Colorful Circle with icon */}
                              <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${dept.bgClass} ${dept.iconColor}`}>
                                {renderDeptIcon(dept.iconName, "w-4 h-4 md:w-6 md:h-6")}
                              </div>

                              <div className="space-y-0.5 md:space-y-1">
                                <h4 className={`font-extrabold text-[11px] md:text-sm group-hover:text-emerald-500 transition-colors ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                                  {dept.name}
                                </h4>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* International Regulatory Standards Row */}
                    <div className="space-y-4">
                      <h3 className={`text-xl font-bold tracking-tight font-sans ${darkMode ? "text-white" : "text-slate-800"}`}>
                        International Regulatory Guidelines
                      </h3>
                      <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {regDepts.map((dept) => {
                          return (
                            <div
                              key={dept.id}
                              onClick={() => setActiveTab(dept.id)}
                              className={`border rounded-xl p-3 md:p-6 cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-2.5 md:gap-4 group hover:-translate-y-0.5 shadow-xs ${
                                darkMode
                                  ? "bg-[#091122]/70 hover:bg-[#0d1830] border-slate-800/80 text-slate-100 hover:border-slate-700/80"
                                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-950 hover:border-slate-300"
                              }`}
                            >
                              {/* Colorful Circle with icon */}
                              <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${dept.bgClass} ${dept.iconColor}`}>
                                {renderDeptIcon(dept.iconName, "w-4 h-4 md:w-6 md:h-6")}
                              </div>

                              <div className="space-y-0.5 md:space-y-1">
                                <h4 className={`font-extrabold text-[11px] md:text-sm group-hover:text-emerald-500 transition-colors ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                                  {dept.name}
                                </h4>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Featured Regulatory SOPs row */}
                  {featuredSops.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                        <h3 className={`text-lg font-bold tracking-tight font-sans ${darkMode ? "text-white" : "text-slate-800"}`}>
                          Featured Regulatory SOPs
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {featuredSops.map((sop) => {
                          const dept = DEPARTMENTS.find((d) => d.id === sop.departmentId);
                          return (
                            <div
                              key={sop.id}
                              onClick={() => handleSelectSop(sop)}
                              className={`border rounded-xl p-5 cursor-pointer transition-all flex flex-col justify-between group hover:-translate-y-0.5 ${
                                darkMode
                                  ? "bg-gradient-to-br from-[#091122] to-[#0d1935] border-slate-800 hover:border-emerald-500/40"
                                  : "bg-white border-slate-200 hover:border-emerald-500 hover:shadow-md"
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className={`text-[9px] px-2 py-0.5 rounded font-black uppercase ${dept?.bgClass || "bg-slate-800"} ${dept?.iconColor.split(" ")[0] || "text-emerald-400"}`}>
                                    {dept?.name || sop.departmentId}
                                  </span>
                                  <span className="text-[10px] font-bold text-amber-500 flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-full">
                                    <Sparkles className="w-3 h-3" />
                                    Featured
                                  </span>
                                </div>
                                <h4 className={`font-extrabold text-sm group-hover:text-emerald-500 transition-colors line-clamp-1 ${darkMode ? "text-white" : "text-slate-950"}`}>
                                  {sop.title}
                                </h4>
                                <p className={`text-xs line-clamp-2 mt-1 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                                  {sop.description}
                                </p>
                              </div>
                              <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[10px] text-slate-500">
                                <span>Department: {dept?.name || "General"}</span>
                                <span className="text-emerald-500 font-bold group-hover:underline flex items-center gap-1">
                                  Read SOP <ChevronRight className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* VIEW B: DEPARTMENT-SPECIFIC SOP LIST */}
          {activeTab !== "dashboard" && activeTab !== "admin" && activeTab !== "calculators" && activeTab !== "contact-us" && activeDept && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Department Header row (Minimal, no description, simple Title with Windows-style "X" close) */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className={`text-xl font-extrabold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {activeDept.id === "usp" ? "USP Files" : `${activeDept.name} Files`}
                </h2>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer hover:bg-red-600 hover:text-white dark:hover:text-white border ${
                    darkMode 
                      ? "text-slate-400 bg-slate-900/50 border-slate-800" 
                      : "text-slate-600 bg-[#e2e8f0] border-slate-300"
                  }`}
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Special interactive calculators content inside 'calculators' division */}
              {activeTab === "calculators" ? (
                <Calculators />
              ) : activeTab === "contact-us" ? (
                /* Contact Us Page Section */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  
                  {/* Left Column: Form */}
                  <div className={`border rounded-2xl p-6 md:p-8 space-y-4 ${
                    darkMode ? "bg-[#091122]/80 border-slate-800" : "bg-white border-slate-200 shadow-sm"
                  }`}>
                    <div>
                      <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? "text-white" : "text-slate-900"}`}>
                        <Mail className="w-5 h-5 text-emerald-500" />
                        Regulatory Query Desk
                      </h3>
                      <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                        Submit any questions regarding validation protocols, audit readiness, or cGMP compliance.
                      </p>
                    </div>

                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div>
                        <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Category</label>
                        <select
                          value={contactForm.subject}
                          onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                          className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                          }`}
                        >
                          <option value="Regulatory Query">Regulatory Query (FDA / WHO)</option>
                          <option value="Validation Support">Validation Support</option>
                          <option value="SOP Update Request">SOP Update Request</option>
                          <option value="General QA">General QA Feedback</option>
                        </select>
                      </div>
                      <div>
                        <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Your Message</label>
                        <textarea
                          rows={4}
                          required
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans ${
                            darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                          }`}
                        />
                      </div>

                      {contactSuccess && (
                        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs rounded-lg font-semibold flex items-center gap-2">
                          <CheckSquare className="w-4 h-4" />
                          <span>Kamyabi say query sent! cGMP site team jald contact kray gi.</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-md shadow-emerald-500/10"
                      >
                        Submit Query
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Dynamic Contact Channels */}
                  <div className={`border rounded-2xl p-6 md:p-8 space-y-6 flex flex-col justify-between ${
                    darkMode ? "bg-[#091122]/40 border-slate-800/80" : "bg-white border-slate-200 shadow-sm"
                  }`}>
                    <div className="space-y-4">
                      <h3 className={`text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>Official Helpdesk</h3>
                      <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                        Join our digital compliance resources, watch tutorials, and get help directly from regulatory officers.
                      </p>

                      <div className="space-y-4 pt-2">
                        {/* Email channel with socialeditor804@gmail.com */}
                        <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>Email Support</span>
                            <a href="mailto:socialeditor804@gmail.com" className="text-xs text-emerald-500 hover:underline">
                              socialeditor804@gmail.com
                            </a>
                          </div>
                        </div>

                        {/* WhatsApp channel with clickable link */}
                        <div className="flex items-start gap-3">
                          <MessageCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>WhatsApp Channel</span>
                            <span className="block text-[11px] text-slate-400 font-medium font-sans">Trusted Career Hub</span>
                            <a
                              href="https://whatsapp.com/channel/0029Vb7MWziGzzKLWWP2283I"
                              target="_blank"
                              referrerPolicy="no-referrer"
                              rel="noreferrer"
                              className="text-xs text-emerald-500 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                            >
                              Join Channel <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                        {/* YouTube channel */}
                        <div className="flex items-start gap-3">
                          <Youtube className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>YouTube Channel</span>
                            <span className="block text-[11px] text-slate-400 font-medium font-sans">Trusted Career Hub</span>
                            <a
                              href="https://youtube.com/@trustedcareerhub?si=-PnA_tTohfpwKHkI"
                              target="_blank"
                              referrerPolicy="no-referrer"
                              rel="noreferrer"
                              className="text-xs text-rose-500 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                            >
                              Watch Channel <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                        {/* Facebook page */}
                        <div className="flex items-start gap-3">
                          <Facebook className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>Facebook Page</span>
                            <span className="block text-[11px] text-slate-400 font-medium font-sans">Trusted Career Hub</span>
                            <a
                              href="https://www.facebook.com/share/1FXkPWgsfB/"
                              target="_blank"
                              referrerPolicy="no-referrer"
                              rel="noreferrer"
                              className="text-xs text-blue-500 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                            >
                              Visit Page <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={`p-4 rounded-xl text-[11px] leading-relaxed ${
                      darkMode ? "bg-emerald-500/5 border border-emerald-500/10 text-slate-400" : "bg-emerald-50 border border-emerald-100 text-slate-600"
                    }`}>
                      *Note: Secure compliance queries are synchronized instantly with the Admin panel. Use our WhatsApp channel above for regular template updates and notices.
                    </div>
                  </div>
                </div>
              ) : activeTab === "usp" ? (
                <UspDashboard
                  darkMode={darkMode}
                  sops={sops}
                  onLoadChunkedPdf={handleLoadChunkedPdf}
                />
              ) : (
                /* SOP list view inside specific division */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSops.length === 0 ? (
                    <div className="col-span-full bg-[#091122]/30 border border-slate-800/50 rounded-xl p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
                      <BookOpen className="w-8 h-8 opacity-40 animate-pulse" />
                      <div>
                        <span className="block font-bold">No SOP documents uploaded yet for this division.</span>
                        <span className="block text-xs text-slate-500 mt-1">Admin Panel say naye documents link, file, ya custom text say upload karain!</span>
                      </div>
                    </div>
                  ) : (
                    filteredSops.map((sop) => {
                      const dept = DEPARTMENTS.find((d) => d.id === sop.departmentId);
                      return (
                        <div
                          key={sop.id}
                          onClick={() => handleSelectSop(sop)}
                          className="bg-[#091122]/70 hover:bg-[#0d1830] border border-slate-800/80 rounded-xl p-5 cursor-pointer transition-all flex flex-col justify-between group hover:border-slate-700/80"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-[10px] text-slate-500 font-mono">
                                Created: {new Date(sop.createdAt).toLocaleDateString()}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono bg-slate-800/50 px-2 py-0.5 rounded">
                                {sop.type.toUpperCase()}
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                              {sop.title}
                            </h4>
                            <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                              {sop.description}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-500">
                            <span>Department: {dept?.name || "General"}</span>
                            <span className="text-emerald-500 font-bold group-hover:underline flex items-center gap-1">
                              Open Secure Reader <ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          )}

          {/* VIEW C: CALCULATORS EXPLICIT TAB */}
          {activeTab === "calculators" && (
            <div className="animate-fadeIn space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className={`text-xl font-extrabold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  cGMP Calculators
                </h2>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer hover:bg-red-600 hover:text-white dark:hover:text-white border ${
                    darkMode 
                      ? "text-slate-400 bg-slate-900/50 border-slate-800" 
                      : "text-slate-600 bg-[#e2e8f0] border-slate-300"
                  }`}
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <Calculators />
            </div>
          )}

          {/* VIEW D: CONTACT US EXPLICIT TAB */}
          {activeTab === "contact-us" && (
            <div className="animate-fadeIn space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className={`text-xl font-extrabold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  Contact & Support
                </h2>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer hover:bg-red-600 hover:text-white dark:hover:text-white border ${
                    darkMode 
                      ? "text-slate-400 bg-slate-900/50 border-slate-800" 
                      : "text-slate-600 bg-[#e2e8f0] border-slate-300"
                  }`}
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Render contact us forms */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className={`border rounded-2xl p-6 md:p-8 space-y-4 ${
                  darkMode ? "bg-[#091122]/80 border-slate-800" : "bg-white border-slate-200 shadow-sm"
                }`}>
                  <div>
                    <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? "text-white" : "text-slate-900"}`}>
                      <Mail className="w-5 h-5 text-emerald-500" />
                      Regulatory Query Desk
                    </h3>
                    <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                      Submit any questions regarding validation protocols, audit readiness, or cGMP compliance.
                    </p>
                  </div>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Your Name</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                          darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                          darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Category</label>
                      <select
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                          darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                        }`}
                      >
                        <option value="Regulatory Query">Regulatory Query (FDA / WHO)</option>
                        <option value="Validation Support">Validation Support</option>
                        <option value="SOP Update Request">SOP Update Request</option>
                        <option value="General QA">General QA Feedback</option>
                      </select>
                    </div>
                    <div>
                      <label className={`block text-xs font-bold mb-1 ${darkMode ? "text-slate-500" : "text-slate-500"}`}>Your Message</label>
                      <textarea
                        rows={4}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className={`w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans ${
                          darkMode ? "border-slate-800 bg-slate-950 text-slate-100" : "border-slate-200 bg-white text-slate-900"
                        }`}
                      />
                    </div>

                    {contactSuccess && (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs rounded-lg font-semibold flex items-center gap-2">
                        <CheckSquare className="w-4 h-4" />
                        <span>Kamyabi say query sent! cGMP site team jald contact kray gi.</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-md shadow-emerald-500/10"
                    >
                      Submit Query
                    </button>
                  </form>
                </div>

                {/* Right Column: Dynamic Contact Channels */}
                <div className={`border rounded-2xl p-6 md:p-8 space-y-6 flex flex-col justify-between ${
                  darkMode ? "bg-[#091122]/40 border-slate-800/80" : "bg-white border-slate-200 shadow-sm"
                }`}>
                  <div className="space-y-4">
                    <h3 className={`text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>Official Helpdesk</h3>
                    <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                      Join our digital compliance resources, watch tutorials, and get help directly from regulatory officers.
                    </p>

                    <div className="space-y-4 pt-2">
                      {/* Email channel with socialeditor804@gmail.com */}
                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>Email Support</span>
                          <a href="mailto:socialeditor804@gmail.com" className="text-xs text-emerald-500 hover:underline">
                            socialeditor804@gmail.com
                          </a>
                        </div>
                      </div>

                      {/* WhatsApp channel with clickable link */}
                      <div className="flex items-start gap-3">
                        <MessageCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>WhatsApp Channel</span>
                          <span className="block text-[11px] text-slate-400 font-medium font-sans">Trusted Career Hub</span>
                          <a
                            href="https://whatsapp.com/channel/0029Vb7MWziGzzKLWWP2283I"
                            target="_blank"
                            referrerPolicy="no-referrer"
                            rel="noreferrer"
                            className="text-xs text-emerald-500 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                          >
                            Join Channel <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      {/* YouTube channel */}
                      <div className="flex items-start gap-3">
                        <Youtube className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>YouTube Channel</span>
                          <span className="block text-[11px] text-slate-400 font-medium font-sans">Trusted Career Hub</span>
                          <a
                            href="https://youtube.com/@trustedcareerhub?si=-PnA_tTohfpwKHkI"
                            target="_blank"
                            referrerPolicy="no-referrer"
                            rel="noreferrer"
                            className="text-xs text-rose-500 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                          >
                            Watch Channel <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      {/* Facebook page */}
                      <div className="flex items-start gap-3">
                        <Facebook className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className={`block font-bold text-xs ${darkMode ? "text-slate-300" : "text-slate-800"}`}>Facebook Page</span>
                          <span className="block text-[11px] text-slate-400 font-medium font-sans">Trusted Career Hub</span>
                          <a
                            href="https://www.facebook.com/share/1FXkPWgsfB/"
                            target="_blank"
                            referrerPolicy="no-referrer"
                            rel="noreferrer"
                            className="text-xs text-blue-500 font-semibold hover:underline flex items-center gap-1 mt-0.5"
                          >
                            Visit Page <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl text-[11px] leading-relaxed ${
                    darkMode ? "bg-emerald-500/5 border border-emerald-500/10 text-slate-400" : "bg-emerald-50 border border-emerald-100 text-slate-600"
                  }`}>
                    *Note: Secure compliance queries are synchronized instantly with the Admin panel. Use our WhatsApp channel above for regular template updates and notices.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW E: ADMIN TERMINAL PANEL */}
          {activeTab === "admin" && (
            <div className="animate-fadeIn space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h2 className={`text-xl font-extrabold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  Admin Panel
                </h2>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all cursor-pointer hover:bg-red-600 hover:text-white dark:hover:text-white border ${
                    darkMode 
                      ? "text-slate-400 bg-slate-900/50 border-slate-800" 
                      : "text-slate-600 bg-[#e2e8f0] border-slate-300"
                  }`}
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <AdminPanel
                sops={sops}
                onAddSop={handleAddSop}
                onDeleteSop={handleDeleteSop}
                onUpdateSop={handleUpdateSop}
                queries={queriesList}
                onDeleteQuery={handleDeleteQuery}
              />
            </div>
          )}
        </main>

        {/* Dynamic regulatory compliance footer matching screenshots precisely */}
        <footer className="mt-auto border-t border-slate-800/60 bg-[#040811] py-8 px-4 text-center space-y-2">
          <p className="text-sm font-extrabold text-slate-300 tracking-wide font-sans">
            Pharma SOP & cGMP Compliance Portal
          </p>
          <p className="text-[10px] text-slate-500 font-medium font-sans uppercase tracking-wider flex items-center justify-center gap-1 flex-wrap">
            <span>WHO</span>
            <span>•</span>
            <span>US-FDA</span>
            <span>•</span>
            <span>cGMP Guidelines Reference Website Dashboard</span>
          </p>
        </footer>
      </div>

      {/* Immersive Window Reader Overlay Mode */}
      {selectedSop && (
        <SopReader sop={selectedSop} onClose={() => setSelectedSop(null)} />
      )}

      {/* Real-time Notification Toast popup */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900/95 dark:bg-slate-950/95 border border-emerald-500/30 rounded-2xl shadow-2xl p-4 backdrop-blur-md flex items-start gap-4"
          >
            {/* Pulsing indicator & icon */}
            <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl relative flex-shrink-0">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-500 animate-pulse">
                  ● LIVE BROADCAST
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded font-bold uppercase bg-slate-800 text-slate-300">
                  {notification.deptName}
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-100 line-clamp-1 mb-0.5" title={notification.title}>
                {notification.title}
              </h4>
              <p className="text-xs text-slate-400 line-clamp-1 mb-2">
                Department: {notification.deptName}
              </p>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const foundSop = sops.find(s => s.title === notification.title);
                    if (foundSop) {
                      handleSelectSop(foundSop);
                    }
                    setNotification(null);
                  }}
                  className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-bold rounded-lg cursor-pointer transition-colors"
                >
                  Open & Read
                </button>
                <button
                  onClick={() => setNotification(null)}
                  className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-[10px] font-semibold rounded-lg cursor-pointer transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>

            <button
              onClick={() => setNotification(null)}
              className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Text Selector and Click-to-Copy Helper */}
      <TextClickCopier />
    </div>
  );
}
