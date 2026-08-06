import { cn } from "@/lib/utils";

interface TimelineProps {
  children: React.ReactNode;
  className?: string;
}

export function Timeline({ children, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      <div
        className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[7px]"
        aria-hidden
      />
      <div className="space-y-12">{children}</div>
    </div>
  );
}

interface TimelineItemProps {
  children: React.ReactNode;
  className?: string;
}

export function TimelineItem({ children, className }: TimelineItemProps) {
  return (
    <div className={cn("relative pl-8 md:pl-8", className)}>
      <div
        className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_15%,transparent)]"
        aria-hidden
      />
      {children}
    </div>
  );
}
