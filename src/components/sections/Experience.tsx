import Image from "next/image";
import type { Experience as ExperienceEntry } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { Timeline, TimelineItem } from "@/components/ui/Timeline";
import { renderBoldText } from "@/lib/utils";

interface ExperienceProps {
  experiences: ExperienceEntry[];
}

export function Experience({ experiences }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-3xl">
        <ScrollFadeIn>
          <h2 className="text-[clamp(1.5rem,1.3rem+1vw,1.875rem)] font-semibold tracking-tight">
            <span className="text-accent">&gt; </span>Experience
          </h2>
          <p className="mt-2 text-secondary">
            Building backend systems at product companies.
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={0.1} className="mt-12">
          <Timeline>
            {experiences.map((exp) => (
              <TimelineItem key={exp.company}>
                <div className="flex items-center gap-3">
                  <div className="relative h-6 w-9 shrink-0">
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      fill
                      className="object-contain object-left grayscale"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      {exp.company}
                      <span className="ml-2 font-normal text-secondary">
                        ({exp.industry})
                      </span>
                    </h3>
                  </div>
                </div>

                <p className="mt-1 text-sm text-secondary">
                  {exp.role} · {exp.duration} · {exp.location}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-secondary">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                      <span>{renderBoldText(bullet)}</span>
                    </li>
                  ))}
                </ul>

                <Stagger className="mt-4 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <StaggerItem key={t}>
                      <Badge>{t}</Badge>
                    </StaggerItem>
                  ))}
                </Stagger>
              </TimelineItem>
            ))}
          </Timeline>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
