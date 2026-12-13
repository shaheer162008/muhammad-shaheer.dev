import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppToaster } from "@/components/ui/toaster";
import { identity, contactLinks } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  jobTitle: identity.headline,
  worksFor: {
    "@type": "Organization",
    name: "Syntrix Solutions",
  },
  sameAs: [contactLinks.linkedin, contactLinks.github],
  url: "https://muhammad-shaheer.dev",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammad-shaheer.dev"),
  title: {
    default: "Muhammad Shaheer — Full Stack & AI Engineer",
    template: "%s — shaheer.dev",
  },
  description:
    "Full Stack and AI engineer based in Karachi with 3+ years building TypeScript, Next.js, AI agents, local models, and government-scale systems.",
  openGraph: {
    title: "Muhammad Shaheer — Full Stack & AI Engineer",
    description:
      "I build AI-powered web apps & automation for businesses and government. Full Stack & AI Engineer building for startups, SMBs, and government-scale systems.",
    type: "website",
    url: "https://muhammad-shaheer.dev",
    siteName: "shaheer.dev",
  },
  other: {
    "script:ld+json": JSON.stringify(personSchema),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {gtmId && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
              }}
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        )}
      </head>
      <body className="flex min-h-full flex-col bg-[var(--bg)] text-[var(--text-body)]">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <MotionProvider>
          <SmoothScroll />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <AppToaster />
        </MotionProvider>
      </body>
    </html>
  );
}
