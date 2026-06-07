"use client";

import { motion } from "framer-motion";
import { chapters } from "@/lib/chapterData";
import { useScrollChapter } from "@/hooks/useScrollChapter";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function ChapterNav() {
  const currentChapter = useScrollChapter();

  const scrollToChapter = (index: number) => {
    const section = document.getElementById(`chapter-${chapters[index].id}`);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2.5">
      {chapters.map((chapter, i) => {
        const isActive = currentChapter === i;
        const isPast = currentChapter > i;

        return (
          <Tooltip key={chapter.id}>
            <TooltipTrigger
              onClick={() => scrollToChapter(i)}
              className="relative flex items-center justify-center transition-all duration-300"
              style={{ width: "12px", height: "12px" }}
            >
                <motion.div
                  className="rounded-full"
                  animate={{
                    width: isActive ? "10px" : "6px",
                    height: isActive ? "10px" : "6px",
                    backgroundColor: isActive
                      ? chapter.accentColor
                      : isPast
                      ? `${chapter.accentColor}60`
                      : "rgba(255,255,255,0.2)",
                    boxShadow: isActive
                      ? `0 0 10px ${chapter.accentColor}80`
                      : "none",
                  }}
                  transition={{ duration: 0.25 }}
                />
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${chapter.accentColor}` }}
                    animate={{ scale: [1, 1.6, 1], opacity: [1, 0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
            </TooltipTrigger>
            <TooltipContent side="right" className="bg-[#0a0f1a] border-white/10">
              <span className="font-mono text-xs text-white/70">
                {chapter.index === 0 ? "Hero" : `Ch.${String(chapter.index).padStart(2,"0")} · ${chapter.title}`}
              </span>
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
