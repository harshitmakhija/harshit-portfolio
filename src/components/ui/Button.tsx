"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent/90 border border-transparent shadow-[0_8px_24px_-12px_color-mix(in_srgb,var(--accent)_70%,transparent)] hover:shadow-[0_12px_28px_-10px_color-mix(in_srgb,var(--accent)_80%,transparent)] light:bg-[#111111] light:hover:bg-[#1a1a1a] light:shadow-[0_8px_20px_-8px_rgb(17_17_17_/_0.35)] light:hover:shadow-[0_12px_28px_-8px_rgb(17_17_17_/_0.4)]",
  outline:
    "bg-transparent text-foreground border border-border hover:bg-card hover:border-secondary/50 light:bg-card light:shadow-sm light:hover:shadow-md",
  ghost: "bg-transparent text-secondary hover:text-foreground border border-transparent",
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; download?: boolean | string };

export function Button({
  variant = "primary",
  className,
  children,
  href,
  ...props
}: ButtonProps | LinkButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variantStyles[variant],
    className
  );

  if (href) {
    return (
      <a href={href} className={styles} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={styles} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
