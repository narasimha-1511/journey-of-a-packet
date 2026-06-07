"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { Globe, Database, Search, Server, FileText, CheckCircle } from "lucide-react";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const DNS_STEPS = [
  { id: "browser",  label: "Browser",   sublabel: "chrome.exe",   color: "#00e5ff", Icon: Globe,        step: 0 },
  { id: "cache",    label: "DNS Cache", sublabel: "local lookup",  color: "#00ff88", Icon: Database,     step: 1 },
  { id: "resolver", label: "Resolver",  sublabel: "8.8.8.8",       color: "#00e5ff", Icon: Search,       step: 2 },
  { id: "root",     label: "Root DNS",  sublabel: ". (dot)",        color: "#ff9100", Icon: Server,       step: 3 },
  { id: "tld",      label: "TLD DNS",   sublabel: ".com zone",      color: "#d500f9", Icon: FileText,     step: 4 },
  { id: "auth",     label: "Auth DNS",  sublabel: "google.com",     color: "#2979ff", Icon: CheckCircle,  step: 5 },
];

const SCRAMBLE_CHARS = "0123456789ABCDEF.:/";

function ScrambleText({ final, active }: { final: string; active: boolean }) {
  const [display, setDisplay] = useState(final);

  useEffect(() => {
    if (!active) { setDisplay(final); return; }
    let frame = 0;
    const interval = setInterval(() => {
      setDisplay(
        final.split("").map((char, i) =>
          frame > i * 2
            ? char
            : char === "." || char === ":"
            ? char
            : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        ).join("")
      );
      frame++;
      if (frame > final.length * 2 + 5) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [active, final]);

  return <span>{display}</span>;
}

const concepts = [
  { title: "/etc/hosts file", description: "The first DNS lookup happens locally. Your OS checks this file before making any network request. You can override any domain by adding entries like '127.0.0.1 evil.com'." },
  { title: "DNS Cache", description: "Your browser and OS both cache DNS responses with a TTL (Time To Live). When TTL expires, a fresh lookup is performed. This is why DNS changes can take time to propagate." },
  { title: "Recursive Resolver", description: "Your ISP or a public DNS server (8.8.8.8) does the hard work. It queries Root → TLD → Authoritative DNS on your behalf and caches the result." },
  { title: "Recursive Lookup", description: "The resolver walks down the DNS hierarchy: Root servers know TLD servers (.com), TLD servers know authoritative servers (google.com), authoritative servers know the actual IP." },
];

export function DnsChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const step = useTransform(scrollYProgress, [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9], [0, 1, 2, 3, 4, 5, 5]);

  const [currentStep, setCurrentStep] = useState(0);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    return step.on("change", (v) => {
      const s = Math.floor(v);
      setCurrentStep(s);
      setResolved(s >= 5);
    });
  }, [step]);

  return (
    <section id="chapter-dns" ref={sectionRef} className="relative" style={{ height: "300vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: visualization */}
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={1}
              title="DNS"
              subtitle="How google.com becomes 142.250.80.46"
              accentColor="#00e5ff"
            />

            {/* Domain → IP scramble */}
            <div className="mb-8 p-4 rounded-xl border border-[#00e5ff]/20 bg-[#00e5ff]/05 font-mono">
              <div className="text-xs text-[#00e5ff]/60 mb-2">resolving...</div>
              <div className="flex items-center gap-3">
                <AnimatePresence mode="wait">
                  {!resolved ? (
                    <motion.span
                      key="domain"
                      exit={{ opacity: 0, x: -10 }}
                      className="text-xl font-bold text-white"
                    >
                      google.com
                    </motion.span>
                  ) : (
                    <motion.span
                      key="ip"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xl font-bold text-[#00e5ff]"
                    >
                      <ScrambleText final="142.250.80.46" active={resolved} />
                    </motion.span>
                  )}
                </AnimatePresence>
                <motion.div
                  className="text-white/30 text-sm font-mono"
                  animate={{ opacity: resolved ? 1 : 0.3 }}
                >
                  {resolved ? "✓ resolved" : "→ looking up..."}
                </motion.div>
              </div>
            </div>

            {/* DNS lookup flow */}
            <div className="relative space-y-1">
              {DNS_STEPS.map((node, i) => (
                <div key={node.id}>
                  <motion.div
                    className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-300"
                    animate={{
                      borderColor: currentStep >= i ? `${node.color}50` : "rgba(255,255,255,0.06)",
                      background: currentStep >= i ? `${node.color}08` : "transparent",
                    }}
                  >
                    <motion.div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      animate={{
                        background: currentStep >= i ? `${node.color}20` : "rgba(255,255,255,0.04)",
                        boxShadow: currentStep === i ? `0 0 15px ${node.color}50` : "none",
                        scale: currentStep === i ? 1.1 : 1,
                      }}
                    >
                      <node.Icon
                        className="w-4 h-4"
                        style={{ color: currentStep >= i ? node.color : "rgba(255,255,255,0.25)" }}
                      />
                    </motion.div>
                    <div className="flex-1">
                      <div
                        className="font-mono text-sm font-semibold"
                        style={{ color: currentStep >= i ? node.color : "rgba(255,255,255,0.3)" }}
                      >
                        {node.label}
                      </div>
                      <div className="text-xs text-white/30 font-mono">{node.sublabel}</div>
                    </div>
                    {currentStep > i && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-xs font-mono px-2 py-0.5 rounded-full"
                        style={{ background: `${node.color}20`, color: node.color }}
                      >
                        ✓ cached
                      </motion.div>
                    )}
                    {currentStep === i && (
                      <motion.div
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="text-xs font-mono text-white/50"
                      >
                        querying...
                      </motion.div>
                    )}
                  </motion.div>
                  {i < DNS_STEPS.length - 1 && (
                    <motion.div
                      className="ml-7 w-0.5 h-3"
                      animate={{ background: currentStep > i ? "#00e5ff40" : "rgba(255,255,255,0.06)" }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4">
              <ProtocolBadge layer="Layer 7" protocol="DNS" color="#00e5ff" />
            </div>
          </div>

          {/* Right: concepts + terminal — independently scrollable so nothing gets clipped */}
          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-8rem)] pr-1" style={{ scrollbarWidth: "none" }}>
            <TerminalBlock
              title="dns-lookup.sh"
              lines={[
                { type: "comment", text: "Check DNS cache" },
                { type: "command", text: "nslookup google.com" },
                { type: "output", text: "Server:  8.8.8.8" },
                { type: "output", text: "Address: 8.8.8.8#53" },
                { type: "output", text: "" },
                { type: "output", text: "Non-authoritative answer:" },
                { type: "output", text: "Name:    google.com" },
                { type: "output", text: "Address: 142.250.80.46" },
              ]}
              accentColor="#00e5ff"
            />

            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard
                  key={c.title}
                  title={c.title}
                  description={c.description}
                  accentColor="#00e5ff"
                  forceOpen={openIndex === i}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
