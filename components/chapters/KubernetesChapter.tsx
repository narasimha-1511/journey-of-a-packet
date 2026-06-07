"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChapterHeader } from "@/components/shared/ChapterHeader";
import { TerminalBlock } from "@/components/shared/TerminalBlock";
import { ConceptCard } from "@/components/shared/ConceptCard";
import { ProtocolBadge } from "@/components/shared/ProtocolBadge";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { Server, Cpu } from "lucide-react";
import { useChapterScrollOpen } from "@/hooks/useChapterScrollOpen";

const PODS = [
  { id: "pod-1", name: "web-7d9f4-xkp2m", ip: "10.244.0.5", node: "node-1", status: "Running" },
  { id: "pod-2", name: "web-7d9f4-bht9n", ip: "10.244.1.3", node: "node-2", status: "Running" },
  { id: "pod-3", name: "web-7d9f4-zzq7r", ip: "10.244.2.2", node: "node-3", status: "Running" },
];

const PACKET_TRACE = [
  { label: "Client", color: "#326ce5" },
  { label: "Ingress Controller", color: "#326ce5" },
  { label: "kube-proxy iptables", color: "#326ce5" },
  { label: "Service ClusterIP", color: "#326ce5" },
  { label: "Pod (selected)", color: "#00ff88" },
];

const concepts = [
  { title: "Pod Networking", description: "Every Pod gets a unique IP address. Pods can reach each other by IP without NAT — this is the Kubernetes networking model (flat network). CNI plugins (Flannel, Calico, Cilium) implement this." },
  { title: "Service Discovery", description: "Services abstract a set of pods behind a stable ClusterIP and DNS name. 'web-service.default.svc.cluster.local' resolves to the ClusterIP, which kube-proxy load-balances to pods." },
  { title: "kube-proxy", description: "kube-proxy runs on every node and manages iptables (or IPVS) rules that redirect ClusterIP traffic to actual Pod IPs. It watches the API server for endpoint changes." },
  { title: "Ingress", description: "Ingress exposes HTTP/HTTPS services outside the cluster. An Ingress Controller (nginx, traefik) watches Ingress resources and configures reverse proxy rules accordingly." },
];

