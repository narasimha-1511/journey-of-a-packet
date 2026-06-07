"use client";

import { motion, AnimatePresence, useAnimate } from "framer-motion";
import { useState, useEffect } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

type HandshakeStep = "idle" | "syn" | "synack" | "ack" | "established";

const PACKETS = Array.from({ length: 8 }, (_, i) => ({ id: i, seq: i * 1024 }));

const concepts = [
  { title: "Three-Way Handshake", description: "TCP connections start with SYN → SYN-ACK → ACK. This establishes sequence numbers on both sides and proves both parties can send and receive." },
  { title: "Sequence Numbers", description: "Every byte has a sequence number. The receiver acknowledges by sending ACK=seq+1. This guarantees ordering and enables retransmission." },
  { title: "Retransmission", description: "If an ACK isn't received within the RTO (Retransmission Timeout), the sender retransmits the packet. Modern TCP uses exponential backoff." },
  { title: "Flow Control", description: "The receiver advertises a 'window size' — how much data it can buffer. The sender never sends more than the window allows, preventing overflow." },
];

export function TcpChapter() {
  const [hsStep, setHsStep] = useState<HandshakeStep>("idle");
  const [droppedPackets, setDroppedPackets] = useState<Set<number>>(new Set());
  const [retransmits, setRetransmits] = useState<number[]>([]);
  const [scope, animate] = useAnimate();
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);

  const runHandshake = async () => {
    setHsStep("syn");
    await new Promise((r) => setTimeout(r, 800));
    setHsStep("synack");
    await new Promise((r) => setTimeout(r, 800));
    setHsStep("ack");
    await new Promise((r) => setTimeout(r, 800));
    setHsStep("established");
  };

  const dropPacket = (id: number) => {
    if (droppedPackets.has(id)) return;
    setDroppedPackets((prev) => new Set([...prev, id]));
    setTimeout(() => {
      setRetransmits((prev) => [...prev, id]);
    }, 1500);
  };

  const resetSim = () => {
    setDroppedPackets(new Set());
    setRetransmits([]);
    setHsStep("idle");
  };

  return (
    <section ref={sectionRef} id="chapter-tcp" className="relative" style={{ height: "350vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={4}
              title="TCP"
              subtitle="Reliable delivery, guaranteed"
              accentColor="#00ff88"
            />

            {/* Three-way handshake */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-mono text-white/30 uppercase tracking-widest">Three-Way Handshake</div>
                {hsStep === "idle" ? (
                  <button
                    onClick={runHandshake}
                    className="text-xs font-mono px-3 py-1 rounded-lg text-black font-bold"
                    style={{ background: "#00ff88" }}
                  >
                    Connect
                  </button>
                ) : (
                  <button onClick={resetSim} className="text-xs font-mono text-white/30 hover:text-white/60">
                    reset
                  </button>
                )}
              </div>

              <div className="rounded-xl border border-white/08 p-4 bg-[#0a0f1a] relative overflow-hidden">
                {/* Headers */}
                <div className="flex justify-between mb-4">
                  {["Client", "Server"].map((label, i) => (
                    <div key={label} className="flex flex-col items-center gap-1">
                      <div
                        className="px-4 py-1.5 rounded-lg text-xs font-mono font-bold"
                        style={{
                          background: i === 0 ? "#00ff8815" : "#2979ff15",
                          border: `1px solid ${i === 0 ? "#00ff8830" : "#2979ff30"}`,
                          color: i === 0 ? "#00ff88" : "#2979ff",
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Handshake arrows */}
                <div className="space-y-3" ref={scope}>
                  {[
                    { label: "SYN", from: "client", color: "#00ff88", show: hsStep !== "idle" },
                    { label: "SYN-ACK", from: "server", color: "#2979ff", show: ["synack", "ack", "established"].includes(hsStep) },
                    { label: "ACK", from: "client", color: "#00ff88", show: ["ack", "established"].includes(hsStep) },
                  ].map(({ label, from, color, show }) => (
                    <AnimatePresence key={label}>
                      {show && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className={`flex items-center gap-2 ${from === "server" ? "flex-row-reverse" : ""}`}
                        >
                          <span
                            className="text-xs font-mono font-bold px-2 py-0.5 rounded"
                            style={{ color, background: `${color}15` }}
                          >
                            {label}
                          </span>
                          <motion.div
                            className="flex-1 h-0.5 relative"
                            style={{ background: `${color}40` }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            style={{
                              transformOrigin: from === "client" ? "left" : "right",
                              background: `linear-gradient(${from === "client" ? "90deg" : "270deg"}, ${color}80, ${color}20)`,
                            }}
                          >
                            <motion.div
                              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                              style={{ background: color, [from === "client" ? "right" : "left"]: 0 }}
                              animate={{ [from === "client" ? "right" : "left"]: ["-8px", "0px"] }}
                            />
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  ))}

                  {hsStep === "established" && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-2"
                    >
                      <span className="text-xs font-mono text-[#00ff88] px-3 py-1 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10">
                        ✓ Connection Established
                      </span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Packet drop simulator */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-mono text-white/30 uppercase tracking-widest">Packet Drop Simulator</div>
                <div className="text-xs font-mono text-white/20">
                  Retransmissions: <span className="text-[#ff6b00]">{droppedPackets.size}</span>
                </div>
              </div>
              <div className="text-xs font-mono text-white/30 mb-3">Click a packet to drop it ↓</div>

              <div className="rounded-xl border border-white/08 bg-[#0a0f1a] overflow-hidden">
                <div className="flex items-center justify-between text-xs font-mono px-4 py-2 border-b border-white/06">
                  <span className="text-[#00ff88]/60">Client</span>
                  <span className="text-white/20 text-xs">→ packets in flight →</span>
                  <span className="text-[#2979ff]/60">Server</span>
                </div>

                <div className="p-3 space-y-1.5">
                  {PACKETS.map((pkt) => {
                    const isDropped = droppedPackets.has(pkt.id);
                    const isRetransmitting = retransmits.includes(pkt.id);

                    return (
                      <div key={pkt.id} className="flex items-center gap-2">
                        <span className="text-xs font-mono text-white/20 w-10 text-right flex-shrink-0">{pkt.seq}</span>

                        {/* Track */}
                        <div className="flex-1 relative h-6 overflow-hidden rounded">
                          {/* Track line */}
                          <div className="absolute inset-0 flex items-center px-1">
                            <div className="w-full h-px bg-white/06" />
                          </div>

                          <AnimatePresence mode="wait">
                            {!isDropped && !isRetransmitting && (
                              <motion.div
                                key={`pkt-${pkt.id}`}
                                className="absolute top-1/2 -translate-y-1/2 rounded-full cursor-pointer"
                                style={{
                                  width: "38px",
                                  height: "14px",
                                  background: "linear-gradient(90deg, #00ff8850, #00ff88dd)",
                                  border: "1px solid #00ff88",
                                  boxShadow: "0 0 6px #00ff8860",
                                  left: 0,
                                }}
                                animate={{ left: "calc(100% - 38px)" }}
                                transition={{
                                  duration: 1.8,
                                  delay: pkt.id * 0.18,
                                  repeat: Infinity,
                                  repeatDelay: 0.4,
                                  ease: "linear",
                                }}
                                onClick={(e) => { e.stopPropagation(); dropPacket(pkt.id); }}
                                whileHover={{ scaleY: 1.4, boxShadow: "0 0 12px #ff6b0080" }}
                                title="Click to drop"
                              />
                            )}

                            {isDropped && !isRetransmitting && (
                              <motion.div
                                key={`drop-${pkt.id}`}
                                initial={{ scale: 1.2, opacity: 1, left: "40%" }}
                                animate={{ scale: 0, opacity: 0, y: 8 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="absolute top-1/2 -translate-y-1/2 rounded-full"
                                style={{ width: "14px", height: "14px", background: "#ff6b00", boxShadow: "0 0 8px #ff6b00" }}
                              />
                            )}

                            {isRetransmitting && (
                              <motion.div
                                key={`retx-${pkt.id}`}
                                initial={{ left: 0, opacity: 0 }}
                                animate={{ left: "calc(100% - 38px)", opacity: 1 }}
                                transition={{ duration: 2, ease: "linear" }}
                                className="absolute top-1/2 -translate-y-1/2 rounded-full"
                                style={{
                                  width: "38px",
                                  height: "14px",
                                  background: "linear-gradient(90deg, #ff910050, #ff9100dd)",
                                  border: "1px solid #ff9100",
                                  boxShadow: "0 0 6px #ff910060",
                                }}
                              />
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="w-16 text-right flex-shrink-0">
                          {isDropped && !isRetransmitting && (
                            <span className="text-xs font-mono text-[#ff6b00]">dropped</span>
                          )}
                          {isRetransmitting && (
                            <span className="text-xs font-mono text-[#ff9100]">retransmit</span>
                          )}
                          {!isDropped && !isRetransmitting && (
                            <span className="text-xs font-mono text-white/10">→</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <ProtocolBadge layer="Layer 4" protocol="TCP" color="#00ff88" />
            </div>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="tcp.sh"
              lines={[
                { type: "comment", text: "Watch TCP state machine" },
                { type: "command", text: "ss -tnp state established" },
                { type: "output", text: "State  Recv-Q  Send-Q  Local:Port  Peer:Port" },
                { type: "output", text: "ESTAB  0       0       10.0.0.102:52341  142.250.80.46:443" },
                { type: "command", text: "tcpdump -i en0 -n 'tcp and host 8.8.8.8'" },
                { type: "output", text: "10.0.0.102.52342 > 8.8.8.8.443: Flags [S], seq 1234" },
                { type: "output", text: "8.8.8.8.443 > 10.0.0.102.52342: Flags [S.], seq 5678, ack 1235" },
                { type: "output", text: "10.0.0.102.52342 > 8.8.8.8.443: Flags [.], ack 5679" },
              ]}
              accentColor="#00ff88"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#00ff88" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
