"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface TerminalLine {
  type: "command" | "output" | "comment";
  text: string;
}

interface TerminalBlockProps {
  title?: string;
  lines: TerminalLine[];
  accentColor?: string;
}

function parseLine(line: TerminalLine) {
  if (line.type === "command") {
    return (
      <span>
        <span className="text-[#00e5ff]">$ </span>
        <span className="text-white">{line.text}</span>
      </span>
    );
  }
  if (line.type === "comment") {
    return <span className="text-white/30"># {line.text}</span>;
  }
  return <span className="text-[#00ff88]">{line.text}</span>;
}

export function TerminalBlock({
  title = "terminal",
  lines,
  accentColor = "#00ff88",
}: TerminalBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div
      ref={ref}
      className="rounded-xl overflow-hidden border border-white/10"
      style={{ background: "#0a0f1a" }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/08">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-white/30 font-mono">{title}</span>
      </div>

      {/* Code */}
      <div className="p-4 font-mono text-sm space-y-1 overflow-x-auto">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.08, duration: 0.3 }}
            className="leading-relaxed whitespace-pre"
          >
            {parseLine(line)}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
