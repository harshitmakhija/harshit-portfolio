"use client";

import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { renderBoldText } from "@/lib/utils";

interface TerminalCommand {
  cmd: string;
  output: string;
}

interface TerminalAboutProps {
  commands: TerminalCommand[];
}

const TYPE_MIN_MS = 14;
const TYPE_JITTER_MS = 16;

function TypingLine({ text, onDone }: { text: string; onDone: () => void }) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setTimeout(onDone, 450);
      }
    }, TYPE_MIN_MS + Math.random() * TYPE_JITTER_MS);
    return () => clearInterval(id);
  }, [text, onDone]);

  return (
    <p className="leading-relaxed text-zinc-300">
      {renderBoldText(typed, "text-zinc-50")}
      <span className="text-glow-accent animate-blink text-accent">▋</span>
    </p>
  );
}

export function TerminalAbout({ commands }: TerminalAboutProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(prefersReducedMotion ? commands.length : 0);
  const finished = index >= commands.length;

  const advance = useCallback(() => setIndex((n) => n + 1), []);

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900/50 px-4 py-3.5 font-mono text-sm shadow-[0_20px_60px_-30px_rgb(0_0_0_/_0.6)] light:shadow-[0_20px_60px_rgb(0_0_0_/_0.08),0_8px_24px_rgb(0_0_0_/_0.06)]">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EAB308]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
        </span>
        <span className="text-xs text-zinc-600">~/harshit</span>
      </div>

      <div className="mt-3.5 space-y-2.5 text-left">
        {commands.slice(0, index).map((c, i) => (
          <div key={i}>
            <p className="text-zinc-500">
              <span className="text-glow-accent text-accent">$</span> {c.cmd}
            </p>
            <p className="leading-relaxed text-zinc-300">
              {renderBoldText(c.output, "text-zinc-50")}
            </p>
          </div>
        ))}

        {!finished && !prefersReducedMotion && (
          <div>
            <p className="text-zinc-500">
              <span className="text-glow-accent text-accent">$</span>{" "}
              {commands[index].cmd}
            </p>
            <TypingLine
              key={index}
              text={commands[index].output}
              onDone={advance}
            />
          </div>
        )}

        {(finished || prefersReducedMotion) && (
          <p className="text-zinc-500">
            <span className="text-glow-accent text-accent">$</span>{" "}
            <span className="text-glow-accent animate-blink text-accent">▋</span>
          </p>
        )}
      </div>
    </div>
  );
}
