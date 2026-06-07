"use client";

import { motion, useScroll } from "framer-motion";
import { usePacketPosition } from "@/hooks/usePacketPosition";
import { useEffect, useRef, useState } from "react";

const HEX_POINTS = "20,4 36,13 36,31 20,40 4,31 4,13";

export function PacketCharacter() {
  const { scrollYProgress } = useScroll();
  const { x, y, rotation, scale } = usePacketPosition(scrollYProgress);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) return null;

  return (
    <motion.div
      className="fixed z-50 pointer-events-none"
      style={{
        left: x,
        top: y,
        rotate: rotation,
        scale,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <svg
        width="40"
        height="44"
        viewBox="0 0 40 44"
        fill="none"
        className="packet-glow"
      >
        {/* Outer rotating ring */}
        <motion.polygon
          points={HEX_POINTS}
          stroke="#00ff88"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "20px 22px" }}
        />
        {/* Inner hex */}
        <polygon
          points="20,10 31,16 31,28 20,34 9,28 9,16"
          fill="rgba(0,255,136,0.12)"
          stroke="#00ff88"
          strokeWidth="1"
        />
        {/* Core dot */}
        <motion.circle
          cx="20"
          cy="22"
          r="4"
          fill="#00ff88"
          animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Data bits */}
        <motion.circle cx="14" cy="19" r="1" fill="#00ff88" opacity="0.6" />
        <motion.circle cx="26" cy="19" r="1" fill="#00ff88" opacity="0.6" />
        <motion.circle cx="14" cy="25" r="1" fill="#00ff88" opacity="0.4" />
        <motion.circle cx="26" cy="25" r="1" fill="#00ff88" opacity="0.4" />
      </svg>
    </motion.div>
  );
}
