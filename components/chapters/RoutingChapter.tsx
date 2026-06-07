"use client";

import { motion } from "framer-motion";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { Laptop, Radio, Building2, Globe, Search } from "lucide-react";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const ROUTING_TABLE = [
  { dest: "0.0.0.0/0", gateway: "10.0.0.1", iface: "eth0", metric: "100", isDefault: true },
  { dest: "10.0.0.0/24", gateway: "0.0.0.0", iface: "eth0", metric: "0", isDefault: false },
  { dest: "172.17.0.0/16", gateway: "0.0.0.0", iface: "docker0", metric: "0", isDefault: false },
  { dest: "192.168.1.0/24", gateway: "0.0.0.0", iface: "wlan0", metric: "0", isDefault: false },
];

const HOPS = [
  { label: "Your Laptop", ip: "10.0.0.102", color: "#2979ff", Icon: Laptop },
  { label: "Home Router", ip: "10.0.0.1",   color: "#00e5ff", Icon: Radio },
  { label: "ISP Gateway", ip: "203.0.113.1", color: "#ff9100", Icon: Building2 },
  { label: "Internet",    ip: "...",          color: "#d500f9", Icon: Globe },
  { label: "Google",      ip: "142.250.80.46",color: "#00ff88", Icon: Search },
];

const concepts = [
  { title: "Routing Table", description: "Your OS maintains a routing table — a list of rules that determines which interface and gateway to use for a given destination. Every network decision starts here." },
  { title: "Default Route", description: "The 0.0.0.0/0 entry is the 'route of last resort'. When no specific route matches, your packet goes to the default gateway — usually your home router." },
  { title: "Gateway", description: "The gateway is the next hop for packets heading outside your local network. Your router is the gateway between your home LAN and the internet." },
];

export function RoutingChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  return (
    <section id="chapter-routing" ref={sectionRef} className="relative" style={{ height: "220vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={2}
              title="Routing"
              subtitle="Finding the path to 142.250.80.46"
              accentColor="#2979ff"
            />

            {/* Hop visualization */}
            <div className="mb-8">
              <div className="text-xs font-mono text-white/30 mb-3 uppercase tracking-widest">Packet Path</div>
              <div className="relative">
                {HOPS.map((hop, i) => (
                  <div key={hop.label}>
                    <motion.div
                      className="flex items-center gap-3 p-3 rounded-lg border"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      style={{
                        borderColor: `${hop.color}30`,
                        background: `${hop.color}08`,
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: `${hop.color}15` }}
                      >
                        <hop.Icon className="w-4 h-4" style={{ color: hop.color }} />
                      </div>
                      <div>
                        <div className="font-mono text-sm font-semibold text-white">{hop.label}</div>
                        <div className="font-mono text-xs" style={{ color: hop.color }}>{hop.ip}</div>
                      </div>
                      {i < HOPS.length - 1 && (
                        <div className="ml-auto text-white/20 text-sm font-mono">TTL-1</div>
                      )}
                    </motion.div>
                    {i < HOPS.length - 1 && (
                      <motion.div
                        className="ml-[18px] flex items-center"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.05 }}
                        style={{ transformOrigin: "top" }}
                      >
                        <div className="w-0.5 h-5 bg-white/10" />
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <ProtocolBadge layer="Layer 3" protocol="IP" color="#2979ff" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            {/* Routing table */}
            <div>
              <div className="text-xs font-mono text-white/30 mb-2 uppercase tracking-widest">Routing Table</div>
              <div className="rounded-xl border border-white/08 overflow-hidden">
                <div className="grid grid-cols-4 text-xs font-mono text-white/30 px-3 py-2 border-b border-white/06 uppercase tracking-wide bg-white/02">
                  <span>Destination</span>
                  <span>Gateway</span>
                  <span>Iface</span>
                  <span>Metric</span>
                </div>
                <StaggerReveal>
                  {ROUTING_TABLE.map((row) => (
                    <StaggerItem key={row.dest}>
                      <div
                        className={`grid grid-cols-4 text-xs font-mono px-3 py-2 border-b border-white/04 transition-colors ${
                          row.isDefault
                            ? "bg-[#2979ff]/08 text-[#2979ff]"
                            : "text-white/60"
                        }`}
                      >
                        <span className={row.isDefault ? "text-[#2979ff] font-bold" : ""}>{row.dest}</span>
                        <span>{row.gateway === "0.0.0.0" ? "—" : row.gateway}</span>
                        <span>{row.iface}</span>
                        <span>{row.metric}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerReveal>
                <div className="px-3 py-2 text-xs font-mono text-[#2979ff]/60 bg-[#2979ff]/04">
                  ↑ Default route: 0.0.0.0/0 matches everything
                </div>
              </div>
            </div>

            <TerminalBlock
              title="routing.sh"
              lines={[
                { type: "command", text: "route -n get default" },
                { type: "output", text: "   route to: default" },
                { type: "output", text: "destination: default" },
                { type: "output", text: "    gateway: 10.0.0.1" },
                { type: "output", text: "  interface: en0" },
                { type: "command", text: "netstat -rn | head -5" },
                { type: "output", text: "0.0.0.0/0    10.0.0.1    UG  100  0  0 eth0" },
              ]}
              accentColor="#2979ff"
            />

            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#2979ff" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
