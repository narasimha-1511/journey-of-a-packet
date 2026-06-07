"use client";

import dynamic from "next/dynamic";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import { ChapterNav } from "@/components/layout/ChapterNav";
import { HeroChapter } from "@/components/chapters/HeroChapter";

// Dynamically import heavy chapters for performance
const DnsChapter = dynamic(() => import("@/components/chapters/DnsChapter").then((m) => ({ default: m.DnsChapter })), { ssr: false });
const RoutingChapter = dynamic(() => import("@/components/chapters/RoutingChapter").then((m) => ({ default: m.RoutingChapter })), { ssr: false });
const ArpChapter = dynamic(() => import("@/components/chapters/ArpChapter").then((m) => ({ default: m.ArpChapter })), { ssr: false });
const TcpChapter = dynamic(() => import("@/components/chapters/TcpChapter").then((m) => ({ default: m.TcpChapter })), { ssr: false });
const TlsChapter = dynamic(() => import("@/components/chapters/TlsChapter").then((m) => ({ default: m.TlsChapter })), { ssr: false });
const HttpChapter = dynamic(() => import("@/components/chapters/HttpChapter").then((m) => ({ default: m.HttpChapter })), { ssr: false });
const NatChapter = dynamic(() => import("@/components/chapters/NatChapter").then((m) => ({ default: m.NatChapter })), { ssr: false });
const SocketsChapter = dynamic(() => import("@/components/chapters/SocketsChapter").then((m) => ({ default: m.SocketsChapter })), { ssr: false });
const DockerChapter = dynamic(() => import("@/components/chapters/DockerChapter").then((m) => ({ default: m.DockerChapter })), { ssr: false });
const KubernetesChapter = dynamic(() => import("@/components/chapters/KubernetesChapter").then((m) => ({ default: m.KubernetesChapter })), { ssr: false });
const FinalChapter = dynamic(() => import("@/components/chapters/FinalChapter").then((m) => ({ default: m.FinalChapter })), { ssr: false });

export default function Home() {
  return (
    <TooltipProvider>
      {/* Fixed overlays */}
      <Navbar />
      <ChapterNav />

      {/* Main scroll narrative */}
      <main>
        <HeroChapter />
        <DnsChapter />
        <RoutingChapter />
        <ArpChapter />
        <TcpChapter />
        <TlsChapter />
        <HttpChapter />
        <NatChapter />
        <SocketsChapter />
        <DockerChapter />
        <KubernetesChapter />
        <FinalChapter />
      </main>
    </TooltipProvider>
  );
}
