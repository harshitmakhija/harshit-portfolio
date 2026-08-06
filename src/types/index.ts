export interface PersonalInfo {
  name: string;
  title: string;
  companies: CompanyMention[];
  education: string;
  description: string;
  email: string;
  profileImage: string;
  bio: string;
  primaryStats: string[];
  secondaryStats: string[];
}

export interface CompanyMention {
  label: string;
  logo: string;
}

export interface CompetitiveProgramming {
  summary: string;
  achievements: string[];
  profiles: CodingProfile[];
}

export interface CodingProfile {
  name: string;
  url: string;
  platform: "codeforces" | "codechef";
}

export interface Experience {
  company: string;
  industry: string;
  role: string;
  duration: string;
  location: string;
  logo: string;
  bullets: string[];
  tech: string[];
}

export interface Project {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface TechCategory {
  category: string;
  icon: string;
  technologies: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "codeforces" | "codechef" | "email";
}

export interface NavLink {
  label: string;
  href: string;
}

/** The subset of site content editable from the admin panel. */
export interface SiteContent {
  resumeUrl: string;
  experiences: Experience[];
  projects: Project[];
  techStack: TechCategory[];
}
