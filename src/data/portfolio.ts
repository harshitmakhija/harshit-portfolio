import type { CompetitiveProgramming, NavLink, PersonalInfo, SocialLink } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Harshit Makhija",
  title: "Backend Software Engineer",
  companies: [
    { label: "slice", logo: "/logos/slice.svg" },
    { label: "Ex-Zupee", logo: "/logos/zupee.svg" },
    { label: "Ex-Rapido", logo: "/logos/rapido.svg" },
  ],
  education: "Thapar Institute of Engineering & Technology, CSE '22 · 8.42 CGPA",
  description:
    "I build scalable backend systems, distributed architectures, and resilient APIs that handle millions of requests.",
  email: "harshitmakhija12042001@gmail.com",
  profileImage: "/harshit-profile.png",
  bio: "When not debugging production, you'll find me on a badminton court or planning my next island trip.",
  primaryStats: [
    "4+ Years Experience",
    "3 Product Companies",
    "Google Kickstart Top 500",
  ],
  secondaryStats: [
    "Ex-Competitive Programmer",
    "Top 30 in Amexpert 2021 → American Express Internship",
  ],
};

export const competitiveProgramming: CompetitiveProgramming = {
  summary:
    "Competitive programmer with a strong algorithms and data structures foundation — ranked under **500** globally in Google Kickstart.",
  achievements: [
    "Under **500** global rank in Google Kickstart",
    "Active on Codeforces solving algorithmic challenges",
    "Placed **Top 30** at Amexpert 2021, which turned into an internship at American Express",
  ],
  profiles: [
    {
      name: "Codeforces",
      url: "https://codeforces.com/profile/harshitmakhija1204",
      platform: "codeforces",
    },
    {
      name: "CodeChef",
      url: "https://www.codechef.com/users/harshit_12_04",
      platform: "codechef",
    },
  ],
};

// experiences, projects, and techStack now live in src/data/content.json,
// editable via the /admin panel. See src/lib/content-store.ts.

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/harshitmakhija",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/harshit-makhija-10030a171/",
    icon: "linkedin",
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/harshitmakhija1204",
    icon: "codeforces",
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/harshit_12_04",
    icon: "codechef",
  },
  {
    name: "Email",
    url: "mailto:harshitmakhija12042001@gmail.com",
    icon: "email",
  },
];

export const navLinks: NavLink[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

export const siteConfig = {
  url: "https://harshitmakhija.com",
  title: "Harshit Makhija — Backend Software Engineer",
  description:
    "Backend engineer with 4+ years at slice, Zupee, and Rapido. Ex-competitive programmer, Google Kickstart top 500. Building scalable distributed systems, microservices, and REST APIs.",
  keywords: [
    "backend engineer",
    "software engineer",
    "java developer",
    "golang developer",
    "distributed systems",
    "microservices",
    "competitive programming",
    "codeforces",
    "Harshit Makhija",
  ],
};
