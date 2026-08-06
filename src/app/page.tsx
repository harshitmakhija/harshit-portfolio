import nextDynamic from "next/dynamic";
import { Navbar } from "@/components/nav/Navbar";
import { Hero } from "@/components/sections/Hero";
import { getContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

const Experience = nextDynamic(() =>
  import("@/components/sections/Experience").then((m) => m.Experience)
);
const Projects = nextDynamic(() =>
  import("@/components/sections/Projects").then((m) => m.Projects)
);
const TechStack = nextDynamic(() =>
  import("@/components/sections/TechStack").then((m) => m.TechStack)
);
const Contact = nextDynamic(() =>
  import("@/components/sections/Contact").then((m) => m.Contact)
);

export default async function Home() {
  const content = await getContent();

  return (
    <>
      <Navbar resumeUrl={content.resumeUrl} />
      <main id="main-content" className="flex-1 pt-16">
        <Hero resumeUrl={content.resumeUrl} />
        <Experience experiences={content.experiences} />
        <Projects projects={content.projects} />
        <TechStack techStack={content.techStack} />
        <Contact />
      </main>
    </>
  );
}
