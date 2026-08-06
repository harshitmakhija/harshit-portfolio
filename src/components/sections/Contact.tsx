"use client";

import { useState } from "react";
import { personalInfo, socialLinks } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { Check, Copy, Mail } from "lucide-react";
import {
  CodeChefIcon,
  CodeforcesIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/icons/SocialIcons";

const iconComponents = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  codeforces: CodeforcesIcon,
  codechef: CodeChefIcon,
  email: Mail,
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl text-center">
        <ScrollFadeIn>
          <h2 className="text-[clamp(1.5rem,1.3rem+1vw,1.875rem)] font-semibold tracking-tight">
            <span className="text-accent">&gt; </span>Let&apos;s connect
          </h2>
        </ScrollFadeIn>

        <ScrollFadeIn delay={0.1} className="mt-8">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-base text-secondary transition-colors hover:text-foreground sm:text-lg"
            >
              {personalInfo.email}
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border px-3 text-sm text-secondary transition-colors hover:border-secondary/50 hover:text-foreground"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-success" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn delay={0.2} className="mt-8">
          <div className="flex items-center justify-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconComponents[link.icon];
              return (
                <Button
                  key={link.name}
                  href={link.url}
                  target={link.icon === "email" ? undefined : "_blank"}
                  rel={
                    link.icon === "email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  variant="outline"
                  aria-label={link.name}
                >
                  <Icon className="h-4 w-4" />
                  {link.name}
                </Button>
              );
            })}
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
