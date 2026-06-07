"use client";

import { motion } from "framer-motion";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { Globe, Plug, Package, Network, Wifi } from "lucide-react";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const LAYERS = [
  { label: "Chrome",            sublabel: "Application",                       color: "#00e676", Icon: Globe,    fd: null },
  { label: "Socket API",        sublabel: "socket(AF_INET, SOCK_STREAM, 0)",   color: "#00e676", Icon: Plug,     fd: "fd=5" },
  { label: "TCP Socket",        sublabel: "ESTABLISHED",                        color: "#00e676", Icon: Package,  fd: "fd=5" },
  { label: "IP Stack",          sublabel: "Layer 3",                            color: "#00e676", Icon: Network,  fd: null },
  { label: "Network Interface", sublabel: "eth0 / en0",                         color: "#00e676", Icon: Wifi,     fd: null },
];

const LISTENING_SOCKETS = [
  { port: 80, process: "nginx", pid: 1234, state: "LISTEN" },
  { port: 443, process: "nginx", pid: 1234, state: "LISTEN" },
  { port: 8080, process: "node", pid: 5678, state: "LISTEN" },
  { port: 5432, process: "postgres", pid: 9012, state: "LISTEN" },
];

const concepts = [
  { title: "Ports", description: "Ports are 16-bit numbers (0-65535) that let one machine run many network services. Port 443 is HTTPS, 80 is HTTP, 22 is SSH, 5432 is PostgreSQL." },
  { title: "File Descriptors", description: "In Unix, everything is a file — including sockets. socket() returns an fd (file descriptor). You read/write to sockets just like files." },
  { title: "Listening Sockets", description: "A server calls bind() + listen() to create a listening socket. When a client connects, accept() creates a NEW connected socket for that client." },
  { title: "Connected Sockets", description: "Each TCP connection has a unique 4-tuple: (src IP, src port, dst IP, dst port). Two clients can connect to the same server port — different 4-tuples." },
];

export function SocketsChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  return (
    <section id="chapter-sockets" ref={sectionRef} className="relative" style={{ height: "220vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={8}
              title="Sockets"
              subtitle="The connection abstraction"
              accentColor="#00e676"
            />

            {/* Socket layer stack */}
            <div className="mb-6">
              <div className="text-xs font-mono text-white/30 mb-3 uppercase tracking-widest">Socket Stack</div>
              <StaggerReveal className="space-y-1.5">
                {LAYERS.map((layer, i) => (
                  <StaggerItem key={layer.label}>
                    <motion.div
                      className="flex items-center gap-3 p-3 rounded-lg border"
                      style={{
                        borderColor: "#00e67630",
                        background: `rgba(0,230,118,${0.04 + i * 0.01})`,
                        marginLeft: `${i * 8}px`,
                      }}
                      whileHover={{ borderColor: "#00e67660", scale: 1.01 }}
                    >
                      <layer.Icon className="w-4 h-4 flex-shrink-0" style={{ color: "#00e676" }} />
                      <div className="flex-1">
                        <div className="text-sm font-mono font-semibold text-white">{layer.label}</div>
                        <div className="text-xs font-mono text-white/30">{layer.sublabel}</div>
                      </div>
                      {layer.fd && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: "#00e67615", color: "#00e676" }}>
                          {layer.fd}
                        </span>
                      )}
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </div>

            {/* Listening sockets */}
            <div className="rounded-xl border border-white/08 overflow-hidden mb-4">
              <div className="px-3 py-2 border-b border-white/06 bg-white/02">
                <span className="text-xs font-mono text-white/30 uppercase tracking-wider">Listening Sockets</span>
                <span className="ml-2 text-xs font-mono text-white/20">ss -tlnp</span>
              </div>
              <StaggerReveal>
                {LISTENING_SOCKETS.map((s) => (
                  <StaggerItem key={s.port}>
                    <div className="grid grid-cols-4 text-xs font-mono px-3 py-2 border-b border-white/04">
                      <span className="font-bold" style={{ color: "#00e676" }}>:{s.port}</span>
                      <span className="text-white/60">{s.process}</span>
                      <span className="text-white/30">pid {s.pid}</span>
                      <span className="text-[#00e676]/60">{s.state}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </div>

            {/* Socket lifecycle */}
            <div className="mb-4">
              <div className="text-xs font-mono text-white/30 mb-2 uppercase tracking-widest">Socket Lifecycle</div>
              <div className="flex flex-wrap gap-2">
                {["socket()", "bind()", "listen()", "accept()", "read/write()", "close()"].map((call, i) => (
                  <motion.span
                    key={call}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg"
                    style={{ background: "#00e67615", border: "1px solid #00e67630", color: "#00e676" }}
                  >
                    {call}
                  </motion.span>
                ))}
              </div>
            </div>

            <ProtocolBadge layer="OS" protocol="POSIX Sockets" color="#00e676" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="sockets.py"
              lines={[
                { type: "comment", text: "Create a TCP socket in Python" },
                { type: "command", text: "python3 -c \"" },
                { type: "output", text: "import socket" },
                { type: "output", text: "s = socket.socket(socket.AF_INET," },
                { type: "output", text: "                  socket.SOCK_STREAM)" },
                { type: "output", text: "s.connect(('google.com', 443))" },
                { type: "output", text: "print('fd:', s.fileno())" },
                { type: "output", text: "fd: 5" },
                { type: "command", text: "lsof -p $$ | grep socket" },
                { type: "output", text: "python3 1234 5u IPv4 TCP ESTABLISHED" },
              ]}
              accentColor="#00e676"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#00e676" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
