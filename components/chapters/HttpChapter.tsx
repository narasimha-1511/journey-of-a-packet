"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

type HttpVersion = "1.1" | "2" | "3";

const HTTP_VERSIONS: { version: HttpVersion; label: string; color: string; description: string; features: string[] }[] = [
  {
    version: "1.1",
    label: "HTTP/1.1",
    color: "#ff6b00",
    description: "One request at a time per connection. Head-of-line blocking.",
    features: ["Sequential requests", "Text-based headers", "Keep-Alive connections", "No multiplexing"],
  },
  {
    version: "2",
    label: "HTTP/2",
    color: "#ff9100",
    description: "Multiplexed streams over one TCP connection. Binary framing.",
    features: ["Multiplexing", "Binary protocol", "Header compression (HPACK)", "Server push"],
  },
  {
    version: "3",
    label: "HTTP/3",
    color: "#ffea00",
    description: "QUIC replaces TCP. No head-of-line blocking even at transport.",
    features: ["QUIC (UDP-based)", "0-RTT connection", "No HOL blocking", "Connection migration"],
  },
];

const REQUEST_TIMELINE_CONFIG: Record<HttpVersion, { label: string; color: string; delay: number; duration: number }[]> = {
  "1.1": [
    { label: "HTML", color: "#ff6b00", delay: 0, duration: 35 },
    { label: "CSS", color: "#ff6b00", delay: 36, duration: 20 },
    { label: "JS", color: "#ff6b00", delay: 57, duration: 25 },
    { label: "IMG", color: "#ff6b00", delay: 83, duration: 15 },
  ],
  "2": [
    { label: "HTML", color: "#ff9100", delay: 0, duration: 35 },
    { label: "CSS", color: "#ff9100", delay: 5, duration: 20 },
    { label: "JS", color: "#ff9100", delay: 8, duration: 25 },
    { label: "IMG", color: "#ff9100", delay: 10, duration: 15 },
  ],
  "3": [
    { label: "HTML", color: "#ffea00", delay: 0, duration: 30 },
    { label: "CSS", color: "#ffea00", delay: 2, duration: 18 },
    { label: "JS", color: "#ffea00", delay: 3, duration: 22 },
    { label: "IMG", color: "#ffea00", delay: 4, duration: 14 },
  ],
};

const concepts = [
  { title: "Request/Response", description: "HTTP is a client-server protocol. The client sends a request (GET /path HTTP/1.1) and the server responds with a status code and body." },
  { title: "HTTP/2 Multiplexing", description: "HTTP/2 sends multiple requests over one TCP connection simultaneously. Frames from different requests are interleaved — no waiting in line." },
  { title: "QUIC (HTTP/3)", description: "HTTP/3 runs over QUIC instead of TCP. QUIC is built on UDP and handles streams independently — a lost packet in one stream doesn't block others." },
];

export function HttpChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const [version, setVersion] = useState<HttpVersion>("1.1");
  const selected = HTTP_VERSIONS.find((v) => v.version === version)!;
  const timeline = REQUEST_TIMELINE_CONFIG[version];
  const totalWidth = 100;

  return (
    <section id="chapter-http" ref={sectionRef} className="relative" style={{ height: "250vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={6}
              title="HTTP"
              subtitle="The language of the web"
              accentColor="#ff6b00"
            />

            {/* Version selector */}
            <div className="flex gap-2 mb-6">
              {HTTP_VERSIONS.map((v) => (
                <button
                  key={v.version}
                  onClick={() => setVersion(v.version)}
                  className="px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all"
                  style={{
                    background: version === v.version ? `${v.color}20` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${version === v.version ? `${v.color}60` : "rgba(255,255,255,0.08)"}`,
                    color: version === v.version ? v.color : "rgba(255,255,255,0.3)",
                  }}
                >
                  {v.label}
                </button>
              ))}
            </div>

            {/* Selected version details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={version}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mb-6"
              >
                <div
                  className="p-4 rounded-xl border mb-4"
                  style={{
                    borderColor: `${selected.color}30`,
                    background: `${selected.color}08`,
                  }}
                >
                  <div className="font-mono text-sm font-bold mb-1" style={{ color: selected.color }}>
                    {selected.label}
                  </div>
                  <div className="text-sm text-white/50 font-mono mb-3">{selected.description}</div>
                  <div className="grid grid-cols-2 gap-1">
                    {selected.features.map((f) => (
                      <div key={f} className="flex items-center gap-1.5 text-xs font-mono text-white/50">
                        <span style={{ color: selected.color }}>✓</span> {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Waterfall timeline */}
                <div>
                  <div className="text-xs font-mono text-white/30 mb-2 uppercase tracking-widest">Request Waterfall</div>
                  <div className="rounded-xl border border-white/08 p-4 bg-[#0a0f1a]">
                    <div className="space-y-2">
                      {timeline.map((req, i) => (
                        <div key={req.label} className="flex items-center gap-3">
                          <span className="text-xs font-mono text-white/40 w-8">{req.label}</span>
                          <div className="flex-1 relative h-5 bg-white/04 rounded">
                            <motion.div
                              key={`${version}-${req.label}`}
                              className="absolute top-0 bottom-0 rounded"
                              style={{
                                left: `${req.delay}%`,
                                background: `${req.color}60`,
                                border: `1px solid ${req.color}40`,
                              }}
                              initial={{ width: 0 }}
                              animate={{ width: `${req.duration}%` }}
                              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                            />
                          </div>
                          <span className="text-xs font-mono text-white/20 w-10 text-right">
                            {req.delay + req.duration}ms
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/06 text-xs font-mono text-white/30 flex justify-between">
                      <span>0ms</span>
                      <span style={{ color: selected.color }}>
                        Total: {Math.max(...timeline.map((t) => t.delay + t.duration))}ms
                      </span>
                      <span>100ms</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* HTTP Request/Response example */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 rounded-lg border border-[#ff6b00]/20 bg-[#ff6b00]/05 font-mono text-xs">
                <div className="text-[#ff6b00] font-bold mb-2">REQUEST</div>
                <div className="text-white/70">GET / HTTP/2</div>
                <div className="text-white/40">Host: google.com</div>
                <div className="text-white/40">Accept: text/html</div>
              </div>
              <div className="p-3 rounded-lg border border-[#00ff88]/20 bg-[#00ff88]/05 font-mono text-xs">
                <div className="text-[#00ff88] font-bold mb-2">RESPONSE</div>
                <div className="text-white/70">HTTP/2 200 OK</div>
                <div className="text-white/40">Content-Type: text/html</div>
                <div className="text-white/40">Content-Length: 24567</div>
              </div>
            </div>

            <ProtocolBadge layer="Layer 7" protocol={`HTTP/${version}`} color="#ff6b00" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="http.sh"
              lines={[
                { type: "command", text: "curl -v https://google.com 2>&1 | head -20" },
                { type: "output", text: "* Connected to google.com:443" },
                { type: "output", text: "* ALPN: h2" },
                { type: "output", text: "> GET / HTTP/2" },
                { type: "output", text: "> Host: google.com" },
                { type: "output", text: "> User-Agent: curl/8.4.0" },
                { type: "output", text: "< HTTP/2 301" },
                { type: "output", text: "< location: https://www.google.com/" },
                { type: "command", text: "curl --http3 https://google.com -I" },
                { type: "output", text: "HTTP/3 200 OK" },
              ]}
              accentColor="#ff6b00"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#ff6b00" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
