"use client";

import { useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { useScrollProgress } from "./useScrollProgress";
import { getChapterByScroll } from "@/lib/chapterData";

export function useScrollChapter() {
  const scrollYProgress = useScrollProgress();
  const [currentChapter, setCurrentChapter] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const chapter = getChapterByScroll(latest);
    if (chapter !== currentChapter) setCurrentChapter(chapter);
  });

  return currentChapter;
}
