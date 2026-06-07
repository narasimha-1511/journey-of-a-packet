"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { GlowNode } from "@/components/animations/GlowNode";
import { Package, Monitor } from "lucide-react";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const CONTAINERS = [
  { id: "web", name: "web-app", image: "nginx:alpine", ip: "172.17.0.2", port: "80:8080", color: "#2196f3" },
  { id: "api", name: "api-server", image: "node:18", ip: "172.17.0.3", port: "3000:3000", color: "#2196f3" },
  { id: "db", name: "postgres-db", image: "postgres:16", ip: "172.17.0.4", port: "—", color: "#2196f3" },
];

const concepts = [
  { title: "Network Namespaces", description: "Each container gets its own network namespace — isolated routing table, network interfaces, and socket table. Containers can't see each other's network stack by default." },
  { title: "veth Pairs", description: "Virtual ethernet pairs connect a container's namespace to the host. One end (eth0) lives inside the container, the other (vethXXX) on the docker0 bridge." },
  { title: "docker0 Bridge", description: "Docker creates a bridge interface (docker0) on the host at 172.17.0.1. All containers on the default network connect to this bridge and can talk to each other." },
  { title: "Port Mapping", description: "'-p 8080:80' creates an iptables DNAT rule: traffic hitting host:8080 is redirected to the container's 172.17.0.2:80. The container never sees the host port." },
];

export function DockerChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const [selectedContainer, setSelectedContainer] = useState<string | null>(null);
  const [showNamespace, setShowNamespace] = useState(false);
  const selected = CONTAINERS.find((c) => c.id === selectedContainer);

  return (
    <section id="chapter-docker" ref={sectionRef} className="relative" style={{ height: "300vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={9}
              title="Docker Networking"
              subtitle="Containers talking through namespaces"
              accentColor="#2196f3"
            />

            {/* Host machine visualization */}
            <div className="mb-6 rounded-xl border border-[#2196f3]/30 p-4 bg-[#2196f3]/05">
              <div className="text-xs font-mono text-[#2196f3]/60 mb-3 flex items-center gap-2">
                <Monitor className="w-3.5 h-3.5" /> Host Machine (10.0.0.102)
                <div className="ml-auto">
                  <button
                    onClick={() => setShowNamespace((v) => !v)}
                    className="text-xs font-mono px-2 py-0.5 rounded border border-[#2196f3]/30 text-[#2196f3]/60 hover:text-[#2196f3]"
                  >
                    {showNamespace ? "hide" : "show"} internals
                  </button>
                </div>
              </div>

              {/* docker0 bridge */}
              <div className="mb-3 p-2 rounded-lg border border-[#2196f3]/20 bg-[#2196f3]/08 text-xs font-mono text-center">
                <span className="text-[#2196f3]">docker0 bridge</span>
                <span className="text-white/30 ml-2">172.17.0.1</span>
              </div>

              {/* Containers */}
              <div className="grid grid-cols-3 gap-2">
                {CONTAINERS.map((c) => (
                  <motion.div
                    key={c.id}
                    className="rounded-lg border cursor-pointer p-2"
                    style={{
                      borderColor: selectedContainer === c.id ? "#2196f3" : "#2196f330",
                      background: selectedContainer === c.id ? "#2196f315" : "#2196f308",
                    }}
                    whileHover={{ scale: 1.03, borderColor: "#2196f360" }}
                    onClick={() => setSelectedContainer(selectedContainer === c.id ? null : c.id)}
                  >
                    <div className="flex justify-center mb-1"><Package className="w-5 h-5" style={{ color: "#2196f3" }} /></div>
                    <div className="text-xs font-mono font-bold text-center text-white/80 truncate">{c.name}</div>
                    <div className="text-xs font-mono text-center mt-0.5" style={{ color: "#2196f3" }}>{c.ip}</div>

                    <AnimatePresence>
                      {showNamespace && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-2 text-xs font-mono text-white/30 space-y-0.5 overflow-hidden"
                        >
                          <div>eth0 → veth</div>
                          <div>netns: {c.id}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              {/* Selected container detail */}
              <AnimatePresence>
                {selected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 p-3 rounded-lg bg-[#0a0f1a] border border-[#2196f3]/20 overflow-hidden"
                  >
                    <div className="text-xs font-mono space-y-1">
                      <div className="flex justify-between">
                        <span className="text-white/30">Container:</span>
                        <span className="text-[#2196f3]">{selected.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/30">Image:</span>
                        <span className="text-white/60">{selected.image}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/30">Private IP:</span>
                        <span className="text-[#2196f3]">{selected.ip}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/30">Port map:</span>
                        <span className="text-white/60">{selected.port}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Packet path */}
            <div className="mb-4">
              <div className="text-xs font-mono text-white/30 mb-2 uppercase tracking-widest">Packet Path: Host → Container</div>
              <div className="flex items-center gap-1 flex-wrap">
                {["Host:8080", "iptables DNAT", "docker0", "veth pair", "Container:80"].map((hop, i) => (
                  <div key={hop} className="flex items-center gap-1">
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="text-xs font-mono px-2 py-1 rounded"
                      style={{ background: "#2196f315", border: "1px solid #2196f330", color: "#2196f3" }}
                    >
                      {hop}
                    </motion.span>
                    {i < 4 && <span className="text-white/20">→</span>}
                  </div>
                ))}
              </div>
            </div>

            <ProtocolBadge layer="OS" protocol="Linux Netns" color="#2196f3" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="docker-net.sh"
              lines={[
                { type: "command", text: "docker network ls" },
                { type: "output", text: "NETWORK ID  NAME    DRIVER  SCOPE" },
                { type: "output", text: "abc123      bridge  bridge  local" },
                { type: "command", text: "docker run -p 8080:80 nginx" },
                { type: "comment", text: "iptables DNAT rule added automatically:" },
                { type: "command", text: "iptables -t nat -L DOCKER" },
                { type: "output", text: "DNAT tcp -- anywhere dpt:8080" },
                { type: "output", text: "     to:172.17.0.2:80" },
                { type: "command", text: "ip link show docker0" },
                { type: "output", text: "docker0: <BROADCAST,MULTICAST,UP>" },
                { type: "output", text: "    inet 172.17.0.1/16 brd 172.17.255.255" },
              ]}
              accentColor="#2196f3"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#2196f3" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
