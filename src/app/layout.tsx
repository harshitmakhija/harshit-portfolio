import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { ThemeProvider, ThemeScript } from "@/components/ThemeProvider";
import { personalInfo, siteConfig, socialLinks } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.title,
    description:
      "Backend engineer building scalable systems at scale. Ex-slice, Ex-Zupee, Ex-Rapido.",
    url: siteConfig.url,
    type: "website",
    siteName: personalInfo.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

function PersonJsonLd() {
  const linkedin = socialLinks.find((l) => l.icon === "linkedin");
  const github = socialLinks.find((l) => l.icon === "github");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: personalInfo.title,
    email: personalInfo.email,
    url: siteConfig.url,
    sameAs: [linkedin?.url, github?.url].filter(Boolean),
    worksFor: [
      { "@type": "Organization", name: "slice" },
      { "@type": "Organization", name: "Zupee" },
      { "@type": "Organization", name: "Rapido" },
      { "@type": "Organization", name: "American Express" },
    ],
    knowsAbout: [
      "Backend Development",
      "Distributed Systems",
      "Microservices",
      "Java",
      "Golang",
      "Node.js",
      "AWS",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <PersonJsonLd />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main-content"
          className="sr-only rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
