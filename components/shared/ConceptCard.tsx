"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface ConceptCardProps {
  title: string;
  description: string;
  accentColor?: string;
  forceOpen?: boolean;
}

export function ConceptCard({
  title,
  description,
  accentColor = "#00ff88",
  forceOpen,
}: ConceptCardProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!!forceOpen);
  }, [forceOpen]);

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{
        borderColor: open ? `${accentColor}40` : "rgba(255,255,255,0.08)",
        background: open ? `${accentColor}08` : "rgba(255,255,255,0.02)",
        transition: "border-color 0.2s, background 0.2s",
      }}
    >
      {/* Entire header row is one big button — click anywhere to toggle */}
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 px-4 py-3 cursor-pointer"
        style={{ userSelect: "none" }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <span
          className="font-mono text-sm font-medium text-left flex-1"
          style={{ color: open ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.7)" }}
        >
          {title}
        </span>

        <span
          className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full transition-transform duration-200"
          style={{
            color: accentColor,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <p className="px-4 pb-4 text-sm text-white/50 leading-relaxed font-sans">
              {description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
