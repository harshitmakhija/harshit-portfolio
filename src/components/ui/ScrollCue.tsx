"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface ScrollCueProps {
  href: string;
}

export function ScrollCue({ href }: ScrollCueProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <a
      href={href}
      aria-label="Scroll to experience"
      className="inline-flex text-secondary transition-colors hover:text-foreground"
    >
      <motion.span
        className="flex"
        animate={prefersReducedMotion ? undefined : { y: [0, 2, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-5 w-5" />
      </motion.span>
    </a>
  );
}
