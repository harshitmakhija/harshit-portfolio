import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Experience, Project, SiteContent, TechCategory } from "@/types";

const CONTENT_PATH = path.join(process.cwd(), "src/data/content.json");

export async function getContent(): Promise<SiteContent> {
  const raw = await readFile(CONTENT_PATH, "utf-8");
  return JSON.parse(raw) as SiteContent;
}

async function writeContent(content: SiteContent): Promise<void> {
  await writeFile(CONTENT_PATH, JSON.stringify(content, null, 2) + "\n", "utf-8");
}

export async function saveTechStack(techStack: TechCategory[]): Promise<void> {
  const content = await getContent();
  await writeContent({ ...content, techStack });
}

export async function saveExperiences(experiences: Experience[]): Promise<void> {
  const content = await getContent();
  await writeContent({ ...content, experiences });
}

export async function saveProjects(projects: Project[]): Promise<void> {
  const content = await getContent();
  await writeContent({ ...content, projects });
}

export async function saveResumeUrl(resumeUrl: string): Promise<void> {
  const content = await getContent();
  await writeContent({ ...content, resumeUrl: resumeUrl.trim() });
}
