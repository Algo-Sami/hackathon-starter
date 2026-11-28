export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  navItems: Array<{
    key: string;
    href: string;
    label: string;
  }>;
}

export const siteConfig: SiteConfig = {
  name: "Competition AI Platform",
  tagline: "High-Performance Full-Stack Competition Starter",
  description:
    "A full-stack, accessible application with Next.js App Router, Supabase Auth, English-to-Urdu bilingual support, Text-to-Speech, and Speech-to-Text capabilities.",
  url: "https://hackathon-starter-kappa.vercel.app",
  navItems: [
    { key: "nav.home", href: "/#home", label: "Home" },
    { key: "nav.features", href: "/#features", label: "Features" },
    { key: "nav.about", href: "/#about", label: "About" },
    { key: "nav.contact", href: "/#contact", label: "Contact" },
    { key: "nav.dashboard", href: "/dashboard", label: "Dashboard" },
  ],
};
