"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { Laptop, Radio } from "lucide-react";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const ARP_TABLE = [
  { ip: "10.0.0.1", mac: "aa:bb:cc:dd:ee:01", iface: "eth0", type: "router" },
  { ip: "10.0.0.102", mac: "aa:bb:cc:dd:ee:02", iface: "eth0", type: "self" },
  { ip: "10.0.0.103", mac: "aa:bb:cc:dd:ee:03", iface: "eth0", type: "peer" },
];

const concepts = [
  { title: "ARP Table", description: "Your OS caches IP→MAC mappings in the ARP table. These entries expire after ~20 minutes. You can view it with 'arp -a'." },
  { title: "MAC Addresses", description: "MAC addresses are 48-bit hardware identifiers burned into network cards. They're only relevant on the local network — routers replace them at each hop." },
  { title: "Broadcast", description: "ARP requests are sent as broadcast frames (ff:ff:ff:ff:ff:ff) — every device on the subnet receives them. Only the target responds." },
  { title: "Ethernet", description: "Ethernet frames carry both IP packets (Layer 3) and ARP requests (Layer 2). The EtherType field tells the receiver how to interpret the payload." },
];

export function ArpChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const [phase, setPhase] = useState<"idle" | "broadcast" | "reply" | "done">("idle");

  const runSimulation = () => {
    setPhase("broadcast");
    setTimeout(() => setPhase("reply"), 1800);
    setTimeout(() => setPhase("done"), 3200);
  };

  return (
    <section id="chapter-arp" ref={sectionRef} className="relative" style={{ height: "250vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={3}
              title="ARP"
              subtitle="Who has 10.0.0.1? Tell 10.0.0.102"
              accentColor="#ff9100"
            />

            {/* Broadcast simulation */}
            <div className="relative h-64 mb-6 rounded-xl border border-white/08 overflow-hidden bg-[#0a0f1a]">
              {/* Network nodes */}
              <div className="absolute left-[15%] top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "#ff910015", border: "1px solid #ff910040" }}
                  animate={phase === "broadcast" ? { scale: [1, 1.2, 1], boxShadow: ["0 0 0px #ff910000", "0 0 30px #ff910080", "0 0 10px #ff910040"] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Laptop className="w-5 h-5" style={{ color: "#ff9100" }} />
                </motion.div>
                <span className="text-xs font-mono text-white/40">You</span>
                <span className="text-xs font-mono text-[#ff9100]/60">10.0.0.102</span>
              </div>

              {/* Broadcast waves */}
              <AnimatePresence>
                {(phase === "broadcast" || phase === "reply") && (
                  <>
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="absolute left-[19%] top-1/2 -translate-y-1/2 rounded-full"
                        style={{ border: "1px solid #ff910060" }}
                        initial={{ width: 0, height: 0, opacity: 1 }}
                        animate={{ width: "70%", height: "70%", opacity: 0, x: "0%", marginLeft: "0%", marginTop: "-35%" }}
                        transition={{ delay: i * 0.3, duration: 1.2, ease: "easeOut" }}
                      />
                    ))}
                  </>
                )}
              </AnimatePresence>

              {/* Router */}
              <div className="absolute right-[15%] top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "#00e5ff15", border: "1px solid #00e5ff40" }}
                  animate={phase === "reply" || phase === "done" ? { boxShadow: "0 0 20px #00e5ff50" } : {}}
                >
                  <Radio className="w-5 h-5" style={{ color: "#00e5ff" }} />
                </motion.div>
                <span className="text-xs font-mono text-white/40">Router</span>
                <span className="text-xs font-mono text-[#00e5ff]/60">10.0.0.1</span>
              </div>

              {/* Broadcast message */}
              <AnimatePresence>
                {phase === "broadcast" && (
                  <motion.div
                    initial={{ opacity: 0, x: "25%", y: "-50%" }}
                    animate={{ opacity: 1, x: "35%", y: "-50%" }}
                    exit={{ opacity: 0 }}
                    className="absolute top-1/3 font-mono text-xs text-[#ff9100] px-2 py-1 rounded border border-[#ff9100]/30 bg-[#ff9100]/10"
                    style={{ whiteSpace: "nowrap" }}
                  >
                    "Who has 10.0.0.1?"
                  </motion.div>
                )}
                {(phase === "reply" || phase === "done") && (
                  <motion.div
                    initial={{ opacity: 0, x: "55%", y: "30%" }}
                    animate={{ opacity: 1, x: "35%", y: "30%" }}
                    exit={{ opacity: 0 }}
                    className="absolute font-mono text-xs text-[#00e5ff] px-2 py-1 rounded border border-[#00e5ff]/30 bg-[#00e5ff]/10"
                    style={{ whiteSpace: "nowrap" }}
                  >
                    "I do! aa:bb:cc:dd:ee:01"
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Status */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                {phase === "idle" && (
                  <button
                    onClick={runSimulation}
                    className="px-4 py-1.5 rounded-lg font-mono text-xs text-black font-bold"
                    style={{ background: "#ff9100" }}
                  >
                    Send ARP Request
                  </button>
                )}
                {phase === "done" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 text-xs font-mono text-[#00ff88]"
                  >
                    ✓ ARP resolved — MAC cached
                    <button
                      onClick={() => setPhase("idle")}
                      className="ml-2 text-white/30 hover:text-white/60"
                    >
                      reset
                    </button>
                  </motion.div>
                )}
              </div>
            </div>

            {/* ARP Table */}
            <div className="rounded-xl border border-white/08 overflow-hidden mb-4">
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/06 bg-white/02">
                <span className="text-xs font-mono text-white/30 uppercase tracking-wider">ARP Cache</span>
                <span className="text-xs font-mono text-white/20">arp -a</span>
              </div>
              {ARP_TABLE.map((entry) => (
                <motion.div
                  key={entry.ip}
                  className="grid grid-cols-3 text-xs font-mono px-3 py-2 border-b border-white/04"
                  animate={phase === "done" && entry.ip === "10.0.0.1" ? { background: "rgba(255,145,0,0.08)" } : {}}
                >
                  <span className="text-white/60">{entry.ip}</span>
                  <span style={{ color: entry.ip === "10.0.0.1" && phase === "done" ? "#ff9100" : "rgba(255,255,255,0.4)" }}>
                    {entry.mac}
                  </span>
                  <span className="text-white/30">{entry.iface}</span>
                </motion.div>
              ))}
            </div>

            <ProtocolBadge layer="Layer 2" protocol="ARP" color="#ff9100" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="arp.sh"
              lines={[
                { type: "command", text: "arp -a" },
                { type: "output", text: "router.home (10.0.0.1) at aa:bb:cc:dd:ee:01 on en0" },
                { type: "output", text: "phone.home (10.0.0.103) at aa:bb:cc:dd:ee:03 on en0" },
                { type: "command", text: "sudo arp -d 10.0.0.1" },
                { type: "comment", text: "Flush ARP entry — next packet triggers new ARP" },
                { type: "command", text: "tcpdump -i en0 arp" },
                { type: "output", text: "10.0.0.102 > ff:ff:ff:ff:ff:ff ARP who-has 10.0.0.1" },
                { type: "output", text: "10.0.0.1 > 10.0.0.102 ARP reply 10.0.0.1 is-at aa:bb:cc" },
              ]}
              accentColor="#ff9100"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#ff9100" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
