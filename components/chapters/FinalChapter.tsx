"use client";

import { motion } from "framer-motion";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { Globe, Lock, Plug, Package, Network, Radio, Zap } from "lucide-react";

const OSI_LAYERS = [
  { layer: 7, name: "Application",  protocol: "HTTP/3 · DNS",     color: "#ff6b00", chapter: "Ch.6 · HTTP",    Icon: Globe   },
  { layer: 6, name: "Presentation", protocol: "TLS 1.3",           color: "#d500f9", chapter: "Ch.5 · TLS",     Icon: Lock    },
  { layer: 5, name: "Session",      protocol: "Sockets",            color: "#00e676", chapter: "Ch.8 · Sockets", Icon: Plug    },
  { layer: 4, name: "Transport",    protocol: "TCP · UDP",          color: "#00ff88", chapter: "Ch.4 · TCP",     Icon: Package },
  { layer: 3, name: "Network",      protocol: "IP · NAT",           color: "#ffea00", chapter: "Ch.3 / Ch.7",   Icon: Network },
  { layer: 2, name: "Data Link",    protocol: "Ethernet · ARP",     color: "#ff9100", chapter: "Ch.3 · ARP",    Icon: Radio   },
  { layer: 1, name: "Physical",     protocol: "Fiber · WiFi",       color: "#2979ff", chapter: "Infrastructure", Icon: Zap     },
];

const JOURNEY_STEPS = [
  "You type google.com",
  "DNS resolves → 142.250.80.46",
  "Routing table → default gateway",
  "ARP resolves MAC address",
  "TCP handshake (SYN/SYN-ACK/ACK)",
  "TLS handshake (certificates, keys)",
  "HTTP GET / request",
  "NAT rewrites source IP",
  "Packet travels the internet",
  "Google responds with 200 OK",
  "Response travels back through NAT",
  "TLS decrypts the response",
  "Browser renders the page",
];

export function FinalChapter() {
  return (
    <section id="chapter-final" className="relative" style={{ height: "400vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-radial from-[#00ff88]/5 via-[#326ce5]/3 to-transparent" />
          <div className="absolute inset-0 bg-dots opacity-20" />
        </div>

        <div className="w-full max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase px-4 py-1.5 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/05 text-[#00ff88] mb-6"
            >
              ✓ Journey Complete
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
            >
              <span className="gradient-text">The Full Journey</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/40 font-mono max-w-xl mx-auto"
            >
              From typing google.com to seeing the page — every layer, every hop.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* OSI Stack */}
            <div>
              <div className="text-xs font-mono text-white/30 mb-4 uppercase tracking-widest">OSI Model — All 7 Layers</div>
              <div className="space-y-1.5">
                {OSI_LAYERS.map((layer, i) => (
                  <motion.div
                    key={layer.layer}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-3 p-3 rounded-xl border group hover:scale-[1.01] transition-transform cursor-default"
                    style={{
                      borderColor: `${layer.color}25`,
                      background: `${layer.color}06`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold flex-shrink-0"
                      style={{ background: `${layer.color}15`, color: layer.color }}
                    >
                      L{layer.layer}
                    </div>
                    <layer.Icon className="w-4 h-4 flex-shrink-0" style={{ color: layer.color }} />
                    <div className="flex-1 min-w-0">
                      <div className="font-mono text-sm font-semibold text-white">{layer.name}</div>
                      <div className="font-mono text-xs" style={{ color: layer.color }}>{layer.protocol}</div>
                    </div>
                    <div className="text-xs font-mono text-white/20 group-hover:text-white/40 transition-colors">
                      {layer.chapter}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Journey timeline */}
            <div>
              <div className="text-xs font-mono text-white/30 mb-4 uppercase tracking-widest">
                The Complete Journey
              </div>
              <div className="relative">
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00ff88] via-[#326ce5] to-[#d500f9]" />
                <StaggerReveal className="space-y-3">
                  {JOURNEY_STEPS.map((step, i) => (
                    <StaggerItem key={step}>
                      <div className="flex items-start gap-4 pl-8 relative">
                        <motion.div
                          className="absolute left-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold"
                          style={{
                            background: `hsl(${(i / JOURNEY_STEPS.length) * 200 + 120}, 100%, 50%)`,
                            top: "2px",
                          }}
                          whileInView={{
                            boxShadow: [`0 0 0px hsl(${(i / JOURNEY_STEPS.length) * 200 + 120}, 100%, 50%, 0)`, `0 0 15px hsl(${(i / JOURNEY_STEPS.length) * 200 + 120}, 100%, 50%, 0.6)`, `0 0 5px hsl(${(i / JOURNEY_STEPS.length) * 200 + 120}, 100%, 50%, 0.3)`],
                          }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                        >
                          {i + 1}
                        </motion.div>
                        <div className="font-mono text-sm text-white/70">{step}</div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerReveal>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
