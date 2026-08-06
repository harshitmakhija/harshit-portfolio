import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-secondary transition-colors duration-200 hover:border-accent/40 hover:text-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}
