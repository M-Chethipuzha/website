import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Services } from "@/components/Services";

export const metadata: Metadata = {
  title: "About",
  description:
    "Backend engineer focused on authentication, orchestration, and observability.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Introduction"
        title="About"
        subtitle="The person behind the MWC mark — and the kind of engineering I care about."
      />
      <About />
      <Skills />
      <Services />
    </main>
  );
}
