"use client";

import { useEffect, useRef, useState } from "react";

export function useChapterScrollOpen(conceptCount: number) {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const handler = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const sectionHeight = el.offsetHeight - window.innerHeight;
      if (sectionHeight <= 0) return;

      // How far we've scrolled into this section (0 = just entered, 1 = fully scrolled)
      const scrolledThrough = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolledThrough / sectionHeight);

      // Start opening cards after 15% scroll, finish at 80%
      const startAt = 0.15;
      const endAt = 0.80;
      if (progress < startAt) {
        setOpenIndex(null);
      } else {
        const normalized = (progress - startAt) / (endAt - startAt);
        const idx = Math.floor(normalized * conceptCount);
        setOpenIndex(Math.min(Math.max(idx, 0), conceptCount - 1));
      }
    };

    window.addEventListener("scroll", handler, { passive: true });
    handler(); // run once on mount
    return () => window.removeEventListener("scroll", handler);
  }, [conceptCount]);

  return { sectionRef, openIndex };
}
