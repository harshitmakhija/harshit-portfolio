import Image from "next/image";
import { competitiveProgramming, personalInfo, socialLinks } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { TerminalAbout } from "@/components/ui/TerminalAbout";
import { ExternalLink } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/SocialIcons";

interface HeroProps {
  resumeUrl: string;
}

export function Hero({ resumeUrl }: HeroProps) {
  const linkedin = socialLinks.find((l) => l.icon === "linkedin");

  return (
    <section
      id="hero"
      className="relative flex flex-col overflow-hidden px-4 pb-6 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-8 lg:pt-12"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/15 blur-[110px] light:bg-accent/6" />
        <div className="absolute bottom-[-15%] right-[10%] h-[280px] w-[280px] rounded-full bg-accent/10 blur-[100px] light:bg-accent/4" />
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <ScrollFadeIn immediate>
          <h1 className="bg-gradient-to-b from-foreground to-foreground/70 light:to-foreground bg-clip-text text-[clamp(2.25rem,1.5rem+4vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-transparent light:font-extrabold">
            {personalInfo.name}
          </h1>
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.1}>
          <p className="mt-3 text-[clamp(1.25rem,1.1rem+0.8vw,1.5rem)] text-secondary light:font-medium">
            {personalInfo.title}
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.15}>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            {personalInfo.companies.map((company) => (
              <span
                key={company.label}
                className="inline-flex items-center gap-1.5 text-sm text-secondary sm:text-base light:rounded-full light:border light:border-border light:bg-card light:px-3 light:py-1.5 light:shadow-sm light:transition-all light:duration-200 light:hover:-translate-y-0.5 light:hover:border-accent/30 light:hover:shadow-md"
              >
                <span className="relative h-[18px] w-7 shrink-0">
                  <Image
                    src={company.logo}
                    alt=""
                    fill
                    className="object-contain grayscale"
                  />
                </span>
                {company.label}
              </span>
            ))}
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.18}>
          <p className="mt-1 text-sm text-secondary sm:text-base">
            {personalInfo.education}
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.2} className="mt-5 w-full">
          <TerminalAbout
            commands={[
              {
                cmd: "whoami",
                output: `${personalInfo.name} — ${personalInfo.title}`,
              },
              { cmd: "cat about.txt", output: personalInfo.description },
              { cmd: "cat fun-fact.txt", output: personalInfo.bio },
              {
                cmd: "cat achievements.txt",
                output: competitiveProgramming.achievements.join(" · "),
              },
            ]}
          />
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.22}>
          <p className="mt-2 max-w-xl text-sm italic leading-relaxed text-zinc-500 sm:text-base">
            {personalInfo.bio}
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.25}>
          <p className="mt-5 text-sm font-medium text-foreground">
            {personalInfo.primaryStats.join(" · ")}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {personalInfo.secondaryStats.join(" · ")}
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn immediate delay={0.3}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Button
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="group px-6 py-3 text-base"
            >
              <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              View Resume
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {linkedin && (
                <Button
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </Button>
              )}
            </div>
          </div>
        </ScrollFadeIn>
      </div>

      <ScrollFadeIn
        immediate
        delay={0.6}
        className="mt-6 flex justify-center lg:mt-8"
      >
        <ScrollCue href="#experience" />
      </ScrollFadeIn>
    </section>
  );
}
