"use client";

import { motion } from "framer-motion";

interface ChapterHeaderProps {
  index: number;
  title: string;
  subtitle?: string;
  accentColor: string;
}

export function ChapterHeader({
  index,
  title,
  subtitle,
  accentColor,
}: ChapterHeaderProps) {
  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span
          className="text-xs font-mono font-bold tracking-[0.3em] uppercase px-3 py-1 rounded-full border"
          style={{
            color: accentColor,
            borderColor: `${accentColor}40`,
            background: `${accentColor}10`,
          }}
        >
          Chapter {String(index).padStart(2, "0")}
        </span>
        <div
          className="h-px flex-1 max-w-16 opacity-40"
          style={{ background: accentColor }}
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl md:text-6xl font-bold tracking-tight"
        style={{ color: accentColor }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 text-lg text-white/50 font-mono"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
