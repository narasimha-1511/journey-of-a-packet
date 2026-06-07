"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";

/* ─── Network topology: lives ONLY in the right panel ─── */
const NODES = [
  { id: "browser",  label: "Browser",  icon: "🖥",  x: 15,  y: 25,  color: "#00e5ff" },
  { id: "dns",      label: "DNS",      icon: "📋",  x: 55,  y: 12,  color: "#00ff88" },
  { id: "router",   label: "Router",   icon: "📡",  x: 82,  y: 30,  color: "#ff9100" },
  { id: "internet", label: "Internet", icon: "🌐",  x: 70,  y: 62,  color: "#2979ff" },
  { id: "google",   label: "Google",   icon: "🔍",  x: 30,  y: 78,  color: "#d500f9" },
];

const EDGES = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 0, to: 4 },
  { from: 1, to: 3 },
];

/* Animated dot that travels along an SVG line */
function TravelingDot({
  x1, y1, x2, y2, color, delay, duration,
}: {
  x1: number; y1: number; x2: number; y2: number;
  color: string; delay: number; duration: number;
}) {
  return (
    <motion.circle
      r="1.2"
      fill={color}
      style={{ filter: `drop-shadow(0 0 3px ${color})` }}
      animate={{
        cx: [x1, x2],
        cy: [y1, y2],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: 1.5,
        ease: "easeInOut",
      }}
    />
  );
}

export function HeroChapter() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.7], [0, -60]);

  return (
    <section
      id="chapter-hero"
      ref={ref}
      className="relative"
      style={{ height: "150vh" }}
    >
      <div className="sticky-viewport overflow-hidden">

        {/* ── Subtle full-background grid ── */}
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

        {/* ── Deep radial glow from center-left (behind the text) ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 28% 50%, rgba(0,255,136,0.07) 0%, transparent 70%)",
          }}
        />

        <motion.div
          className="relative z-10 w-full h-full flex items-center"
          style={{ opacity, y }}
        >
          <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* ══════════ LEFT: hero text ══════════ */}
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mb-6"
              >
                <span
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase
                             px-4 py-2 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/05 text-[#00ff88]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
                    style={{ boxShadow: "0 0 6px #00ff88" }}
                  />
                  Interactive Learning
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
              >
                <span className="text-white">The Journey</span>
                <br />
                <span className="text-white">of</span>{" "}
                <span
                  className="gradient-text"
                  style={{
                    textShadow: "0 0 40px rgba(0,255,136,0.35)",
                  }}
                >
                  a Packet
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-base md:text-lg text-white/45 font-mono leading-relaxed mb-10 max-w-md"
              >
                Follow a single packet from your keyboard to Google — and understand
                every layer, every hop, every protocol.
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="flex items-center gap-4"
              >
                <button
                  onClick={() =>
                    document.getElementById("chapter-dns")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="px-7 py-3 rounded-xl font-semibold text-sm text-black transition-all
                             hover:scale-105 active:scale-95 relative overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, #00ff88, #00e5ff)",
                    boxShadow: "0 0 30px rgba(0,255,136,0.35), 0 2px 12px rgba(0,0,0,0.4)",
                  }}
                >
                  <span className="relative z-10">Start Journey →</span>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "linear-gradient(135deg, #00e5ff, #00ff88)" }}
                  />
                </button>

                <div className="flex items-center gap-2 text-xs font-mono text-white/30">
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                  scroll to explore
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.7 }}
                className="flex items-center gap-8 mt-14"
              >
                {[
                  { value: "10+", label: "Chapters" },
                  { value: "5+", label: "Simulators" },
                  { value: "100%", label: "Interactive" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div
                      className="text-2xl font-bold gradient-text"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs font-mono text-white/25 mt-0.5 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ══════════ RIGHT: network topology ══════════ */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden lg:block"
              style={{ height: "460px" }}
            >
              {/* Glow behind the diagram */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 70% at 55% 50%, rgba(0,229,255,0.06) 0%, transparent 70%)",
                }}
              />

              {/* Panel border */}
              <div
                className="absolute inset-0 rounded-3xl border border-white/06"
                style={{ background: "rgba(255,255,255,0.015)" }}
              />

              {/* SVG topology */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <filter id="nodeGlow">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Edges */}
                {EDGES.map((edge, i) => {
                  const a = NODES[edge.from];
                  const b = NODES[edge.to];
                  return (
                    <motion.line
                      key={i}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="0.25"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.8 + i * 0.1, duration: 0.7 }}
                    />
                  );
                })}

                {/* Traveling dots */}
                {EDGES.map((edge, i) => {
                  const a = NODES[edge.from];
                  const b = NODES[edge.to];
                  const color = NODES[edge.from].color;
                  return (
                    <TravelingDot
                      key={`dot-${i}`}
                      x1={a.x} y1={a.y}
                      x2={b.x} y2={b.y}
                      color={color}
                      delay={1.2 + i * 0.7}
                      duration={1.6}
                    />
                  );
                })}

                {/* Nodes */}
                {NODES.map((node, i) => (
                  <motion.g
                    key={node.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.7 + i * 0.12,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 200,
                    }}
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    filter="url(#nodeGlow)"
                  >
                    {/* Outer pulse ring */}
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="6"
                      fill="none"
                      stroke={node.color}
                      strokeWidth="0.4"
                      animate={{ r: [5, 8, 5], opacity: [0.5, 0.1, 0.5] }}
                      transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.5 }}
                    />
                    {/* Node circle */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="4.5"
                      fill={`${node.color}18`}
                      stroke={node.color}
                      strokeWidth="0.6"
                    />
                    {/* Inner dot */}
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="1.5"
                      fill={node.color}
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
                    />
                    {/* Label */}
                    <text
                      x={node.x}
                      y={node.y + 8.5}
                      textAnchor="middle"
                      fill={node.color}
                      fontSize="3.2"
                      fontFamily="monospace"
                      opacity="0.7"
                    >
                      {node.label}
                    </text>
                    {/* Icon */}
                    <text
                      x={node.x}
                      y={node.y + 1.2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="3.5"
                    >
                      {node.icon}
                    </text>
                  </motion.g>
                ))}
              </svg>

              {/* Corner labels — decorative monospace detail */}
              <div className="absolute top-4 left-5 font-mono text-xs text-white/15 select-none">
                network topology
              </div>
              <div className="absolute bottom-4 right-5 font-mono text-xs text-[#00ff88]/20 select-none">
                5 nodes · 6 edges
              </div>

              {/* Floating data labels */}
              {[
                { text: "GET /", x: "10%", y: "55%", color: "#00ff88", delay: 1.8 },
                { text: "200 OK", x: "70%", y: "80%", color: "#00e5ff", delay: 2.2 },
                { text: "TTL 64", x: "60%", y: "5%", color: "#ff9100", delay: 2.6 },
              ].map((tag) => (
                <motion.div
                  key={tag.text}
                  className="absolute font-mono text-xs px-2 py-0.5 rounded border"
                  style={{
                    left: tag.x,
                    top: tag.y,
                    color: tag.color,
                    borderColor: `${tag.color}30`,
                    background: `${tag.color}08`,
                  }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: [0, 0.8, 0.8, 0] }}
                  transition={{
                    duration: 3,
                    delay: tag.delay,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  {tag.text}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
