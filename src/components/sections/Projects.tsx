import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { renderBoldText } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/SocialIcons";

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <ScrollFadeIn>
          <h2 className="text-[clamp(1.5rem,1.3rem+1vw,1.875rem)] font-semibold tracking-tight">
            <span className="text-accent">&gt; </span>Projects
          </h2>
          <p className="mt-2 text-secondary">
            Things I&apos;ve built.
          </p>
        </ScrollFadeIn>

        <div className="mt-12 space-y-6">
          {projects.map((project, index) => (
            <ScrollFadeIn key={project.title} delay={index * 0.1}>
              <Card>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-secondary">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{renderBoldText(highlight)}</span>
                    </li>
                  ))}
                </ul>

                <Stagger className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <StaggerItem key={t}>
                      <Badge>{t}</Badge>
                    </StaggerItem>
                  ))}
                </Stagger>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <Button
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      className="text-xs"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      GitHub
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      className="text-xs"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </Button>
                  )}
                </div>
              </Card>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
