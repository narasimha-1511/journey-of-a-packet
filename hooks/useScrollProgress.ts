"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";

export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}
