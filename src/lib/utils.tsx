import type { ReactNode } from "react";

export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Renders text with **bold** markers as <strong> elements */
export function renderBoldText(
  text: string,
  boldClassName = "text-foreground"
): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className={cn("font-semibold", boldClassName)}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
