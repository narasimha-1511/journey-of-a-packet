"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, Database, Search, Server, Radio, Laptop,
  Network, Lock, Package, Wifi, ChevronRight, Terminal,
  BookOpen, Filter, X,
} from "lucide-react";

interface CommandDef {
  cmd: string;
  args?: string;
  description: string;
  output: string[];
  category: string;
}

const COMMANDS: CommandDef[] = [
  // DNS
  {
    cmd: "nslookup", args: "google.com",
    description: "Query DNS for a domain's IP address",
    category: "DNS",
    output: [
      "Server:  8.8.8.8",
      "Address: 8.8.8.8#53",
      "",
      "Non-authoritative answer:",
      "Name:    google.com",
      "Address: 142.250.80.46",
    ],
  },
  {
    cmd: "dig", args: "google.com",
    description: "Detailed DNS lookup with full response",
    category: "DNS",
    output: [
      "; <<>> DiG 9.18 <<>> google.com",
      ";; ANSWER SECTION:",
      "google.com.  300  IN  A  142.250.80.46",
      ";; Query time: 12 msec",
      ";; SERVER: 8.8.8.8#53(8.8.8.8)",
    ],
  },
  {
    cmd: "dig", args: "+short google.com",
    description: "Short DNS answer — just the IP",
    category: "DNS",
    output: ["142.250.80.46"],
  },
  {
    cmd: "cat", args: "/etc/resolv.conf",
    description: "Show configured DNS resolver",
    category: "DNS",
    output: [
      "nameserver 8.8.8.8",
      "nameserver 8.8.4.4",
      "search local",
    ],
  },
  // ARP
  {
    cmd: "arp", args: "-a",
    description: "Show ARP cache (IP → MAC mappings)",
    category: "ARP",
    output: [
      "router.home (10.0.0.1) at aa:bb:cc:dd:ee:01 [ether] on en0",
      "phone.home (10.0.0.103) at aa:bb:cc:dd:ee:03 [ether] on en0",
      "laptop.home (10.0.0.102) at aa:bb:cc:dd:ee:02 [ether] on en0",
    ],
  },
  {
    cmd: "sudo arp", args: "-d 10.0.0.1",
    description: "Flush a specific ARP entry",
    category: "ARP",
    output: ["10.0.0.1 (10.0.0.1) deleted"],
  },
  // Routing
  {
    cmd: "ip", args: "route",
    description: "Show kernel routing table",
    category: "Routing",
    output: [
      "default via 10.0.0.1 dev eth0 proto dhcp metric 100",
      "10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.102",
      "172.17.0.0/16 dev docker0 proto kernel scope link src 172.17.0.1",
    ],
  },
  {
    cmd: "route", args: "-n get default",
    description: "Show default gateway (macOS)",
    category: "Routing",
    output: [
      "   route to: default",
      "destination: default",
      "       mask: default",
      "    gateway: 10.0.0.1",
      "  interface: en0",
    ],
  },
  {
    cmd: "traceroute", args: "google.com",
    description: "Trace path packets take to destination",
    category: "Routing",
    output: [
      "traceroute to google.com (142.250.80.46), 30 hops max",
      " 1  10.0.0.1 (10.0.0.1)  2.341 ms",
      " 2  203.0.113.1 (203.0.113.1)  8.123 ms",
      " 3  72.14.204.1 (72.14.204.1)  15.442 ms",
      " 4  142.250.80.46 (142.250.80.46)  16.881 ms",
    ],
  },
  // TCP / Sockets
  {
    cmd: "ss", args: "-tlnp",
    description: "Show listening TCP sockets with processes",
    category: "TCP/Sockets",
    output: [
      "State  Recv-Q Send-Q  Local Address:Port  Process",
      "LISTEN 0      128     0.0.0.0:80          pid=1234,nginx",
      "LISTEN 0      128     0.0.0.0:443         pid=1234,nginx",
      "LISTEN 0      128     127.0.0.1:5432      pid=5678,postgres",
    ],
  },
  {
    cmd: "netstat", args: "-an | grep ESTABLISHED",
    description: "Show established TCP connections",
    category: "TCP/Sockets",
    output: [
      "tcp  0  0  10.0.0.102:52341  142.250.80.46:443  ESTABLISHED",
      "tcp  0  0  10.0.0.102:52342  151.101.1.69:443   ESTABLISHED",
    ],
  },
  {
    cmd: "lsof", args: "-i :443",
    description: "List processes using port 443",
    category: "TCP/Sockets",
    output: [
      "COMMAND  PID   USER  FD  TYPE  NODE NAME",
      "chrome   1234  user  47u IPv4  TCP  10.0.0.102:52341->142.250.80.46:443 (ESTABLISHED)",
    ],
  },
  // TLS / HTTPS
  {
    cmd: "openssl s_client", args: "-connect google.com:443",
    description: "Inspect TLS certificate for a host",
    category: "TLS",
    output: [
      "CONNECTED(00000003)",
      "depth=2 C=US, O=Google Trust Services, CN=GTS Root R1",
      "depth=1 C=US, O=Google Trust Services, CN=GTS CA 1C3",
      "depth=0 CN=*.google.com",
      "---",
      "Protocol  : TLSv1.3",
      "Cipher    : TLS_AES_256_GCM_SHA384",
      "Session-ID: ABC123...",
    ],
  },
  {
    cmd: "curl", args: "-Iv https://google.com 2>&1 | head -20",
    description: "Show HTTP response headers with TLS info",
    category: "TLS",
    output: [
      "*   Trying 142.250.80.46:443...",
      "* Connected to google.com",
      "* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384",
      "* Server certificate: *.google.com",
      "> GET / HTTP/2",
      "< HTTP/2 200",
      "< content-type: text/html; charset=UTF-8",
    ],
  },
  // HTTP
  {
    cmd: "curl", args: "-s -o /dev/null -w '%{http_code}' https://google.com",
    description: "Get HTTP status code only",
    category: "HTTP",
    output: ["200"],
  },
  {
    cmd: "curl", args: "-I https://google.com",
    description: "Fetch HTTP headers only (HEAD request)",
    category: "HTTP",
    output: [
      "HTTP/2 301",
      "location: https://www.google.com/",
      "content-type: text/html",
      "server: gws",
    ],
  },
  {
    cmd: "curl", args: "-X POST -H 'Content-Type: application/json' -d '{\"key\":\"value\"}' https://api.example.com",
    description: "Send a POST request with JSON body",
    category: "HTTP",
    output: [
      '{"status":"ok","id":42}',
    ],
  },
  // NAT
  {
    cmd: "curl", args: "ifconfig.me",
    description: "Get your public IP (as seen by the internet)",
    category: "NAT",
    output: ["203.0.113.5"],
  },
  {
    cmd: "ip", args: "addr show eth0",
    description: "Show private IP address on interface",
    category: "NAT",
    output: [
      "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP>",
      "    link/ether aa:bb:cc:dd:ee:02 brd ff:ff:ff:ff:ff:ff",
      "    inet 10.0.0.102/24 brd 10.0.0.255 scope global eth0",
    ],
  },
  {
    cmd: "sudo iptables", args: "-t nat -L DOCKER",
    description: "Show Docker NAT/DNAT rules",
    category: "NAT",
    output: [
      "Chain DOCKER (2 references)",
      "DNAT  tcp  --  !docker0  anywhere  tcp dpt:8080",
      "       to:172.17.0.2:80",
    ],
  },
  // Docker
  {
    cmd: "docker", args: "network ls",
    description: "List Docker networks",
    category: "Docker",
    output: [
      "NETWORK ID     NAME      DRIVER    SCOPE",
      "abc123def456   bridge    bridge    local",
      "def456abc789   host      host      local",
      "789abc123def   none      null      local",
    ],
  },
  {
    cmd: "docker", args: "inspect --format='{{.NetworkSettings.IPAddress}}' mycontainer",
    description: "Get a container's private IP",
    category: "Docker",
    output: ["172.17.0.2"],
  },
  {
    cmd: "ip", args: "link show docker0",
    description: "Inspect the docker0 bridge interface",
    category: "Docker",
    output: [
      "3: docker0: <BROADCAST,MULTICAST,UP,LOWER_UP>",
      "    link/ether 02:42:f5:3c:dd:8a brd ff:ff:ff:ff:ff:ff",
      "    inet 172.17.0.1/16 brd 172.17.255.255 scope global docker0",
    ],
  },
  // Kubernetes
  {
    cmd: "kubectl", args: "get pods -o wide",
    description: "List pods with IP and node info",
    category: "Kubernetes",
    output: [
      "NAME                  READY  STATUS   IP           NODE",
      "web-7d9f4-xkp2m      1/1    Running  10.244.0.5   node-1",
      "web-7d9f4-bht9n      1/1    Running  10.244.1.3   node-2",
    ],
  },
  {
    cmd: "kubectl", args: "get svc",
    description: "Show Services and their ClusterIPs",
    category: "Kubernetes",
    output: [
      "NAME          TYPE        CLUSTER-IP    PORT(S)   AGE",
      "kubernetes    ClusterIP   10.96.0.1     443/TCP   30d",
      "web-service   ClusterIP   10.96.0.10    80/TCP    5d",
    ],
  },
  {
    cmd: "kubectl", args: "exec -it mypod -- curl http://web-service",
    description: "Make an HTTP request from inside a pod",
    category: "Kubernetes",
    output: ["<!DOCTYPE html><html><head><title>App</title></head>..."],
  },
  // Packet Capture
  {
    cmd: "tcpdump", args: "-i en0 -n 'port 53'",
    description: "Capture DNS traffic on interface en0",
    category: "Capture",
    output: [
      "tcpdump: verbose output suppressed, use -v for full decode",
      "10.0.0.102.52341 > 8.8.8.8.53: A? google.com.",
      "8.8.8.8.53 > 10.0.0.102.52341: A 142.250.80.46",
    ],
  },
  {
    cmd: "tcpdump", args: "-i en0 'tcp[tcpflags] & (tcp-syn|tcp-ack) != 0'",
    description: "Capture TCP handshake SYN/ACK packets",
    category: "Capture",
    output: [
      "10.0.0.102.52342 > 142.250.80.46.443: Flags [S]  (SYN)",
      "142.250.80.46.443 > 10.0.0.102.52342: Flags [S.] (SYN-ACK)",
      "10.0.0.102.52342 > 142.250.80.46.443: Flags [.]  (ACK)",
    ],
  },
];

