"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowNodeProps {
  label: string;
  sublabel?: string;
  color?: string;
  icon?: ReactNode;
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

const sizes = {
  sm: "px-3 py-2 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-4 text-base",
};

export function GlowNode({
  label,
  sublabel,
  color = "#00ff88",
  icon,
  isActive = false,
  size = "md",
  onClick,
}: GlowNodeProps) {
  return (
    <motion.div
      className={`relative rounded-xl border font-mono cursor-pointer select-none ${sizes[size]}`}
      style={{
        borderColor: isActive ? color : `${color}30`,
        background: isActive ? `${color}12` : `${color}06`,
        boxShadow: isActive ? `0 0 24px ${color}40, 0 0 60px ${color}15` : "none",
      }}
      animate={{
        borderColor: isActive ? color : `${color}30`,
        boxShadow: isActive
          ? `0 0 24px ${color}40, 0 0 60px ${color}15`
          : "none",
      }}
      whileHover={{
        borderColor: color,
        boxShadow: `0 0 20px ${color}30`,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-xl opacity-30"
          style={{ background: `radial-gradient(ellipse at center, ${color}20, transparent)` }}
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      <div className="flex items-center gap-2 relative">
        {icon && <span style={{ color }}>{icon}</span>}
        <div>
          <div className="font-semibold text-white">{label}</div>
          {sublabel && (
            <div className="text-white/40 text-xs mt-0.5 font-mono">{sublabel}</div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
