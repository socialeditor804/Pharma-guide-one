import React, { useState, useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";

export default function TextClickCopier() {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [selectedText, setSelectedText] = useState("");
  const bubbleRef = useRef<HTMLDivElement>(null);
  const activeElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // 1. Ignore if clicked inside our own floating copy bubble
      if (bubbleRef.current?.contains(target)) {
        return;
      }

      // Check if target is inside an allowed container (SOP Reader content)
      const isInsideAllowedContainer = (el: HTMLElement | null): boolean => {
        if (!el) return false;
        if (el.id === "sop-reader-content" || el.classList.contains("copyable-content")) {
          return true;
        }
        return isInsideAllowedContainer(el.parentElement);
      };

      if (!isInsideAllowedContainer(target)) {
        setVisible(false);
        return;
      }

      // 2. Ignore interactive elements to prevent breaking standard buttons/links
      const isInteractive = (el: HTMLElement | null): boolean => {
        if (!el) return false;
        if (el === document.body || el === document.documentElement) return false;

        const tagName = el.tagName.toLowerCase();
        const classStr = el.className && typeof el.className === "string" ? el.className.toLowerCase() : "";
        const roleStr = el.getAttribute("role")?.toLowerCase() || "";
        const idStr = el.id?.toLowerCase() || "";

        if (
          tagName === "button" ||
          tagName === "a" ||
          tagName === "input" ||
          tagName === "select" ||
          tagName === "textarea" ||
          tagName === "option" ||
          tagName === "nav" ||
          tagName === "header" ||
          tagName === "footer" ||
          roleStr === "button" ||
          roleStr === "tab" ||
          roleStr === "menuitem" ||
          roleStr === "menu" ||
          roleStr === "tablist" ||
          el.classList.contains("cursor-pointer") ||
          classStr.includes("tab") ||
          classStr.includes("btn") ||
          classStr.includes("menu") ||
          classStr.includes("nav") ||
          classStr.includes("header") ||
          classStr.includes("sidebar") ||
          classStr.includes("dept") ||
          idStr.includes("tab") ||
          idStr.includes("menu") ||
          idStr.includes("nav")
        ) {
          return true;
        }
        return isInteractive(el.parentElement);
      };

      if (isInteractive(target)) {
        setVisible(false);
        return;
      }

      // 3. Extract text content
      const text = (target.innerText || target.textContent || "").trim();
      
      // Ignore if text is empty or too short (e.g. icons, single letters, page margins)
      if (!text || text.length < 3) {
        setVisible(false);
        return;
      }

      // 4. Select the clicked element's text programmatically
      try {
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          const range = document.createRange();
          range.selectNodeContents(target);
          selection.addRange(range);
        }
      } catch (err) {
        console.error("Selection error:", err);
      }

      // 5. Save the selected text and target element reference
      setSelectedText(text);
      activeElementRef.current = target;
      setCopied(false);

      // 6. Calculate position for the floating bubble above the clicked element
      const rect = target.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollLeft = window.scrollX || document.documentElement.scrollLeft;

      // Position bubble centered horizontally above the target element
      const bubbleHeight = 40; // approximate height
      const targetMiddle = rect.left + rect.width / 2;
      
      setPosition({
        top: Math.max(10, rect.top + scrollTop - bubbleHeight - 6),
        left: Math.max(10, Math.min(window.innerWidth - 120, targetMiddle - 50 + scrollLeft)),
      });

      setVisible(true);
    };

    // Close bubble on scroll, click elsewhere, or Escape press
    const handleScrollAndResize = () => {
      setVisible(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVisible(false);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
        }
      }
    };

    document.addEventListener("click", handleGlobalClick);
    window.addEventListener("scroll", handleScrollAndResize, { passive: true });
    window.addEventListener("resize", handleScrollAndResize, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("scroll", handleScrollAndResize);
      window.removeEventListener("resize", handleScrollAndResize);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedText) return;

    try {
      await navigator.clipboard.writeText(selectedText);
      setCopied(true);
      setTimeout(() => {
        setVisible(false);
        setCopied(false);
      }, 1500);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  if (!visible) return null;

  return (
    <div
      ref={bubbleRef}
      style={{
        position: "absolute",
        top: `${position.top}px`,
        left: `${position.left}px`,
        zIndex: 99999,
      }}
      className="animate-fadeIn shadow-2xl"
    >
      <button
        onClick={handleCopy}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all duration-200 border shadow-lg ${
          copied
            ? "bg-emerald-500 text-white border-emerald-400 scale-105"
            : "bg-slate-900 text-slate-100 border-slate-700 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:border-slate-200 dark:hover:bg-slate-100"
        }`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Text</span>
          </>
        )}
      </button>
    </div>
  );
}