const CATEGORIES = ["All", "DNS", "ARP", "Routing", "TCP/Sockets", "TLS", "HTTP", "NAT", "Docker", "Kubernetes", "Capture"];

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string; color?: string; style?: React.CSSProperties }>> = {
  DNS: Globe,
  ARP: Wifi,
  Routing: Radio,
  "TCP/Sockets": Network,
  TLS: Lock,
  HTTP: Globe,
  NAT: Database,
  Docker: Package,
  Kubernetes: Server,
  Capture: Search,
};

const CATEGORY_COLORS: Record<string, string> = {
  DNS: "#00e5ff",
  ARP: "#ff9100",
  Routing: "#2979ff",
  "TCP/Sockets": "#00ff88",
  TLS: "#d500f9",
  HTTP: "#ff6b00",
  NAT: "#ffea00",
  Docker: "#2196f3",
  Kubernetes: "#326ce5",
  Capture: "#e91e63",
};

interface TerminalLine {
  type: "prompt" | "output" | "error" | "info";
  text: string;
  color?: string;
}

const WELCOME_LINES: TerminalLine[] = [
  { type: "info", text: "# Networking Practice Terminal" },
  { type: "info", text: "# Click a command on the right, or type below and press Enter" },
  { type: "info", text: "# Type 'help' to list all commands, 'clear' to reset" },
  { type: "info", text: "" },
];

