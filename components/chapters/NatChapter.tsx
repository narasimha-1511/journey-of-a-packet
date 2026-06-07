"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const NAT_TABLE = [
  { privateIP: "10.0.0.102", privatePort: "52341", publicIP: "203.0.113.5", publicPort: "49152", dest: "142.250.80.46:443" },
  { privateIP: "10.0.0.103", privatePort: "45678", publicIP: "203.0.113.5", publicPort: "49153", dest: "151.101.1.69:443" },
  { privateIP: "10.0.0.102", privatePort: "52342", publicIP: "203.0.113.5", publicPort: "49154", dest: "8.8.8.8:53" },
];

const concepts = [
  { title: "Home Router NAT", description: "Your home router has one public IP. All devices behind it share it via NAT. The router tracks connections with a translation table." },
  { title: "Port Translation", description: "NAT maps private IP:port pairs to the router's public IP with a different port. src 10.0.0.102:52341 becomes 203.0.113.5:49152." },
  { title: "Connection Tracking", description: "The router's NAT table tracks active connections. When a response arrives on 49152, the router knows to forward it to 10.0.0.102:52341." },
];

export function NatChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const [animating, setAnimating] = useState(false);
  const [showTranslated, setShowTranslated] = useState(false);

  const runAnimation = () => {
    setAnimating(true);
    setShowTranslated(false);
    setTimeout(() => setShowTranslated(true), 1200);
    setTimeout(() => setAnimating(false), 2500);
  };

  return (
    <section id="chapter-nat" ref={sectionRef} className="relative" style={{ height: "200vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={7}
              title="NAT"
              subtitle="One public IP for thousands of devices"
              accentColor="#ffea00"
            />

            {/* IP transformation animation */}
            <div className="mb-6 p-4 rounded-xl border border-[#ffea00]/20 bg-[#ffea00]/05">
              <div className="text-xs font-mono text-white/30 mb-4 uppercase tracking-widest">
                Packet entering the router
              </div>

              <div className="flex items-center justify-between mb-4">
                {/* Before */}
                <div className="text-center">
                  <div className="text-xs font-mono text-white/30 mb-2">Private</div>
                  <div className="p-3 rounded-lg border border-white/10 bg-white/04 font-mono">
                    <div className="text-sm text-white">10.0.0.102</div>
                    <div className="text-xs text-white/40">:52341</div>
                  </div>
                </div>

                {/* Arrow + router */}
                <div className="flex flex-col items-center gap-1">
                  <div className="text-2xl">📡</div>
                  <div className="text-xs font-mono text-[#ffea00]/60">NAT Router</div>
                  {!showTranslated && (
                    <button
                      onClick={runAnimation}
                      disabled={animating}
                      className="mt-1 text-xs font-mono px-2 py-1 rounded text-black font-bold"
                      style={{ background: "#ffea00", opacity: animating ? 0.5 : 1 }}
                    >
                      →
                    </button>
                  )}
                </div>

                {/* After */}
                <div className="text-center">
                  <div className="text-xs font-mono text-white/30 mb-2">Public</div>
                  <AnimatePresence mode="wait">
                    {!showTranslated ? (
                      <motion.div
                        key="placeholder"
                        exit={{ scale: 0, opacity: 0 }}
                        className="p-3 rounded-lg border border-white/10 bg-white/04 font-mono"
                      >
                        <div className="text-sm text-white/20">???</div>
                        <div className="text-xs text-white/10">:???</div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="translated"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-3 rounded-lg border font-mono"
                        style={{ borderColor: "#ffea0050", background: "#ffea0010" }}
                      >
                        <div className="text-sm font-bold" style={{ color: "#ffea00" }}>203.0.113.5</div>
                        <div className="text-xs text-white/40">:49152</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {showTranslated && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-mono text-white/30 text-center"
                >
                  Google sees <span style={{ color: "#ffea00" }}>203.0.113.5</span> — not your private IP
                </motion.div>
              )}
            </div>

            {/* NAT Table */}
            <div className="rounded-xl border border-white/08 overflow-hidden mb-4">
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/06 bg-white/02">
                <span className="text-xs font-mono text-white/30 uppercase tracking-wider">NAT Translation Table</span>
              </div>
              <div className="text-xs font-mono divide-y divide-white/04">
                <div className="grid grid-cols-3 px-3 py-1.5 text-white/20 uppercase tracking-wide">
                  <span>Private</span>
                  <span>Public</span>
                  <span>Destination</span>
                </div>
                {NAT_TABLE.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="grid grid-cols-3 px-3 py-1.5"
                  >
                    <span className="text-white/50">{entry.privateIP}:{entry.privatePort}</span>
                    <span style={{ color: "#ffea00" }}>{entry.publicPort}</span>
                    <span className="text-white/30">{entry.dest}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <ProtocolBadge layer="Layer 4" protocol="NAT" color="#ffea00" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="nat.sh"
              lines={[
                { type: "comment", text: "View your public IP" },
                { type: "command", text: "curl ifconfig.me" },
                { type: "output", text: "203.0.113.5" },
                { type: "comment", text: "View your private IP" },
                { type: "command", text: "ip addr show eth0 | grep inet" },
                { type: "output", text: "inet 10.0.0.102/24 brd 10.0.0.255" },
                { type: "comment", text: "NAT happens at your router — invisible to you" },
                { type: "command", text: "sudo conntrack -L | head -3" },
                { type: "output", text: "tcp ESTABLISHED src=10.0.0.102 dst=142.250.80.46" },
                { type: "output", text: "    src=142.250.80.46 dst=203.0.113.5 [ASSURED]" },
              ]}
              accentColor="#ffea00"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#ffea00" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
