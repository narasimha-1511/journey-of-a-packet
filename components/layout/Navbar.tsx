"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { chapters } from "@/lib/chapterData";
import { useScrollChapter } from "@/hooks/useScrollChapter";
import Link from "next/link";
import { Terminal } from "lucide-react";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);
  const currentChapter = useScrollChapter();
  const chapter = chapters[currentChapter];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{ opacity }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-6 h-6">
              <svg viewBox="0 0 24 24" fill="none">
                <polygon
                  points="12,2 22,7 22,17 12,22 2,17 2,7"
                  stroke="#00ff88"
                  strokeWidth="1.5"
                  fill="rgba(0,255,136,0.1)"
                />
                <circle cx="12" cy="12" r="3" fill="#00ff88" />
              </svg>
            </div>
            <span className="text-sm font-mono text-white/60 hidden sm:block">
              journey-of-a-packet
            </span>
          </Link>
          <Link
            href="/practice"
            className="flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg border border-[#00ff88]/20 text-[#00ff88]/60 hover:text-[#00ff88] hover:border-[#00ff88]/40 transition-all"
          >
            <Terminal className="w-3 h-3" />
            Practice
          </Link>
        </div>

        <motion.div
          key={currentChapter}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2.5 absolute left-1/2 -translate-x-1/2"
        >
          <span className="text-xs font-mono text-white/25">
            {String(chapter?.index || 0).padStart(2, "0")} / {String(chapters.length - 1).padStart(2, "0")}
          </span>
          <div className="w-px h-3 bg-white/10" />
          <span
            className="text-sm font-mono font-bold tracking-wide"
            style={{ color: chapter?.accentColor || "#00ff88" }}
          >
            {chapter?.title}
          </span>
        </motion.div>

        <div className="flex items-center gap-1">
          {chapters.slice(1).map((ch, i) => (
            <div
              key={ch.id}
              className="w-1 h-1 rounded-full transition-all duration-300"
              style={{
                background:
                  currentChapter >= i + 1 ? ch.accentColor : "rgba(255,255,255,0.2)",
                width: currentChapter === i + 1 ? "8px" : "4px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Glass blur background */}
      <div
        className="absolute inset-0 -z-10 backdrop-blur-md"
        style={{ background: "rgba(2,4,8,0.8)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      />
    </motion.header>
  );
}