function runCommand(input: string): { lines: TerminalLine[]; error?: boolean } {
  const trimmed = input.trim();

  if (!trimmed) return { lines: [] };

  if (trimmed === "clear") {
    return { lines: [{ type: "info", text: "__CLEAR__" }] };
  }

  if (trimmed === "help") {
    return {
      lines: [
        { type: "info", text: "Available commands:" },
        ...COMMANDS.map((c) => ({
          type: "output" as const,
          text: `  ${c.cmd} ${c.args ?? ""}  —  ${c.description}`,
        })),
        { type: "info", text: "" },
        { type: "info", text: "Type any command or click one from the reference panel." },
      ],
    };
  }

  // Find a matching command by prefix
  const match = COMMANDS.find((c) => {
    const full = `${c.cmd}${c.args ? ` ${c.args}` : ""}`;
    return full.toLowerCase().startsWith(trimmed.toLowerCase()) || trimmed.toLowerCase().startsWith(c.cmd.toLowerCase());
  });

  if (match) {
    return {
      lines: match.output.map((t) => ({ type: "output" as const, text: t, color: CATEGORY_COLORS[match.category] })),
    };
  }

  return {
    lines: [{ type: "error", text: `command not found: ${trimmed.split(" ")[0]}` }],
    error: true,
  };
}

