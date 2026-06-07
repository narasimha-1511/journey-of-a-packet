"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { Switch } from "@/components/ui/switch";
import { GlowNode } from "@/components/animations/GlowNode";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const CERT_CHAIN = [
  { label: "Root CA", sublabel: "GlobalSign Root CA", color: "#d500f9", trusted: true },
  { label: "Intermediate CA", sublabel: "Google Trust Services", color: "#9c27b0", trusted: true },
  { label: "Leaf Cert", sublabel: "*.google.com", color: "#7b1fa2", trusted: true },
];

const TLS_STEPS = [
  { step: "ClientHello", from: "client", desc: "Supported ciphers, TLS version, random nonce" },
  { step: "ServerHello", from: "server", desc: "Selected cipher, certificate, server random" },
  { step: "Key Exchange", from: "both", desc: "ECDHE: client and server derive shared secret" },
  { step: "Finished", from: "both", desc: "Encrypted handshake verified — tunnel open" },
];

const concepts = [
  { title: "Encryption", description: "TLS encrypts all data with AES (symmetric). The AES key is negotiated using asymmetric crypto (ECDHE) so it's never transmitted." },
  { title: "Certificates", description: "Certificates bind a public key to a domain name, signed by a CA. Your browser verifies the signature chain up to a trusted Root CA." },
  { title: "Certificate Authorities", description: "CAs are trusted third parties that sign certificates. Your OS/browser ships with ~150 trusted Root CAs. Any of them can vouch for any domain." },
  { title: "MITM Attacks", description: "A MITM attacker intercepts traffic between you and the server. TLS prevents this — unless the attacker has a CA-signed cert for the domain (e.g. corporate proxies)." },
];

export function TlsChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const [mitmActive, setMitmActive] = useState(false);
  const [showCertDetail, setShowCertDetail] = useState(false);

  return (
    <section id="chapter-tls" ref={sectionRef} className="relative" style={{ height: "300vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={5}
              title="TLS"
              subtitle="Your data, encrypted in transit"
              accentColor="#d500f9"
            />

            {/* MITM toggle */}
            <div className="mb-6 p-4 rounded-xl border border-white/08 bg-[#0a0f1a]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm font-mono font-semibold text-white">MITM Attacker</div>
                  <div className="text-xs font-mono text-white/30">Toggle attacker in the middle</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-white/40">{mitmActive ? "ACTIVE" : "OFF"}</span>
                  <Switch
                    checked={mitmActive}
                    onCheckedChange={setMitmActive}
                  />
                </div>
              </div>

              {/* Connection visualization */}
              <div className="relative flex items-center gap-2">
                <GlowNode label="Browser" sublabel="you" color="#d500f9" isActive={!mitmActive} size="sm" />

                <div className="flex-1 relative">
                  {/* Connection line */}
                  <motion.div
                    className="h-0.5 w-full"
                    animate={{
                      background: mitmActive
                        ? "linear-gradient(90deg, #d500f940, #ff000060, #ff000040)"
                        : "linear-gradient(90deg, #d500f940, #00ff8840)",
                    }}
                  />

                  {/* Packet */}
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full"
                    style={{ background: mitmActive ? "#ff0000" : "#d500f9" }}
                    animate={{ x: mitmActive ? ["0%", "35%"] : ["0%", "100%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />

                  {/* MITM node */}
                  <AnimatePresence>
                    {mitmActive && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0, opacity: 0, y: 20 }}
                        className="absolute top-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
                      >
                        <div className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-white border border-red-500/50 bg-red-500/15">
                          ⚠️ MITM
                        </div>
                        <div className="text-xs font-mono text-red-400/60">DECRYPTING</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <GlowNode
                  label="Google"
                  sublabel="142.250.80.46"
                  color={mitmActive ? "#ff0000" : "#d500f9"}
                  isActive={!mitmActive}
                  size="sm"
                />
              </div>

              <AnimatePresence>
                {mitmActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30"
                  >
                    <div className="text-xs font-mono text-red-400 font-bold">
                      ⛔ NET::ERR_CERT_AUTHORITY_INVALID
                    </div>
                    <div className="text-xs font-mono text-red-400/60 mt-1">
                      Attacker's cert not signed by trusted CA
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Certificate chain */}
            <div className="mb-6">
              <div className="text-xs font-mono text-white/30 mb-2 uppercase tracking-widest">Certificate Chain</div>
              <div className="space-y-1">
                {CERT_CHAIN.map((cert, i) => (
                  <motion.div
                    key={cert.label}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex items-center gap-2 p-2.5 rounded-lg border"
                    style={{
                      borderColor: `${cert.color}30`,
                      background: `${cert.color}08`,
                      marginLeft: `${i * 16}px`,
                    }}
                  >
                    <span className="text-sm">🔏</span>
                    <div>
                      <div className="text-sm font-mono font-semibold" style={{ color: cert.color }}>
                        {cert.label}
                      </div>
                      <div className="text-xs font-mono text-white/30">{cert.sublabel}</div>
                    </div>
                    {i > 0 && (
                      <div className="ml-auto text-xs font-mono text-white/20">signed by ↑</div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* TLS Handshake steps */}
            <div className="space-y-1 mb-4">
              {TLS_STEPS.map((s, i) => (
                <motion.div
                  key={s.step}
                  className="flex items-start gap-2 p-2 rounded-lg border border-white/06"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span
                    className="text-xs font-mono font-bold px-2 py-0.5 rounded flex-shrink-0"
                    style={{ background: "#d500f915", color: "#d500f9" }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-xs font-mono font-semibold text-white">{s.step}</div>
                    <div className="text-xs font-mono text-white/30">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <ProtocolBadge layer="Layer 6" protocol="TLS 1.3" color="#d500f9" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="tls-inspect.sh"
              lines={[
                { type: "command", text: "openssl s_client -connect google.com:443" },
                { type: "output", text: "depth=2 C=US, O=Google Trust Services" },
                { type: "output", text: "depth=1 CN=GTS CA 1C3" },
                { type: "output", text: "depth=0 CN=*.google.com" },
                { type: "output", text: "---" },
                { type: "output", text: "Protocol  : TLSv1.3" },
                { type: "output", text: "Cipher    : TLS_AES_128_GCM_SHA256" },
                { type: "output", text: "Peer cert : /CN=*.google.com" },
                { type: "output", text: "Verify return code: 0 (ok)" },
              ]}
              accentColor="#d500f9"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#d500f9" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
