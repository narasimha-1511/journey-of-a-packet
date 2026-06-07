"use client";

interface ProtocolBadgeProps {
  layer: string;
  protocol: string;
  color?: string;
}

export function ProtocolBadge({
  layer,
  protocol,
  color = "#00ff88",
}: ProtocolBadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md border"
      style={{
        color,
        borderColor: `${color}30`,
        background: `${color}08`,
      }}
    >
      <span className="opacity-50">{layer} ·</span>
      <span className="font-bold">{protocol}</span>
    </span>
  );
}
