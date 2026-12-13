import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactChannels } from "@/components/contact/contact-channels";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Muhammad Shaheer about remote engineering roles, freelance builds, or AI product work.",
};

export default function ContactPage() {
  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <PageHeader
        label="CONTACT"
        headlineLead="Let’s talk about"
        headlineAccent="your product."
      />

      <section
        aria-label="Contact options"
        className="grid grid-cols-1 items-start gap-8 pb-8 lg:grid-cols-2 lg:gap-10"
      >
        <ContactForm />
        <ContactChannels />
      </section>
    </PageTransition>
  );
}