export function PracticeTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const executeCommand = (cmd: string) => {
    const result = runCommand(cmd);

    if (result.lines[0]?.text === "__CLEAR__") {
      setLines(WELCOME_LINES);
      return;
    }

    setLines((prev) => [
      ...prev,
      { type: "prompt", text: cmd },
      ...result.lines,
      { type: "info", text: "" },
    ]);

    if (cmd.trim()) {
      setHistory((h) => [cmd, ...h.slice(0, 49)]);
      setHistoryIdx(-1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(historyIdx - 1, -1);
      setHistoryIdx(next);
      setInput(next === -1 ? "" : history[next]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines(WELCOME_LINES);
    }
  };

  const filteredCommands = COMMANDS.filter((c) => {
    const catMatch = activeCategory === "All" || c.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const textMatch = !q || c.cmd.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || (c.args ?? "").toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  return (
    <div className="h-screen flex flex-col pt-16" style={{ background: "var(--bg-base)" }}>
      <div className="flex flex-1 overflow-hidden">
        {/* Terminal pane */}
        <div className="flex-1 flex flex-col min-w-0 border-r border-white/08">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/08 bg-[#0a0f1a] flex-shrink-0">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            <div className="flex items-center gap-1.5 ml-3">
              <Terminal className="w-3.5 h-3.5 text-white/30" />
              <span className="text-xs font-mono text-white/30">practice — networking</span>
            </div>
            <button
              onClick={() => setLines(WELCOME_LINES)}
              className="ml-auto text-xs font-mono text-white/20 hover:text-white/50 transition-colors flex items-center gap-1"
            >
              <X className="w-3 h-3" /> clear
            </button>
          </div>

          {/* Terminal output */}
          <div
            className="flex-1 overflow-y-auto p-4 font-mono text-sm"
            onClick={() => inputRef.current?.focus()}
            style={{ background: "#0a0f1a" }}
          >
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className="leading-relaxed whitespace-pre-wrap break-all"
              >
                {line.type === "prompt" && (
                  <span>
                    <span className="text-[#00e5ff] select-none">$ </span>
                    <span className="text-white">{line.text}</span>
                  </span>
                )}
                {line.type === "output" && (
                  <span style={{ color: line.color ? `${line.color}cc` : "rgba(0,255,136,0.85)" }}>{line.text}</span>
                )}
                {line.type === "error" && (
                  <span className="text-red-400">{line.text}</span>
                )}
                {line.type === "info" && (
                  <span className="text-white/30">{line.text}</span>
                )}
              </motion.div>
            ))}

            {/* Input line */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[#00e5ff] select-none flex-shrink-0">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                className="flex-1 bg-transparent outline-none text-white caret-[#00ff88] font-mono text-sm"
                style={{ caretColor: "var(--neon-green)" }}
                placeholder="type a command..."
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Command reference pane */}
        <div className="w-96 flex flex-col flex-shrink-0" style={{ background: "#0a0f1a" }}>
          {/* Reference header */}
          <div className="px-4 py-3 border-b border-white/08 flex-shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-3.5 h-3.5 text-white/40" />
              <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Command Reference</span>
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="search commands..."
                className="w-full bg-white/04 border border-white/08 rounded-lg pl-8 pr-3 py-1.5 text-xs font-mono text-white/70 outline-none focus:border-[#00ff88]/40 transition-colors"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                  <X className="w-3 h-3 text-white/30 hover:text-white/60" />
                </button>
              )}
            </div>
          </div>

          {/* Category filter */}
          <div className="flex gap-1.5 px-4 py-2 overflow-x-auto flex-shrink-0 border-b border-white/06" style={{ scrollbarWidth: "none" }}>
            {CATEGORIES.map((cat) => {
              const color = CATEGORY_COLORS[cat] ?? "#00ff88";
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="flex-shrink-0 text-xs font-mono px-2.5 py-1 rounded-lg transition-all"
                  style={{
                    background: isActive ? `${color}20` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isActive ? `${color}50` : "rgba(255,255,255,0.08)"}`,
                    color: isActive ? color : "rgba(255,255,255,0.4)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Commands list */}
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {filteredCommands.length === 0 ? (
                  <div className="px-4 py-8 text-center text-xs font-mono text-white/20">
                    No commands match your search
                  </div>
                ) : (
                  filteredCommands.map((cmd, i) => {
                    const color = CATEGORY_COLORS[cmd.category] ?? "#00ff88";
                    const Icon = CATEGORY_ICONS[cmd.category] ?? Terminal;
                    const fullCmd = `${cmd.cmd}${cmd.args ? ` ${cmd.args}` : ""}`;
                    return (
                      <motion.button
                        key={`${cmd.cmd}-${cmd.args}-${i}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(i * 0.03, 0.3) }}
                        className="w-full text-left px-4 py-3 border-b border-white/04 hover:bg-white/04 transition-colors group"
                        onClick={() => {
                          executeCommand(fullCmd);
                          inputRef.current?.focus();
                        }}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: `${color}15` }}
                          >
                            <Icon className="w-3.5 h-3.5" color={color} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <code
                                className="text-xs font-mono font-bold truncate"
                                style={{ color }}
                              >
                                {cmd.cmd}
                              </code>
                              {cmd.args && (
                                <code className="text-xs font-mono text-white/40 truncate">{cmd.args}</code>
                              )}
                              <ChevronRight className="w-3 h-3 text-white/20 group-hover:text-white/50 ml-auto flex-shrink-0 transition-colors" />
                            </div>
                            <p className="text-xs text-white/40 leading-snug">{cmd.description}</p>
                            <div
                              className="mt-1 text-xs font-mono rounded px-1.5 py-0.5 inline-block"
                              style={{ background: `${color}10`, color: `${color}80` }}
                            >
                              {cmd.category}
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer hint */}
          <div className="px-4 py-3 border-t border-white/06 flex-shrink-0">
            <div className="text-xs font-mono text-white/20 flex items-center gap-3 flex-wrap">
              <span><kbd className="px-1 py-0.5 rounded bg-white/06 text-white/30 text-xs">↑↓</kbd> history</span>
              <span><kbd className="px-1 py-0.5 rounded bg-white/06 text-white/30 text-xs">Enter</kbd> run</span>
              <span><kbd className="px-1 py-0.5 rounded bg-white/06 text-white/30 text-xs">Ctrl+L</kbd> clear</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
