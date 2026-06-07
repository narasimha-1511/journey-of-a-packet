"use client";

import { motion } from "framer-motion";

interface PacketFlowProps {
  count?: number;
  color?: string;
  direction?: "horizontal" | "vertical";
  speed?: number;
  className?: string;
}

export function PacketFlow({
  count = 3,
  color = "#00ff88",
  direction = "horizontal",
  speed = 2,
  className,
}: PacketFlowProps) {
  const isHorizontal = direction === "horizontal";

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        height: isHorizontal ? "2px" : "100%",
        width: isHorizontal ? "100%" : "2px",
        background: `${color}20`,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: isHorizontal ? "40px" : "2px",
            height: isHorizontal ? "2px" : "40px",
            background: `linear-gradient(${isHorizontal ? "90deg" : "180deg"}, transparent, ${color})`,
            boxShadow: `0 0 8px ${color}`,
            [isHorizontal ? "left" : "top"]: "-40px",
          }}
          animate={{
            [isHorizontal ? "left" : "top"]: ["−40px", "calc(100% + 40px)"],
          }}
          transition={{
            duration: speed,
            delay: (i * speed) / count,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
