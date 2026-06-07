"use client";

import { PracticeTerminal } from "@/components/practice/PracticeTerminal";
import { Navbar } from "@/components/layout/Navbar";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function PracticePage() {
  return (
    <TooltipProvider>
      <Navbar />
      <PracticeTerminal />
    </TooltipProvider>
  );
}
