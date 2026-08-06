import type { TechCategory } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import {
  Activity,
  Cloud,
  Code2,
  Container,
  Database,
  Radio,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  server: Server,
  database: Database,
  radio: Radio,
  cloud: Cloud,
  container: Container,
  activity: Activity,
  sparkles: Sparkles,
};

interface TechStackProps {
  techStack: TechCategory[];
}

export function TechStack({ techStack }: TechStackProps) {
  return (
    <section id="tech-stack" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <ScrollFadeIn>
          <h2 className="text-[clamp(1.5rem,1.3rem+1vw,1.875rem)] font-semibold tracking-tight">
            <span className="text-accent">&gt; </span>Tech Stack
          </h2>
          <p className="mt-2 text-secondary">
            Tools and technologies I work with.
          </p>
        </ScrollFadeIn>

        <div className="mt-12 space-y-8">
          {techStack.map((row, index) => {
            const Icon = iconMap[row.icon] ?? Code2;
            return (
              <ScrollFadeIn key={row.category} delay={index * 0.05}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                  <div className="flex shrink-0 items-center gap-2 sm:w-36">
                    <Icon className="h-4 w-4 text-secondary" />
                    <span className="text-sm font-medium">{row.category}</span>
                  </div>
                  <Stagger className="flex flex-wrap gap-2">
                    {row.technologies.map((tech) => (
                      <StaggerItem key={tech}>
                        <Badge>{tech}</Badge>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              </ScrollFadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