export function KubernetesChapter() {
  const { sectionRef, openIndex } = useChapterScrollOpen(concepts.length);
  const [tracingPacket, setTracingPacket] = useState(false);
  const [traceStep, setTraceStep] = useState(-1);
  const [selectedPod, setSelectedPod] = useState<string | null>(null);

  const runTrace = async () => {
    setTracingPacket(true);
    setTraceStep(-1);
    for (let i = 0; i < PACKET_TRACE.length; i++) {
      await new Promise((r) => setTimeout(r, 700));
      setTraceStep(i);
    }
    setTracingPacket(false);
  };

  return (
    <section id="chapter-kubernetes" ref={sectionRef} className="relative" style={{ height: "300vh" }}>
      <div className="sticky-viewport">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-16">
          <div className="overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <ChapterHeader
              index={10}
              title="Kubernetes Networking"
              subtitle="Pod → Service → Ingress"
              accentColor="#326ce5"
            />

            {/* Cluster diagram */}
            <div className="mb-6 rounded-xl border border-[#326ce5]/30 p-4 bg-[#326ce5]/05">
              <div className="text-xs font-mono text-[#326ce5]/60 mb-3 flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5" /> Kubernetes Cluster</div>

              {/* Ingress */}
              <motion.div
                className="p-2 rounded-lg border border-[#326ce5]/30 bg-[#326ce5]/10 text-center mb-2 font-mono text-xs"
                animate={traceStep >= 1 ? { borderColor: "#326ce5", boxShadow: "0 0 15px #326ce550" } : {}}
              >
                <span className="text-[#326ce5] font-bold">Ingress Controller</span>
                <span className="text-white/30 ml-2">nginx.ingress.k8s.io</span>
              </motion.div>

              <div className="text-center text-white/20 text-xs font-mono my-1">↓ routes to</div>

              {/* Service */}
              <motion.div
                className="p-2 rounded-lg border border-[#326ce5]/20 bg-[#326ce5]/08 text-center mb-2 font-mono text-xs"
                animate={traceStep >= 3 ? { borderColor: "#326ce5", boxShadow: "0 0 15px #326ce540" } : {}}
              >
                <span className="text-white/60">Service</span>
                <span className="text-[#326ce5] ml-2 font-bold">ClusterIP: 10.96.0.10</span>
              </motion.div>

              <div className="text-center text-white/20 text-xs font-mono my-1">↓ load balances to</div>

              {/* Pods */}
              <div className="grid grid-cols-3 gap-2">
                {PODS.map((pod, i) => (
                  <motion.div
                    key={pod.id}
                    className="rounded-lg border p-2 cursor-pointer"
                    style={{
                      borderColor: (traceStep >= 4 && i === 1) || selectedPod === pod.id
                        ? "#00ff88"
                        : "#326ce520",
                      background: selectedPod === pod.id ? "#00ff8810" : "#326ce508",
                    }}
                    animate={
                      traceStep >= 4 && i === 1
                        ? { borderColor: "#00ff88", boxShadow: "0 0 15px #00ff8840" }
                        : {}
                    }
                    onClick={() => setSelectedPod(selectedPod === pod.id ? null : pod.id)}
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="flex justify-center mb-1"><Server className="w-4 h-4" style={{ color: "#326ce5" }} /></div>
                    <div className="text-xs font-mono text-center text-white/60 truncate">pod-{i + 1}</div>
                    <div className="text-xs font-mono text-center" style={{ color: "#326ce5" }}>{pod.ip}</div>
                    <div className="text-xs font-mono text-center text-white/30">{pod.node}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Packet trace */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-mono text-white/30 uppercase tracking-widest">Packet Trace</div>
                <button
                  onClick={runTrace}
                  disabled={tracingPacket}
                  className="text-xs font-mono px-3 py-1 rounded-lg text-black font-bold disabled:opacity-50"
                  style={{ background: "#326ce5" }}
                >
                  {tracingPacket ? "tracing..." : "Trace Packet"}
                </button>
              </div>

              <div className="space-y-1.5">
                {PACKET_TRACE.map((hop, i) => (
                  <motion.div
                    key={hop.label}
                    className="flex items-center gap-2 p-2 rounded-lg border"
                    animate={{
                      borderColor: traceStep >= i ? `${hop.color}60` : "rgba(255,255,255,0.06)",
                      background: traceStep >= i ? `${hop.color}08` : "transparent",
                    }}
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full"
                      animate={{
                        background: traceStep >= i ? hop.color : "rgba(255,255,255,0.2)",
                        boxShadow: traceStep === i ? `0 0 8px ${hop.color}` : "none",
                      }}
                    />
                    <span
                      className="text-xs font-mono"
                      style={{ color: traceStep >= i ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)" }}
                    >
                      {hop.label}
                    </span>
                    {traceStep === i && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="ml-auto text-xs font-mono text-[#326ce5]"
                      >
                        ▶
                      </motion.span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <ProtocolBadge layer="Orchestration" protocol="Kubernetes" color="#326ce5" />
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-6rem)] pr-1">
            <TerminalBlock
              title="k8s-net.sh"
              lines={[
                { type: "command", text: "kubectl get pods -o wide" },
                { type: "output", text: "NAME            IP           NODE" },
                { type: "output", text: "web-7d9f4-xkp2m 10.244.0.5  node-1" },
                { type: "output", text: "web-7d9f4-bht9n 10.244.1.3  node-2" },
                { type: "command", text: "kubectl get svc web-service" },
                { type: "output", text: "NAME        CLUSTER-IP   PORT(S)" },
                { type: "output", text: "web-service 10.96.0.10   80/TCP" },
                { type: "command", text: "kubectl get ingress" },
                { type: "output", text: "NAME   HOST              ADDRESS" },
                { type: "output", text: "web    api.example.com  203.0.113.5" },
              ]}
              accentColor="#326ce5"
            />
            <div className="grid gap-2">
              {concepts.map((c, i) => (
                <ConceptCard key={c.title} title={c.title} description={c.description} accentColor="#326ce5" forceOpen={openIndex === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
