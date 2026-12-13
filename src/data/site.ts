export interface NavLinkItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Muhammad Shaheer",
  brandLeft: "shaheer",
  brandRight: ".dev",
  role: "Full Stack & AI Engineer",
  location: "Karachi, Pakistan",
  copyright: "© 2026 Muhammad Shaheer",
  email: "shaheer.yousuf.dev@gmail.com",
  whatsappDisplay: "+92 307 2853163",
  whatsappUrl: "https://wa.me/923072853163",
  githubUrl: "https://github.com/shaheer162008",
  repoUrl: "https://github.com/shaheer162008/muhammad-shaheer.dev",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-shaheer-yousuf",
} as const;

export const mainNavLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];
