"use client";

import React from "react";
import { useReveal } from "@/hooks/use-reveal";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: 0 | 60 | 120;
}

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
