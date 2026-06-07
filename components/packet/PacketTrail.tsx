"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { usePacketPosition } from "@/hooks/usePacketPosition";

interface TrailPoint {
  x: number;
  y: number;
  opacity: number;
}

export function PacketTrail() {
  const { scrollYProgress } = useScroll();
  const { x, y } = usePacketPosition(scrollYProgress);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const ringBuffer = useRef<{ x: number; y: number }[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", () => {
    if (isMobile) return;
    const currentX = parseFloat(x.get() as string) || 0;
    const currentY = parseFloat(y.get() as string) || 0;

    ringBuffer.current = [
      ...ringBuffer.current.slice(-24),
      { x: currentX, y: currentY },
    ];

    const points = ringBuffer.current.map((p, i) => ({
      ...p,
      opacity: (i / ringBuffer.current.length) * 0.5,
    }));
    setTrail(points);
  });

  if (isMobile || trail.length < 2) return null;

  const polylinePoints = trail
    .map((p) => `${(p.x / 100) * window.innerWidth},${(p.y / 100) * window.innerHeight}`)
    .join(" ");

  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
      style={{ width: "100vw", height: "100vh" }}
    >
      <defs>
        <linearGradient id="trailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0" />
          <stop offset="100%" stopColor="#00ff88" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <polyline
        points={polylinePoints}
        fill="none"
        stroke="url(#trailGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "blur(1px)" }}
      />
    </svg>
  );
}
